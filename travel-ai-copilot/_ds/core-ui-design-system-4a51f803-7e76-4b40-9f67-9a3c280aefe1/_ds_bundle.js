/* @ds-bundle: {"format":4,"namespace":"CoreUIDesignSystem_4a51f8","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"ButtonGroupItem","sourcePath":"components/actions/ButtonGroupItem.jsx"},{"name":"Avatar","sourcePath":"components/data/Avatar.jsx"},{"name":"Badge","sourcePath":"components/data/Badge.jsx"},{"name":"ProgressBar","sourcePath":"components/data/ProgressBar.jsx"},{"name":"TableCell","sourcePath":"components/data/TableCell.jsx"},{"name":"Tag","sourcePath":"components/data/Tag.jsx"},{"name":"CheckIndicator","sourcePath":"components/docs/CheckIndicator.jsx"},{"name":"ChecklistItem","sourcePath":"components/docs/ChecklistItem.jsx"},{"name":"ChecklistRow","sourcePath":"components/docs/ChecklistRow.jsx"},{"name":"Alert","sourcePath":"components/feedback/Alert.jsx"},{"name":"EmptyState","sourcePath":"components/feedback/EmptyState.jsx"},{"name":"Modal","sourcePath":"components/feedback/Modal.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Toggle","sourcePath":"components/forms/Toggle.jsx"},{"name":"Icon","sourcePath":"components/icons/Icon.jsx"},{"name":"BreadcrumbItem","sourcePath":"components/navigation/BreadcrumbItem.jsx"},{"name":"MenuItem","sourcePath":"components/navigation/MenuItem.jsx"},{"name":"NavItem","sourcePath":"components/navigation/NavItem.jsx"},{"name":"PaginationItem","sourcePath":"components/navigation/PaginationItem.jsx"},{"name":"TabItem","sourcePath":"components/navigation/TabItem.jsx"},{"name":"Card","sourcePath":"components/surfaces/Card.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"a7a291cdf1e2","components/actions/ButtonGroupItem.jsx":"4624cbac30df","components/data/Avatar.jsx":"47c0be81581e","components/data/Badge.jsx":"dc2d9fa85fa6","components/data/ProgressBar.jsx":"ad952906b1d5","components/data/TableCell.jsx":"da57b4c80984","components/data/Tag.jsx":"e2ea40e776c5","components/docs/CheckIndicator.jsx":"f084a547c0cc","components/docs/ChecklistItem.jsx":"7575168645da","components/docs/ChecklistRow.jsx":"743147b6fa92","components/feedback/Alert.jsx":"a9d78a968032","components/feedback/EmptyState.jsx":"d6f047110ff4","components/feedback/Modal.jsx":"a0e8a2467377","components/feedback/Tooltip.jsx":"45bb2c9bea1d","components/forms/Checkbox.jsx":"fb86206836b4","components/forms/Input.jsx":"2667f1d36725","components/forms/Radio.jsx":"03fa6f587692","components/forms/Select.jsx":"d422a1898bd3","components/forms/Toggle.jsx":"af7a684bd58d","components/icons/Icon.jsx":"94f4715d1f43","components/icons/icon-data.js":"07ea0ded1cfc","components/navigation/BreadcrumbItem.jsx":"dfd38ad1bc2e","components/navigation/MenuItem.jsx":"d2866e37b1c4","components/navigation/NavItem.jsx":"dd61af71f3ec","components/navigation/PaginationItem.jsx":"7f0de320e35b","components/navigation/TabItem.jsx":"9236ed8b3a70","components/surfaces/Card.jsx":"5e0bed0a4de5","ui_kits/workspace/CustomersScreen.jsx":"0e636b73fbda","ui_kits/workspace/DashboardScreen.jsx":"ed16a6ad337a","ui_kits/workspace/SettingsScreen.jsx":"8f897788d996","ui_kits/workspace/Shell.jsx":"05c126a92cfe"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.CoreUIDesignSystem_4a51f8 = window.CoreUIDesignSystem_4a51f8 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/data/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: {
    height: 21,
    padding: '2px 8px',
    dot: 6
  },
  md: {
    height: 28,
    padding: '4px 12px',
    dot: 6
  },
  lg: {
    height: 32,
    padding: '6px 16px',
    dot: 8
  }
};
const COLORS = {
  gray: {
    subtleBg: 'var(--gray-50)',
    subtleBorder: 'var(--gray-300)',
    subtleText: 'var(--text-body-secondary)',
    subtleDot: 'var(--gray-500)',
    solidBg: 'var(--gray-900)'
  },
  brand: {
    subtleBg: 'var(--blue-50)',
    subtleBorder: 'var(--blue-600)',
    subtleText: 'var(--blue-700)',
    subtleDot: 'var(--blue-600)',
    solidBg: 'var(--blue-600)'
  },
  success: {
    subtleBg: 'var(--success-50)',
    subtleBorder: 'var(--success-600)',
    subtleText: 'var(--success-700)',
    subtleDot: 'var(--success-600)',
    solidBg: 'var(--success-600)'
  },
  warning: {
    subtleBg: 'var(--warning-50)',
    subtleBorder: 'var(--warning-600)',
    subtleText: 'var(--warning-700)',
    subtleDot: 'var(--warning-600)',
    solidBg: 'var(--warning-600)'
  },
  error: {
    subtleBg: 'var(--error-50)',
    subtleBorder: 'var(--error-600)',
    subtleText: 'var(--error-700)',
    subtleDot: 'var(--error-600)',
    solidBg: 'var(--error-600)'
  }
};
function Badge({
  label = 'Label',
  size = 'md',
  color = 'gray',
  badgeStyle = 'subtle',
  dot = false,
  style,
  ...rest
}) {
  const s = SIZES[size] || SIZES.md;
  const c = COLORS[color] || COLORS.gray;
  const solid = badgeStyle === 'solid';
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      height: s.height,
      padding: s.padding,
      boxSizing: 'border-box',
      borderRadius: 9999,
      background: solid ? c.solidBg : c.subtleBg,
      boxShadow: solid ? 'none' : 'inset 0 0 0 1px ' + c.subtleBorder,
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 12,
      lineHeight: '100%',
      color: solid ? 'var(--base-white)' : c.subtleText,
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: s.dot,
      height: s.dot,
      borderRadius: '50%',
      background: solid ? 'var(--base-white)' : c.subtleDot,
      flexShrink: 0
    }
  }), label);
}
Object.assign(__ds_scope, { Badge, __ds_default_components_data_Badge_ms4592: Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Badge.jsx", error: String((e && e.message) || e) }); }

// components/data/ProgressBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const FILLS = {
  brand: 'var(--surface-action-primary-default)',
  success: 'var(--surface-success)',
  warning: 'var(--surface-warning)',
  error: 'var(--surface-error)'
};
function ProgressBar({
  value = 50,
  color = 'brand',
  showValue = true,
  style,
  ...rest
}) {
  const pct = Math.max(0, Math.min(100, value));
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      width: 320,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      flexGrow: 1,
      height: 8,
      borderRadius: 9999,
      overflow: 'hidden',
      background: 'var(--surface-neutral-quaternary-default)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: pct + '%',
      height: '100%',
      borderRadius: 9999,
      background: FILLS[color] || FILLS.brand,
      transition: 'width 200ms ease'
    }
  })), showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      flexShrink: 0,
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 12,
      lineHeight: '100%',
      color: 'var(--text-body-secondary)'
    }
  }, pct, "%"));
}
Object.assign(__ds_scope, { ProgressBar, __ds_default_components_data_ProgressBar_1iaejjh: ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ARROW = 6;
function Tooltip({
  theme = 'dark',
  arrow = 'top',
  title = 'Keyboard shortcuts',
  body = 'Press ⌘K to open the command menu from anywhere.',
  style,
  ...rest
}) {
  const dark = theme === 'dark';
  const bg = dark ? 'var(--surface-neutral-inverse)' : 'var(--surface-primary)';
  const pos = {
    top: {
      left: '50%',
      top: -ARROW,
      marginLeft: -ARROW,
      borderWidth: '0 ' + ARROW + 'px ' + ARROW + 'px',
      borderColor: 'transparent transparent ' + (dark ? 'rgb(16,24,40)' : '#fff')
    },
    bottom: {
      left: '50%',
      bottom: -ARROW,
      marginLeft: -ARROW,
      borderWidth: ARROW + 'px ' + ARROW + 'px 0',
      borderColor: (dark ? 'rgb(16,24,40)' : '#fff') + ' transparent transparent'
    },
    left: {
      top: '50%',
      left: -ARROW,
      marginTop: -ARROW,
      borderWidth: ARROW + 'px ' + ARROW + 'px ' + ARROW + 'px 0',
      borderColor: 'transparent ' + (dark ? 'rgb(16,24,40)' : '#fff') + ' transparent transparent'
    },
    right: {
      top: '50%',
      right: -ARROW,
      marginTop: -ARROW,
      borderWidth: ARROW + 'px 0 ' + ARROW + 'px ' + ARROW + 'px',
      borderColor: 'transparent transparent transparent ' + (dark ? 'rgb(16,24,40)' : '#fff')
    }
  }[arrow];
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      alignItems: 'flex-start',
      width: 260,
      padding: 12,
      boxSizing: 'border-box',
      borderRadius: 8,
      background: bg,
      boxShadow: dark ? 'var(--shadow-lg)' : 'inset 0 0 0 1px var(--border-secondary), var(--shadow-lg)',
      ...style
    }
  }, rest), pos && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      width: 0,
      height: 0,
      borderStyle: 'solid',
      ...pos
    }
  }), title && /*#__PURE__*/React.createElement("span", {
    style: {
      alignSelf: 'stretch',
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 12,
      lineHeight: '100%',
      color: dark ? 'var(--base-white)' : 'var(--text-body-primary)'
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      alignSelf: 'stretch',
      opacity: dark ? 0.75 : 1,
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 12,
      lineHeight: 1.5,
      color: dark ? 'var(--base-white)' : 'var(--text-neutral-tertiary)'
    }
  }, body));
}
Object.assign(__ds_scope, { Tooltip, __ds_default_components_feedback_Tooltip_1lex2m1: Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZE = {
  sm: 16,
  md: 20
};
const DOT = {
  sm: 6,
  md: 8
};
function Radio({
  label = 'Monthly billing',
  supporting,
  size = 'md',
  selected = false,
  state = 'default',
  onChange,
  style,
  ...rest
}) {
  const box = SIZE[size] || SIZE.md;
  const disabled = state === 'disabled';
  const fill = disabled ? 'var(--surface-neutral-tertiary-default)' : selected ? 'var(--surface-action-primary-default)' : 'var(--surface-primary)';
  const ring = disabled ? 'var(--border-disabled)' : selected ? 'var(--border-action-primary-solid)' : 'var(--border-primary)';
  return /*#__PURE__*/React.createElement("label", _extends({
    onClick: () => !disabled && onChange && onChange(true),
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 8,
      alignItems: 'flex-start',
      cursor: disabled ? 'not-allowed' : 'pointer',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      width: box,
      height: box,
      borderRadius: '50%',
      background: fill,
      boxShadow: 'inset 0 0 0 1px ' + ring
    }
  }, selected && /*#__PURE__*/React.createElement("span", {
    style: {
      width: DOT[size] || DOT.md,
      height: DOT[size] || DOT.md,
      borderRadius: '50%',
      background: disabled ? 'var(--icon-disabled)' : 'var(--base-white)'
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      alignItems: 'flex-start'
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 12,
      lineHeight: '100%',
      color: disabled ? 'var(--text-disabled)' : 'var(--input-text-label)'
    }
  }, label), supporting && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 12,
      lineHeight: '100%',
      color: 'var(--text-neutral-tertiary)'
    }
  }, supporting)));
}
Object.assign(__ds_scope, { Radio, __ds_default_components_forms_Radio_jyiy9r: Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Toggle.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TRACK = {
  sm: {
    w: 36,
    h: 20,
    knob: 16
  },
  md: {
    w: 44,
    h: 24,
    knob: 20
  }
};
function Toggle({
  label = 'Email notifications',
  supporting,
  size = 'md',
  checked = false,
  state = 'default',
  onChange,
  style,
  ...rest
}) {
  const t = TRACK[size] || TRACK.md;
  const disabled = state === 'disabled';
  const track = disabled ? 'var(--surface-disabled)' : checked ? state === 'hover' ? 'var(--surface-action-primary-hover)' : 'var(--surface-action-primary-default)' : state === 'hover' ? 'var(--surface-neutral-quaternary-default)' : 'var(--surface-neutral-tertiary-default)';
  return /*#__PURE__*/React.createElement("label", _extends({
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 12,
      alignItems: 'flex-start',
      cursor: disabled ? 'not-allowed' : 'pointer',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      flexShrink: 0,
      justifyContent: checked ? 'flex-end' : 'flex-start',
      width: t.w,
      height: t.h,
      padding: '0 2px',
      boxSizing: 'border-box',
      borderRadius: 9999,
      background: track,
      overflow: 'hidden',
      transition: 'background 120ms ease'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: t.knob,
      height: t.knob,
      borderRadius: '50%',
      background: disabled ? 'var(--surface-primary)' : 'var(--base-white)',
      boxShadow: 'var(--shadow-xs)'
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      alignItems: 'flex-start'
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 12,
      lineHeight: '100%',
      color: disabled ? 'var(--text-disabled)' : 'var(--input-text-label)'
    }
  }, label), supporting && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 12,
      lineHeight: '100%',
      color: 'var(--text-neutral-tertiary)'
    }
  }, supporting)));
}
Object.assign(__ds_scope, { Toggle, __ds_default_components_forms_Toggle_kxwno2: Toggle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Toggle.jsx", error: String((e && e.message) || e) }); }

// components/icons/icon-data.js
try { (() => {
// Generated by fig_materialize (moduleFormat: 'icon-data') — 16 icon(s)
// as { viewBox, body } SVG-markup entries. Render via the sibling Icon.jsx
// (<Icon name="IconAlertTriangle" />), or consume the path data directly.
let __ds_default_components_icons_icon_data_12stud1;
try {
  __ds_default_components_icons_icon_data_12stud1 = {
    "IconAlertTriangle": {
      viewBox: "0 0 16 16",
      body: "<path d=\"M 6.5 0 L 7.146 -0.382 C 7.011 -0.61 6.765 -0.75 6.5 -0.75 C 6.235 -0.75 5.989 -0.61 5.854 -0.382 L 6.5 0 Z M 13 11 L 13 11.75 C 13.269 11.75 13.518 11.606 13.651 11.372 C 13.785 11.138 13.783 10.85 13.646 10.618 L 13 11 Z M 0 11 L -0.646 10.618 C -0.783 10.85 -0.785 11.138 -0.651 11.372 C -0.518 11.606 -0.269 11.75 0 11.75 L 0 11 Z M 6.5 0 L 5.854 0.382 L 12.354 11.382 L 13 11 L 13.646 10.618 L 7.146 -0.382 L 6.5 0 Z M 13 11 L 13 10.25 L 0 10.25 L 0 11 L 0 11.75 L 13 11.75 L 13 11 Z M 0 11 L 0.646 11.382 L 7.146 0.382 L 6.5 0 L 5.854 -0.382 L -0.646 10.618 L 0 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.500 2.500)\"/><path d=\"M 0.75 0 C 0.75 -0.414 0.414 -0.75 0 -0.75 C -0.414 -0.75 -0.75 -0.414 -0.75 0 L 0 0 L 0.75 0 Z M -0.75 3.2 C -0.75 3.614 -0.414 3.95 0 3.95 C 0.414 3.95 0.75 3.614 0.75 3.2 L 0 3.2 L -0.75 3.2 Z M 0.75 5 C 0.75 4.586 0.414 4.25 0 4.25 C -0.414 4.25 -0.75 4.586 -0.75 5 L 0 5 L 0.75 5 Z M -0.75 5.1 C -0.75 5.514 -0.414 5.85 0 5.85 C 0.414 5.85 0.75 5.514 0.75 5.1 L 0 5.1 L -0.75 5.1 Z M 0 0 L -0.75 0 L -0.75 3.2 L 0 3.2 L 0.75 3.2 L 0.75 0 L 0 0 Z M 0 5 L -0.75 5 L -0.75 5.1 L 0 5.1 L 0.75 5.1 L 0.75 5 L 0 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.500 2.500) matrix(1 0 0 1 6.500 4)\"/>"
    },
    "IconArrowLeft": {
      viewBox: "0 0 16 16",
      body: "<path d=\"M 10 4.75 C 10.414 4.75 10.75 4.414 10.75 4 C 10.75 3.586 10.414 3.25 10 3.25 L 10 4 L 10 4.75 Z M 0 4 L -0.53 3.47 C -0.823 3.763 -0.823 4.237 -0.53 4.53 L 0 4 Z M 4.53 0.53 C 4.823 0.237 4.823 -0.237 4.53 -0.53 C 4.237 -0.823 3.763 -0.823 3.47 -0.53 L 4 0 L 4.53 0.53 Z M 3.47 8.53 C 3.763 8.823 4.237 8.823 4.53 8.53 C 4.823 8.237 4.823 7.763 4.53 7.47 L 4 8 L 3.47 8.53 Z M 10 4 L 10 3.25 L 0 3.25 L 0 4 L 0 4.75 L 10 4.75 L 10 4 Z M 4 0 L 3.47 -0.53 L -0.53 3.47 L 0 4 L 0.53 4.53 L 4.53 0.53 L 4 0 Z M 0 4 L -0.53 4.53 L 3.47 8.53 L 4 8 L 4.53 7.47 L 0.53 3.47 L 0 4 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 4)\"/>"
    },
    "IconArrowRight": {
      viewBox: "0 0 16 16",
      body: "<path d=\"M 0 3.25 C -0.414 3.25 -0.75 3.586 -0.75 4 C -0.75 4.414 -0.414 4.75 0 4.75 L 0 4 L 0 3.25 Z M 10 4 L 10.53 4.53 C 10.823 4.237 10.823 3.763 10.53 3.47 L 10 4 Z M 6.53 -0.53 C 6.237 -0.823 5.763 -0.823 5.47 -0.53 C 5.177 -0.237 5.177 0.237 5.47 0.53 L 6 0 L 6.53 -0.53 Z M 5.47 7.47 C 5.177 7.763 5.177 8.237 5.47 8.53 C 5.763 8.823 6.237 8.823 6.53 8.53 L 6 8 L 5.47 7.47 Z M 0 4 L 0 4.75 L 10 4.75 L 10 4 L 10 3.25 L 0 3.25 L 0 4 Z M 6 0 L 5.47 0.53 L 9.47 4.53 L 10 4 L 10.53 3.47 L 6.53 -0.53 L 6 0 Z M 10 4 L 9.47 3.47 L 5.47 7.47 L 6 8 L 6.53 8.53 L 10.53 4.53 L 10 4 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 4)\"/>"
    },
    "IconCheck": {
      viewBox: "0 0 16 16",
      body: "<path d=\"M 9.53 0.53 C 9.823 0.237 9.823 -0.237 9.53 -0.53 C 9.237 -0.823 8.763 -0.823 8.47 -0.53 L 9 0 L 9.53 0.53 Z M 3 6 L 2.47 6.53 C 2.763 6.823 3.237 6.823 3.53 6.53 L 3 6 Z M 0.53 2.47 C 0.237 2.177 -0.237 2.177 -0.53 2.47 C -0.823 2.763 -0.823 3.237 -0.53 3.53 L 0 3 L 0.53 2.47 Z M 9 0 L 8.47 -0.53 L 2.47 5.47 L 3 6 L 3.53 6.53 L 9.53 0.53 L 9 0 Z M 3 6 L 3.53 5.47 L 0.53 2.47 L 0 3 L -0.53 3.53 L 2.47 6.53 L 3 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 5)\"/>"
    },
    "IconChevronDown": {
      viewBox: "0 0 16 16",
      body: "<path d=\"M 0.53 -0.53 C 0.237 -0.823 -0.237 -0.823 -0.53 -0.53 C -0.823 -0.237 -0.823 0.237 -0.53 0.53 L 0 0 L 0.53 -0.53 Z M 4 4 L 3.47 4.53 C 3.763 4.823 4.237 4.823 4.53 4.53 L 4 4 Z M 8.53 0.53 C 8.823 0.237 8.823 -0.237 8.53 -0.53 C 8.237 -0.823 7.763 -0.823 7.47 -0.53 L 8 0 L 8.53 0.53 Z M 0 0 L -0.53 0.53 L 3.47 4.53 L 4 4 L 4.53 3.47 L 0.53 -0.53 L 0 0 Z M 4 4 L 4.53 4.53 L 8.53 0.53 L 8 0 L 7.47 -0.53 L 3.47 3.47 L 4 4 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 6)\"/>"
    },
    "IconChevronLeft": {
      viewBox: "0 0 16 16",
      body: "<path d=\"M 4.53 0.53 C 4.823 0.237 4.823 -0.237 4.53 -0.53 C 4.237 -0.823 3.763 -0.823 3.47 -0.53 L 4 0 L 4.53 0.53 Z M 0 4 L -0.53 3.47 C -0.823 3.763 -0.823 4.237 -0.53 4.53 L 0 4 Z M 3.47 8.53 C 3.763 8.823 4.237 8.823 4.53 8.53 C 4.823 8.237 4.823 7.763 4.53 7.47 L 4 8 L 3.47 8.53 Z M 4 0 L 3.47 -0.53 L -0.53 3.47 L 0 4 L 0.53 4.53 L 4.53 0.53 L 4 0 Z M 0 4 L -0.53 4.53 L 3.47 8.53 L 4 8 L 4.53 7.47 L 0.53 3.47 L 0 4 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 6 4)\"/>"
    },
    "IconChevronRight": {
      viewBox: "0 0 16 16",
      body: "<path d=\"M 0.53 -0.53 C 0.237 -0.823 -0.237 -0.823 -0.53 -0.53 C -0.823 -0.237 -0.823 0.237 -0.53 0.53 L 0 0 L 0.53 -0.53 Z M 4 4 L 4.53 4.53 C 4.823 4.237 4.823 3.763 4.53 3.47 L 4 4 Z M -0.53 7.47 C -0.823 7.763 -0.823 8.237 -0.53 8.53 C -0.237 8.823 0.237 8.823 0.53 8.53 L 0 8 L -0.53 7.47 Z M 0 0 L -0.53 0.53 L 3.47 4.53 L 4 4 L 4.53 3.47 L 0.53 -0.53 L 0 0 Z M 4 4 L 3.47 3.47 L -0.53 7.47 L 0 8 L 0.53 8.53 L 4.53 4.53 L 4 4 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 6 4)\"/>"
    },
    "IconClose": {
      viewBox: "0 0 16 16",
      body: "<path d=\"M 8.53 0.53 C 8.823 0.237 8.823 -0.237 8.53 -0.53 C 8.237 -0.823 7.763 -0.823 7.47 -0.53 L 8 0 L 8.53 0.53 Z M -0.53 7.47 C -0.823 7.763 -0.823 8.237 -0.53 8.53 C -0.237 8.823 0.237 8.823 0.53 8.53 L 0 8 L -0.53 7.47 Z M 0.53 -0.53 C 0.237 -0.823 -0.237 -0.823 -0.53 -0.53 C -0.823 -0.237 -0.823 0.237 -0.53 0.53 L 0 0 L 0.53 -0.53 Z M 7.47 8.53 C 7.763 8.823 8.237 8.823 8.53 8.53 C 8.823 8.237 8.823 7.763 8.53 7.47 L 8 8 L 7.47 8.53 Z M 8 0 L 7.47 -0.53 L -0.53 7.47 L 0 8 L 0.53 8.53 L 8.53 0.53 L 8 0 Z M 0 0 L -0.53 0.53 L 7.47 8.53 L 8 8 L 8.53 7.47 L 0.53 -0.53 L 0 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 4)\"/>"
    },
    "IconDownload": {
      viewBox: "0 0 16 16",
      body: "<path d=\"M 6.25 0 C 6.25 -0.414 5.914 -0.75 5.5 -0.75 C 5.086 -0.75 4.75 -0.414 4.75 0 L 5.5 0 L 6.25 0 Z M 4.75 8 C 4.75 8.414 5.086 8.75 5.5 8.75 C 5.914 8.75 6.25 8.414 6.25 8 L 5.5 8 L 4.75 8 Z M 2.53 4.47 C 2.237 4.177 1.763 4.177 1.47 4.47 C 1.177 4.763 1.177 5.237 1.47 5.53 L 2 5 L 2.53 4.47 Z M 5.5 8.5 L 4.97 9.03 C 5.263 9.323 5.737 9.323 6.03 9.03 L 5.5 8.5 Z M 9.53 5.53 C 9.823 5.237 9.823 4.763 9.53 4.47 C 9.237 4.177 8.763 4.177 8.47 4.47 L 9 5 L 9.53 5.53 Z M 0 10.25 C -0.414 10.25 -0.75 10.586 -0.75 11 C -0.75 11.414 -0.414 11.75 0 11.75 L 0 11 L 0 10.25 Z M 11 11.75 C 11.414 11.75 11.75 11.414 11.75 11 C 11.75 10.586 11.414 10.25 11 10.25 L 11 11 L 11 11.75 Z M 5.5 0 L 4.75 0 L 4.75 8 L 5.5 8 L 6.25 8 L 6.25 0 L 5.5 0 Z M 2 5 L 1.47 5.53 L 4.97 9.03 L 5.5 8.5 L 6.03 7.97 L 2.53 4.47 L 2 5 Z M 5.5 8.5 L 6.03 9.03 L 9.53 5.53 L 9 5 L 8.47 4.47 L 4.97 7.97 L 5.5 8.5 Z M 0 11 L 0 11.75 L 11 11.75 L 11 11 L 11 10.25 L 0 10.25 L 0 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.500 2.500)\"/>"
    },
    "IconInfo": {
      viewBox: "0 0 16 16",
      body: "<path d=\"M 12 6 L 11.25 6 C 11.25 8.899 8.899 11.25 6 11.25 L 6 12 L 6 12.75 C 9.728 12.75 12.75 9.728 12.75 6 L 12 6 Z M 6 12 L 6 11.25 C 3.101 11.25 0.75 8.899 0.75 6 L 0 6 L -0.75 6 C -0.75 9.728 2.272 12.75 6 12.75 L 6 12 Z M 0 6 L 0.75 6 C 0.75 3.101 3.101 0.75 6 0.75 L 6 0 L 6 -0.75 C 2.272 -0.75 -0.75 2.272 -0.75 6 L 0 6 Z M 6 0 L 6 0.75 C 8.899 0.75 11.25 3.101 11.25 6 L 12 6 L 12.75 6 C 12.75 2.272 9.728 -0.75 6 -0.75 L 6 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 0.75 2.1 C 0.75 1.686 0.414 1.35 0 1.35 C -0.414 1.35 -0.75 1.686 -0.75 2.1 L 0 2.1 L 0.75 2.1 Z M -0.75 6.1 C -0.75 6.514 -0.414 6.85 0 6.85 C 0.414 6.85 0.75 6.514 0.75 6.1 L 0 6.1 L -0.75 6.1 Z M 0.75 0 C 0.75 -0.414 0.414 -0.75 0 -0.75 C -0.414 -0.75 -0.75 -0.414 -0.75 0 L 0 0 L 0.75 0 Z M -0.75 0.1 C -0.75 0.514 -0.414 0.85 0 0.85 C 0.414 0.85 0.75 0.514 0.75 0.1 L 0 0.1 L -0.75 0.1 Z M 0 2.1 L -0.75 2.1 L -0.75 6.1 L 0 6.1 L 0.75 6.1 L 0.75 2.1 L 0 2.1 Z M 0 0 L -0.75 0 L -0.75 0.1 L 0 0.1 L 0.75 0.1 L 0.75 0 L 0 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2) matrix(1 0 0 1 6 3.100)\"/>"
    },
    "IconMoreHorizontal": {
      viewBox: "0 0 16 16",
      body: "<path d=\"M 2 1 L 1.25 1 C 1.25 1.138 1.138 1.25 1 1.25 L 1 2 L 1 2.75 C 1.966 2.75 2.75 1.966 2.75 1 L 2 1 Z M 1 2 L 1 1.25 C 0.862 1.25 0.75 1.138 0.75 1 L 0 1 L -0.75 1 C -0.75 1.966 0.034 2.75 1 2.75 L 1 2 Z M 0 1 L 0.75 1 C 0.75 0.862 0.862 0.75 1 0.75 L 1 0 L 1 -0.75 C 0.034 -0.75 -0.75 0.034 -0.75 1 L 0 1 Z M 1 0 L 1 0.75 C 1.138 0.75 1.25 0.862 1.25 1 L 2 1 L 2.75 1 C 2.75 0.034 1.966 -0.75 1 -0.75 L 1 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.500 7)\"/><path d=\"M 2 1 L 1.25 1 C 1.25 1.138 1.138 1.25 1 1.25 L 1 2 L 1 2.75 C 1.966 2.75 2.75 1.966 2.75 1 L 2 1 Z M 1 2 L 1 1.25 C 0.862 1.25 0.75 1.138 0.75 1 L 0 1 L -0.75 1 C -0.75 1.966 0.034 2.75 1 2.75 L 1 2 Z M 0 1 L 0.75 1 C 0.75 0.862 0.862 0.75 1 0.75 L 1 0 L 1 -0.75 C 0.034 -0.75 -0.75 0.034 -0.75 1 L 0 1 Z M 1 0 L 1 0.75 C 1.138 0.75 1.25 0.862 1.25 1 L 2 1 L 2.75 1 C 2.75 0.034 1.966 -0.75 1 -0.75 L 1 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.500 7) matrix(1 0 0 1 4.500 0)\"/><path d=\"M 2 1 L 1.25 1 C 1.25 1.138 1.138 1.25 1 1.25 L 1 2 L 1 2.75 C 1.966 2.75 2.75 1.966 2.75 1 L 2 1 Z M 1 2 L 1 1.25 C 0.862 1.25 0.75 1.138 0.75 1 L 0 1 L -0.75 1 C -0.75 1.966 0.034 2.75 1 2.75 L 1 2 Z M 0 1 L 0.75 1 C 0.75 0.862 0.862 0.75 1 0.75 L 1 0 L 1 -0.75 C 0.034 -0.75 -0.75 0.034 -0.75 1 L 0 1 Z M 1 0 L 1 0.75 C 1.138 0.75 1.25 0.862 1.25 1 L 2 1 L 2.75 1 C 2.75 0.034 1.966 -0.75 1 -0.75 L 1 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.500 7) matrix(1 0 0 1 9 0)\"/>"
    },
    "IconPlus": {
      viewBox: "0 0 16 16",
      body: "<path d=\"M 5.75 0 C 5.75 -0.414 5.414 -0.75 5 -0.75 C 4.586 -0.75 4.25 -0.414 4.25 0 L 5 0 L 5.75 0 Z M 4.25 10 C 4.25 10.414 4.586 10.75 5 10.75 C 5.414 10.75 5.75 10.414 5.75 10 L 5 10 L 4.25 10 Z M 0 4.25 C -0.414 4.25 -0.75 4.586 -0.75 5 C -0.75 5.414 -0.414 5.75 0 5.75 L 0 5 L 0 4.25 Z M 10 5.75 C 10.414 5.75 10.75 5.414 10.75 5 C 10.75 4.586 10.414 4.25 10 4.25 L 10 5 L 10 5.75 Z M 5 0 L 4.25 0 L 4.25 10 L 5 10 L 5.75 10 L 5.75 0 L 5 0 Z M 0 5 L 0 5.75 L 10 5.75 L 10 5 L 10 4.25 L 0 4.25 L 0 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 3)\"/>"
    },
    "IconSearch": {
      viewBox: "0 0 16 16",
      body: "<path d=\"M 8.6 4.3 L 7.85 4.3 C 7.85 6.261 6.261 7.85 4.3 7.85 L 4.3 8.6 L 4.3 9.35 C 7.089 9.35 9.35 7.089 9.35 4.3 L 8.6 4.3 Z M 4.3 8.6 L 4.3 7.85 C 2.339 7.85 0.75 6.261 0.75 4.3 L 0 4.3 L -0.75 4.3 C -0.75 7.089 1.511 9.35 4.3 9.35 L 4.3 8.6 Z M 0 4.3 L 0.75 4.3 C 0.75 2.339 2.339 0.75 4.3 0.75 L 4.3 0 L 4.3 -0.75 C 1.511 -0.75 -0.75 1.511 -0.75 4.3 L 0 4.3 Z M 4.3 0 L 4.3 0.75 C 6.261 0.75 7.85 2.339 7.85 4.3 L 8.6 4.3 L 9.35 4.3 C 9.35 1.511 7.089 -0.75 4.3 -0.75 L 4.3 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 3)\"/><path d=\"M 2.07 3.13 C 2.363 3.423 2.837 3.423 3.13 3.13 C 3.423 2.837 3.423 2.363 3.13 2.07 L 2.6 2.6 L 2.07 3.13 Z M 0.53 -0.53 C 0.237 -0.823 -0.237 -0.823 -0.53 -0.53 C -0.823 -0.237 -0.823 0.237 -0.53 0.53 L 0 0 L 0.53 -0.53 Z M 2.6 2.6 L 3.13 2.07 L 0.53 -0.53 L 0 0 L -0.53 0.53 L 2.07 3.13 L 2.6 2.6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 3) matrix(1 0 0 1 7.400 7.400)\"/>"
    },
    "IconSettings": {
      viewBox: "0 0 16 16",
      body: "<path d=\"M 4.2 2.1 L 3.5 2.1 C 3.5 2.873 2.873 3.5 2.1 3.5 L 2.1 4.2 L 2.1 4.9 C 3.646 4.9 4.9 3.646 4.9 2.1 L 4.2 2.1 Z M 2.1 4.2 L 2.1 3.5 C 1.327 3.5 0.7 2.873 0.7 2.1 L 0 2.1 L -0.7 2.1 C -0.7 3.646 0.554 4.9 2.1 4.9 L 2.1 4.2 Z M 0 2.1 L 0.7 2.1 C 0.7 1.327 1.327 0.7 2.1 0.7 L 2.1 0 L 2.1 -0.7 C 0.554 -0.7 -0.7 0.554 -0.7 2.1 L 0 2.1 Z M 2.1 0 L 2.1 0.7 C 2.873 0.7 3.5 1.327 3.5 2.1 L 4.2 2.1 L 4.9 2.1 C 4.9 0.554 3.646 -0.7 2.1 -0.7 L 2.1 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.825 0.825) matrix(1 0 0 1 5.075 5.075)\"/><path d=\"M 11.875 9.075 L 12.515 9.358 C 12.632 9.094 12.575 8.785 12.37 8.58 L 11.875 9.075 Z M 12.085 10.235 L 11.585 10.725 L 11.59 10.73 L 12.085 10.235 Z M 12.125 10.275 L 11.63 10.77 L 11.63 10.77 L 12.125 10.275 Z M 12.498 11.175 L 13.198 11.175 L 12.498 11.175 Z M 11.225 12.448 L 11.225 11.748 L 11.225 12.448 Z M 10.325 12.075 L 10.82 11.58 L 10.82 11.58 L 10.325 12.075 Z M 10.285 12.035 L 10.78 11.54 L 10.775 11.535 L 10.285 12.035 Z M 9.125 11.825 L 9.398 12.47 L 9.408 12.465 L 9.125 11.825 Z M 8.485 12.785 L 7.785 12.781 L 7.785 12.785 L 8.485 12.785 Z M 8.485 12.895 L 9.185 12.895 L 8.485 12.895 Z M 7.21 14.17 L 7.21 14.87 L 7.21 14.17 Z M 5.935 12.835 L 6.635 12.835 C 6.635 12.829 6.635 12.823 6.635 12.817 L 5.935 12.835 Z M 5.245 11.875 L 4.962 12.515 C 4.976 12.521 4.99 12.527 5.005 12.533 L 5.245 11.875 Z M 4.085 12.085 L 3.595 11.585 L 3.59 11.59 L 4.085 12.085 Z M 1.872 11.225 L 1.172 11.225 L 1.872 11.225 Z M 2.285 10.285 L 2.78 10.78 L 2.785 10.775 L 2.285 10.285 Z M 2.495 9.125 L 1.85 9.398 L 1.855 9.408 L 2.495 9.125 Z M 1.535 8.485 L 1.539 7.785 L 1.535 7.785 L 1.535 8.485 Z M 1.275 8.485 L 1.275 9.185 L 1.275 8.485 Z M 1.275 5.935 L 1.275 5.235 L 1.275 5.935 Z M 1.335 5.935 L 1.335 6.635 C 1.341 6.635 1.347 6.635 1.353 6.635 L 1.335 5.935 Z M 2.295 5.245 L 1.655 4.962 C 1.649 4.976 1.643 4.99 1.637 5.005 L 2.295 5.245 Z M 2.085 4.085 L 2.585 3.595 L 2.58 3.59 L 2.085 4.085 Z M 2.045 4.045 L 1.55 4.54 L 1.55 4.54 L 2.045 4.045 Z M 3.885 2.285 L 3.39 2.78 L 3.395 2.785 L 3.885 2.285 Z M 5.045 2.495 L 5.045 1.795 C 4.947 1.795 4.851 1.815 4.762 1.855 L 5.045 2.495 Z M 5.095 2.495 L 5.095 3.195 C 5.189 3.195 5.282 3.176 5.368 3.139 L 5.095 2.495 Z M 5.735 1.535 L 6.435 1.539 L 6.435 1.535 L 5.735 1.535 Z M 5.735 1.275 L 6.435 1.275 L 5.735 1.275 Z M 7.01 0 L 7.01 -0.7 L 7.01 0 Z M 8.285 1.275 L 7.585 1.275 L 8.285 1.275 Z M 8.285 1.335 L 7.585 1.335 L 7.585 1.339 L 8.285 1.335 Z M 8.925 2.295 L 9.209 1.655 L 9.198 1.651 L 8.925 2.295 Z M 10.085 2.085 L 10.575 2.585 L 10.58 2.58 L 10.085 2.085 Z M 10.125 2.045 L 9.63 1.55 L 9.63 1.55 L 10.125 2.045 Z M 11.025 1.672 L 11.025 0.972 L 11.025 1.672 Z M 12.298 2.945 L 11.598 2.945 L 12.298 2.945 Z M 11.885 3.885 L 11.39 3.39 L 11.385 3.395 L 11.885 3.885 Z M 11.675 5.045 L 12.375 5.045 C 12.375 4.947 12.355 4.851 12.315 4.762 L 11.675 5.045 Z M 11.675 5.095 L 10.975 5.095 C 10.975 5.189 10.994 5.282 11.031 5.368 L 11.675 5.095 Z M 12.635 5.735 L 12.631 6.435 L 12.635 6.435 L 12.635 5.735 Z M 12.745 5.735 L 12.745 6.435 L 12.745 5.735 Z M 14.02 7.01 L 14.72 7.01 L 14.02 7.01 Z M 12.745 8.285 L 12.745 8.985 L 12.745 8.285 Z M 12.685 8.285 L 12.685 7.585 L 12.681 7.585 L 12.685 8.285 Z M 11.725 8.925 L 11.081 8.652 C 10.969 8.914 11.028 9.218 11.23 9.42 L 11.725 8.925 Z M 11.875 9.075 L 11.235 8.792 C 11.093 9.112 11.051 9.467 11.113 9.812 L 11.802 9.687 L 12.491 9.563 C 12.478 9.494 12.487 9.423 12.515 9.358 L 11.875 9.075 Z M 11.802 9.687 L 11.113 9.812 C 11.175 10.157 11.34 10.475 11.585 10.725 L 12.085 10.235 L 12.585 9.745 C 12.536 9.695 12.503 9.631 12.491 9.563 L 11.802 9.687 Z M 12.085 10.235 L 11.59 10.73 L 11.63 10.77 L 12.125 10.275 L 12.62 9.78 L 12.58 9.74 L 12.085 10.235 Z M 12.125 10.275 L 11.63 10.77 C 11.683 10.823 11.725 10.886 11.754 10.956 L 12.401 10.688 L 13.048 10.42 C 12.948 10.181 12.803 9.963 12.62 9.78 L 12.125 10.275 Z M 12.401 10.688 L 11.754 10.956 C 11.783 11.025 11.798 11.1 11.798 11.175 L 12.498 11.175 L 13.198 11.175 C 13.198 10.916 13.147 10.659 13.048 10.42 L 12.401 10.688 Z M 12.498 11.175 L 11.798 11.175 C 11.798 11.25 11.783 11.325 11.754 11.394 L 12.401 11.662 L 13.048 11.93 C 13.147 11.691 13.198 11.434 13.198 11.175 L 12.498 11.175 Z M 12.401 11.662 L 11.754 11.394 C 11.725 11.464 11.683 11.527 11.63 11.58 L 12.125 12.075 L 12.62 12.57 C 12.803 12.387 12.948 12.169 13.048 11.93 L 12.401 11.662 Z M 12.125 12.075 L 11.63 11.58 C 11.577 11.633 11.514 11.675 11.444 11.704 L 11.712 12.351 L 11.98 12.998 C 12.219 12.898 12.437 12.753 12.62 12.57 L 12.125 12.075 Z M 11.712 12.351 L 11.444 11.704 C 11.375 11.733 11.3 11.748 11.225 11.748 L 11.225 12.448 L 11.225 13.148 C 11.484 13.148 11.741 13.097 11.98 12.998 L 11.712 12.351 Z M 11.225 12.448 L 11.225 11.748 C 11.15 11.748 11.075 11.733 11.006 11.704 L 10.738 12.351 L 10.47 12.998 C 10.709 13.097 10.966 13.148 11.225 13.148 L 11.225 12.448 Z M 10.738 12.351 L 11.006 11.704 C 10.936 11.675 10.873 11.633 10.82 11.58 L 10.325 12.075 L 9.83 12.57 C 10.013 12.753 10.231 12.898 10.47 12.998 L 10.738 12.351 Z M 10.325 12.075 L 10.82 11.58 L 10.78 11.54 L 10.285 12.035 L 9.79 12.53 L 9.83 12.57 L 10.325 12.075 Z M 10.285 12.035 L 10.775 11.535 C 10.525 11.29 10.207 11.125 9.862 11.063 L 9.737 11.752 L 9.613 12.441 C 9.681 12.453 9.745 12.486 9.795 12.535 L 10.285 12.035 Z M 9.737 11.752 L 9.862 11.063 C 9.517 11.001 9.162 11.043 8.842 11.185 L 9.125 11.825 L 9.408 12.465 C 9.473 12.437 9.544 12.428 9.613 12.441 L 9.737 11.752 Z M 9.125 11.825 L 8.852 11.181 C 8.537 11.314 8.268 11.537 8.079 11.821 L 8.661 12.209 L 9.244 12.598 C 9.282 12.541 9.335 12.496 9.398 12.469 L 9.125 11.825 Z M 8.661 12.209 L 8.079 11.821 C 7.889 12.105 7.787 12.439 7.785 12.781 L 8.485 12.785 L 9.185 12.789 C 9.185 12.721 9.206 12.654 9.244 12.598 L 8.661 12.209 Z M 8.485 12.785 L 7.785 12.785 L 7.785 12.895 L 8.485 12.895 L 9.185 12.895 L 9.185 12.785 L 8.485 12.785 Z M 8.485 12.895 L 7.785 12.895 C 7.785 13.047 7.724 13.194 7.617 13.302 L 8.112 13.797 L 8.607 14.292 C 8.977 13.921 9.185 13.419 9.185 12.895 L 8.485 12.895 Z M 8.112 13.797 L 7.617 13.302 C 7.509 13.409 7.362 13.47 7.21 13.47 L 7.21 14.17 L 7.21 14.87 C 7.734 14.87 8.236 14.662 8.607 14.292 L 8.112 13.797 Z M 7.21 14.17 L 7.21 13.47 C 7.058 13.47 6.911 13.409 6.803 13.302 L 6.308 13.797 L 5.813 14.292 C 6.184 14.662 6.686 14.87 7.21 14.87 L 7.21 14.17 Z M 6.308 13.797 L 6.803 13.302 C 6.696 13.194 6.635 13.047 6.635 12.895 L 5.935 12.895 L 5.235 12.895 C 5.235 13.419 5.443 13.921 5.813 14.292 L 6.308 13.797 Z M 5.935 12.895 L 6.635 12.895 L 6.635 12.835 L 5.935 12.835 L 5.235 12.835 L 5.235 12.895 L 5.935 12.895 Z M 5.935 12.835 L 6.635 12.817 C 6.626 12.466 6.511 12.125 6.306 11.84 L 5.738 12.249 L 5.17 12.657 C 5.211 12.714 5.233 12.782 5.235 12.853 L 5.935 12.835 Z M 5.738 12.249 L 6.306 11.84 C 6.101 11.555 5.815 11.338 5.485 11.217 L 5.245 11.875 L 5.005 12.533 C 5.071 12.557 5.129 12.6 5.17 12.657 L 5.738 12.249 Z M 5.245 11.875 L 5.528 11.235 C 5.208 11.093 4.853 11.051 4.508 11.113 L 4.633 11.802 L 4.757 12.491 C 4.826 12.478 4.897 12.487 4.962 12.515 L 5.245 11.875 Z M 4.633 11.802 L 4.508 11.113 C 4.163 11.175 3.845 11.34 3.595 11.585 L 4.085 12.085 L 4.575 12.585 C 4.625 12.536 4.689 12.503 4.757 12.491 L 4.633 11.802 Z M 4.085 12.085 L 3.59 11.59 L 3.55 11.63 L 4.045 12.125 L 4.54 12.62 L 4.58 12.58 L 4.085 12.085 Z M 4.045 12.125 L 3.55 11.63 C 3.443 11.737 3.297 11.798 3.145 11.798 L 3.145 12.498 L 3.145 13.198 C 3.668 13.198 4.17 12.99 4.54 12.62 L 4.045 12.125 Z M 3.145 12.498 L 3.145 11.798 C 2.993 11.798 2.847 11.737 2.74 11.63 L 2.245 12.125 L 1.75 12.62 C 2.12 12.99 2.622 13.198 3.145 13.198 L 3.145 12.498 Z M 2.245 12.125 L 2.74 11.63 C 2.633 11.523 2.572 11.377 2.572 11.225 L 1.872 11.225 L 1.172 11.225 C 1.172 11.748 1.38 12.25 1.75 12.62 L 2.245 12.125 Z M 1.872 11.225 L 2.572 11.225 C 2.572 11.073 2.633 10.927 2.74 10.82 L 2.245 10.325 L 1.75 9.83 C 1.38 10.2 1.172 10.702 1.172 11.225 L 1.872 11.225 Z M 2.245 10.325 L 2.74 10.82 L 2.78 10.78 L 2.285 10.285 L 1.79 9.79 L 1.75 9.83 L 2.245 10.325 Z M 2.285 10.285 L 2.785 10.775 C 3.03 10.525 3.195 10.207 3.257 9.862 L 2.568 9.737 L 1.879 9.613 C 1.867 9.681 1.834 9.745 1.785 9.795 L 2.285 10.285 Z M 2.568 9.737 L 3.257 9.862 C 3.319 9.517 3.277 9.162 3.135 8.842 L 2.495 9.125 L 1.855 9.408 C 1.883 9.473 1.892 9.544 1.879 9.613 L 2.568 9.737 Z M 2.495 9.125 L 3.139 8.852 C 3.006 8.537 2.783 8.268 2.499 8.079 L 2.111 8.661 L 1.722 9.244 C 1.779 9.282 1.824 9.335 1.851 9.398 L 2.495 9.125 Z M 2.111 8.661 L 2.499 8.079 C 2.215 7.889 1.881 7.787 1.539 7.785 L 1.535 8.485 L 1.531 9.185 C 1.599 9.185 1.666 9.206 1.722 9.244 L 2.111 8.661 Z M 1.535 8.485 L 1.535 7.785 L 1.275 7.785 L 1.275 8.485 L 1.275 9.185 L 1.535 9.185 L 1.535 8.485 Z M 1.275 8.485 L 1.275 7.785 C 1.123 7.785 0.976 7.724 0.868 7.617 L 0.373 8.112 L -0.122 8.607 C 0.249 8.977 0.751 9.185 1.275 9.185 L 1.275 8.485 Z M 0.373 8.112 L 0.868 7.617 C 0.761 7.509 0.7 7.362 0.7 7.21 L 0 7.21 L -0.7 7.21 C -0.7 7.734 -0.492 8.236 -0.122 8.607 L 0.373 8.112 Z M 0 7.21 L 0.7 7.21 C 0.7 7.058 0.761 6.911 0.868 6.803 L 0.373 6.308 L -0.122 5.813 C -0.492 6.184 -0.7 6.686 -0.7 7.21 L 0 7.21 Z M 0.373 6.308 L 0.868 6.803 C 0.976 6.696 1.123 6.635 1.275 6.635 L 1.275 5.935 L 1.275 5.235 C 0.751 5.235 0.249 5.443 -0.122 5.813 L 0.373 6.308 Z M 1.275 5.935 L 1.275 6.635 L 1.335 6.635 L 1.335 5.935 L 1.335 5.235 L 1.275 5.235 L 1.275 5.935 Z M 1.335 5.935 L 1.353 6.635 C 1.704 6.626 2.045 6.511 2.33 6.306 L 1.921 5.738 L 1.513 5.17 C 1.456 5.211 1.388 5.233 1.317 5.235 L 1.335 5.935 Z M 1.921 5.738 L 2.33 6.306 C 2.615 6.101 2.832 5.815 2.953 5.485 L 2.295 5.245 L 1.637 5.005 C 1.613 5.071 1.57 5.129 1.513 5.17 L 1.921 5.738 Z M 2.295 5.245 L 2.935 5.528 C 3.077 5.208 3.119 4.853 3.057 4.508 L 2.368 4.633 L 1.679 4.757 C 1.692 4.826 1.683 4.897 1.655 4.962 L 2.295 5.245 Z M 2.368 4.633 L 3.057 4.508 C 2.995 4.163 2.83 3.845 2.585 3.595 L 2.085 4.085 L 1.585 4.575 C 1.634 4.625 1.667 4.689 1.679 4.757 L 2.368 4.633 Z M 2.085 4.085 L 2.58 3.59 L 2.54 3.55 L 2.045 4.045 L 1.55 4.54 L 1.59 4.58 L 2.085 4.085 Z M 2.045 4.045 L 2.54 3.55 C 2.487 3.497 2.445 3.434 2.416 3.364 L 1.769 3.632 L 1.122 3.9 C 1.222 4.139 1.367 4.357 1.55 4.54 L 2.045 4.045 Z M 1.769 3.632 L 2.416 3.364 C 2.387 3.295 2.372 3.22 2.372 3.145 L 1.672 3.145 L 0.972 3.145 C 0.972 3.404 1.023 3.661 1.122 3.9 L 1.769 3.632 Z M 1.672 3.145 L 2.372 3.145 C 2.372 3.07 2.387 2.995 2.416 2.926 L 1.769 2.658 L 1.122 2.39 C 1.023 2.629 0.972 2.886 0.972 3.145 L 1.672 3.145 Z M 1.769 2.658 L 2.416 2.926 C 2.445 2.856 2.487 2.793 2.54 2.74 L 2.045 2.245 L 1.55 1.75 C 1.367 1.933 1.222 2.151 1.122 2.39 L 1.769 2.658 Z M 2.045 2.245 L 2.54 2.74 C 2.593 2.687 2.656 2.645 2.726 2.616 L 2.458 1.969 L 2.19 1.322 C 1.951 1.422 1.733 1.567 1.55 1.75 L 2.045 2.245 Z M 2.458 1.969 L 2.726 2.616 C 2.795 2.587 2.87 2.572 2.945 2.572 L 2.945 1.872 L 2.945 1.172 C 2.686 1.172 2.429 1.223 2.19 1.322 L 2.458 1.969 Z M 2.945 1.872 L 2.945 2.572 C 3.02 2.572 3.095 2.587 3.164 2.616 L 3.432 1.969 L 3.7 1.322 C 3.461 1.223 3.204 1.172 2.945 1.172 L 2.945 1.872 Z M 3.432 1.969 L 3.164 2.616 C 3.234 2.645 3.297 2.687 3.35 2.74 L 3.845 2.245 L 4.34 1.75 C 4.157 1.567 3.939 1.422 3.7 1.322 L 3.432 1.969 Z M 3.845 2.245 L 3.35 2.74 L 3.39 2.78 L 3.885 2.285 L 4.38 1.79 L 4.34 1.75 L 3.845 2.245 Z M 3.885 2.285 L 3.395 2.785 C 3.645 3.03 3.963 3.195 4.308 3.257 L 4.433 2.568 L 4.557 1.879 C 4.489 1.867 4.425 1.834 4.375 1.785 L 3.885 2.285 Z M 4.433 2.568 L 4.308 3.257 C 4.653 3.319 5.008 3.277 5.328 3.135 L 5.045 2.495 L 4.762 1.855 C 4.697 1.883 4.626 1.892 4.557 1.879 L 4.433 2.568 Z M 5.045 2.495 L 5.045 3.195 L 5.095 3.195 L 5.095 2.495 L 5.095 1.795 L 5.045 1.795 L 5.045 2.495 Z M 5.095 2.495 L 5.368 3.139 C 5.683 3.006 5.952 2.783 6.141 2.499 L 5.559 2.111 L 4.976 1.722 C 4.938 1.779 4.885 1.824 4.822 1.851 L 5.095 2.495 Z M 5.559 2.111 L 6.141 2.499 C 6.331 2.215 6.433 1.881 6.435 1.539 L 5.735 1.535 L 5.035 1.531 C 5.035 1.599 5.014 1.666 4.976 1.722 L 5.559 2.111 Z M 5.735 1.535 L 6.435 1.535 L 6.435 1.275 L 5.735 1.275 L 5.035 1.275 L 5.035 1.535 L 5.735 1.535 Z M 5.735 1.275 L 6.435 1.275 C 6.435 1.123 6.496 0.976 6.603 0.868 L 6.108 0.373 L 5.613 -0.122 C 5.243 0.249 5.035 0.751 5.035 1.275 L 5.735 1.275 Z M 6.108 0.373 L 6.603 0.868 C 6.711 0.761 6.858 0.7 7.01 0.7 L 7.01 0 L 7.01 -0.7 C 6.486 -0.7 5.984 -0.492 5.613 -0.122 L 6.108 0.373 Z M 7.01 0 L 7.01 0.7 C 7.162 0.7 7.309 0.761 7.417 0.868 L 7.912 0.373 L 8.407 -0.122 C 8.036 -0.492 7.534 -0.7 7.01 -0.7 L 7.01 0 Z M 7.912 0.373 L 7.417 0.868 C 7.524 0.976 7.585 1.123 7.585 1.275 L 8.285 1.275 L 8.985 1.275 C 8.985 0.751 8.777 0.249 8.407 -0.122 L 7.912 0.373 Z M 8.285 1.275 L 7.585 1.275 L 7.585 1.335 L 8.285 1.335 L 8.985 1.335 L 8.985 1.275 L 8.285 1.275 Z M 8.285 1.335 L 7.585 1.339 C 7.587 1.681 7.689 2.015 7.879 2.299 L 8.461 1.911 L 9.044 1.522 C 9.006 1.466 8.985 1.399 8.985 1.331 L 8.285 1.335 Z M 8.461 1.911 L 7.879 2.299 C 8.068 2.583 8.337 2.806 8.652 2.939 L 8.925 2.295 L 9.198 1.651 C 9.135 1.624 9.082 1.579 9.044 1.522 L 8.461 1.911 Z M 8.925 2.295 L 8.642 2.935 C 8.962 3.077 9.317 3.119 9.662 3.057 L 9.537 2.368 L 9.413 1.679 C 9.344 1.692 9.273 1.683 9.208 1.655 L 8.925 2.295 Z M 9.537 2.368 L 9.662 3.057 C 10.007 2.995 10.325 2.83 10.575 2.585 L 10.085 2.085 L 9.595 1.585 C 9.545 1.634 9.481 1.667 9.413 1.679 L 9.537 2.368 Z M 10.085 2.085 L 10.58 2.58 L 10.62 2.54 L 10.125 2.045 L 9.63 1.55 L 9.59 1.59 L 10.085 2.085 Z M 10.125 2.045 L 10.62 2.54 C 10.727 2.433 10.873 2.372 11.025 2.372 L 11.025 1.672 L 11.025 0.972 C 10.502 0.972 10 1.18 9.63 1.55 L 10.125 2.045 Z M 11.025 1.672 L 11.025 2.372 C 11.177 2.372 11.323 2.433 11.43 2.54 L 11.925 2.045 L 12.42 1.55 C 12.05 1.18 11.548 0.972 11.025 0.972 L 11.025 1.672 Z M 11.925 2.045 L 11.43 2.54 C 11.537 2.647 11.598 2.793 11.598 2.945 L 12.298 2.945 L 12.998 2.945 C 12.998 2.422 12.79 1.92 12.42 1.55 L 11.925 2.045 Z M 12.298 2.945 L 11.598 2.945 C 11.598 3.097 11.537 3.243 11.43 3.35 L 11.925 3.845 L 12.42 4.34 C 12.79 3.97 12.998 3.468 12.998 2.945 L 12.298 2.945 Z M 11.925 3.845 L 11.43 3.35 L 11.39 3.39 L 11.885 3.885 L 12.38 4.38 L 12.42 4.34 L 11.925 3.845 Z M 11.885 3.885 L 11.385 3.395 C 11.14 3.645 10.975 3.963 10.913 4.308 L 11.602 4.433 L 12.291 4.557 C 12.303 4.489 12.336 4.425 12.385 4.375 L 11.885 3.885 Z M 11.602 4.433 L 10.913 4.308 C 10.851 4.653 10.893 5.008 11.035 5.328 L 11.675 5.045 L 12.315 4.762 C 12.287 4.697 12.278 4.626 12.291 4.557 L 11.602 4.433 Z M 11.675 5.045 L 10.975 5.045 L 10.975 5.095 L 11.675 5.095 L 12.375 5.095 L 12.375 5.045 L 11.675 5.045 Z M 11.675 5.095 L 11.031 5.368 C 11.164 5.683 11.387 5.952 11.671 6.141 L 12.059 5.559 L 12.448 4.976 C 12.391 4.938 12.346 4.885 12.319 4.822 L 11.675 5.095 Z M 12.059 5.559 L 11.671 6.141 C 11.955 6.331 12.289 6.433 12.631 6.435 L 12.635 5.735 L 12.639 5.035 C 12.571 5.035 12.504 5.014 12.448 4.976 L 12.059 5.559 Z M 12.635 5.735 L 12.635 6.435 L 12.745 6.435 L 12.745 5.735 L 12.745 5.035 L 12.635 5.035 L 12.635 5.735 Z M 12.745 5.735 L 12.745 6.435 C 12.898 6.435 13.044 6.496 13.152 6.603 L 13.647 6.108 L 14.142 5.613 C 13.771 5.243 13.269 5.035 12.745 5.035 L 12.745 5.735 Z M 13.647 6.108 L 13.152 6.603 C 13.259 6.711 13.32 6.858 13.32 7.01 L 14.02 7.01 L 14.72 7.01 C 14.72 6.486 14.512 5.984 14.142 5.613 L 13.647 6.108 Z M 14.02 7.01 L 13.32 7.01 C 13.32 7.162 13.259 7.309 13.152 7.417 L 13.647 7.912 L 14.142 8.407 C 14.512 8.036 14.72 7.534 14.72 7.01 L 14.02 7.01 Z M 13.647 7.912 L 13.152 7.417 C 13.044 7.524 12.898 7.585 12.745 7.585 L 12.745 8.285 L 12.745 8.985 C 13.269 8.985 13.771 8.777 14.142 8.407 L 13.647 7.912 Z M 12.745 8.285 L 12.745 7.585 L 12.685 7.585 L 12.685 8.285 L 12.685 8.985 L 12.745 8.985 L 12.745 8.285 Z M 12.685 8.285 L 12.681 7.585 C 12.339 7.587 12.005 7.689 11.721 7.879 L 12.109 8.461 L 12.498 9.044 C 12.554 9.006 12.621 8.985 12.689 8.985 L 12.685 8.285 Z M 12.109 8.461 L 11.721 7.879 C 11.437 8.068 11.214 8.337 11.081 8.652 L 11.725 8.925 L 12.369 9.198 C 12.396 9.135 12.441 9.082 12.498 9.044 L 12.109 8.461 Z M 11.725 8.925 L 11.23 9.42 L 11.38 9.57 L 11.875 9.075 L 12.37 8.58 L 12.22 8.43 L 11.725 8.925 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.825 0.825)\"/>"
    },
    "IconTrash": {
      viewBox: "0 0 16 16",
      body: "<path d=\"M 0 0.75 C -0.414 0.75 -0.75 1.086 -0.75 1.5 C -0.75 1.914 -0.414 2.25 0 2.25 L 0 1.5 L 0 0.75 Z M 10 2.25 C 10.414 2.25 10.75 1.914 10.75 1.5 C 10.75 1.086 10.414 0.75 10 0.75 L 10 1.5 L 10 2.25 Z M 2.75 1.5 C 2.75 1.914 3.086 2.25 3.5 2.25 C 3.914 2.25 4.25 1.914 4.25 1.5 L 3.5 1.5 L 2.75 1.5 Z M 3.5 0 L 3.5 -0.75 C 3.086 -0.75 2.75 -0.414 2.75 0 L 3.5 0 Z M 6.5 0 L 7.25 0 C 7.25 -0.414 6.914 -0.75 6.5 -0.75 L 6.5 0 Z M 5.75 1.5 C 5.75 1.914 6.086 2.25 6.5 2.25 C 6.914 2.25 7.25 1.914 7.25 1.5 L 6.5 1.5 L 5.75 1.5 Z M 2.748 1.444 C 2.717 1.031 2.357 0.721 1.944 0.752 C 1.531 0.783 1.221 1.143 1.252 1.556 L 2 1.5 L 2.748 1.444 Z M 2.6 9.5 L 1.852 9.556 C 1.881 9.947 2.208 10.25 2.6 10.25 L 2.6 9.5 Z M 7.4 9.5 L 7.4 10.25 C 7.792 10.25 8.119 9.947 8.148 9.556 L 7.4 9.5 Z M 8.748 1.556 C 8.779 1.143 8.469 0.783 8.056 0.752 C 7.643 0.721 7.283 1.031 7.252 1.444 L 8 1.5 L 8.748 1.556 Z M 0 1.5 L 0 2.25 L 10 2.25 L 10 1.5 L 10 0.75 L 0 0.75 L 0 1.5 Z M 3.5 1.5 L 4.25 1.5 L 4.25 0 L 3.5 0 L 2.75 0 L 2.75 1.5 L 3.5 1.5 Z M 3.5 0 L 3.5 0.75 L 6.5 0.75 L 6.5 0 L 6.5 -0.75 L 3.5 -0.75 L 3.5 0 Z M 6.5 0 L 5.75 0 L 5.75 1.5 L 6.5 1.5 L 7.25 1.5 L 7.25 0 L 6.5 0 Z M 2 1.5 L 1.252 1.556 L 1.852 9.556 L 2.6 9.5 L 3.348 9.444 L 2.748 1.444 L 2 1.5 Z M 2.6 9.5 L 2.6 10.25 L 7.4 10.25 L 7.4 9.5 L 7.4 8.75 L 2.6 8.75 L 2.6 9.5 Z M 7.4 9.5 L 8.148 9.556 L 8.748 1.556 L 8 1.5 L 7.252 1.444 L 6.652 9.444 L 7.4 9.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 3.500)\"/>"
    },
    "IconUser": {
      viewBox: "0 0 16 16",
      body: "<path d=\"M 5.2 2.6 L 4.45 2.6 C 4.45 3.622 3.622 4.45 2.6 4.45 L 2.6 5.2 L 2.6 5.95 C 4.45 5.95 5.95 4.45 5.95 2.6 L 5.2 2.6 Z M 2.6 5.2 L 2.6 4.45 C 1.578 4.45 0.75 3.622 0.75 2.6 L 0 2.6 L -0.75 2.6 C -0.75 4.45 0.75 5.95 2.6 5.95 L 2.6 5.2 Z M 0 2.6 L 0.75 2.6 C 0.75 1.578 1.578 0.75 2.6 0.75 L 2.6 0 L 2.6 -0.75 C 0.75 -0.75 -0.75 0.75 -0.75 2.6 L 0 2.6 Z M 2.6 0 L 2.6 0.75 C 3.622 0.75 4.45 1.578 4.45 2.6 L 5.2 2.6 L 5.95 2.6 C 5.95 0.75 4.45 -0.75 2.6 -0.75 L 2.6 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 2.900) matrix(1 0 0 1 2.400 0)\"/><path d=\"M -0.75 4 C -0.75 4.414 -0.414 4.75 0 4.75 C 0.414 4.75 0.75 4.414 0.75 4 L 0 4 L -0.75 4 Z M 9.25 4 C 9.25 4.414 9.586 4.75 10 4.75 C 10.414 4.75 10.75 4.414 10.75 4 L 10 4 L 9.25 4 Z M 0 4 L 0.75 4 C 0.75 2.996 1.181 2.211 1.905 1.659 C 2.647 1.092 3.725 0.75 5 0.75 L 5 0 L 5 -0.75 C 3.475 -0.75 2.053 -0.342 0.995 0.466 C -0.081 1.289 -0.75 2.504 -0.75 4 L 0 4 Z M 5 0 L 5 0.75 C 6.275 0.75 7.353 1.092 8.095 1.659 C 8.819 2.211 9.25 2.996 9.25 4 L 10 4 L 10.75 4 C 10.75 2.504 10.081 1.289 9.005 0.466 C 7.947 -0.342 6.525 -0.75 5 -0.75 L 5 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 2.900) matrix(1 0 0 1 0 6.600)\"/>"
    }
  };
} catch {}
Object.assign(__ds_scope, { __ds_default_components_icons_icon_data_12stud1 });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/icon-data.js", error: String((e && e.message) || e) }); }

__ds_scope.__ds_default_components_icons_icon_data_12stud1$1nb03e1 = __ds_scope.__ds_default_components_icons_icon_data_12stud1;

// components/icons/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Icon({
  name,
  size = 20,
  style,
  ...rest
}) {
  const d = __ds_scope.__ds_default_components_icons_icon_data_12stud1$1nb03e1[name];
  if (!d) return null;
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: d.viewBox,
    fill: "none",
    style: {
      display: 'block',
      flexShrink: 0,
      ...style
    }
    // body strings are emitter-controlled <path> markup — geometry,
    // numeric fills and transforms only; no .fig-authored text reaches them.
    ,
    dangerouslySetInnerHTML: {
      __html: d.body
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon, __ds_default_components_icons_Icon_fio49a: Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/Icon.jsx", error: String((e && e.message) || e) }); }

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: {
    padding: '8px 12px',
    gap: 6,
    icon: 16
  },
  md: {
    padding: '8px 16px',
    gap: 6,
    icon: 20
  },
  lg: {
    padding: '12px 20px',
    gap: 8,
    icon: 20
  }
};
const LOOKS = {
  primary: {
    default: {
      background: 'var(--surface-action-primary-default)',
      color: 'var(--text-on-action)'
    },
    hover: {
      background: 'var(--surface-action-primary-hover)',
      color: 'var(--text-on-action)'
    },
    disabled: {
      background: 'var(--surface-disabled)',
      color: 'var(--text-disabled)'
    }
  },
  secondary: {
    default: {
      background: 'var(--surface-primary)',
      boxShadow: 'inset 0 0 0 1px var(--border-primary)',
      color: 'var(--text-body-secondary)'
    },
    hover: {
      background: 'var(--surface-secondary)',
      boxShadow: 'inset 0 0 0 1px var(--border-primary)',
      color: 'var(--text-body-primary)'
    },
    disabled: {
      background: 'var(--surface-primary)',
      boxShadow: 'inset 0 0 0 1px var(--border-disabled)',
      color: 'var(--text-disabled)'
    }
  },
  tertiary: {
    default: {
      background: 'transparent',
      color: 'var(--text-body-secondary)'
    },
    hover: {
      background: 'var(--surface-secondary)',
      color: 'var(--text-body-primary)'
    },
    disabled: {
      background: 'transparent',
      color: 'var(--text-disabled)'
    }
  },
  destructive: {
    default: {
      background: 'var(--surface-error)',
      color: 'var(--text-on-action)'
    },
    hover: {
      background: 'var(--surface-action-error-hover)',
      color: 'var(--text-on-action)'
    },
    disabled: {
      background: 'var(--surface-disabled)',
      color: 'var(--text-disabled)'
    }
  }
};
function Button({
  label = 'Button CTA',
  size = 'md',
  hierarchy = 'primary',
  state,
  leadingIcon,
  trailingIcon,
  onClick,
  style,
  ...rest
}) {
  const [hovered, setHovered] = React.useState(false);
  const s = SIZES[size] || SIZES.md;
  const resolved = state || (hovered ? 'hover' : 'default');
  const look = (LOOKS[hierarchy] || LOOKS.primary)[resolved] || LOOKS.primary.default;
  const disabled = resolved === 'disabled';
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    onClick: disabled ? undefined : onClick,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    style: {
      display: 'inline-flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: s.gap,
      padding: s.padding,
      borderRadius: 8,
      border: 'none',
      boxSizing: 'border-box',
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 14,
      lineHeight: '20px',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'background 120ms ease, color 120ms ease',
      ...look,
      ...style
    }
  }, rest), leadingIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: leadingIcon,
    size: s.icon,
    style: {
      flexShrink: 0,
      color: 'currentColor'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      whiteSpace: 'nowrap'
    }
  }, label), trailingIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: trailingIcon,
    size: s.icon,
    style: {
      flexShrink: 0,
      color: 'currentColor'
    }
  }));
}
Object.assign(__ds_scope, { Button, __ds_default_components_actions_Button_8qpwqe: Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/ButtonGroupItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const RADII = {
  left: '8px 0 0 8px',
  middle: '0',
  right: '0 8px 8px 0'
};
const LOOKS = {
  default: {
    background: 'var(--surface-primary)',
    borderColor: 'var(--border-primary)',
    color: 'var(--text-body-secondary)'
  },
  hover: {
    background: 'var(--surface-secondary)',
    borderColor: 'var(--border-primary)',
    color: 'var(--text-body-primary)'
  },
  selected: {
    background: 'var(--surface-action-secondary-default)',
    borderColor: 'var(--border-action-primary-solid)',
    color: 'var(--text-action-primary)'
  },
  disabled: {
    background: 'var(--surface-primary)',
    borderColor: 'var(--border-disabled)',
    color: 'var(--text-disabled)'
  }
};
function ButtonGroupItem({
  label = 'Label',
  position = 'middle',
  state = 'default',
  icon,
  onClick,
  style,
  ...rest
}) {
  const look = LOOKS[state] || LOOKS.default;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: state === 'disabled',
    onClick: onClick,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      height: 36,
      padding: '8px 16px',
      boxSizing: 'border-box',
      borderRadius: RADII[position] || RADII.middle,
      border: '1px solid ' + look.borderColor,
      background: look.background,
      color: look.color,
      marginLeft: position === 'middle' || position === 'right' ? -1 : 0,
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 12,
      lineHeight: '100%',
      cursor: state === 'disabled' ? 'not-allowed' : 'pointer',
      position: 'relative',
      zIndex: state === 'selected' ? 1 : 0,
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 16,
    style: {
      flexShrink: 0,
      color: 'currentColor'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      whiteSpace: 'nowrap'
    }
  }, label));
}
Object.assign(__ds_scope, { ButtonGroupItem, __ds_default_components_actions_ButtonGroupItem_1drcvaq: ButtonGroupItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/ButtonGroupItem.jsx", error: String((e && e.message) || e) }); }

// components/data/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  xs: {
    box: 24,
    glyph: 14,
    status: 6,
    font: 10
  },
  sm: {
    box: 32,
    glyph: 16,
    status: 8,
    font: 11
  },
  md: {
    box: 40,
    glyph: 20,
    status: 10,
    font: 12
  },
  lg: {
    box: 48,
    glyph: 24,
    status: 12,
    font: 14
  },
  xl: {
    box: 56,
    glyph: 28,
    status: 14,
    font: 16
  }
};
function Avatar({
  type = 'initials',
  initials = 'OR',
  size = 'md',
  src,
  status,
  style,
  ...rest
}) {
  const s = SIZES[size] || SIZES.md;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: s.box,
      height: s.box,
      borderRadius: 9999,
      overflow: 'hidden',
      flexShrink: 0,
      background: type === 'image' && !src ? 'linear-gradient(90deg, rgb(161,178,250) 0%, rgb(69,77,232) 100%)' : type === 'image' ? 'var(--gray-200)' : 'var(--surface-action-secondary-default)',
      boxShadow: 'inset 0 0 0 1px var(--border-secondary)',
      ...style
    }
  }, rest), type === 'initials' && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: s.font,
      lineHeight: '100%',
      color: 'var(--text-action-primary)'
    }
  }, initials), type === 'icon' && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconUser",
    size: s.glyph,
    style: {
      color: 'var(--icon-secondary)'
    }
  }), type === 'image' && src && /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), status && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 0,
      bottom: 0,
      width: s.status,
      height: s.status,
      borderRadius: '50%',
      background: status === 'online' ? 'var(--surface-success)' : 'var(--gray-400)',
      boxShadow: 'inset 0 0 0 1.5px var(--base-white)'
    }
  }));
}
Object.assign(__ds_scope, { Avatar, __ds_default_components_data_Avatar_15858iq: Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/data/TableCell.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function TableCell({
  type = 'text',
  value = 'Acme Corporation',
  supporting,
  badgeColor = 'success',
  state = 'default',
  sortable = true,
  onAction,
  style,
  children,
  ...rest
}) {
  const base = {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: '16px 24px',
    boxSizing: 'border-box',
    border: '1px solid var(--border-secondary)',
    background: type === 'header' ? 'var(--surface-secondary)' : state === 'hover' ? 'var(--surface-secondary)' : 'var(--surface-primary)',
    ...style
  };
  const label = {
    fontFamily: 'var(--font-sans)',
    fontSize: 12,
    lineHeight: '100%'
  };
  if (type === 'header') return /*#__PURE__*/React.createElement("div", _extends({
    style: base
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      ...label,
      flexGrow: 1,
      fontWeight: 600,
      color: 'var(--text-neutral-tertiary)'
    }
  }, value), sortable && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconChevronDown",
    size: 14,
    style: {
      flexShrink: 0,
      color: 'var(--icon-neutral-tertiary)'
    }
  }));
  if (type === 'user') return /*#__PURE__*/React.createElement("div", _extends({
    style: base
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    type: "initials",
    initials: (value || '').slice(0, 2).toUpperCase(),
    size: "md"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      flexGrow: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...label,
      fontWeight: 500,
      color: 'var(--text-body-primary)'
    }
  }, value), supporting && /*#__PURE__*/React.createElement("span", {
    style: {
      ...label,
      fontWeight: 400,
      color: 'var(--text-neutral-tertiary)'
    }
  }, supporting)));
  if (type === 'badge') return /*#__PURE__*/React.createElement("div", _extends({
    style: base
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    label: value,
    color: badgeColor,
    size: "sm",
    dot: true
  }));
  if (type === 'actions') return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      ...base,
      justifyContent: 'flex-end'
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconTrash",
    size: 16,
    onClick: onAction,
    style: {
      color: 'var(--icon-secondary)',
      cursor: 'pointer'
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconMoreHorizontal",
    size: 16,
    onClick: onAction,
    style: {
      color: 'var(--icon-secondary)',
      cursor: 'pointer'
    }
  }));
  return /*#__PURE__*/React.createElement("div", _extends({
    style: base
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      ...label,
      flexGrow: 1,
      fontWeight: 400,
      color: 'var(--text-body-secondary)'
    }
  }, children || value));
}
Object.assign(__ds_scope, { TableCell, __ds_default_components_data_TableCell_km5223: TableCell });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/TableCell.jsx", error: String((e && e.message) || e) }); }

// components/data/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: {
    height: 24,
    padding: '2px 8px',
    mark: 12
  },
  md: {
    height: 28,
    padding: '4px 12px',
    mark: 14
  },
  lg: {
    height: 32,
    padding: '6px 16px',
    mark: 16
  }
};
const LOOKS = {
  default: {
    bg: 'var(--surface-primary)',
    border: 'var(--border-primary)',
    text: 'var(--text-body-secondary)'
  },
  hover: {
    bg: 'var(--surface-secondary)',
    border: 'var(--border-primary)',
    text: 'var(--text-body-primary)'
  },
  selected: {
    bg: 'var(--surface-action-secondary-default)',
    border: 'var(--border-action-primary-solid)',
    text: 'var(--text-action-primary)'
  },
  disabled: {
    bg: 'var(--surface-disabled)',
    border: 'var(--border-disabled)',
    text: 'var(--text-disabled)'
  }
};
function Tag({
  label = 'Design',
  size = 'md',
  state = 'default',
  avatar = false,
  dismissible = true,
  onDismiss,
  style,
  ...rest
}) {
  const s = SIZES[size] || SIZES.md;
  const l = LOOKS[state] || LOOKS.default;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      height: s.height,
      padding: s.padding,
      boxSizing: 'border-box',
      borderRadius: 6,
      background: l.bg,
      boxShadow: 'inset 0 0 0 1px ' + l.border,
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 12,
      lineHeight: '100%',
      color: l.text,
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), avatar && /*#__PURE__*/React.createElement("span", {
    style: {
      width: s.mark,
      height: s.mark,
      borderRadius: '50%',
      background: 'var(--primary-brand)',
      flexShrink: 0
    }
  }), label, dismissible && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconClose",
    size: s.mark,
    onClick: onDismiss,
    style: {
      flexShrink: 0,
      color: 'currentColor',
      cursor: state === 'disabled' ? 'not-allowed' : 'pointer'
    }
  }));
}
Object.assign(__ds_scope, { Tag, __ds_default_components_data_Tag_xab6kf: Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Tag.jsx", error: String((e && e.message) || e) }); }

// components/docs/CheckIndicator.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function CheckIndicator({
  checked = 'no',
  style,
  ...rest
}) {
  const done = checked === 'yes';
  const partial = checked === 'partial';
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      width: 20,
      height: 20,
      borderRadius: 4,
      overflow: 'hidden',
      background: done ? 'var(--primary-brand)' : 'rgba(255,255,255,0.02)',
      boxShadow: done ? 'none' : 'inset 0 0 0 1px rgb(138,138,138)',
      ...style
    }
  }, rest), done && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconCheck",
    size: 14,
    style: {
      color: 'var(--base-white)'
    }
  }), partial && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 2,
      borderRadius: 1,
      background: 'rgb(138,138,138)'
    }
  }));
}
Object.assign(__ds_scope, { CheckIndicator, __ds_default_components_docs_CheckIndicator_6dbk31: CheckIndicator });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/docs/CheckIndicator.jsx", error: String((e && e.message) || e) }); }

// components/docs/ChecklistItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ChecklistItem({
  label = 'Design audit',
  description = 'Do the Design audit with Loom or similar tools.',
  checked = 'no',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 11,
      alignItems: 'flex-start',
      width: 1000,
      padding: 30,
      boxSizing: 'border-box',
      borderRadius: 15,
      background: 'rgba(40,40,54,0.6)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 11,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.CheckIndicator, {
    checked: checked
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 18,
      lineHeight: '20px',
      color: 'rgb(247,249,248)',
      whiteSpace: 'nowrap'
    }
  }, label)), description && /*#__PURE__*/React.createElement("span", {
    style: {
      maxWidth: 900,
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 16,
      lineHeight: '20px',
      color: 'rgb(139,143,152)'
    }
  }, description));
}
Object.assign(__ds_scope, { ChecklistItem, __ds_default_components_docs_ChecklistItem_6gtwnv: ChecklistItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/docs/ChecklistItem.jsx", error: String((e && e.message) || e) }); }

// components/docs/ChecklistRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ChecklistRow({
  label = 'Component',
  checked = 'no',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 11,
      justifyContent: 'center',
      alignItems: 'flex-start',
      width: 470,
      padding: 30,
      boxSizing: 'border-box',
      borderRadius: 15,
      background: 'rgba(40,40,54,0.6)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 11,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.CheckIndicator, {
    checked: checked
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 18,
      lineHeight: '20px',
      color: 'var(--base-white)',
      whiteSpace: 'nowrap'
    }
  }, label)));
}
Object.assign(__ds_scope, { ChecklistRow, __ds_default_components_docs_ChecklistRow_6nixpg: ChecklistRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/docs/ChecklistRow.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Alert.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const COLORS = {
  info: {
    bg: 'var(--surface-information)',
    border: 'var(--blue-300)',
    icon: 'var(--icon-action-primary)',
    title: 'var(--text-action-primary)',
    glyph: 'IconInfo'
  },
  success: {
    bg: 'var(--surface-success-secondary-default)',
    border: 'var(--border-success)',
    icon: 'var(--icon-success)',
    title: 'var(--text-success)',
    glyph: 'IconCheck'
  },
  warning: {
    bg: 'var(--surface-warning-secondary-default)',
    border: 'var(--border-warning)',
    icon: 'var(--icon-warning)',
    title: 'var(--text-warning)',
    glyph: 'IconAlertTriangle'
  },
  error: {
    bg: 'var(--surface-error-secondary-default)',
    border: 'var(--border-error)',
    icon: 'var(--icon-error)',
    title: 'var(--text-error)',
    glyph: 'IconAlertTriangle'
  }
};
function Alert({
  color = 'info',
  emphasis = 'subtle',
  title = 'Update available',
  body = 'A new version of the workspace is ready to install.',
  actions = ['Dismiss', 'View details'],
  dismissible = true,
  onDismiss,
  style,
  ...rest
}) {
  const c = COLORS[color] || COLORS.info;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 12,
      width: 460,
      padding: 16,
      boxSizing: 'border-box',
      borderRadius: 12,
      background: emphasis === 'outline' ? 'var(--surface-primary)' : c.bg,
      boxShadow: 'inset 0 0 0 1px ' + c.border,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: c.glyph,
    size: 20,
    style: {
      flexShrink: 0,
      color: c.icon
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      flexGrow: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 12,
      lineHeight: '100%',
      color: c.title
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 12,
      lineHeight: 1.5,
      color: 'var(--alert-text-body)'
    }
  }, body), actions && actions.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 16,
      padding: '8px 0'
    }
  }, actions.map((a, i) => /*#__PURE__*/React.createElement("span", {
    key: a,
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 12,
      lineHeight: '100%',
      cursor: 'pointer',
      color: i === actions.length - 1 ? c.title : 'var(--text-neutral-tertiary)'
    }
  }, a)))), dismissible && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconClose",
    size: 16,
    onClick: onDismiss,
    style: {
      flexShrink: 0,
      color: 'var(--icon-secondary)',
      cursor: 'pointer'
    }
  }));
}
Object.assign(__ds_scope, { Alert, __ds_default_components_feedback_Alert_s1ujgm: Alert });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Alert.jsx", error: String((e && e.message) || e) }); }

// components/feedback/EmptyState.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TYPES = {
  'no-data': {
    glyph: 'IconDownload',
    wrap: 'var(--surface-action-secondary-default)',
    icon: 'var(--icon-action-primary)',
    title: 'No projects yet',
    body: 'Create your first project to start organising work.'
  },
  'no-results': {
    glyph: 'IconSearch',
    wrap: 'var(--surface-neutral-tertiary-default)',
    icon: 'var(--icon-secondary)',
    title: 'No matching results',
    body: 'Try a different search term or clear your filters.'
  },
  'error': {
    glyph: 'IconAlertTriangle',
    wrap: 'var(--surface-error-secondary-default)',
    icon: 'var(--icon-error)',
    title: 'Something went wrong',
    body: 'We could not load this view. Try again in a moment.'
  }
};
function EmptyState({
  type = 'no-data',
  title,
  body,
  secondaryLabel = 'Learn more',
  primaryLabel = 'New project',
  onPrimary,
  onSecondary,
  style,
  ...rest
}) {
  const t = TYPES[type] || TYPES['no-data'];
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 16,
      padding: '48px 32px',
      boxSizing: 'border-box',
      width: 460,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      width: 56,
      height: 56,
      borderRadius: 9999,
      background: t.wrap
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: t.glyph,
    size: 26,
    style: {
      color: t.icon
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      alignItems: 'center',
      alignSelf: 'stretch'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      alignSelf: 'stretch',
      textAlign: 'center',
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 12,
      lineHeight: '100%',
      color: 'var(--text-body-primary)'
    }
  }, title || t.title), /*#__PURE__*/React.createElement("span", {
    style: {
      alignSelf: 'stretch',
      textAlign: 'center',
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 12,
      lineHeight: 1.5,
      color: 'var(--text-neutral-tertiary)'
    }
  }, body || t.body)), (secondaryLabel || primaryLabel) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 12,
      padding: '8px 0'
    }
  }, secondaryLabel && /*#__PURE__*/React.createElement(__ds_scope.Button, {
    label: secondaryLabel,
    hierarchy: "secondary",
    size: "md",
    onClick: onSecondary
  }), primaryLabel && /*#__PURE__*/React.createElement(__ds_scope.Button, {
    label: primaryLabel,
    hierarchy: "primary",
    size: "md",
    onClick: onPrimary
  })));
}
Object.assign(__ds_scope, { EmptyState, __ds_default_components_feedback_EmptyState_biap9a: EmptyState });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/EmptyState.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Modal.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const COLORS = {
  brand: {
    wrap: 'var(--surface-action-secondary-default)',
    icon: 'var(--icon-action-primary)',
    glyph: 'IconInfo',
    confirm: 'primary'
  },
  warning: {
    wrap: 'var(--surface-warning-secondary-default)',
    icon: 'var(--icon-warning)',
    glyph: 'IconAlertTriangle',
    confirm: 'primary'
  },
  error: {
    wrap: 'var(--surface-error-secondary-default)',
    icon: 'var(--icon-error)',
    glyph: 'IconAlertTriangle',
    confirm: 'destructive'
  }
};
function Modal({
  color = 'brand',
  title = 'Delete this project?',
  body = 'This action cannot be undone.',
  cancelLabel = 'Cancel',
  confirmLabel = 'Publish',
  onCancel,
  onConfirm,
  dismissible = true,
  style,
  children,
  ...rest
}) {
  const c = COLORS[color] || COLORS.brand;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      width: 440,
      borderRadius: 16,
      background: 'var(--surface-elevated)',
      boxShadow: 'var(--shadow-2xl)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 16,
      alignSelf: 'stretch',
      padding: 24,
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      width: 48,
      height: 48,
      borderRadius: 9999,
      background: c.wrap
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: c.glyph,
    size: 24,
    style: {
      color: c.icon
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      flexGrow: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 12,
      lineHeight: '100%',
      color: 'var(--text-body-primary)'
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 12,
      lineHeight: 1.5,
      color: 'var(--text-neutral-tertiary)'
    }
  }, body), children), dismissible && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconClose",
    size: 20,
    onClick: onCancel,
    style: {
      flexShrink: 0,
      color: 'var(--icon-secondary)',
      cursor: 'pointer'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 12,
      alignSelf: 'stretch',
      padding: '32px 24px 24px',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    label: cancelLabel,
    hierarchy: "secondary",
    size: "md",
    onClick: onCancel,
    style: {
      flexGrow: 1
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    label: confirmLabel,
    hierarchy: c.confirm,
    size: "md",
    onClick: onConfirm,
    style: {
      flexGrow: 1
    }
  })));
}
Object.assign(__ds_scope, { Modal, __ds_default_components_feedback_Modal_sadu4b: Modal });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Modal.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZE = {
  sm: 16,
  md: 20
};
function Checkbox({
  label = 'Remember me',
  supporting,
  size = 'md',
  checked = 'unchecked',
  state = 'default',
  onChange,
  style,
  ...rest
}) {
  const box = SIZE[size] || SIZE.md;
  const disabled = state === 'disabled';
  const on = checked === 'checked' || checked === 'indeterminate';
  const fill = disabled ? 'var(--surface-disabled)' : on ? 'var(--surface-action-primary-default)' : state === 'hover' ? 'var(--surface-secondary)' : 'var(--surface-primary)';
  const ring = disabled ? 'var(--border-disabled)' : on ? 'var(--border-action-primary-solid)' : state === 'hover' ? 'var(--border-action-primary)' : 'var(--border-primary)';
  const mark = disabled ? 'var(--icon-disabled)' : 'var(--icon-on-action)';
  return /*#__PURE__*/React.createElement("label", _extends({
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 8,
      alignItems: 'flex-start',
      cursor: disabled ? 'not-allowed' : 'pointer',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    onClick: () => !disabled && onChange && onChange(checked === 'checked' ? 'unchecked' : 'checked'),
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      width: box,
      height: box,
      borderRadius: 4,
      overflow: 'hidden',
      background: fill,
      boxShadow: 'inset 0 0 0 1px ' + ring
    }
  }, checked === 'checked' && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconCheck",
    size: box - 4,
    style: {
      color: mark
    }
  }), checked === 'indeterminate' && /*#__PURE__*/React.createElement("span", {
    style: {
      width: box - 8,
      height: 2,
      borderRadius: 1,
      background: mark
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      alignItems: 'flex-start'
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 12,
      lineHeight: '100%',
      color: disabled ? 'var(--text-disabled)' : 'var(--input-text-label)'
    }
  }, label), supporting && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 12,
      lineHeight: '100%',
      color: 'var(--text-neutral-tertiary)'
    }
  }, supporting)));
}
Object.assign(__ds_scope, { Checkbox, __ds_default_components_forms_Checkbox_i1jt6f: Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const BOX = {
  sm: {
    height: 40,
    padding: '8px 12px'
  },
  md: {
    height: 48,
    padding: '12px 12px'
  }
};
const BORDERS = {
  default: 'inset 0 0 0 1px var(--input-border-default)',
  hover: 'inset 0 0 0 1px var(--input-border-focus)',
  focused: 'inset 0 0 0 2px var(--input-border-focus)',
  error: 'inset 0 0 0 2px var(--input-border-error)',
  disabled: 'inset 0 0 0 1px var(--border-disabled)'
};
function Input({
  label = 'Label',
  value,
  placeholder = 'Placeholder text',
  hint = 'This is a hint text to help the user.',
  size = 'md',
  state = 'default',
  leadingIcon,
  onChange,
  style,
  ...rest
}) {
  const b = BOX[size] || BOX.md;
  const disabled = state === 'disabled';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      alignItems: 'flex-start',
      width: 320,
      ...style
    }
  }, rest), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 12,
      lineHeight: '100%',
      color: 'var(--input-text-label)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      alignSelf: 'stretch',
      height: b.height,
      padding: b.padding,
      boxSizing: 'border-box',
      borderRadius: 8,
      overflow: 'hidden',
      background: disabled ? 'var(--input-surface-disabled)' : 'var(--input-surface-default)',
      boxShadow: BORDERS[state] || BORDERS.default
    }
  }, leadingIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: leadingIcon,
    size: 20,
    style: {
      flexShrink: 0,
      color: 'var(--icon-secondary)'
    }
  }), /*#__PURE__*/React.createElement("input", {
    value: value ?? '',
    placeholder: placeholder,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.value),
    style: {
      flexGrow: 1,
      minWidth: 0,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      padding: 0,
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 12,
      lineHeight: '100%',
      color: disabled ? 'var(--text-disabled)' : 'var(--input-text-value)'
    }
  })), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      alignSelf: 'stretch',
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 12,
      lineHeight: '100%',
      color: state === 'error' ? 'var(--text-error)' : 'var(--text-neutral-tertiary)'
    }
  }, hint));
}
Object.assign(__ds_scope, { Input, __ds_default_components_forms_Input_jsghkw: Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const BORDERS = {
  default: 'inset 0 0 0 1px var(--input-border-default)',
  hover: 'inset 0 0 0 1px var(--input-border-focus)',
  open: 'inset 0 0 0 2px var(--input-border-focus)',
  error: 'inset 0 0 0 2px var(--input-border-error)',
  disabled: 'inset 0 0 0 1px var(--border-disabled)'
};
function Select({
  label = 'Team',
  value,
  placeholder = 'Select a team',
  hint = 'Members of this team get access by default.',
  state = 'default',
  onClick,
  style,
  ...rest
}) {
  const disabled = state === 'disabled';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      alignItems: 'flex-start',
      width: 320,
      ...style
    }
  }, rest), label && /*#__PURE__*/React.createElement("span", {
    style: {
      alignSelf: 'stretch',
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 12,
      lineHeight: '100%',
      color: 'var(--input-text-label)'
    }
  }, label), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: disabled,
    onClick: onClick,
    style: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      alignSelf: 'stretch',
      height: 48,
      padding: '12px 12px',
      boxSizing: 'border-box',
      borderRadius: 8,
      border: 'none',
      overflow: 'hidden',
      background: disabled ? 'var(--input-surface-disabled)' : 'var(--input-surface-default)',
      boxShadow: BORDERS[state] || BORDERS.default,
      cursor: disabled ? 'not-allowed' : 'pointer',
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flexGrow: 1,
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 12,
      lineHeight: '100%',
      color: value ? 'var(--input-text-value)' : 'var(--input-text-placeholder)'
    }
  }, value || placeholder), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconChevronDown",
    size: 20,
    style: {
      flexShrink: 0,
      color: 'var(--icon-secondary)'
    }
  })), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      alignSelf: 'stretch',
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 12,
      lineHeight: '100%',
      color: state === 'error' ? 'var(--text-error)' : 'var(--text-neutral-tertiary)'
    }
  }, hint));
}
Object.assign(__ds_scope, { Select, __ds_default_components_forms_Select_k3ngq8: Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/navigation/BreadcrumbItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function BreadcrumbItem({
  label = 'Projects',
  state = 'default',
  last = false,
  onClick,
  style,
  ...rest
}) {
  const current = state === 'current';
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    onClick: onClick,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '4px 8px',
      borderRadius: 6,
      boxSizing: 'border-box',
      background: state === 'hover' ? 'var(--surface-secondary)' : 'transparent',
      cursor: current ? 'default' : 'pointer',
      fontFamily: 'var(--font-sans)',
      fontWeight: current ? 600 : 500,
      fontSize: 12,
      lineHeight: '100%',
      color: current ? 'var(--text-body-primary)' : 'var(--text-neutral-tertiary)',
      whiteSpace: 'nowrap'
    }
  }, label), !last && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconChevronRight",
    size: 16,
    style: {
      flexShrink: 0,
      color: 'var(--icon-neutral-tertiary)'
    }
  }));
}
Object.assign(__ds_scope, { BreadcrumbItem, __ds_default_components_navigation_BreadcrumbItem_nstdfj: BreadcrumbItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/BreadcrumbItem.jsx", error: String((e && e.message) || e) }); }

// components/navigation/MenuItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const LOOKS = {
  default: {
    bg: 'var(--surface-primary)',
    text: 'var(--text-body-secondary)',
    icon: 'var(--icon-secondary)'
  },
  hover: {
    bg: 'var(--surface-secondary)',
    text: 'var(--text-body-primary)',
    icon: 'var(--icon-primary)'
  },
  selected: {
    bg: 'var(--surface-action-secondary-default)',
    text: 'var(--text-action-primary)',
    icon: 'var(--icon-action-primary)'
  },
  destructive: {
    bg: 'var(--surface-primary)',
    text: 'var(--text-error)',
    icon: 'var(--icon-error)'
  },
  disabled: {
    bg: 'var(--surface-primary)',
    text: 'var(--text-disabled)',
    icon: 'var(--icon-disabled)'
  }
};
function MenuItem({
  label = 'Workspace settings',
  icon = 'IconSettings',
  shortcut,
  state,
  onClick,
  style,
  ...rest
}) {
  const [hovered, setHovered] = React.useState(false);
  const resolved = state || (hovered ? 'hover' : 'default');
  const l = LOOKS[resolved] || LOOKS.default;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: resolved === 'disabled',
    onClick: onClick,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    style: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      width: 280,
      height: 44,
      padding: '12px 12px',
      boxSizing: 'border-box',
      borderRadius: 6,
      border: 'none',
      background: l.bg,
      textAlign: 'left',
      cursor: resolved === 'disabled' ? 'not-allowed' : 'pointer',
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 16,
    style: {
      flexShrink: 0,
      color: l.icon
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flexGrow: 1,
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 12,
      lineHeight: '100%',
      color: l.text
    }
  }, label), shortcut && /*#__PURE__*/React.createElement("span", {
    style: {
      flexShrink: 0,
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 12,
      lineHeight: '100%',
      color: 'var(--text-neutral-tertiary)'
    }
  }, shortcut));
}
Object.assign(__ds_scope, { MenuItem, __ds_default_components_navigation_MenuItem_1sn9gql: MenuItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/MenuItem.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const LOOKS = {
  default: {
    bg: 'var(--surface-primary)',
    text: 'var(--text-body-secondary)',
    count: 'var(--surface-neutral-tertiary-default)',
    countText: 'var(--text-neutral-tertiary)',
    icon: 'var(--icon-secondary)'
  },
  hover: {
    bg: 'var(--surface-secondary)',
    text: 'var(--text-body-secondary)',
    count: 'var(--surface-neutral-tertiary-default)',
    countText: 'var(--text-neutral-tertiary)',
    icon: 'var(--icon-secondary)'
  },
  active: {
    bg: 'var(--surface-action-secondary-default)',
    text: 'var(--text-action-primary)',
    count: 'var(--surface-primary)',
    countText: 'var(--text-action-primary)',
    icon: 'var(--icon-action-primary)'
  },
  disabled: {
    bg: 'var(--surface-primary)',
    text: 'var(--text-disabled)',
    count: 'var(--surface-neutral-tertiary-default)',
    countText: 'var(--text-neutral-tertiary)',
    icon: 'var(--icon-disabled)'
  }
};
function NavItem({
  label = 'Dashboard',
  icon = 'IconSettings',
  count,
  state,
  onClick,
  style,
  ...rest
}) {
  const [hovered, setHovered] = React.useState(false);
  const resolved = state || (hovered ? 'hover' : 'default');
  const l = LOOKS[resolved] || LOOKS.default;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: resolved === 'disabled',
    onClick: onClick,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    style: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      width: 260,
      height: 40,
      padding: '8px 12px',
      boxSizing: 'border-box',
      borderRadius: 6,
      border: 'none',
      background: l.bg,
      textAlign: 'left',
      cursor: resolved === 'disabled' ? 'not-allowed' : 'pointer',
      transition: 'background 120ms ease',
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 20,
    style: {
      flexShrink: 0,
      color: l.icon
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flexGrow: 1,
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 12,
      lineHeight: '100%',
      color: l.text
    }
  }, label), count != null && /*#__PURE__*/React.createElement("span", {
    style: {
      flexShrink: 0,
      padding: '2px 8px',
      borderRadius: 9999,
      background: l.count,
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 12,
      lineHeight: '100%',
      color: l.countText
    }
  }, count));
}
Object.assign(__ds_scope, { NavItem, __ds_default_components_navigation_NavItem_zxdqgd: NavItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavItem.jsx", error: String((e && e.message) || e) }); }

// components/navigation/PaginationItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const LOOKS = {
  default: {
    bg: 'transparent',
    text: 'var(--text-neutral-tertiary)'
  },
  hover: {
    bg: 'var(--surface-secondary)',
    text: 'var(--text-neutral-tertiary)'
  },
  current: {
    bg: 'var(--surface-action-secondary-default)',
    text: 'var(--text-action-primary)'
  },
  disabled: {
    bg: 'transparent',
    text: 'var(--text-disabled)'
  },
  ellipsis: {
    bg: 'transparent',
    text: 'var(--text-neutral-tertiary)'
  }
};
function PaginationItem({
  label = '1',
  state = 'default',
  onClick,
  style,
  ...rest
}) {
  const l = LOOKS[state] || LOOKS.default;
  const inert = state === 'disabled' || state === 'ellipsis';
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: inert,
    onClick: onClick,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 40,
      height: 40,
      borderRadius: 8,
      border: 'none',
      background: l.bg,
      fontFamily: 'var(--font-sans)',
      fontWeight: state === 'current' ? 600 : 500,
      fontSize: 12,
      lineHeight: '100%',
      color: l.text,
      cursor: inert ? 'default' : 'pointer',
      ...style
    }
  }, rest), state === 'ellipsis' ? '…' : label);
}
Object.assign(__ds_scope, { PaginationItem, __ds_default_components_navigation_PaginationItem_po4e4y: PaginationItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/PaginationItem.jsx", error: String((e && e.message) || e) }); }

// components/navigation/TabItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function TabItem({
  label = 'Dashboard',
  count,
  tabStyle = 'underline',
  state = 'default',
  onClick,
  style,
  ...rest
}) {
  const active = state === 'active';
  const disabled = state === 'disabled';
  const labelColor = disabled ? 'var(--text-disabled)' : active ? tabStyle === 'underline' ? 'var(--text-action-primary)' : 'var(--text-body-primary)' : 'var(--text-neutral-tertiary)';
  const shell = {
    display: 'inline-flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 44,
    padding: '12px 12px',
    boxSizing: 'border-box',
    border: 'none',
    background: 'transparent',
    cursor: disabled ? 'not-allowed' : 'pointer'
  };
  if (tabStyle === 'pill') {
    shell.borderRadius = 9999;
    shell.background = active ? 'var(--surface-action-secondary-default)' : state === 'hover' ? 'var(--surface-secondary)' : 'transparent';
  } else if (tabStyle === 'segmented') {
    shell.borderRadius = 6;
    shell.background = active ? 'var(--surface-primary)' : 'transparent';
    if (active) shell.boxShadow = 'var(--shadow-xs)';
  }
  const pill = {
    padding: '2px 8px',
    borderRadius: 9999,
    flexShrink: 0,
    background: active ? 'var(--surface-action-secondary-default)' : 'var(--surface-secondary)',
    fontFamily: 'var(--font-sans)',
    fontWeight: 500,
    fontSize: 12,
    lineHeight: '100%',
    color: active ? 'var(--text-action-primary)' : 'var(--text-neutral-tertiary)'
  };
  const btn = /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    onClick: onClick,
    style: {
      ...shell,
      ...(tabStyle === 'underline' ? {} : style)
    }
  }, tabStyle === 'underline' ? {} : rest), /*#__PURE__*/React.createElement("span", {
    style: {
      whiteSpace: 'nowrap',
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 12,
      lineHeight: '100%',
      color: labelColor
    }
  }, label), count != null && /*#__PURE__*/React.createElement("span", {
    style: pill
  }, count));
  if (tabStyle !== 'underline') return btn;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      flexDirection: 'column',
      alignItems: 'stretch',
      ...style
    }
  }, rest), btn, /*#__PURE__*/React.createElement("span", {
    style: {
      height: 2,
      background: active ? 'var(--surface-action-primary-default)' : 'var(--surface-neutral-quaternary-default)'
    }
  }));
}
Object.assign(__ds_scope, { TabItem, __ds_default_components_navigation_TabItem_lmh3mn: TabItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/TabItem.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  title = 'Quarterly revenue',
  description = 'Revenue grew 18% against the previous quarter, driven mostly by renewals in the enterprise tier.',
  action = 'View report',
  elevation = 'flat',
  media = 'none',
  mediaSrc,
  showMenu = true,
  onAction,
  style,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      width: 360,
      borderRadius: 12,
      overflow: 'hidden',
      background: 'var(--card-surface-default)',
      boxShadow: elevation === 'raised' ? 'inset 0 0 0 1px var(--card-border-default), var(--shadow-md)' : 'inset 0 0 0 1px var(--card-border-default)',
      ...style
    }
  }, rest), media === 'image' && /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      height: 160,
      flexShrink: 0,
      background: mediaSrc ? 'center / cover no-repeat url(' + mediaSrc + ')' : 'linear-gradient(108.435deg, rgb(161,178,250) -8.39%, rgb(46,48,130) 69.03%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      alignSelf: 'stretch',
      padding: 20,
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      alignSelf: 'stretch'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flexGrow: 1,
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 12,
      lineHeight: '100%',
      color: 'var(--card-text-title)'
    }
  }, title), showMenu && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconMoreHorizontal",
    size: 20,
    style: {
      flexShrink: 0,
      color: 'var(--icon-secondary)',
      cursor: 'pointer'
    }
  })), description && /*#__PURE__*/React.createElement("span", {
    style: {
      alignSelf: 'stretch',
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 12,
      lineHeight: 1.5,
      color: 'var(--card-text-body)'
    }
  }, description), children, action && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 12,
      padding: '8px 0',
      alignSelf: 'stretch'
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: onAction,
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 12,
      lineHeight: '100%',
      color: 'var(--text-action-primary)',
      cursor: 'pointer'
    }
  }, action))));
}
Object.assign(__ds_scope, { Card, __ds_default_components_surfaces_Card_1fqoa5b: Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Card.jsx", error: String((e && e.message) || e) }); }

// ui_kits/workspace/CustomersScreen.jsx
try { (() => {
const {
  TableCell,
  Tag,
  Select,
  Input,
  Button,
  PaginationItem,
  EmptyState,
  ButtonGroupItem,
  Badge
} = window.CoreUIDesignSystem_4a51f8;
const ALL = [['Acme Corporation', 'olivia@untitled.com', 'Enterprise', 'Active', 'success'], ['Northwind Trading', 'phoenix@northwind.io', 'Growth', 'Trialling', 'warning'], ['Lumen Analytics', 'candice@lumen.dev', 'Growth', 'Active', 'success'], ['Harbor Logistics', 'demi@harbor.co', 'Starter', 'Past due', 'error'], ['Vertex Studios', 'drew@vertex.studio', 'Enterprise', 'Active', 'success'], ['Ridge & Co', 'orlando@ridge.co', 'Starter', 'Trialling', 'warning']];
function CustomersScreen({
  query,
  onQuery,
  filters,
  onRemoveFilter,
  density,
  onDensity
}) {
  const rows = ALL.filter(r => r[0].toLowerCase().includes((query || '').toLowerCase()));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      alignSelf: 'stretch'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 12,
      alignItems: 'flex-end',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Search accounts",
    hint: "",
    placeholder: "Acme",
    leadingIcon: "IconSearch",
    size: "sm",
    value: query,
    onChange: onQuery,
    style: {
      width: 240
    }
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Plan",
    hint: "",
    value: "All plans",
    style: {
      width: 180
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flexGrow: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex'
    }
  }, [['comfortable', 'Comfortable', 'left'], ['compact', 'Compact', 'right']].map(([id, label, pos]) => /*#__PURE__*/React.createElement(ButtonGroupItem, {
    key: id,
    label: label,
    position: pos,
    state: density === id ? 'selected' : 'default',
    onClick: () => onDensity(id)
  })))), filters.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, filters.map(f => /*#__PURE__*/React.createElement(Tag, {
    key: f,
    label: f,
    state: "selected",
    onDismiss: () => onRemoveFilter(f)
  }))), rows.length === 0 ? /*#__PURE__*/React.createElement(EmptyState, {
    type: "no-results",
    primaryLabel: null,
    secondaryLabel: "Clear search",
    onSecondary: () => onQuery(''),
    style: {
      width: '100%'
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0,
      borderRadius: 12,
      overflow: 'hidden',
      boxShadow: 'inset 0 0 0 1px var(--card-border-default)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr 1fr 96px'
    }
  }, /*#__PURE__*/React.createElement(TableCell, {
    type: "header",
    value: "Account"
  }), /*#__PURE__*/React.createElement(TableCell, {
    type: "header",
    value: "Plan",
    sortable: false
  }), /*#__PURE__*/React.createElement(TableCell, {
    type: "header",
    value: "Status",
    sortable: false
  }), /*#__PURE__*/React.createElement(TableCell, {
    type: "header",
    value: "",
    sortable: false
  }), rows.map(([name, email, plan, status, tone]) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: name
  }, /*#__PURE__*/React.createElement(TableCell, {
    type: "user",
    value: name,
    supporting: density === 'compact' ? undefined : email,
    style: density === 'compact' ? {
      padding: '8px 24px'
    } : undefined
  }), /*#__PURE__*/React.createElement(TableCell, {
    type: "text",
    value: plan,
    style: density === 'compact' ? {
      padding: '8px 24px'
    } : undefined
  }), /*#__PURE__*/React.createElement(TableCell, {
    type: "badge",
    value: status,
    badgeColor: tone,
    style: density === 'compact' ? {
      padding: '8px 24px'
    } : undefined
  }), /*#__PURE__*/React.createElement(TableCell, {
    type: "actions",
    style: density === 'compact' ? {
      padding: '8px 24px'
    } : undefined
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 2
    }
  }, /*#__PURE__*/React.createElement(PaginationItem, {
    label: "Previous",
    state: "disabled",
    style: {
      width: 'auto',
      padding: '0 12px'
    }
  }), /*#__PURE__*/React.createElement(PaginationItem, {
    label: "1",
    state: "current"
  }), /*#__PURE__*/React.createElement(PaginationItem, {
    label: "2"
  }), /*#__PURE__*/React.createElement(PaginationItem, {
    label: "3"
  }), /*#__PURE__*/React.createElement(PaginationItem, {
    state: "ellipsis"
  }), /*#__PURE__*/React.createElement(PaginationItem, {
    label: "24"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flexGrow: 1
    }
  }), /*#__PURE__*/React.createElement(PaginationItem, {
    label: "Next",
    style: {
      width: 'auto',
      padding: '0 12px'
    }
  })));
}
Object.assign(window, {
  CustomersScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/workspace/CustomersScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/workspace/DashboardScreen.jsx
try { (() => {
const {
  Card,
  Badge,
  ProgressBar,
  Alert,
  TableCell,
  Button,
  EmptyState,
  Tag,
  Avatar
} = window.CoreUIDesignSystem_4a51f8;
function StatCard({
  label,
  value,
  delta,
  tone
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: 8,
      padding: 20,
      boxSizing: 'border-box',
      borderRadius: 12,
      background: 'var(--card-surface-default)',
      boxShadow: 'inset 0 0 0 1px var(--card-border-default)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 12,
      lineHeight: '100%',
      color: 'var(--text-neutral-tertiary)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    className: "cui-display-xs",
    style: {
      fontWeight: 600
    }
  }, value), /*#__PURE__*/React.createElement(Badge, {
    label: delta,
    color: tone,
    badgeStyle: "subtle",
    size: "sm",
    dot: true
  }));
}
function DashboardScreen({
  onOpenModal,
  alertOpen,
  onDismissAlert
}) {
  const rows = [['Acme Corporation', 'olivia@untitled.com', 'Enterprise', 'Active', 'success'], ['Northwind Trading', 'phoenix@northwind.io', 'Growth', 'Trialling', 'warning'], ['Lumen Analytics', 'candice@lumen.dev', 'Growth', 'Active', 'success'], ['Harbor Logistics', 'demi@harbor.co', 'Starter', 'Past due', 'error']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      alignSelf: 'stretch'
    }
  }, alertOpen && /*#__PURE__*/React.createElement(Alert, {
    color: "info",
    title: "Scheduled maintenance",
    body: "The workspace will be read-only on Sunday 02:00\u201304:00 UTC.",
    actions: ['Dismiss', 'View details'],
    onDismiss: onDismissAlert,
    style: {
      width: '100%'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    label: "Monthly revenue",
    value: "$248,120",
    delta: "+18% QoQ",
    tone: "success"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Active accounts",
    value: "1,284",
    delta: "+64 this month",
    tone: "brand"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Trials expiring",
    value: "27",
    delta: "7 within 3 days",
    tone: "warning"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Past due",
    value: "4",
    delta: "Needs attention",
    tone: "error"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr',
      gap: 16,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0,
      borderRadius: 12,
      overflow: 'hidden',
      boxShadow: 'inset 0 0 0 1px var(--card-border-default)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr 1fr 96px'
    }
  }, /*#__PURE__*/React.createElement(TableCell, {
    type: "header",
    value: "Account"
  }), /*#__PURE__*/React.createElement(TableCell, {
    type: "header",
    value: "Plan",
    sortable: false
  }), /*#__PURE__*/React.createElement(TableCell, {
    type: "header",
    value: "Status",
    sortable: false
  }), /*#__PURE__*/React.createElement(TableCell, {
    type: "header",
    value: "",
    sortable: false
  }), rows.map(([name, email, plan, status, tone]) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: name
  }, /*#__PURE__*/React.createElement(TableCell, {
    type: "user",
    value: name,
    supporting: email
  }), /*#__PURE__*/React.createElement(TableCell, {
    type: "text",
    value: plan
  }), /*#__PURE__*/React.createElement(TableCell, {
    type: "badge",
    value: status,
    badgeColor: tone
  }), /*#__PURE__*/React.createElement(TableCell, {
    type: "actions",
    onAction: onOpenModal
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Card, {
    elevation: "raised",
    media: "image",
    title: "Quarterly revenue",
    description: "Revenue grew 18% against the previous quarter, driven mostly by renewals in the enterprise tier.",
    action: "View report",
    style: {
      width: '100%'
    }
  }), /*#__PURE__*/React.createElement(Card, {
    elevation: "flat",
    media: "none",
    title: "Seat usage",
    description: null,
    action: null,
    showMenu: false,
    style: {
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      alignSelf: 'stretch',
      paddingTop: 4
    }
  }, /*#__PURE__*/React.createElement(ProgressBar, {
    value: 76,
    color: "brand",
    style: {
      width: '100%'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 12,
      lineHeight: 1.5,
      color: 'var(--card-text-body)'
    }
  }, "19 of 25 seats assigned."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    label: "Design",
    dismissible: false
  }), /*#__PURE__*/React.createElement(Tag, {
    label: "Engineering",
    dismissible: false
  }), /*#__PURE__*/React.createElement(Tag, {
    label: "Sales",
    dismissible: false
  })))))));
}
Object.assign(window, {
  DashboardScreen,
  StatCard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/workspace/DashboardScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/workspace/SettingsScreen.jsx
try { (() => {
const {
  Input,
  Select,
  Checkbox,
  Radio,
  Toggle,
  Button,
  Card,
  Alert,
  Tooltip,
  Avatar,
  Badge,
  MenuItem
} = window.CoreUIDesignSystem_4a51f8;
function Row({
  title,
  help,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '260px 1fr',
      gap: 32,
      alignItems: 'start',
      padding: '20px 0',
      borderTop: '1px solid var(--border-secondary)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 12,
      lineHeight: '100%',
      color: 'var(--text-body-primary)'
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 12,
      lineHeight: 1.5,
      color: 'var(--text-neutral-tertiary)'
    }
  }, help)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      alignItems: 'flex-start'
    }
  }, children));
}
function SettingsScreen({
  form,
  onField,
  onSave,
  saved
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignSelf: 'stretch',
      maxWidth: 940
    }
  }, saved && /*#__PURE__*/React.createElement(Alert, {
    color: "success",
    title: "Settings saved",
    body: "Your workspace preferences were updated.",
    actions: null,
    style: {
      width: '100%',
      marginBottom: 20
    }
  }), /*#__PURE__*/React.createElement(Row, {
    title: "Workspace name",
    help: "Shown in the sidebar and on invitations."
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Name",
    hint: "",
    value: form.name,
    onChange: v => onField('name', v),
    style: {
      width: 320
    }
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Billing email",
    hint: "Invoices go here.",
    value: form.email,
    state: form.email.includes('@') ? 'default' : 'error',
    onChange: v => onField('email', v),
    style: {
      width: 320
    }
  })), /*#__PURE__*/React.createElement(Row, {
    title: "Default team",
    help: "New members join this team unless invited elsewhere."
  }, /*#__PURE__*/React.createElement(Select, {
    label: "Team",
    hint: "Members of this team get access by default.",
    value: form.team,
    onClick: () => onField('team', form.team === 'Design systems' ? 'Engineering' : 'Design systems'),
    style: {
      width: 320
    }
  })), /*#__PURE__*/React.createElement(Row, {
    title: "Billing cycle",
    help: "Change takes effect at the next renewal."
  }, /*#__PURE__*/React.createElement(Radio, {
    label: "Monthly billing",
    supporting: "Charged on the 1st.",
    selected: form.cycle === 'monthly',
    onChange: () => onField('cycle', 'monthly')
  }), /*#__PURE__*/React.createElement(Radio, {
    label: "Annual billing",
    supporting: "Two months free.",
    selected: form.cycle === 'annual',
    onChange: () => onField('cycle', 'annual')
  })), /*#__PURE__*/React.createElement(Row, {
    title: "Notifications",
    help: "Applied immediately \u2014 no need to save."
  }, /*#__PURE__*/React.createElement(Toggle, {
    label: "Email notifications",
    supporting: "Receive a digest once per week.",
    checked: form.emails,
    onChange: v => onField('emails', v)
  }), /*#__PURE__*/React.createElement(Toggle, {
    label: "Product updates",
    supporting: "Release notes and changelog.",
    checked: form.updates,
    onChange: v => onField('updates', v)
  }), /*#__PURE__*/React.createElement(Checkbox, {
    label: "Include usage summary",
    supporting: "Adds seat and quota figures to the digest.",
    checked: form.summary ? 'checked' : 'unchecked',
    onChange: v => onField('summary', v === 'checked')
  })), /*#__PURE__*/React.createElement(Row, {
    title: "Danger zone",
    help: "Deleting a workspace removes every project inside it."
  }, /*#__PURE__*/React.createElement(Button, {
    label: "Delete workspace",
    hierarchy: "destructive",
    size: "md",
    leadingIcon: "IconTrash"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      padding: '20px 0',
      borderTop: '1px solid var(--border-secondary)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    label: "Cancel",
    hierarchy: "secondary",
    size: "md"
  }), /*#__PURE__*/React.createElement(Button, {
    label: "Save changes",
    hierarchy: "primary",
    size: "md",
    onClick: onSave
  })));
}
Object.assign(window, {
  SettingsScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/workspace/SettingsScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/workspace/Shell.jsx
try { (() => {
const {
  Icon,
  NavItem,
  Avatar,
  Badge,
  Button,
  Input,
  BreadcrumbItem,
  TabItem
} = window.CoreUIDesignSystem_4a51f8;
function Logo({
  size = 32
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 10,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: size,
      height: size,
      borderRadius: 8,
      background: 'var(--surface-brand-static)',
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 12,
      lineHeight: '100%',
      color: 'var(--text-body-primary)',
      whiteSpace: 'nowrap'
    }
  }, "Core UI"));
}
function SectionLabel({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 12px 8px',
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 12,
      lineHeight: '100%',
      color: 'var(--text-neutral-tertiary)'
    }
  }, children);
}
function Sidebar({
  current,
  onNavigate
}) {
  const main = [['dashboard', 'Dashboard', 'IconSettings', 8], ['customers', 'Customers', 'IconUser', 12], ['reports', 'Reports', 'IconDownload', null]];
  const support = [['settings', 'Settings', 'IconSettings', null], ['archive', 'Archive', 'IconTrash', null]];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      width: 292,
      flexShrink: 0,
      padding: '24px 16px',
      boxSizing: 'border-box',
      background: 'var(--surface-primary)',
      borderRight: '1px solid var(--border-secondary)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      padding: '0 8px 24px',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement(Logo, null)), /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, main.map(([id, label, icon, count]) => /*#__PURE__*/React.createElement(NavItem, {
    key: id,
    label: label,
    icon: icon,
    count: count ?? undefined,
    state: current === id ? 'active' : undefined,
    onClick: () => onNavigate(id),
    style: {
      width: '100%'
    }
  }))), /*#__PURE__*/React.createElement(SectionLabel, null, "Workspace"), /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, support.map(([id, label, icon]) => /*#__PURE__*/React.createElement(NavItem, {
    key: id,
    label: label,
    icon: icon,
    state: current === id ? 'active' : id === 'archive' ? 'disabled' : undefined,
    onClick: () => onNavigate(id),
    style: {
      width: '100%'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flexGrow: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      display: 'flex',
      flexDirection: 'row',
      gap: 12,
      alignItems: 'center',
      padding: '12px 12px 0',
      boxSizing: 'border-box',
      borderTop: '1px solid var(--border-secondary)'
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    type: "initials",
    initials: "OR",
    size: "md",
    status: "online"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 12,
      lineHeight: '100%',
      color: 'var(--text-body-primary)'
    }
  }, "Olivia Rhye"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 12,
      lineHeight: '100%',
      color: 'var(--text-neutral-tertiary)'
    }
  }, "olivia@untitled.com")), /*#__PURE__*/React.createElement(Icon, {
    name: "IconMoreHorizontal",
    size: 16,
    style: {
      color: 'var(--icon-secondary)',
      cursor: 'pointer'
    }
  })));
}
function TopBar({
  crumbs,
  onSearch,
  search,
  onNew
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 32,
      height: 72,
      flexShrink: 0,
      padding: '0 32px',
      boxSizing: 'border-box',
      background: 'var(--surface-primary)',
      borderBottom: '1px solid var(--border-secondary)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center'
    }
  }, crumbs.map((c, i) => /*#__PURE__*/React.createElement(BreadcrumbItem, {
    key: c,
    label: c,
    last: i === crumbs.length - 1,
    state: i === crumbs.length - 1 ? 'current' : 'default'
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flexGrow: 1
    }
  }), /*#__PURE__*/React.createElement(Input, {
    label: "",
    hint: "",
    placeholder: "Search",
    leadingIcon: "IconSearch",
    size: "sm",
    value: search,
    onChange: onSearch,
    style: {
      width: 240
    }
  }), /*#__PURE__*/React.createElement(Button, {
    label: "New project",
    hierarchy: "primary",
    size: "md",
    leadingIcon: "IconPlus",
    onClick: onNew
  }));
}
function PageHeader({
  title,
  description,
  tabs,
  tab,
  onTab,
  actions
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      alignSelf: 'stretch'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "cui-display-xs",
    style: {
      fontWeight: 600
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 12,
      lineHeight: 1.5,
      color: 'var(--text-neutral-tertiary)'
    }
  }, description)), actions), tabs && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 2
    }
  }, tabs.map(([id, label, count]) => /*#__PURE__*/React.createElement(TabItem, {
    key: id,
    label: label,
    count: count ?? undefined,
    tabStyle: "underline",
    state: tab === id ? 'active' : 'default',
    onClick: () => onTab(id)
  }))));
}
Object.assign(window, {
  Logo,
  Sidebar,
  TopBar,
  PageHeader,
  SectionLabel
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/workspace/Shell.jsx", error: String((e && e.message) || e) }); }

if (__ds_scope.__ds_default_components_icons_icon_data_12stud1$1nb03e1 === undefined) __ds_scope.__ds_default_components_icons_icon_data_12stud1$1nb03e1 = __ds_scope.__ds_default_components_icons_icon_data_12stud1;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.ButtonGroupItem = __ds_scope.ButtonGroupItem;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.TableCell = __ds_scope.TableCell;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.CheckIndicator = __ds_scope.CheckIndicator;

__ds_ns.ChecklistItem = __ds_scope.ChecklistItem;

__ds_ns.ChecklistRow = __ds_scope.ChecklistRow;

__ds_ns.Alert = __ds_scope.Alert;

__ds_ns.EmptyState = __ds_scope.EmptyState;

__ds_ns.Modal = __ds_scope.Modal;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Toggle = __ds_scope.Toggle;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.BreadcrumbItem = __ds_scope.BreadcrumbItem;

__ds_ns.MenuItem = __ds_scope.MenuItem;

__ds_ns.NavItem = __ds_scope.NavItem;

__ds_ns.PaginationItem = __ds_scope.PaginationItem;

__ds_ns.TabItem = __ds_scope.TabItem;

__ds_ns.Card = __ds_scope.Card;

})();
