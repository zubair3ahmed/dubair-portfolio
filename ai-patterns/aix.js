/* AIX: behaviour for the components in aix.css. No dependencies, no init call.
   Everything is delegated from document, so markup added later just works.
   Events (bubble from the element): aix:choice, aix:said, aix:stream, aix:feedback, aix:commit. */
(function(){
'use strict';
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s,r){return (r||document).querySelector(s);};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
function emit(el,name,detail){el.dispatchEvent(new CustomEvent(name,{bubbles:true,detail:detail||{}}));}
function target(el,attr){var s=el.getAttribute(attr);return s?document.querySelector(s):null;}
function say(el,html){if(el){el.innerHTML=html;el.hidden=false;}}

/* tabs: <div role=tablist data-aix=tabs><button role=tab aria-controls=panel-id aria-selected> */
function selectTab(tab){
  var list=tab.closest('[role=tablist]');
  $$('[role=tab]',list).forEach(function(t){
    var on=t===tab;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;
    var p=document.getElementById(t.getAttribute('aria-controls'));if(p)p.hidden=!on;
  });
  emit(tab,'aix:choice',{value:tab.textContent.trim()});
}

/* single-select group: <div data-aix="choice" data-aix-out="#id"> buttons with aria-pressed and optional data-msg */
function pickChoice(btn){
  var g=btn.closest('[data-aix=choice]');
  $$('button[aria-pressed]',g).forEach(function(b){b.setAttribute('aria-pressed',b===btn);});
  if(g.dataset.aixOut)say($(g.dataset.aixOut),btn.dataset.msg||'');
  if(g.dataset.aixLevel!==undefined||btn.dataset.level!==undefined){
    $$('[data-level]',g.parentNode).forEach(function(n){if(n.tagName==='SPAN')n.setAttribute('aria-current',n.dataset.level===btn.dataset.level);});
  }
  emit(btn,'aix:choice',{value:btn.dataset.value||btn.textContent.trim()});
}

/* mark-as-said: button[data-aix-said] data-target=".draft" data-log="#log" data-log-text="..." */
function toggleSaid(btn){
  var on=btn.getAttribute('aria-pressed')!=='true';
  btn.setAttribute('aria-pressed',on);
  if(!btn.dataset.idle)btn.dataset.idle=btn.innerHTML;
  btn.innerHTML=on?'Mentioned':btn.dataset.idle;
  btn.classList.toggle('aix-btn--mentioned',on);btn.classList.toggle('aix-btn--primary',!on);
  var t=target(btn,'data-target');if(t)t.classList.toggle('aix-struck',on);
  var l=target(btn,'data-log');if(l)l.textContent=on?(btn.dataset.logText||'Logged'):(btn.dataset.logIdle||'Nothing logged yet.');
  emit(btn,'aix:said',{said:on});
}

/* streaming: <div data-aix="stream"> .aix-say[data-text] button[data-aix-start] button[data-aix-stop] */
function streamStart(btn){
  var box=btn.closest('[data-aix=stream]'),out=$('[data-text]',box),words=out.dataset.text.split(' ');
  stop(box);
  var stopB=$('[data-aix-stop]',box),startB=$('[data-aix-start]',box);
  if(RM){out.textContent=words.join(' ');emit(box,'aix:stream',{state:'done'});return;}
  var n=0;if(stopB){stopB.hidden=false;stopB.focus();}if(startB)startB.hidden=true;
  out.setAttribute('aria-busy','true');
  box._t=setInterval(function(){
    n++;out.innerHTML='';out.appendChild(document.createTextNode(words.slice(0,n).join(' ')));
    var c=document.createElement('span');c.className='aix-caret';out.appendChild(c);
    if(n>=words.length){stop(box);emit(box,'aix:stream',{state:'done'});}
  },70);
}
function stop(box){
  if(box._t){clearInterval(box._t);box._t=null;}
  var out=$('[data-text]',box);if(out){out.removeAttribute('aria-busy');var c=$('.aix-caret',out);if(c)c.remove();}
  var s=$('[data-aix-stop]',box),g=$('[data-aix-start]',box);if(s)s.hidden=true;if(g){g.hidden=false;g.textContent='Regenerate';}
}

/* itemised confirm: <div data-aix="itemised"> input[type=checkbox] ... button[data-aix-commit] [data-aix-count] */
function syncItems(box){
  var all=$$('input[type=checkbox]',box),n=all.filter(function(c){return c.checked;}).length;
  var b=$('[data-aix-commit]',box),c=$('[data-aix-count]',box);
  if(c)c.textContent=n+' of '+all.length+' checked';
  if(b){var ok=n===all.length;b.disabled=!ok;b.setAttribute('aria-disabled',!ok);b.textContent=ok?'Confirm '+all.length+' items':'Confirm '+n+' of '+all.length;}
}

/* threshold: <div data-aix="threshold" data-pass=85 data-step=60> input[type=range] .aix-meter__pin [data-aix-badge] [data-aix-result] */
function syncThreshold(box){
  var v=+$('input[type=range]',box).value,pass=+box.dataset.pass,step=+box.dataset.step;
  var k=v>=pass?'pass':v>=step?'step':'fail',t=box.dataset[k+'Text'],cls={pass:'ok',step:'warn',fail:'danger'}[k];
  var pin=$('.aix-meter__pin',box);if(pin)pin.style.left=v+'%';
  var b=$('[data-aix-badge]',box);if(b){b.textContent=v+'% match';b.className='aix-badge aix-badge--'+cls;}
  var r=$('[data-aix-result]',box);if(r)r.innerHTML='<b>'+v+'%</b>: '+t+'.';
  emit(box,'aix:choice',{value:v,band:k});
}

document.addEventListener('click',function(e){
  var t=e.target.closest('button,[role=tab]');if(!t)return;
  if(t.matches('[role=tab]')&&t.closest('[data-aix=tabs]'))return selectTab(t);
  if(t.closest('[data-aix=choice]')&&t.hasAttribute('aria-pressed'))return pickChoice(t);
  if(t.hasAttribute('data-aix-said'))return toggleSaid(t);
  if(t.hasAttribute('data-aix-start'))return streamStart(t);
  if(t.hasAttribute('data-aix-stop'))return stop(t.closest('[data-aix=stream]'));
  if(t.hasAttribute('aria-controls')&&t.hasAttribute('aria-expanded')){
    var on=t.getAttribute('aria-expanded')!=='true';t.setAttribute('aria-expanded',on);
    var p=document.getElementById(t.getAttribute('aria-controls'));if(p)p.hidden=!on;return;
  }
  if(t.hasAttribute('data-aix-say')){say(target(t,'data-aix-into'),t.dataset.aixSay);return;}
  if(t.hasAttribute('data-aix-show')){var s=target(t,'data-aix-show');if(s)s.hidden=false;if(t.hasAttribute('data-aix-hide-self'))t.hidden=true;return;}
  if(t.closest('[data-aix=feedback]')){
    var fb=t.closest('[data-aix=feedback]');
    if(t.dataset.vote){
      var cur=t.getAttribute('aria-pressed')==='true';
      $$('[data-vote]',fb).forEach(function(b){b.setAttribute('aria-pressed','false');});
      if(!cur)t.setAttribute('aria-pressed','true');
      var rs=$('[data-aix-reasons]',fb);if(rs)rs.hidden=cur||t.dataset.vote!=='down';
      emit(fb,'aix:feedback',{vote:cur?null:t.dataset.vote});
    }else if(t.hasAttribute('data-chip')){
      t.setAttribute('aria-pressed',t.getAttribute('aria-pressed')!=='true');
    }else if(t.hasAttribute('data-aix-send')||t.hasAttribute('data-aix-skip')){
      var tags=$$('[data-chip][aria-pressed=true]',fb).map(function(c){return c.textContent.trim();});
      var rs2=$('[data-aix-reasons]',fb);if(rs2)rs2.hidden=true;
      say($('[data-aix-thanks]',fb),'Thanks. Logged'+(tags.length?': '+tags.join(', ').toLowerCase():'')+'.');
      emit(fb,'aix:feedback',{vote:'down',reasons:tags});
    }
    return;
  }
  if(t.hasAttribute('data-aix-commit')){
    var box=t.closest('[data-aix=itemised]');if(t.disabled)return;
    var d=$('[data-aix-done]',box);if(d)d.hidden=false;t.hidden=true;emit(box,'aix:commit',{});
  }
});
document.addEventListener('change',function(e){
  var box=e.target.closest&&e.target.closest('[data-aix=itemised]');if(box)syncItems(box);
});
document.addEventListener('input',function(e){
  var box=e.target.closest&&e.target.closest('[data-aix=threshold]');if(box)syncThreshold(box);
});
document.addEventListener('keydown',function(e){
  var t=e.target;
  if(t.matches&&t.matches('[role=tab]')&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){
    var tabs=$$('[role=tab]',t.closest('[role=tablist]')),i=tabs.indexOf(t),n=tabs[(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length];
    e.preventDefault();selectTab(n);n.focus();
  }
  if(e.key==='Enter'&&t.matches&&t.matches('[data-aix-ask] input')){var o=target(t.closest('[data-aix-ask]'),'data-aix-into');if(o){o.hidden=false;}}
});
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-aix-ask] button');if(b){var o=target(b.closest('[data-aix-ask]'),'data-aix-into');if(o)o.hidden=false;}
});
document.addEventListener('DOMContentLoaded',function(){
  $$('[data-aix=itemised]').forEach(syncItems);$$('[data-aix=threshold]').forEach(syncThreshold);
});
window.AIX={sync:function(root){$$('[data-aix=itemised]',root).forEach(syncItems);$$('[data-aix=threshold]',root).forEach(syncThreshold);}};
})();
