/* AI interaction pattern library: pattern data + live demos.
   Demo markup and copy are adapted from nextiq-banking/prototype.html (fictional sample data). */
(function(){
'use strict';
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- icons (same paths as the prototype) ---------- */
var P={
 check:'<path d="M20 6L9 17l-5-5"/>',x:'<path d="M18 6L6 18M6 6l12 12"/>',
 lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 alert:'<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',
 shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
 bolt:'<path d="M13 2L3 14h9l-1 8 10-12h-9z" fill="currentColor" stroke="none"/>',
 book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5V21h16"/>',
 up:'<path d="M7 10v11H3V10zM7 10l4-8a3 3 0 0 1 3 3v4h6a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 18.6 21H7"/>',
 down:'<path d="M17 14V3h4v11zM17 14l-4 8a3 3 0 0 1-3-3v-4H4a2 2 0 0 1-2-2.3l1.4-8A2 2 0 0 1 5.4 3H17"/>',
 ext:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>',
 chev:'<path d="M6 9l6 6 6-6"/>',phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
 pen:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 bank:'<path d="M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2 10l10-6 10 6z"/>',
 undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'
};
function I(n,s,w){s=s||14;w=w||2;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(P[n]||'')+'</svg>';}
var BD={suggested:['b','bolt','Suggested'],action:['b','bolt','Action'],verified:['g','shield','Verified'],verify:['o','shield','Verify first'],alert:['r','alert','Urgent'],guard:['b','shield','Guardrail'],intent:['b','bolt','Intent'],blocked:['r','alert','Blocked'],knowledge:['b','book','Knowledge'],rev:['g','undo','Reversible'],perm:['r','lock','Permanent']};
function bd(k){var b=BD[k];return '<span class="bd '+b[0]+'">'+I(b[1],11,2.4)+' '+b[2]+'</span>';}
function head(t){return '<div class="nq-h">NextIQ<time>'+t+'</time></div>';}
function fb(){return '<div class="fb" role="group" aria-label="Rate this suggestion"><button type="button" aria-label="Helpful" aria-pressed="false" data-fb="up">'+I('up',15)+'</button><button type="button" aria-label="Not helpful" aria-pressed="false" data-fb="down">'+I('down',15)+'</button></div>';}
function on(root,evt,sel,fn){root.addEventListener(evt,function(e){var t=e.target.closest(sel);if(t&&root.contains(t))fn(t,e);});}
function clear(root){if(root._t){clearInterval(root._t);clearTimeout(root._t);root._t=null;}}
function focusSel(root,sel){var e=root.querySelector(sel);if(e)e.focus();}

var D={};

/* 01 intent */
D.intent=function(r){
 var S=[['Check balance','What is my current account balance?'],['Transaction history','Can you provide the last 10 transactions?'],['Joint account','Can I add someone to my account?'],['Nominee / beneficiary','Who is the beneficiary on my account?'],['Lost/stolen card','Can you help me report a lost or stolen card?'],['Update contact details','Can I update my contact information?']];
 var HOT=4,pick=null;
 function draw(){
  var msg=pick===null?'NextIQ predicted <b>Lost/stolen card</b> from the IVR path. Nothing is chosen until you pick.':pick===HOT?'You accepted the prediction.':'You chose <b>'+S[pick][0]+'</b>. The IVR guess stays visible and is logged as a miss, not hidden.';
  r.innerHTML='<div class="greet">Hey <b>Cindy</b>! What do you need help with?</div><div class="sugs" role="group" aria-label="Ranked intents">'+S.map(function(s,i){return '<button type="button" class="sug'+(i===HOT?' hot':'')+(pick===i?' picked':'')+'" data-i="'+i+'" aria-pressed="'+(pick===i)+'"><span class="q" aria-hidden="true">?</span><span><b>'+s[0]+(i===HOT?'<span class="from">PREDICTED FROM IVR</span>':'')+'</b><small>'+s[1]+'</small></span></button>';}).join('')+'</div><p class="line status" role="status">'+msg+'</p>';
  if(pick!==null)focusSel(r,'[data-i="'+pick+'"]');
 }
 on(r,'click','[data-i]',function(t){pick=+t.dataset.i;draw();});
 draw();
};

/* 02 context before hello */
D.context=function(r){
 var live=false;
 function draw(){
  r.innerHTML=head('5:02 pm')+'<div class="cm urgent" style="border-color:'+(live?'#C3C9D4':'#1A56DB')+'"><div class="cm-t"><i>'+(live?'Call connected':'Incoming call · customer matched')+'</i>'+bd(live?'verify':'intent')+'</div><ul><li>Caller ID matches <b>Savannah Nguyen</b></li><li>IVR path: Cards › Lost or stolen</li><li>Routed to the priority queue · waited 0:18</li></ul>'+(live?'<div class="listen"><span class="dots" aria-hidden="true"><span></span><span></span><span></span></span> NextIQ is listening for intent</div>':'<div class="btns"><button type="button" class="mb pri" data-go>'+I('phone',14)+' Accept call</button></div>')+'</div><p class="line status" role="status">'+(live?'The agent has read the account before saying a word, so the first sentence is “I can help with your card.”':'The ring is the reading time. Everything above arrived before “hello”.')+'</p>';
  if(live)focusSel(r,'.cm');
 }
 on(r,'click','[data-go]',function(){live=true;draw();});
 draw();
};

/* 03 urgency reordering */
D.urgency=function(r){
 var heard=false;
 function draw(){
  var urgent='<div class="cm urgent'+(heard&&!RM?' new-in':'')+'"><div class="cm-t"><i>Block the card before anything else</i>'+bd('alert')+'</div><p style="font-size:14px">Caller reports a lost card and a declined online charge at 2:31 pm. Verification can run while the card is being protected.</p></div>';
  var verify='<div class="cm"><div class="cm-t"><i>Verify caller before sharing account details</i>'+bd('verify')+'</div>'+(heard?'<p class="line">Queued second. Starts after the card is protected.</p>':'<p class="line">4 factors to check.</p>')+'</div>';
  r.innerHTML=head('5:02 pm')+'<div class="row" style="justify-content:space-between;flex-wrap:wrap"><span class="line"><b>Queue order</b></span>'+(heard?'<button type="button" class="mb quiet sm" data-undo>Reset call</button>':'<button type="button" class="mb sm" data-hear>Caller says “I think my card was stolen”</button>')+'</div><div role="list" aria-label="NextIQ cards in order">'+(heard?urgent+'<div style="height:12px"></div>'+verify:verify)+'</div><p class="line status" role="status">'+(heard?'One card jumped the queue and said why. The agent did not have to re-plan.':'Normal order: verify first.')+'</p>';
  if(heard)focusSel(r,'[data-undo]');
 }
 on(r,'click','[data-hear]',function(){heard=true;draw();});
 on(r,'click','[data-undo]',function(){heard=false;draw();focusSel(r,'[data-hear]');});
 draw();
};

/* 04 named buttons */
D.named=function(r){
 var st='open',log=[];
 function draw(){
  var done=st==='blocked';
  r.innerHTML=head('5:03 pm')+'<div class="cm"><div class="cm-t"><i>Block debit card ••8830</i>'+bd('action')+'</div><dl class="kv"><dt>Last approved</dt><dd>Blue Bottle Coffee · 1:42 pm</dd><dt>After 2 pm</dt><dd class="bad">1 declined · 2:31 pm</dd><dt>Digital wallet card</dt><dd>'+(st==='open'?'Active':'Paused')+'</dd></dl>'+
  (done?'<div class="warn" role="status">Blocked at 5:03 pm. This cannot be undone. A replacement card is the only way back.</div>':
  st==='frozen'?'<div class="ans" role="status">'+I('lock',13)+' Card frozen. Online, in-store and wallet payments paused. <button type="button" class="mb quiet sm" data-undo>Undo freeze</button></div><div class="btns"><button type="button" class="mb pri" data-block>'+I('lock',14)+' Block card now</button></div>':
  '<div class="btn2"><div><button type="button" class="mb" data-freeze>Freeze temporarily</button><span class="cap">Reversible. Undo any time.</span></div><div><button type="button" class="mb pri" data-block>'+I('lock',14)+' Block card now</button><span class="cap">Permanent. Needs a reissue.</span></div></div>')+'</div>'+
  '<div class="log"><b>Activity</b>'+(log.length?log.map(function(l){return '<span>'+l+'</span>';}).join(''):'<span>Nothing has changed on the account yet.</span>')+'</div>';
 }
 on(r,'click','[data-freeze]',function(){st='frozen';log.push('5:03 pm · Card frozen by agent (reversible)');draw();focusSel(r,'[data-undo]');});
 on(r,'click','[data-undo]',function(){st='open';log.push('5:04 pm · Freeze undone by agent');draw();focusSel(r,'[data-freeze]');});
 on(r,'click','[data-block]',function(){st='blocked';log.push('5:04 pm · Card blocked by agent (permanent)');draw();});
 draw();
};

/* 05 confirm after */
D.confirm=function(r){
 var said=false;
 function draw(){
  r.innerHTML=head('4:05 pm')+'<div class="cm"><div class="cm-t"><i>Suggested response</i>'+bd('suggested')+'</div><div class="say'+(said?' struck':'')+'">Your savings account is covered up to $250,000 individually, and up to $500,000 when it is held jointly.</div><div class="btns">'+(said?'<span class="mb mentioned" style="cursor:default">'+I('check',14,2.6)+' Mentioned</span>':'<button type="button" class="mb pri" data-said>'+I('check',14,2.6)+' Mark as said to caller</button>')+'</div></div><div class="log" role="status"><b>Call log</b><span>'+(said?'4:06 pm · Coverage explained to caller (confirmed by agent)':'Nothing logged yet. NextIQ drafted the sentence, the agent has not said it.')+'</span></div>';
  if(said)focusSel(r,'.mentioned');
 }
 on(r,'click','[data-said]',function(){said=true;draw();});
 draw();
};

/* 06 tone dial */
D.tone=function(r){
 var T=[['Professional','Your savings account is covered up to $250,000 individually, and up to $500,000 when held jointly.'],['Empathetic','Good news: your money is well protected. Up to $250,000 on your own, and up to $500,000 if the account is joint.'],['Concise','Covered to $250,000, or $500,000 if joint.']];
 var cur=0;
 function draw(){
  r.innerHTML=head('4:05 pm')+'<div class="cm"><div class="cm-t"><i>Suggested response</i>'+bd('suggested')+'</div><div class="tones" role="tablist" aria-label="Tone">'+T.map(function(t,i){return '<button type="button" role="tab" id="tn'+i+'" aria-selected="'+(i===cur)+'" tabindex="'+(i===cur?0:-1)+'" data-i="'+i+'">'+t[0]+'</button>';}).join('')+'</div><div class="say" role="tabpanel" aria-labelledby="tn'+cur+'" aria-live="polite">'+T[cur][1]+'</div></div><p class="line">Same facts, three registers. The $ figures come from the coverage card above, not from the tone.</p>';
 }
 on(r,'click','[data-i]',function(t){cur=+t.dataset.i;draw();focusSel(r,'#tn'+cur);});
 r.addEventListener('keydown',function(e){if(!e.target.matches('[role=tab]'))return;var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();cur=(cur+d+3)%3;draw();focusSel(r,'#tn'+cur);});
 draw();
};

/* 07 inline guardrail */
D.guardrail=function(r){
 var st='idle';
 function draw(){
  var hot=st==='ssn';
  r.innerHTML=head('4:05 pm')+'<div class="cm"><div class="cm-t"><i>Add joint owner · Savings ••4471</i>'+bd('action')+'</div><div class="chk">'+I('check',12,2.8).replace('<svg','<svg style="color:#12803C"')+' <span>Rosa McKinney · new owner · ID check + e-sign</span></div><div class="guard'+(hot&&!RM?' pulse':'')+(hot?' hot':'')+'" role="'+(hot?'alert':'note')+'">'+I('shield',16)+'<span>'+(hot?'<b>Stop.</b> Do not take the SSN on this call. Send the secure links instead.':'Rosa’s ID is checked through the link. <b>Don’t take her SSN on this call.</b>')+'</span></div>'+(st==='done'?'<div class="mb done" role="status" style="cursor:default">'+I('check',14,2.6)+' Links sent to both owners</div>':st==='branch'?'<div class="mb done" role="status" style="cursor:default">'+I('check',14,2.6)+' Branch visit booked</div>':'<div class="btns"><button type="button" class="mb" style="flex:1" data-branch>Branch visit instead</button><button type="button" class="mb pri" data-links>Send links to both</button></div>')+'</div>'+(st==='done'||st==='branch'?'':'<div class="row"><button type="button" class="mb sm" data-ssn>Simulate: caller starts reading out an SSN</button></div>');
 }
 on(r,'click','[data-ssn]',function(){st='ssn';draw();focusSel(r,'[data-links]');});
 on(r,'click','[data-links]',function(){st='done';draw();});
 on(r,'click','[data-branch]',function(){st='branch';draw();});
 draw();
};

/* 08 confidence + honest empty */
D.confidence=function(r){
 var who='a';
 var A=[['Caller ID matches registered mobile','(316) ••• 0116','ok','ok'],['Voice biometrics','Not enrolled','na','na'],['Date of birth','11/12/1976','ok','ok'],['ZIP code','67202','ok','ok']];
 var B=[['Caller ID matches registered mobile','(415) ••• 5521','ok','ok'],['Voice biometrics','89% match','ok','ok'],['Date of birth','03/17/1995','ok','ok'],['ZIP code','94107','ok','ok']];
 function draw(){
  var rows=who==='a'?A:B;
  r.innerHTML='<div class="seg" role="group" aria-label="Caller"><button type="button" data-w="a" aria-pressed="'+(who==='a')+'">Caller with no voice print</button><button type="button" data-w="b" aria-pressed="'+(who==='b')+'">Enrolled caller</button></div>'+head('4:02 pm')+'<div class="cm"><div class="cm-t"><i>Verify caller before sharing account details</i>'+bd('verify')+'</div>'+rows.map(function(x){return '<div class="chk"><span class="d '+(x[2]==='na'?'na':'')+'" aria-hidden="true">'+(x[2]==='na'?'–':I('check',11,2.8))+'</span><span>'+x[0]+'</span><span class="v '+x[3]+'">'+(x[2]==='na'?'<span class="vh">Not available: </span>':'<span class="vh">Checked: </span>')+x[1]+'</span></div>';}).join('')+'<p class="line">'+I('lock',12)+' '+(who==='a'?'Voice biometrics not enrolled. Offer enrolment at wrap-up.':'Known device. No SIM swap in 30 days.')+'</p><div class="btns"><button type="button" class="mb">Send OTP</button><button type="button" class="mb pri">Mark as verified</button></div></div>';
  focusSel(r,'[data-w="'+who+'"]');
 }
 on(r,'click','[data-w]',function(t){who=t.dataset.w;draw();});
 draw();
};

/* 09 source citation */
D.source=function(r){
 var open=false;
 function draw(){
  r.innerHTML=head('5:03 pm')+'<div class="cm"><div class="cm-t"><i>Block debit card ••8830</i>'+bd('action')+'</div><dl class="kv"><dt>Last approved</dt><dd>Blue Bottle Coffee · 1:42 pm</dd><dt>After 2 pm</dt><dd class="bad">1 declined · 2:31 pm</dd></dl></div><div class="srcl">SOURCE</div><button type="button" class="src" aria-expanded="'+open+'" data-src><span class="lg" aria-hidden="true">jh</span><span><b>Jack Henry &amp; Associates</b><small>Core banking · Card processor</small></span><span aria-hidden="true">'+I('ext',15)+'</span></button>'+(open?'<div class="srcbox" role="region" aria-label="Source record"><b>Card processor · authorisation log</b><br>Card ••8830 · 2026-08-14<br>13:42 APPROVED · Blue Bottle Coffee · $6.40<br>14:31 DECLINED · online · reason: card reported lost<br><small style="color:#5B6275">Read at 5:03 pm. Opens the live record in a new tab in production.</small></div>':'<p class="line">Every figure points at the system it came from. Select the source to check it.</p>');
  if(open)focusSel(r,'[data-src]');
 }
 on(r,'click','[data-src]',function(){open=!open;draw();focusSel(r,'[data-src]');});
 draw();
};

/* 10 disclaimer */
D.disclaimer=function(r){
 var ans=null;
 function draw(){
  r.innerHTML=head('4:06 pm')+'<div class="ask"><input type="text" aria-label="Ask NextIQ" placeholder="Ask NextIQ…" data-q'+(ans?' value="Is a joint account covered up to $500,000?"':'')+'><button type="button" class="mb pri" style="flex:none" data-send>Ask</button></div>'+(ans?'<div class="ans" role="status">Up to <b>$500,000</b> when the account is held jointly, up to $250,000 per individual owner.</div>':'')+'<div class="disc">AI-Generated Content; Please Verify</div>';
 }
 on(r,'click','[data-send]',function(){ans=true;draw();});
 r.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.matches('[data-q]')){ans=true;draw();}});
 draw();
};

/* 11 streaming */
D.streaming=function(r){
 var full='A standard replacement is free for this account. It ships in 3 to 5 working days to the address on file. Express delivery is also available for a $25 fee.'.split(' ');
 var n=0,state='idle';
 function draw(){
  var txt=full.slice(0,n).join(' ');
  r.innerHTML=head('5:04 pm')+'<div class="cm"><div class="cm-t"><i>Suggested response</i>'+bd('suggested')+'</div><div class="say" aria-live="off" aria-busy="'+(state==='run')+'">'+(txt||'<span style="color:#6B7287">Nothing generated yet.</span>')+(state==='run'?'<span class="caret"></span>':'')+'</div><div class="btns">'+(state==='run'?'<button type="button" class="mb" data-stop>Stop</button>':state==='idle'?'<button type="button" class="mb pri" data-go>Draft response</button>':'<button type="button" class="mb" data-go>Regenerate</button>')+'</div><span class="vh" role="status">'+(state==='done'?'Draft complete':state==='stop'?'Draft stopped':'')+'</span>'+(state==='stop'?'<p class="line">Stopped at '+n+' of '+full.length+' words. What is shown is kept.</p>':'')+'</div>';
  if(state==='stop'||state==='done')focusSel(r,'[data-go]');
 }
 function run(){
  clear(r);
  if(RM){n=full.length;state='done';draw();return;}
  n=0;state='run';draw();focusSel(r,'[data-stop]');
  r._t=setInterval(function(){n++;if(n>=full.length){clear(r);state='done';draw();return;}
   var s=r.querySelector('.say');if(s){s.firstChild&&(s.innerHTML=full.slice(0,n).join(' ')+'<span class="caret"></span>');}},70);
 }
 on(r,'click','[data-go]',run);
 on(r,'click','[data-stop]',function(){clear(r);state='stop';draw();});
 draw();
};

/* 12 listening / thinking */
D.thinking=function(r){
 var S=[['Listening for intent','The agent is talking. NextIQ has not interrupted.'],['Reading the account','Checking card status and recent transactions.'],['Drafting a response','Two sentences, in the tone you picked.'],['Ready','Suggestion shown below. Nothing was sent.']];
 var cur=0;
 function draw(){
  r.innerHTML=head('5:03 pm')+'<div class="cm"><div class="listen" role="status">'+(cur<3?'<span class="dots" aria-hidden="true"><span></span><span></span><span></span></span>':I('check',14,2.6))+' <b>'+S[cur][0]+'</b></div><p class="line">'+S[cur][1]+'</p><div class="rungs" aria-hidden="true">'+S.map(function(s,i){return '<span class="'+(i<=cur?'on':'')+'">'+(i+1)+'</span>';}).join('')+'</div></div><div class="btns"><button type="button" class="mb sm" data-next'+(cur>2?' disabled':'')+'>Next state</button><button type="button" class="mb sm" data-play>Play through</button><button type="button" class="mb quiet sm" data-reset>Back to start</button></div>';
 }
 on(r,'click','[data-next]',function(){if(cur<3){cur++;draw();focusSel(r,cur<3?'[data-next]':'[data-reset]');}});
 on(r,'click','[data-reset]',function(){clear(r);cur=0;draw();});
 on(r,'click','[data-play]',function(){clear(r);cur=0;draw();if(RM){cur=3;draw();return;}r._t=setInterval(function(){cur++;draw();if(cur>=3)clear(r);},1300);});
 draw();
};

/* 13 feedback */
D.feedback=function(r){
 var vote=null,tags=[],sent=false;
 var T=['Wrong tone','Factually incorrect','Too long','Missing source'];
 function draw(){
  r.innerHTML=head('4:05 pm')+'<div class="cm"><div class="cm-t"><i>Suggested response</i>'+bd('suggested')+'</div><div class="say">Your savings account is covered up to $250,000 individually, and up to $500,000 when held jointly.</div><div class="fb" role="group" aria-label="Rate this suggestion"><button type="button" aria-label="Helpful" aria-pressed="'+(vote==='up')+'" data-v="up">'+I('up',15)+'</button><button type="button" aria-label="Not helpful" aria-pressed="'+(vote==='down')+'" data-v="down">'+I('down',15)+'</button></div>'+(vote==='down'&&!sent?'<div class="line"><b>What was off?</b> Optional.</div><div class="chips" role="group" aria-label="What was off">'+T.map(function(t){return '<button type="button" class="chip" aria-pressed="'+(tags.indexOf(t)>-1)+'" data-t="'+t+'">'+t+'</button>';}).join('')+'</div><div class="btns"><button type="button" class="mb pri sm" data-send>Send feedback</button><button type="button" class="mb quiet sm" data-skip>Skip</button></div>':'')+'<p class="line" role="status">'+(sent?'Thanks. Logged against this suggestion'+(tags.length?': '+tags.join(', ').toLowerCase():'')+'.':vote==='up'?'Thanks. One tap is enough.':'One tap rates it. A thumbs down asks one optional follow-up.')+'</p></div>';
 }
 on(r,'click','[data-v]',function(t){vote=vote===t.dataset.v?null:t.dataset.v;sent=false;tags=[];draw();focusSel(r,'[data-v="'+t.dataset.v+'"]');});
 on(r,'click','[data-t]',function(t){var i=tags.indexOf(t.dataset.t);i>-1?tags.splice(i,1):tags.push(t.dataset.t);draw();focusSel(r,'[data-t="'+t.dataset.t+'"]');});
 on(r,'click','[data-send],[data-skip]',function(){sent=true;draw();});
 draw();
};

/* 14 mentioned / done */
D.mentioned=function(r){
 var L=['Standard replacement is free for this account','Card arrives in 3 to 5 working days','Fraud watch runs for 7 days'];
 var done=[false,false,false];
 function draw(){
  var n=done.filter(Boolean).length;
  r.innerHTML=head('5:04 pm')+'<div class="cm"><div class="cm-t"><i>Cover before you close</i>'+bd('suggested')+'</div><p class="line" role="status"><b>'+n+' of 3</b> mentioned</p>'+L.map(function(t,i){return '<div class="row" style="justify-content:space-between;gap:10px;border-top:1px solid #DDE1E8;padding-top:8px"><span class="'+(done[i]?'':'')+'" style="'+(done[i]?'color:#6B7287;text-decoration:line-through':'')+'">'+t+'</span>'+(done[i]?'<button type="button" class="mb mentioned sm" aria-pressed="true" data-i="'+i+'" title="Select to undo">'+I('check',13,2.6)+' Mentioned</button>':'<button type="button" class="mb pri sm" style="flex:none" data-i="'+i+'">Mark as said</button>')+'</div>';}).join('')+'<p class="line">Select Mentioned again to undo a mis-click.</p></div>';
 }
 on(r,'click','[data-i]',function(t){var i=+t.dataset.i;done[i]=!done[i];draw();focusSel(r,'[data-i="'+i+'"]');});
 draw();
};

/* 15 wrap-up */
D.wrapup=function(r){
 var edit=false,saved=false;
 var sum='Savannah reported debit card ••8830 lost around 2 pm. Card blocked at 5:03 pm; no approved charges after 1:42 pm. Free standard replacement ordered.';
 var FU=[['Fraud watch on the account · 7 days',true],['Email July and August statements',true],['Offer voice enrolment next call',false]];
 function draw(){
  if(saved){r.innerHTML=head('5:05 pm')+'<div class="cm"><div class="mb done" role="status" style="cursor:default">'+I('check',14,2.6)+' Saved to SR-48213 and closed</div><p class="line">Disposition, sentiment and follow-ups are now fields the next agent can scan in four lines.</p></div><button type="button" class="mb sm" data-again>Reopen summary</button>';return;}
  r.innerHTML=head('5:05 pm')+'<div class="cm"><div class="cm-t"><i>Call summary · ready for CRM</i>'+bd('suggested')+'</div>'+(edit?'<label class="vh" for="sm">Summary</label><div class="say"><textarea id="sm" data-sm>'+sum+'</textarea></div>':'<p style="font-size:14px">'+sum+'</p>')+'<dl class="kv"><dt>Disposition</dt><dd>Card blocked, replacement ordered</dd><dt>Reference</dt><dd>SR-48213</dd><dt>Sentiment</dt><dd><span class="arc" style="justify-content:flex-end"><span>Worried</span><span class="pt"></span><span class="ln" style="flex:none;width:24px"></span><span class="pt e"></span><span>Relieved</span></span></dd><dt>First-call resolution</dt><dd class="ok">Yes</dd></dl><div class="line"><b>Follow-ups</b></div>'+FU.map(function(f,i){return '<div class="item" style="padding:6px 10px"><label><input type="checkbox" data-f="'+i+'"'+(f[1]?' checked':'')+'><span>'+f[0]+'</span></label></div>';}).join('')+'<div class="btns"><button type="button" class="mb" style="flex:1" data-edit>'+(edit?'Done editing':'Edit summary')+'</button><button type="button" class="mb pri" data-save>Save to ticket &amp; close</button></div></div>';
 }
 on(r,'click','[data-edit]',function(){var ta=r.querySelector('[data-sm]');if(ta)sum=ta.value;edit=!edit;draw();focusSel(r,edit?'[data-sm]':'[data-edit]');});
 on(r,'click','[data-save]',function(){var ta=r.querySelector('[data-sm]');if(ta)sum=ta.value;saved=true;draw();});
 on(r,'click','[data-again]',function(){saved=false;draw();});
 r.addEventListener('change',function(e){if(e.target.matches('[data-f]'))FU[+e.target.dataset.f][1]=e.target.checked;});
 draw();
};

/* 16 collapsed / expanded */
D.collapse=function(r){
 var open=false;
 function draw(){
  r.innerHTML='<div class="coll"><button type="button" aria-expanded="'+open+'" aria-controls="ao" data-t><span style="width:32px;height:32px;border-radius:6px;background:#E8F0FD;color:#1A56DB;display:grid;place-items:center">'+I('bank',17)+'</span>Account overview<span class="c" style="transform:rotate('+(open?180:0)+'deg)">'+I('chev',17)+'</span></button>'+(open?'<div class="in" id="ao"><dl class="kv"><dt>Savings ••4471</dt><dd>$312,400.00</dd><dt>Checking ••8830</dt><dd>$4,118.22</dd></dl><div class="tx"><span>Blue Bottle Coffee · 1:42 pm<br><small style="color:#5B6275">Debit</small></span><b>- $6.40</b></div><div class="tx"><span>Online purchase · 2:31 pm<br><small style="color:#C8232F">Declined</small></span><b>- $182.00</b></div></div>':'')+'</div><p class="line">'+(open?'Expanded: the agent asked for it. It stays open until they close it.':'Collapsed to one row. The conversation keeps the room until the agent needs the numbers.')+'</p>';
  focusSel(r,'[data-t]');
 }
 on(r,'click','[data-t]',function(){open=!open;draw();});
 draw();
};

/* 17 autonomy ladder */
D.ladder=function(r){
 var L=['Suggest','Ask permission','Execute with confirmation','Execute and notify','Autonomous within limits'];
 var S=[['Intent prediction',0,'Ranks six intents and tags the IVR’s top guess.','Picks any card. The prediction is one option of six.'],['Identity verification',1,'Runs four factors live, shows a score where one exists.','Send OTP or Mark as verified. Always the agent’s click, even when a factor fails.'],['Policy and coverage lookup',3,'States the figure and names the system it came from.','Opens the source instead of taking NextIQ’s word.'],['Suggested response',0,'Drafts the wording in a chosen tone.','Says it out loud, then marks it as said. Logged only afterwards.'],['Account action',2,'Bundles a multi-step change into one card.','A separate named button per action. Freeze and Block are never one click.'],['Call wrap-up',1,'Drafts disposition, sentiment and follow-ups.','Edit summary sits at equal weight to Save to ticket &amp; close.']];
 var cur=1;
 function draw(){
  var s=S[cur];
  r.innerHTML='<div class="lad" role="group" aria-label="Step">'+S.map(function(x,i){return '<button type="button" aria-pressed="'+(i===cur)+'" data-i="'+i+'"><i>'+i+'</i><span>'+x[0]+'</span></button>';}).join('')+'</div><div class="rungs" role="img" aria-label="Autonomy level '+s[1]+': '+L[s[1]]+'">'+L.map(function(l,i){return '<span class="'+(i===s[1]?'on':'')+'">L'+i+'<br>'+l.split(' ')[0]+'</span>';}).join('')+'</div><div class="two" role="status"><div><b>NextIQ does</b>'+s[2]+'</div><div><b>The agent controls</b>'+s[3]+'</div></div><p class="line">Level '+s[1]+', '+L[s[1]].toLowerCase()+'.</p>';
  focusSel(r,'[data-i="'+cur+'"]');
 }
 on(r,'click','[data-i]',function(t){cur=+t.dataset.i;draw();});
 draw();
};

/* 18 failure state (new) */
D.failure=function(r){
 var sc='verify',res=null;
 var F={
  verify:{t:'Caller not verified',why:'Two of four factors failed (voice match 41%, date of birth mismatch). Policy needs three.',keep:'Intent and call notes are saved. No account details have been shown.',a:[['Send OTP to registered mobile','OTP sent to (316) ••• 0116. Waiting for the caller to read it back.'],['Ask a security question','Question shown to the agent: “Last merchant on your debit card?”'],['Transfer to fraud team','Transferred with the call notes and the two failed factors attached.']]},
  system:{t:'Couldn’t reach core banking',why:'The card processor hasn’t answered in 8 seconds, so balance and card status are unavailable.',keep:'Verification result and notes are kept. Nothing was changed on the account.',a:[['Retry','Retrying. Last attempt 5:03:08 pm.'],['Continue without balance','Continuing. Balance and card status are marked “not checked” in the summary.'],['Tell caller and book callback','Callback booked for 15 minutes. Script shown to the agent.']]}
 };
 function draw(){
  var f=F[sc];
  r.innerHTML='<div class="seg" role="group" aria-label="Scenario"><button type="button" data-s="verify" aria-pressed="'+(sc==='verify')+'">Verification fails</button><button type="button" data-s="system" aria-pressed="'+(sc==='system')+'">System times out</button></div>'+head('5:02 pm')+'<div class="fail"><div class="cm-t"><h4>'+f.t+'</h4>'+bd('blocked')+'</div><dl><div><dt>Why</dt><dd>'+f.why+'</dd></div><div><dt>Kept</dt><dd>'+f.keep+'</dd></div></dl><div class="btns">'+f.a.map(function(a,i){return '<button type="button" class="mb'+(i===0?' pri':'')+'" data-a="'+i+'">'+a[0]+'</button>';}).join('')+'</div>'+(res!==null?'<p class="line status" role="status">'+f.a[res][1]+'</p>':'')+'</div>';
 }
 on(r,'click','[data-s]',function(t){sc=t.dataset.s;res=null;draw();focusSel(r,'[data-s="'+sc+'"]');});
 on(r,'click','[data-a]',function(t){res=+t.dataset.a;draw();focusSel(r,'[data-a="'+res+'"]');});
 draw();
};

/* 19 threshold shown (new) */
D.threshold=function(r){
 var v=89,PASS=85,STEP=60;
 function out(){return v>=PASS?['Counts as a passed factor','g']:v>=STEP?['Step up: ask one more factor','o']:['Does not count. Use the other factors','r'];}
 function draw(){
  var o=out();
  r.innerHTML=head('5:02 pm')+'<div class="cm"><div class="cm-t"><i>Voice biometrics</i><span class="bd '+o[1]+'">'+v+'% match</span></div><div class="bar-t" aria-hidden="true"><div class="z" style="left:0;width:'+STEP+'%;background:#F3B8BC"></div><div class="z" style="left:'+STEP+'%;width:'+(PASS-STEP)+'%;background:#F5CDA6"></div><div class="z" style="left:'+PASS+'%;width:'+(100-PASS)+'%;background:#9BD7AF"></div><div class="pin" style="left:'+v+'%"></div><span class="tick" style="left:'+STEP+'%">'+STEP+'</span><span class="tick" style="left:'+PASS+'%">'+PASS+'</span></div><label class="line" for="rg"><b>Try a score</b></label><input id="rg" type="range" min="0" max="100" value="'+v+'" data-r><p class="ans" role="status"><b>'+v+'%</b>: '+o[0]+'.</p><p class="line">Example policy. “Pass at '+PASS+', step up at '+STEP+'.” Set by Fraud Ops, v3.2.</p></div>';
  var rg=r.querySelector('[data-r]');
  rg.addEventListener('input',function(){v=+rg.value;update();});
  function update(){var o2=out(),c=r.querySelector('.cm');c.querySelector('.bd').className='bd '+o2[1];c.querySelector('.bd').textContent=v+'% match';c.querySelector('.pin').style.left=v+'%';c.querySelector('.ans').innerHTML='<b>'+v+'%</b>: '+o2[0]+'.';}
 }
 draw();
};

/* 20 itemised confirm (new) */
D.itemised=function(r){
 var I4=[['Delivery','Standard, to address on file',0],['Fee','$0.00 (waived by policy)',1],['Statements','Jul and Aug 2026, PDF to email',0],['Dispute','Open claim for the declined 2:31 pm charge',0]];
 var ok=[false,false,false,false],done=false;
 function draw(){
  var n=ok.filter(Boolean).length;
  if(done){r.innerHTML=head('5:04 pm')+'<div class="cm"><div class="mb done" role="status" style="cursor:default">'+I('check',14,2.6)+' 4 items confirmed · SR-48213</div><p class="line">Each item was checked by the agent before it was sent.</p></div><button type="button" class="mb sm" data-again>Reset</button>';return;}
  r.innerHTML=head('5:04 pm')+'<div class="cm"><div class="cm-t"><i>Reissue card + email statements</i>'+bd('action')+'</div><fieldset style="border:0" class="items"><legend class="vh">Items to confirm</legend>'+I4.map(function(x,i){return '<div class="item'+(x[2]?' flag':'')+'"><label><input type="checkbox" data-c="'+i+'"'+(ok[i]?' checked':'')+'><span><b>'+x[0]+'</b>'+(x[2]?' <span class="bd o">Needs your eye</span>':'')+'<small>'+x[1]+'</small></span></label><button type="button" class="mb quiet sm" data-ch="'+i+'">Change</button></div>';}).join('')+'</fieldset><p class="line" role="status">'+n+' of 4 checked</p><div class="btns"><button type="button" class="mb pri" data-go'+(n<4?' disabled aria-disabled="true"':'')+'>'+(n<4?'Confirm '+n+' of 4':'Confirm 4 items')+'</button></div></div>';
 }
 r.addEventListener('change',function(e){if(e.target.matches('[data-c]')){ok[+e.target.dataset.c]=e.target.checked;draw();focusSel(r,'[data-c="'+e.target.dataset.c+'"]');}});
 on(r,'click','[data-ch]',function(t){var i=+t.dataset.ch;ok[i]=false;draw();focusSel(r,'[data-c="'+i+'"]');});
 on(r,'click','[data-go]',function(t){if(!t.disabled){done=true;draw();}});
 on(r,'click','[data-again]',function(){ok=[false,false,false,false];done=false;draw();});
 draw();
};

/* 21 override / edit (new) */
D.override=function(r){
 var AI='Your savings account is covered up to $250,000 individually, and up to $500,000 when held jointly.';
 var txt=AI,why=null,said=false;
 function diff(){var a=AI.split(/\s+/),b=txt.trim().split(/\s+/);var s={};a.forEach(function(w){s[w]=(s[w]||0)+1;});var kept=0;b.forEach(function(w){if(s[w]>0){s[w]--;kept++;}});return Math.max(a.length-kept,b.length-kept);}
 function draw(){
  var ch=txt!==AI;
  r.innerHTML=head('4:05 pm')+'<div class="cm"><div class="cm-t"><i>Suggested response</i>'+bd('suggested')+'</div><div class="say"><label class="vh" for="ed">Draft response, editable</label><textarea id="ed" data-ed'+(said?' readonly':'')+'>'+txt+'</textarea></div><p class="line" role="status">'+(said?'Said by agent. Logged as '+(ch?'edited by agent, '+diff()+' words changed':'unedited NextIQ draft')+'.':ch?'<b>Edited by you</b> · '+diff()+' word'+(diff()===1?'':'s')+' changed. The original is kept.':'NextIQ draft. Edit it in place before you use it.')+'</p>'+(ch&&!said?'<div class="line"><b>Why change it?</b> Optional.</div><div class="chips" role="group" aria-label="Reason">'+['Wrong tone','Customer asked differently','Detail missing'].map(function(t){return '<button type="button" class="chip" aria-pressed="'+(why===t)+'" data-w="'+t+'">'+t+'</button>';}).join('')+'</div>':'')+'<div class="btns">'+(said?'':(ch?'<button type="button" class="mb" data-rev>'+I('undo',13)+' Revert to NextIQ draft</button>':'')+'<button type="button" class="mb pri" data-said>'+I('check',14,2.6)+' Mark as said to caller</button>')+'</div></div>';
  var ta=r.querySelector('[data-ed]');
  ta.addEventListener('input',function(){txt=ta.value;var p=r.querySelector('.line[role=status]');var c=txt!==AI;p.innerHTML=c?'<b>Edited by you</b> · '+diff()+' word'+(diff()===1?'':'s')+' changed. The original is kept.':'NextIQ draft. Edit it in place before you use it.';});
  ta.addEventListener('change',function(){draw();focusSel(r,'[data-ed]');});
 }
 on(r,'click','[data-rev]',function(){txt=AI;why=null;draw();focusSel(r,'[data-ed]');});
 on(r,'click','[data-w]',function(t){why=why===t.dataset.w?null:t.dataset.w;draw();focusSel(r,'[data-w="'+t.dataset.w+'"]');});
 on(r,'click','[data-said]',function(){var ta=r.querySelector('[data-ed]');if(ta)txt=ta.value;said=true;draw();});
 draw();
};

/* ---------- pattern data ---------- */
var G=[
 {id:'understand',n:'Understand',h:'Work out the intent before the first word',d:'What does the person want, and what does the system already know before it speaks.'},
 {id:'act',n:'Act and control',h:'Propose the action, keep the hand on the button',d:'How an action gets proposed, named, confirmed and kept inside the human’s hands.'},
 {id:'trust',n:'Trust and transparency',h:'Show the source and the doubt',d:'How the panel shows what it knows, where it got it, and how sure it is.'},
 {id:'states',n:'States and feedback',h:'Make the waiting and the steering visible',d:'What the AI looks like while it works, and how people steer it afterwards.'},
 {id:'outcome',n:'Outcome and autonomy',h:'Leave a record, and say who was in charge',d:'What the call leaves behind, and who is in charge at each step.'},
 {id:'gaps',n:'Open gaps, designed',h:'What the case study never showed',d:'Four things the original NextIQ prototype never showed. These are new patterns, not extractions.'}
];
var PAT=[
 {g:'understand',id:'intent',t:'Predicted, not decided',layer:'Intent',lv:'L0 Suggest',
  when:'The system can guess why someone is here, but a wrong guess would send the human down the wrong path.',
  rule:'Show the prediction as one highlighted option among several, tag it with where it came from, and never pre-select it.',
  fail:'Anchoring. A pre-selected guess gets rubber-stamped, and the one caller in ten whose intent differs gets the wrong flow.',
  d:'Rank 4 to 6 options with example phrasing. Tag the guess with its source (“Predicted from IVR”).',n:'Hide the alternatives, or make the predicted card the only clickable one.'},
 {g:'understand',id:'context',t:'Context before hello',layer:'Context',lv:'L3 Execute and notify',
  when:'There is a gap between the trigger (incoming call, opened ticket) and the human’s first action.',
  rule:'Use the ring time. Put the three facts that change the first sentence on one card before the person accepts.',
  fail:'The cold open. The agent says “how can I help?”, learns the answer, then goes hunting while the customer waits on hold.',
  d:'Limit it to what changes the opening: who, how they got here, one signal that matters.',n:'Dump the full record. Context that does not change the first move is noise.'},
 {g:'understand',id:'urgency',t:'Urgency reordering',layer:'Planning',lv:'L0 Suggest',
  when:'Something said mid-flow changes which task must come first.',
  rule:'One card jumps to the top, says why in a sentence, and the displaced card says when it will run.',
  fail:'Correct steps in the wrong order. Verification takes two minutes while a stolen card stays live.',
  d:'Mark the jump with the same card shape and an “Urgent” badge. Keep the displaced task visible.',n:'Switch to a new UI for emergencies, or hide the card you pushed down.'},
 {g:'act',id:'named',t:'Named per-action buttons',layer:'Tools and actions',lv:'L2 Execute with confirmation',
  when:'A card offers two or more actions with different consequences.',
  rule:'One button per action, labelled with the verb. Reversible and irreversible actions never share a click, and the caption says which is which.',
  fail:'A generic “Confirm” that freezes when the agent meant to block, or blocks when they meant to freeze.',
  d:'Say what changes (“Block card now”). Caption the consequence. Offer Undo on the reversible one.',n:'Use “OK”, “Submit” or one “Confirm all” for actions with different undo cost.'},
 {g:'act',id:'confirm',t:'Human confirm-after',layer:'Human control',lv:'L1 Ask permission',
  when:'The AI drafts something the human will say, send or do outside the product.',
  rule:'The button records that it happened, not that it will. The log entry is written when the agent presses Mark as said.',
  fail:'A log full of things “said” that never were. In regulated calls that is a false record.',
  d:'Name the button for the past tense of the act. Show an empty log until it is pressed.',n:'Auto-log on display, or on a timer, because the text was on screen.'},
 {g:'act',id:'tone',t:'Tone dial',layer:'Human control',lv:'L1 Ask permission',
  when:'The same facts can be said several ways, and the human knows the person on the line.',
  rule:'Offer a small set of tones as equal tabs. Keep the facts fixed, change only the register.',
  fail:'The model guessing the register and getting it wrong, so the agent rewrites every draft from scratch.',
  d:'Three equal options, arrow-key navigable. Facts come from the card above.',n:'Hide tone behind a prompt box, or let the tone change the numbers.'},
 {g:'act',id:'guardrail',t:'Inline compliance guardrail',layer:'Transparency',lv:'L0 Suggest',
  when:'There is a rule people break at one specific moment.',
  rule:'Put the rule inside the action card, at the point of the mistake, in one sentence. Escalate its look only when the risk becomes live.',
  fail:'Policy sitting in a manual two tabs away. The agent is mid-sentence when the caller starts reading out an SSN.',
  d:'Pair the rule with two equal exits, so the safe route is not the buried one.',n:'Block the action with a modal, or put the rule only in onboarding.'},
 {g:'trust',id:'confidence',t:'Confidence with an honest empty state',layer:'Transparency',lv:'L1 Ask permission',
  when:'Some signals exist for some people and not for others.',
  rule:'Show a real number where one exists. Where none exists, say “Not enrolled” in the same row. Never fake a score or drop the row.',
  fail:'Missing data read as passing data. A hidden row looks identical to a clean row.',
  d:'Keep the same four rows for every caller. Use an icon and a word, not only colour.',n:'Show a green tick for “no data”, or remove the row so the list looks complete.'},
 {g:'trust',id:'source',t:'Source citation',layer:'Transparency',lv:'L3 Execute and notify',
  when:'The panel states a figure the human will repeat to someone else.',
  rule:'Name the system of record next to every number, and let the human open it. Do not ask them to trust the model.',
  fail:'An agent quoting a limit the model made up, with no way to check it in the moment.',
  d:'Show system, subsystem and read time. Make the chip a real control.',n:'Footnote the source in grey 10px text, or cite “internal data”.'},
 {g:'trust',id:'disclaimer',t:'AI-generated disclaimer',layer:'Transparency',lv:'L0 Suggest',
  when:'Any free-text answer the person might repeat or act on.',
  rule:'Keep one plain line under the input on every screen. It does not scroll away and does not need dismissing.',
  fail:'Output that reads as fact because nothing on screen says it is generated.',
  d:'Fixed position, same wording everywhere, readable contrast.',n:'Show it once at onboarding, or animate it away after the first answer.'},
 {g:'states',id:'streaming',t:'Streaming text with Stop',layer:'Planning',lv:'L0 Suggest',
  when:'A draft takes more than about a second to produce.',
  rule:'Show words as they arrive, offer Stop while it runs, and keep what has been written if the person stops it.',
  fail:'A blank wait, then a wall of text the agent cannot interrupt while the customer is still talking.',
  d:'Move focus to Stop on start, and to Regenerate on finish. Render at once under reduced motion.',n:'Disable the page while it streams, or throw away partial output on Stop.'},
 {g:'states',id:'thinking',t:'Listening and thinking states',layer:'Planning',lv:'L3 Execute and notify',
  when:'The system works in the background while a human is busy with something else.',
  rule:'Name each state in the person’s terms (“Listening for intent”, “Reading the account”). “Working…” is not a state.',
  fail:'A spinner that does not say whether NextIQ is hearing the call, stuck, or has nothing to say.',
  d:'One line per state, a status role for screen readers, a static fallback for reduced motion.',n:'Use one generic spinner for every state, or animate when nothing is happening.'},
 {g:'states',id:'feedback',t:'Feedback with critique tags',layer:'Transparency',lv:'L1 Ask permission',
  when:'You want the system to improve from the people who use it every day.',
  rule:'One tap rates it. A thumbs down asks one optional follow-up with named reasons, never a free-text form.',
  fail:'Feedback nobody gives, or a bare thumbs-down that tells the team nothing about what was wrong.',
  d:'Use reasons that map to fixes: Wrong tone, Factually incorrect, Too long, Missing source.',n:'Block the next action until feedback is given.'},
 {g:'states',id:'mentioned',t:'Mentioned and done state',layer:'Outcome',lv:'L1 Ask permission',
  when:'There is a list of things that must be covered before the interaction ends.',
  rule:'Each point moves from a primary button to a quiet “Mentioned” state. The count stays visible, and a mis-click is one tap to undo.',
  fail:'The agent loses track of what has been said and repeats it, or skips a required disclosure.',
  d:'Show “2 of 3 mentioned”. Strike the done lines but keep them readable.',n:'Remove done items so the list looks finished.'},
 {g:'states',id:'collapse',t:'Collapsed and expanded context',layer:'Context',lv:'L3 Execute and notify',
  when:'Reference data is useful sometimes and distracting the rest of the time.',
  rule:'Default to one row. The human opens it, and it stays open until they close it. The AI does not expand it for them.',
  fail:'A panel so full of data that the thing the AI wants the agent to see is lost.',
  d:'Use a real button with aria-expanded and a visible chevron.',n:'Auto-expand on every update, or collapse something the person just opened.'},
 {g:'outcome',id:'wrapup',t:'Structured wrap-up with sentiment arc',layer:'Outcome',lv:'L1 Ask permission',
  when:'A live interaction ends and someone else will read the record.',
  rule:'The summary is a form: disposition, reference, sentiment as an arc, first-call resolution, follow-ups as tasks. Edit has equal weight to Save.',
  fail:'Prose notes written from memory after hanging up, and a record the next agent has to relisten to.',
  d:'Same four fields on every call type, so the next reader scans the same lines.',n:'Make Save the only prominent control, or write the summary as a paragraph.'},
 {g:'outcome',id:'ladder',t:'The autonomy ladder',layer:'Human control',lv:'L0 to L4',
  when:'You are deciding, per step, how much the AI should do on its own.',
  rule:'Place every action on the ladder separately. The higher the consequence, the lower the autonomy. NextIQ does not get braver as the call gets more urgent, it gets more precise.',
  fail:'One autonomy level for the whole product, which is either too timid on lookups or too bold on account changes.',
  d:'Write one row per step: what the AI does, what the human controls.',n:'Describe the product as “human in the loop” without saying which loop.'},
 {g:'gaps',id:'failure',t:'Failure state',layer:'Transparency and recovery',lv:'Escalate',isNew:1,
  when:'A check fails or a system does not answer, which is when the human needs the panel most.',
  rule:'Say what failed, why, what is kept, and offer two to four concrete next moves. The first is the safest.',
  fail:'“Something went wrong”, a stuck spinner, or a happy path that just stops. (Open gap 01.)',
  d:'Keep the same card shape. Give the agent a path that works without NextIQ.',n:'Hide the failure, retry silently forever, or block the call.'},
 {g:'gaps',id:'threshold',t:'Threshold shown',layer:'Transparency',lv:'L1 Ask permission',isNew:1,
  when:'A score decides something and the human is expected to act on it.',
  rule:'Draw the policy next to the number: where the score sits, where the lines are, and what happens on each side.',
  fail:'“89% match” with no rule. The guesswork moves from the agent to whoever set the number. (Open gap 02.)',
  d:'Say who owns the rule and which version it is. Mark example values as examples.',n:'Show a bare percentage, or imply a pass mark that is not shown.'},
 {g:'gaps',id:'itemised',t:'Itemised confirm',layer:'Human control',lv:'L2 Execute with confirmation',isNew:1,
  when:'One button would commit several consequential facts at once.',
  rule:'List each fact with its own check. The commit stays disabled until all are checked, and the odd one out is flagged.',
  fail:'“Confirm all” that bundles delivery, a waived fee, statements and a dispute into one rubber stamp. (Open gap 03.)',
  d:'Show the count on the button (“Confirm 2 of 4”). Flag anything the AI decided.',n:'Pre-tick the boxes, or let the button work with items unchecked.'},
 {g:'gaps',id:'override',t:'Override and edit flow',layer:'Human control',lv:'L1 Ask permission',isNew:1,
  when:'The human disagrees with a prediction or a draft.',
  rule:'Edit in place. Keep the AI original, show what changed, offer a one-tap revert, and ask why only as an optional extra.',
  fail:'A panel that looks controllable but has never shown the moment the human actually overrides it. (Open gap 04.)',
  d:'Log “edited by agent, 4 words changed” so the team can see where drafts miss.',n:'Hide the original, or make the agent fill a form to justify an edit.'}
];

/* ---------- render ---------- */
function esc(s){return s;}
var host=document.getElementById('patterns');
var idx=document.getElementById('index-list');
var num=0,html='',ih='';
G.forEach(function(g){
 var list=PAT.filter(function(p){return p.g===g.id;});
 html+='<div class="group wrap" id="g-'+g.id+'"><p class="kicker">'+g.n+'</p><h2>'+g.h+'</h2><p class="body">'+g.d+'</p></div>';
 ih+='<div><h3>'+g.n+'</h3><ol>';
 list.forEach(function(p){
  num++;p.num=('0'+num).slice(-2);
  ih+='<li><a href="#p-'+p.id+'"><span>'+p.num+'</span>'+p.t+'</a></li>';
  html+='<article class="pat wrap" id="p-'+p.id+'" aria-labelledby="h-'+p.id+'"><div><div class="pat__meta"><span class="pat__num">Pattern '+p.num+'</span><span class="tag">'+p.layer+'</span><span class="tag">'+p.lv+'</span>'+(p.isNew?'<span class="tag new">New</span>':'')+'</div><h3 id="h-'+p.id+'">'+p.t+'</h3><dl><div><dt>When to use</dt><dd>'+p.when+'</dd></div><div><dt>The rule</dt><dd class="rule">'+p.rule+'</dd></div><div><dt>Failure it prevents</dt><dd>'+p.fail+'</dd></div></dl><div class="dd"><div class="do"><b>Do</b>'+p.d+'</div><div class="dont"><b>Don’t</b>'+p.n+'</div></div></div><div class="stage"><div class="stage__bar"><span>Live demo · fictional data</span><button type="button" class="reset" data-reset="'+p.id+'" aria-label="Reset demo: '+p.t+'">Reset</button></div><div class="stage__in"><div class="screen" id="demo-'+p.id+'" aria-label="Demo: '+p.t+'"></div></div></div></article>';
 });
 ih+='</ol></div>';
});
host.innerHTML=html;
if(idx)idx.innerHTML=ih;
PAT.forEach(function(p){D[p.id](document.getElementById('demo-'+p.id));});
document.addEventListener('click',function(e){
 var b=e.target.closest('[data-reset]');if(!b)return;
 var el=document.getElementById('demo-'+b.dataset.reset);
 var clone=el.cloneNode(false);el.parentNode.replaceChild(clone,el);clear(el);
 D[b.dataset.reset](clone);
});
if(location.hash){var hv=document.getElementById(location.hash.slice(1));if(hv)hv.scrollIntoView();}
var cnt=document.getElementById('count');if(cnt)cnt.textContent=PAT.length;
})();
