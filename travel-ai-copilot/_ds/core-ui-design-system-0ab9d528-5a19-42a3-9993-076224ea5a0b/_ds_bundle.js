/* @ds-bundle: {"format":4,"namespace":"CoreUIDesignSystem_0ab9d5","components":[{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"ButtonGroupItem","sourcePath":"components/buttons/ButtonGroupItem.jsx"},{"name":"Avatar","sourcePath":"components/data-display/Avatar.jsx"},{"name":"Badge","sourcePath":"components/data-display/Badge.jsx"},{"name":"Card","sourcePath":"components/data-display/Card.jsx"},{"name":"ProgressBar","sourcePath":"components/data-display/ProgressBar.jsx"},{"name":"TableCell","sourcePath":"components/data-display/TableCell.jsx"},{"name":"Tag","sourcePath":"components/data-display/Tag.jsx"},{"name":"Alert","sourcePath":"components/feedback/Alert.jsx"},{"name":"EmptyState","sourcePath":"components/feedback/EmptyState.jsx"},{"name":"Modal","sourcePath":"components/feedback/Modal.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Toggle","sourcePath":"components/forms/Toggle.jsx"},{"name":"Icon","sourcePath":"components/icons/Icon.jsx"},{"name":"BreadcrumbItem","sourcePath":"components/navigation/BreadcrumbItem.jsx"},{"name":"MenuItem","sourcePath":"components/navigation/MenuItem.jsx"},{"name":"NavItem","sourcePath":"components/navigation/NavItem.jsx"},{"name":"PaginationItem","sourcePath":"components/navigation/PaginationItem.jsx"},{"name":"TabItem","sourcePath":"components/navigation/TabItem.jsx"}],"sourceHashes":{"components/buttons/Button.jsx":"067c99338c2f","components/buttons/ButtonGroupItem.jsx":"a6761cf38371","components/data-display/Avatar.jsx":"feda84f04d31","components/data-display/Badge.jsx":"a696c14e565e","components/data-display/Card.jsx":"1382f2446e77","components/data-display/ProgressBar.jsx":"bf3c2dae867d","components/data-display/TableCell.jsx":"5f0264a4182c","components/data-display/Tag.jsx":"f3df639a59f1","components/feedback/Alert.jsx":"049376eb6c4c","components/feedback/EmptyState.jsx":"d7fb16678ccd","components/feedback/Modal.jsx":"0f93e292b9d0","components/feedback/Tooltip.jsx":"fb5c50323676","components/forms/Checkbox.jsx":"a8056aa0c973","components/forms/Input.jsx":"ca2df9b89ecf","components/forms/Radio.jsx":"1cf7aaaa9389","components/forms/Select.jsx":"a8dc8ab5ad91","components/forms/Toggle.jsx":"85a1ba549d14","components/icons/Icon.jsx":"d382a257773c","components/icons/icon-data.js":"07ea0ded1cfc","components/navigation/BreadcrumbItem.jsx":"e5c489510678","components/navigation/MenuItem.jsx":"a0e294370f91","components/navigation/NavItem.jsx":"8826d584f6bf","components/navigation/PaginationItem.jsx":"56fe605e316e","components/navigation/TabItem.jsx":"c46c414f15b9"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.CoreUIDesignSystem_0ab9d5 = window.CoreUIDesignSystem_0ab9d5 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/data-display/Badge.jsx
try { (() => {
// figma node: 7:92 Badge (30 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "size=" + __venc(p.size) + '|' + "color=" + __venc(p.color) + '|' + "style2=" + __venc(p.style2);
function Badge(_p = {}) {
  const props = {
    ..._p,
    label: _p.label ?? "Label",
    size: _p.size ?? "sm",
    showDot: _p.showDot ?? false,
    color: _p.color ?? "gray",
    style2: _p.style2 ?? "subtle"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-secondary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-xs) * 1px)",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-md) * 1px)",
      paddingTop: "calc(var(--spacing-xxs) * 1px)",
      paddingRight: "calc(var(--spacing-md) * 1px)",
      paddingBottom: "calc(var(--spacing-xxs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-secondary)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-inverse)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-xs) * 1px)",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-md) * 1px)",
      paddingTop: "calc(var(--spacing-xxs) * 1px)",
      paddingRight: "calc(var(--spacing-md) * 1px)",
      paddingBottom: "calc(var(--spacing-xxs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-on-action)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-inverse)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-xs) * 1px)",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-md) * 1px)",
      paddingTop: "calc(var(--spacing-xxs) * 1px)",
      paddingRight: "calc(var(--spacing-md) * 1px)",
      paddingBottom: "calc(var(--spacing-xxs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-action-primary)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-primary-default)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-xs) * 1px)",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-md) * 1px)",
      paddingTop: "calc(var(--spacing-xxs) * 1px)",
      paddingRight: "calc(var(--spacing-md) * 1px)",
      paddingBottom: "calc(var(--spacing-xxs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-on-action)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body4 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-success-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-success)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-xs) * 1px)",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-md) * 1px)",
      paddingTop: "calc(var(--spacing-xxs) * 1px)",
      paddingRight: "calc(var(--spacing-md) * 1px)",
      paddingBottom: "calc(var(--spacing-xxs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-success)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-success)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body5 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-success)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-xs) * 1px)",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-md) * 1px)",
      paddingTop: "calc(var(--spacing-xxs) * 1px)",
      paddingRight: "calc(var(--spacing-md) * 1px)",
      paddingBottom: "calc(var(--spacing-xxs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-on-action)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body6 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-warning-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-warning)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-xs) * 1px)",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-md) * 1px)",
      paddingTop: "calc(var(--spacing-xxs) * 1px)",
      paddingRight: "calc(var(--spacing-md) * 1px)",
      paddingBottom: "calc(var(--spacing-xxs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-warning)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-warning)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body7 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-warning)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-xs) * 1px)",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-md) * 1px)",
      paddingTop: "calc(var(--spacing-xxs) * 1px)",
      paddingRight: "calc(var(--spacing-md) * 1px)",
      paddingBottom: "calc(var(--spacing-xxs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-on-action)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body8 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-error-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-error)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-xs) * 1px)",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-md) * 1px)",
      paddingTop: "calc(var(--spacing-xxs) * 1px)",
      paddingRight: "calc(var(--spacing-md) * 1px)",
      paddingBottom: "calc(var(--spacing-xxs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-error)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-error)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body9 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-error)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-xs) * 1px)",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-md) * 1px)",
      paddingTop: "calc(var(--spacing-xxs) * 1px)",
      paddingRight: "calc(var(--spacing-md) * 1px)",
      paddingBottom: "calc(var(--spacing-xxs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-on-action)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body10 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-secondary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "4px 12px 4px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-xs) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-xs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-secondary)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body11 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-inverse)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "4px 12px 4px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-xs) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-xs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-on-action)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-inverse)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body12 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "4px 12px 4px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-xs) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-xs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-action-primary)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body13 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-primary-default)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "4px 12px 4px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-xs) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-xs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-on-action)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body14 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-success-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-success)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "4px 12px 4px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-xs) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-xs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-success)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-success)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body15 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-success)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "4px 12px 4px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-xs) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-xs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-on-action)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body16 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-warning-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-warning)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "4px 12px 4px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-xs) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-xs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-warning)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-warning)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body17 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-warning)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "4px 12px 4px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-xs) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-xs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-on-action)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body18 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-error-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-error)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "4px 12px 4px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-xs) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-xs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-error)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-error)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body19 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-error)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "4px 12px 4px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-xs) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-xs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-on-action)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body20 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-secondary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "6px 16px 6px 16px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-sm) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-sm) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      borderRadius: "50%",
      backgroundColor: "var(--icon-secondary)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body21 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-inverse)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "6px 16px 6px 16px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-sm) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-sm) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      borderRadius: "50%",
      backgroundColor: "var(--icon-on-action)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-inverse)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body22 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "6px 16px 6px 16px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-sm) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-sm) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      borderRadius: "50%",
      backgroundColor: "var(--icon-action-primary)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body23 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-primary-default)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "6px 16px 6px 16px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-sm) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-sm) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      borderRadius: "50%",
      backgroundColor: "var(--icon-on-action)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body24 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-success-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-success)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "6px 16px 6px 16px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-sm) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-sm) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      borderRadius: "50%",
      backgroundColor: "var(--icon-success)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-success)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body25 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-success)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "6px 16px 6px 16px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-sm) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-sm) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      borderRadius: "50%",
      backgroundColor: "var(--icon-on-action)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body26 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-warning-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-warning)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "6px 16px 6px 16px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-sm) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-sm) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      borderRadius: "50%",
      backgroundColor: "var(--icon-warning)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-warning)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body27 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-warning)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "6px 16px 6px 16px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-sm) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-sm) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      borderRadius: "50%",
      backgroundColor: "var(--icon-on-action)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body28 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-error-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-error)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "6px 16px 6px 16px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-sm) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-sm) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      borderRadius: "50%",
      backgroundColor: "var(--icon-error)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-error)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body29 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 9999,
      backgroundColor: "var(--surface-error)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "6px 16px 6px 16px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-sm) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-sm) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showDot && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      borderRadius: "50%",
      backgroundColor: "var(--icon-on-action)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __impls = {
    // figma: Size=sm, Color=Gray, Style=Subtle
    "size=sm|color=gray|style2=subtle": __body0,
    // figma: Size=sm, Color=Gray, Style=Solid
    "size=sm|color=gray|style2=solid": __body1,
    // figma: Size=sm, Color=Brand, Style=Subtle
    "size=sm|color=brand|style2=subtle": __body2,
    // figma: Size=sm, Color=Brand, Style=Solid
    "size=sm|color=brand|style2=solid": __body3,
    // figma: Size=sm, Color=Success, Style=Subtle
    "size=sm|color=success|style2=subtle": __body4,
    // figma: Size=sm, Color=Success, Style=Solid
    "size=sm|color=success|style2=solid": __body5,
    // figma: Size=sm, Color=Warning, Style=Subtle
    "size=sm|color=warning|style2=subtle": __body6,
    // figma: Size=sm, Color=Warning, Style=Solid
    "size=sm|color=warning|style2=solid": __body7,
    // figma: Size=sm, Color=Error, Style=Subtle
    "size=sm|color=error|style2=subtle": __body8,
    // figma: Size=sm, Color=Error, Style=Solid
    "size=sm|color=error|style2=solid": __body9,
    // figma: Size=md, Color=Gray, Style=Subtle
    "size=md|color=gray|style2=subtle": __body10,
    // figma: Size=md, Color=Gray, Style=Solid
    "size=md|color=gray|style2=solid": __body11,
    // figma: Size=md, Color=Brand, Style=Subtle
    "size=md|color=brand|style2=subtle": __body12,
    // figma: Size=md, Color=Brand, Style=Solid
    "size=md|color=brand|style2=solid": __body13,
    // figma: Size=md, Color=Success, Style=Subtle
    "size=md|color=success|style2=subtle": __body14,
    // figma: Size=md, Color=Success, Style=Solid
    "size=md|color=success|style2=solid": __body15,
    // figma: Size=md, Color=Warning, Style=Subtle
    "size=md|color=warning|style2=subtle": __body16,
    // figma: Size=md, Color=Warning, Style=Solid
    "size=md|color=warning|style2=solid": __body17,
    // figma: Size=md, Color=Error, Style=Subtle
    "size=md|color=error|style2=subtle": __body18,
    // figma: Size=md, Color=Error, Style=Solid
    "size=md|color=error|style2=solid": __body19,
    // figma: Size=lg, Color=Gray, Style=Subtle
    "size=lg|color=gray|style2=subtle": __body20,
    // figma: Size=lg, Color=Gray, Style=Solid
    "size=lg|color=gray|style2=solid": __body21,
    // figma: Size=lg, Color=Brand, Style=Subtle
    "size=lg|color=brand|style2=subtle": __body22,
    // figma: Size=lg, Color=Brand, Style=Solid
    "size=lg|color=brand|style2=solid": __body23,
    // figma: Size=lg, Color=Success, Style=Subtle
    "size=lg|color=success|style2=subtle": __body24,
    // figma: Size=lg, Color=Success, Style=Solid
    "size=lg|color=success|style2=solid": __body25,
    // figma: Size=lg, Color=Warning, Style=Subtle
    "size=lg|color=warning|style2=subtle": __body26,
    // figma: Size=lg, Color=Warning, Style=Solid
    "size=lg|color=warning|style2=solid": __body27,
    // figma: Size=lg, Color=Error, Style=Subtle
    "size=lg|color=error|style2=subtle": __body28,
    // figma: Size=lg, Color=Error, Style=Solid
    "size=lg|color=error|style2=solid": __body29
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { Badge, __ds_default_components_data_display_Badge_nf1tp5: Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Badge.jsx", error: String((e && e.message) || e) }); }

// components/data-display/ProgressBar.jsx
try { (() => {
// figma node: 20:449 Progress bar (16 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "color=" + __venc(p.color) + '|' + "value=" + __venc(p.value);
function ProgressBar(_p = {}) {
  const props = {
    ..._p,
    valueLabel: _p.valueLabel ?? "50%",
    color: _p.color ?? "brand",
    showValue: _p.showValue ?? true,
    value: _p.value ?? "25"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 370,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      display: "flex",
      flexDirection: "row",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 80,
    viewBox: "0 0 80 8",
    fill: "none",
    style: {
      position: "relative",
      width: 80,
      overflow: "hidden",
      borderRadius: 9999,
      flexShrink: 0,
      alignSelf: "stretch",
      color: "var(--surface-action-primary-default)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 76 0 C 78.209 0 80 1.791 80 4 L 80 4 C 80 6.209 78.209 8 76 8 L 4 8 C 1.791 8 0 6.209 0 4 L 0 4 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))), props.showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.valueLabel));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 370,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      display: "flex",
      flexDirection: "row",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 160,
    viewBox: "0 0 160 8",
    fill: "none",
    style: {
      position: "relative",
      width: 160,
      overflow: "hidden",
      borderRadius: 9999,
      flexShrink: 0,
      alignSelf: "stretch",
      color: "var(--surface-action-primary-default)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 156 0 C 158.209 0 160 1.791 160 4 L 160 4 C 160 6.209 158.209 8 156 8 L 4 8 C 1.791 8 0 6.209 0 4 L 0 4 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))), props.showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.valueLabel));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 370,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      display: "flex",
      flexDirection: "row",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 240,
    viewBox: "0 0 240 8",
    fill: "none",
    style: {
      position: "relative",
      width: 240,
      overflow: "hidden",
      borderRadius: 9999,
      flexShrink: 0,
      alignSelf: "stretch",
      color: "var(--surface-action-primary-default)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 236 0 C 238.209 0 240 1.791 240 4 L 240 4 C 240 6.209 238.209 8 236 8 L 4 8 C 1.791 8 0 6.209 0 4 L 0 4 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))), props.showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.valueLabel));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 370,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      display: "flex",
      flexDirection: "row",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 320,
    viewBox: "0 0 320 8",
    fill: "none",
    style: {
      position: "relative",
      width: 320,
      overflow: "hidden",
      borderRadius: 9999,
      flexShrink: 0,
      alignSelf: "stretch",
      color: "var(--surface-action-primary-default)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 316 0 C 318.209 0 320 1.791 320 4 L 320 4 C 320 6.209 318.209 8 316 8 L 4 8 C 1.791 8 0 6.209 0 4 L 0 4 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))), props.showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.valueLabel));
  const __body4 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 370,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      display: "flex",
      flexDirection: "row",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 80,
    viewBox: "0 0 80 8",
    fill: "none",
    style: {
      position: "relative",
      width: 80,
      overflow: "hidden",
      borderRadius: 9999,
      flexShrink: 0,
      alignSelf: "stretch",
      color: "var(--surface-success)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 76 0 C 78.209 0 80 1.791 80 4 L 80 4 C 80 6.209 78.209 8 76 8 L 4 8 C 1.791 8 0 6.209 0 4 L 0 4 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))), props.showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.valueLabel));
  const __body5 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 370,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      display: "flex",
      flexDirection: "row",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 160,
    viewBox: "0 0 160 8",
    fill: "none",
    style: {
      position: "relative",
      width: 160,
      overflow: "hidden",
      borderRadius: 9999,
      flexShrink: 0,
      alignSelf: "stretch",
      color: "var(--surface-success)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 156 0 C 158.209 0 160 1.791 160 4 L 160 4 C 160 6.209 158.209 8 156 8 L 4 8 C 1.791 8 0 6.209 0 4 L 0 4 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))), props.showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.valueLabel));
  const __body6 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 370,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      display: "flex",
      flexDirection: "row",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 240,
    viewBox: "0 0 240 8",
    fill: "none",
    style: {
      position: "relative",
      width: 240,
      overflow: "hidden",
      borderRadius: 9999,
      flexShrink: 0,
      alignSelf: "stretch",
      color: "var(--surface-success)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 236 0 C 238.209 0 240 1.791 240 4 L 240 4 C 240 6.209 238.209 8 236 8 L 4 8 C 1.791 8 0 6.209 0 4 L 0 4 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))), props.showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.valueLabel));
  const __body7 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 370,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      display: "flex",
      flexDirection: "row",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 320,
    viewBox: "0 0 320 8",
    fill: "none",
    style: {
      position: "relative",
      width: 320,
      overflow: "hidden",
      borderRadius: 9999,
      flexShrink: 0,
      alignSelf: "stretch",
      color: "var(--surface-success)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 316 0 C 318.209 0 320 1.791 320 4 L 320 4 C 320 6.209 318.209 8 316 8 L 4 8 C 1.791 8 0 6.209 0 4 L 0 4 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))), props.showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.valueLabel));
  const __body8 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 370,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      display: "flex",
      flexDirection: "row",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 80,
    viewBox: "0 0 80 8",
    fill: "none",
    style: {
      position: "relative",
      width: 80,
      overflow: "hidden",
      borderRadius: 9999,
      flexShrink: 0,
      alignSelf: "stretch",
      color: "var(--surface-warning)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 76 0 C 78.209 0 80 1.791 80 4 L 80 4 C 80 6.209 78.209 8 76 8 L 4 8 C 1.791 8 0 6.209 0 4 L 0 4 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))), props.showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.valueLabel));
  const __body9 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 370,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      display: "flex",
      flexDirection: "row",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 160,
    viewBox: "0 0 160 8",
    fill: "none",
    style: {
      position: "relative",
      width: 160,
      overflow: "hidden",
      borderRadius: 9999,
      flexShrink: 0,
      alignSelf: "stretch",
      color: "var(--surface-warning)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 156 0 C 158.209 0 160 1.791 160 4 L 160 4 C 160 6.209 158.209 8 156 8 L 4 8 C 1.791 8 0 6.209 0 4 L 0 4 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))), props.showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.valueLabel));
  const __body10 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 370,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      display: "flex",
      flexDirection: "row",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 240,
    viewBox: "0 0 240 8",
    fill: "none",
    style: {
      position: "relative",
      width: 240,
      overflow: "hidden",
      borderRadius: 9999,
      flexShrink: 0,
      alignSelf: "stretch",
      color: "var(--surface-warning)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 236 0 C 238.209 0 240 1.791 240 4 L 240 4 C 240 6.209 238.209 8 236 8 L 4 8 C 1.791 8 0 6.209 0 4 L 0 4 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))), props.showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.valueLabel));
  const __body11 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 370,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      display: "flex",
      flexDirection: "row",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 320,
    viewBox: "0 0 320 8",
    fill: "none",
    style: {
      position: "relative",
      width: 320,
      overflow: "hidden",
      borderRadius: 9999,
      flexShrink: 0,
      alignSelf: "stretch",
      color: "var(--surface-warning)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 316 0 C 318.209 0 320 1.791 320 4 L 320 4 C 320 6.209 318.209 8 316 8 L 4 8 C 1.791 8 0 6.209 0 4 L 0 4 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))), props.showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.valueLabel));
  const __body12 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 370,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      display: "flex",
      flexDirection: "row",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 80,
    viewBox: "0 0 80 8",
    fill: "none",
    style: {
      position: "relative",
      width: 80,
      overflow: "hidden",
      borderRadius: 9999,
      flexShrink: 0,
      alignSelf: "stretch",
      color: "var(--surface-error)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 76 0 C 78.209 0 80 1.791 80 4 L 80 4 C 80 6.209 78.209 8 76 8 L 4 8 C 1.791 8 0 6.209 0 4 L 0 4 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))), props.showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.valueLabel));
  const __body13 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 370,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      display: "flex",
      flexDirection: "row",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 160,
    viewBox: "0 0 160 8",
    fill: "none",
    style: {
      position: "relative",
      width: 160,
      overflow: "hidden",
      borderRadius: 9999,
      flexShrink: 0,
      alignSelf: "stretch",
      color: "var(--surface-error)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 156 0 C 158.209 0 160 1.791 160 4 L 160 4 C 160 6.209 158.209 8 156 8 L 4 8 C 1.791 8 0 6.209 0 4 L 0 4 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))), props.showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.valueLabel));
  const __body14 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 370,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      display: "flex",
      flexDirection: "row",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 240,
    viewBox: "0 0 240 8",
    fill: "none",
    style: {
      position: "relative",
      width: 240,
      overflow: "hidden",
      borderRadius: 9999,
      flexShrink: 0,
      alignSelf: "stretch",
      color: "var(--surface-error)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 236 0 C 238.209 0 240 1.791 240 4 L 240 4 C 240 6.209 238.209 8 236 8 L 4 8 C 1.791 8 0 6.209 0 4 L 0 4 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))), props.showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.valueLabel));
  const __body15 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 370,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      display: "flex",
      flexDirection: "row",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 320,
    viewBox: "0 0 320 8",
    fill: "none",
    style: {
      position: "relative",
      width: 320,
      overflow: "hidden",
      borderRadius: 9999,
      flexShrink: 0,
      alignSelf: "stretch",
      color: "var(--surface-error)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 316 0 C 318.209 0 320 1.791 320 4 L 320 4 C 320 6.209 318.209 8 316 8 L 4 8 C 1.791 8 0 6.209 0 4 L 0 4 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))), props.showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.valueLabel));
  const __impls = {
    // figma: Color=Brand, Value=25
    "color=brand|value=25": __body0,
    // figma: Color=Brand, Value=50
    "color=brand|value=50": __body1,
    // figma: Color=Brand, Value=75
    "color=brand|value=75": __body2,
    // figma: Color=Brand, Value=100
    "color=brand|value=100": __body3,
    // figma: Color=Success, Value=25
    "color=success|value=25": __body4,
    // figma: Color=Success, Value=50
    "color=success|value=50": __body5,
    // figma: Color=Success, Value=75
    "color=success|value=75": __body6,
    // figma: Color=Success, Value=100
    "color=success|value=100": __body7,
    // figma: Color=Warning, Value=25
    "color=warning|value=25": __body8,
    // figma: Color=Warning, Value=50
    "color=warning|value=50": __body9,
    // figma: Color=Warning, Value=75
    "color=warning|value=75": __body10,
    // figma: Color=Warning, Value=100
    "color=warning|value=100": __body11,
    // figma: Color=Error, Value=25
    "color=error|value=25": __body12,
    // figma: Color=Error, Value=50
    "color=error|value=50": __body13,
    // figma: Color=Error, Value=75
    "color=error|value=75": __body14,
    // figma: Color=Error, Value=100
    "color=error|value=100": __body15
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { ProgressBar, __ds_default_components_data_display_ProgressBar_ko5ewg: ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
// figma node: 14:233 Tooltip (8 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "theme=" + __venc(p.theme) + '|' + "arrow=" + __venc(p.arrow);
function Tooltip(_p = {}) {
  const props = {
    ..._p,
    title: _p.title ?? "Keyboard shortcuts",
    theme: _p.theme ?? "dark",
    body: _p.body ?? "Press ⌘K to open the command menu from anywhere.",
    arrow: _p.arrow ?? "top",
    showArrow: _p.showArrow ?? true,
    showTitle: _p.showTitle ?? true
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      borderRadius: 8,
      backgroundColor: "var(--surface-neutral-inverse)",
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-xs) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showTitle && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-inverse)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      opacity: 0.75,
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-inverse)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body), props.showArrow && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      transform: "matrix(0.707,-0.707,0.707,0.707,125,-4)",
      transformOrigin: "0 0",
      width: 10,
      height: 10,
      backgroundColor: "var(--surface-neutral-inverse)"
    }
  }));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      borderRadius: 8,
      backgroundColor: "var(--surface-neutral-inverse)",
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-xs) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showTitle && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-inverse)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      opacity: 0.75,
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-inverse)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body), props.showArrow && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      transform: "matrix(0.707,-0.707,0.707,0.707,125,76)",
      transformOrigin: "0 0",
      width: 10,
      height: 10,
      backgroundColor: "var(--surface-neutral-inverse)"
    }
  }));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      borderRadius: 8,
      backgroundColor: "var(--surface-neutral-inverse)",
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-xs) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showTitle && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-inverse)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      opacity: 0.75,
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-inverse)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body), props.showArrow && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      transform: "matrix(0.707,-0.707,0.707,0.707,-4,36)",
      transformOrigin: "0 0",
      width: 10,
      height: 10,
      backgroundColor: "var(--surface-neutral-inverse)"
    }
  }));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      borderRadius: 8,
      backgroundColor: "var(--surface-neutral-inverse)",
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-xs) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showTitle && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-inverse)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      opacity: 0.75,
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-inverse)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body), props.showArrow && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      transform: "matrix(0.707,-0.707,0.707,0.707,254,36)",
      transformOrigin: "0 0",
      width: 10,
      height: 10,
      backgroundColor: "var(--surface-neutral-inverse)"
    }
  }));
  const __body4 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-xs) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showTitle && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body), props.showArrow && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      transform: "matrix(0.707,-0.707,0.707,0.707,125,-4)",
      transformOrigin: "0 0",
      width: 10,
      height: 10,
      backgroundColor: "var(--surface-primary)"
    }
  }));
  const __body5 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-xs) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showTitle && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body), props.showArrow && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      transform: "matrix(0.707,-0.707,0.707,0.707,125,76)",
      transformOrigin: "0 0",
      width: 10,
      height: 10,
      backgroundColor: "var(--surface-primary)"
    }
  }));
  const __body6 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-xs) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showTitle && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body), props.showArrow && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      transform: "matrix(0.707,-0.707,0.707,0.707,-4,36)",
      transformOrigin: "0 0",
      width: 10,
      height: 10,
      backgroundColor: "var(--surface-primary)"
    }
  }));
  const __body7 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-xs) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showTitle && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body), props.showArrow && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      transform: "matrix(0.707,-0.707,0.707,0.707,254,36)",
      transformOrigin: "0 0",
      width: 10,
      height: 10,
      backgroundColor: "var(--surface-primary)"
    }
  }));
  const __impls = {
    // figma: Theme=Dark, Arrow=Top
    "theme=dark|arrow=top": __body0,
    // figma: Theme=Dark, Arrow=Bottom
    "theme=dark|arrow=bottom": __body1,
    // figma: Theme=Dark, Arrow=Left
    "theme=dark|arrow=left": __body2,
    // figma: Theme=Dark, Arrow=Right
    "theme=dark|arrow=right": __body3,
    // figma: Theme=Light, Arrow=Top
    "theme=light|arrow=top": __body4,
    // figma: Theme=Light, Arrow=Bottom
    "theme=light|arrow=bottom": __body5,
    // figma: Theme=Light, Arrow=Left
    "theme=light|arrow=left": __body6,
    // figma: Theme=Light, Arrow=Right
    "theme=light|arrow=right": __body7
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { Tooltip, __ds_default_components_feedback_Tooltip_1lex2m1: Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
// figma node: 10:116 Checkbox (18 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "size=" + __venc(p.size) + '|' + "checked=" + __venc(p.checked) + '|' + "state=" + __venc(p.state);
function Checkbox(_p = {}) {
  const props = {
    ..._p,
    label: _p.label ?? "Remember me",
    size: _p.size ?? "sm",
    supportingText: _p.supportingText ?? "Save my login details for next time.",
    checked: _p.checked ?? "unchecked",
    showLabel: _p.showLabel ?? true,
    showSupportingText: _p.showSupportingText ?? false,
    state: _p.state ?? "default"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 16,
    height: 16,
    viewBox: "0 0 16 16",
    fill: "none",
    style: {
      position: "relative",
      width: 16,
      height: 16,
      overflow: "hidden",
      borderRadius: 4,
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0,
      color: "var(--surface-primary)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 12 0 C 14.209 0 16 1.791 16 4 L 16 12 C 16 14.209 14.209 16 12 16 L 4 16 C 1.791 16 0 14.209 0 12 L 0 4 Z",
    fill: "rgb(255,255,255)",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 4 0 L 4 1 L 12 1 L 12 0 L 12 -1 L 4 -1 L 4 0 Z M 16 4 L 15 4 L 15 12 L 16 12 L 17 12 L 17 4 L 16 4 Z M 12 16 L 12 15 L 4 15 L 4 16 L 4 17 L 12 17 L 12 16 Z M 0 12 L 1 12 L 1 4 L 0 4 L -1 4 L -1 12 L 0 12 Z M 4 16 L 4 15 C 2.343 15 1 13.657 1 12 L 0 12 L -1 12 C -1 14.761 1.239 17 4 17 L 4 16 Z M 16 12 L 15 12 C 15 13.657 13.657 15 12 15 L 12 16 L 12 17 C 14.761 17 17 14.761 17 12 L 16 12 Z M 12 0 L 12 1 C 13.657 1 15 2.343 15 4 L 16 4 L 17 4 C 17 1.239 14.761 -1 12 -1 L 12 0 Z M 4 0 L 4 -1 C 1.239 -1 -1 1.239 -1 4 L 0 4 L 1 4 C 1 2.343 2.343 1 4 1 L 4 0 Z",
    fill: "rgb(208,213,221)",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 16,
    height: 16,
    viewBox: "0 0 16 16",
    fill: "none",
    style: {
      position: "relative",
      width: 16,
      height: 16,
      overflow: "hidden",
      borderRadius: 4,
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0,
      color: "var(--surface-disabled)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 12 0 C 14.209 0 16 1.791 16 4 L 16 12 C 16 14.209 14.209 16 12 16 L 4 16 C 1.791 16 0 14.209 0 12 L 0 4 Z",
    fill: "rgb(242,244,247)",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 4 0 L 4 1 L 12 1 L 12 0 L 12 -1 L 4 -1 L 4 0 Z M 16 4 L 15 4 L 15 12 L 16 12 L 17 12 L 17 4 L 16 4 Z M 12 16 L 12 15 L 4 15 L 4 16 L 4 17 L 12 17 L 12 16 Z M 0 12 L 1 12 L 1 4 L 0 4 L -1 4 L -1 12 L 0 12 Z M 4 16 L 4 15 C 2.343 15 1 13.657 1 12 L 0 12 L -1 12 C -1 14.761 1.239 17 4 17 L 4 16 Z M 16 12 L 15 12 C 15 13.657 13.657 15 12 15 L 12 16 L 12 17 C 14.761 17 17 14.761 17 12 L 16 12 Z M 12 0 L 12 1 C 13.657 1 15 2.343 15 4 L 16 4 L 17 4 C 17 1.239 14.761 -1 12 -1 L 12 0 Z M 4 0 L 4 -1 C 1.239 -1 -1 1.239 -1 4 L 0 4 L 1 4 C 1 2.343 2.343 1 4 1 L 4 0 Z",
    fill: "rgb(234,236,240)",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      color: "var(--icon-on-action)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "var(--surface-action-primary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 12,
      height: 12,
      overflow: "hidden",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 7.714,
    height: 5.143,
    viewBox: "0 0 7.714 5.143",
    fill: "none",
    style: {
      position: "absolute",
      left: 2.143,
      top: 3.429,
      width: 7.714,
      height: 5.143
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 8.356 0.631 C 8.705 0.277 8.7 -0.293 8.345 -0.642 C 7.991 -0.99 7.421 -0.985 7.073 -0.631 L 7.714 0 L 8.356 0.631 Z M 2.657 5.143 L 2.031 5.79 C 2.386 6.133 2.952 6.126 3.299 5.774 L 2.657 5.143 Z M 0.626 1.925 C 0.269 1.579 -0.301 1.588 -0.647 1.946 C -0.992 2.303 -0.983 2.873 -0.626 3.218 L 0 2.571 L 0.626 1.925 Z M 7.714 0 L 7.073 -0.631 L 2.015 4.512 L 2.657 5.143 L 3.299 5.774 L 8.356 0.631 L 7.714 0 Z M 2.657 5.143 L 3.283 4.496 L 0.626 1.925 L 0 2.571 L -0.626 3.218 L 2.031 5.79 L 2.657 5.143 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      color: "var(--icon-disabled)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "var(--surface-disabled)",
      boxShadow: "inset 0 0 0 1px var(--border-disabled)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 12,
      height: 12,
      overflow: "hidden",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 7.714,
    height: 5.143,
    viewBox: "0 0 7.714 5.143",
    fill: "none",
    style: {
      position: "absolute",
      left: 2.143,
      top: 3.429,
      width: 7.714,
      height: 5.143
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 8.356 0.631 C 8.705 0.277 8.7 -0.293 8.345 -0.642 C 7.991 -0.99 7.421 -0.985 7.073 -0.631 L 7.714 0 L 8.356 0.631 Z M 2.657 5.143 L 2.031 5.79 C 2.386 6.133 2.952 6.126 3.299 5.774 L 2.657 5.143 Z M 0.626 1.925 C 0.269 1.579 -0.301 1.588 -0.647 1.946 C -0.992 2.303 -0.983 2.873 -0.626 3.218 L 0 2.571 L 0.626 1.925 Z M 7.714 0 L 7.073 -0.631 L 2.015 4.512 L 2.657 5.143 L 3.299 5.774 L 8.356 0.631 L 7.714 0 Z M 2.657 5.143 L 3.283 4.496 L 0.626 1.925 L 0 2.571 L -0.626 3.218 L 2.031 5.79 L 2.657 5.143 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body4 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      color: "var(--icon-on-action)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "var(--surface-action-primary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 12,
      height: 12,
      overflow: "hidden",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 6.514,
    height: 1.800,
    viewBox: "0 -0.900 6.514 1.800",
    fill: "none",
    style: {
      position: "absolute",
      left: 2.743,
      top: 6,
      width: 6.514,
      height: 1.7999999523162842
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 -0.9 C -0.497 -0.9 -0.9 -0.497 -0.9 0 C -0.9 0.497 -0.497 0.9 0 0.9 L 0 0 L 0 -0.9 Z M 6.514 0.9 C 7.011 0.9 7.414 0.497 7.414 0 C 7.414 -0.497 7.011 -0.9 6.514 -0.9 L 6.514 0 L 6.514 0.9 Z M 0 0 L 0 0.9 L 6.514 0.9 L 6.514 0 L 6.514 -0.9 L 0 -0.9 L 0 0 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body5 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      color: "var(--icon-disabled)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "var(--surface-disabled)",
      boxShadow: "inset 0 0 0 1px var(--border-disabled)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 12,
      height: 12,
      overflow: "hidden",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 6.514,
    height: 1.800,
    viewBox: "0 -0.900 6.514 1.800",
    fill: "none",
    style: {
      position: "absolute",
      left: 2.743,
      top: 6,
      width: 6.514,
      height: 1.7999999523162842
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 -0.9 C -0.497 -0.9 -0.9 -0.497 -0.9 0 C -0.9 0.497 -0.497 0.9 0 0.9 L 0 0 L 0 -0.9 Z M 6.514 0.9 C 7.011 0.9 7.414 0.497 7.414 0 C 7.414 -0.497 7.011 -0.9 6.514 -0.9 L 6.514 0 L 6.514 0.9 Z M 0 0 L 0 0.9 L 6.514 0.9 L 6.514 0 L 6.514 -0.9 L 0 -0.9 L 0 0 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body6 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 20,
    height: 20,
    viewBox: "0 0 20 20",
    fill: "none",
    style: {
      position: "relative",
      width: 20,
      height: 20,
      overflow: "hidden",
      borderRadius: 4,
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0,
      color: "var(--surface-primary)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 16 0 C 18.209 0 20 1.791 20 4 L 20 16 C 20 18.209 18.209 20 16 20 L 4 20 C 1.791 20 0 18.209 0 16 L 0 4 Z",
    fill: "rgb(255,255,255)",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 4 0 L 4 1 L 16 1 L 16 0 L 16 -1 L 4 -1 L 4 0 Z M 20 4 L 19 4 L 19 16 L 20 16 L 21 16 L 21 4 L 20 4 Z M 16 20 L 16 19 L 4 19 L 4 20 L 4 21 L 16 21 L 16 20 Z M 0 16 L 1 16 L 1 4 L 0 4 L -1 4 L -1 16 L 0 16 Z M 4 20 L 4 19 C 2.343 19 1 17.657 1 16 L 0 16 L -1 16 C -1 18.761 1.239 21 4 21 L 4 20 Z M 20 16 L 19 16 C 19 17.657 17.657 19 16 19 L 16 20 L 16 21 C 18.761 21 21 18.761 21 16 L 20 16 Z M 16 0 L 16 1 C 17.657 1 19 2.343 19 4 L 20 4 L 21 4 C 21 1.239 18.761 -1 16 -1 L 16 0 Z M 4 0 L 4 -1 C 1.239 -1 -1 1.239 -1 4 L 0 4 L 1 4 C 1 2.343 2.343 1 4 1 L 4 0 Z",
    fill: "rgb(208,213,221)",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body7 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 20,
    height: 20,
    viewBox: "0 0 20 20",
    fill: "none",
    style: {
      position: "relative",
      width: 20,
      height: 20,
      overflow: "hidden",
      borderRadius: 4,
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0,
      color: "var(--surface-disabled)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 4 C 0 1.791 1.791 0 4 0 L 16 0 C 18.209 0 20 1.791 20 4 L 20 16 C 20 18.209 18.209 20 16 20 L 4 20 C 1.791 20 0 18.209 0 16 L 0 4 Z",
    fill: "rgb(242,244,247)",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 4 0 L 4 1 L 16 1 L 16 0 L 16 -1 L 4 -1 L 4 0 Z M 20 4 L 19 4 L 19 16 L 20 16 L 21 16 L 21 4 L 20 4 Z M 16 20 L 16 19 L 4 19 L 4 20 L 4 21 L 16 21 L 16 20 Z M 0 16 L 1 16 L 1 4 L 0 4 L -1 4 L -1 16 L 0 16 Z M 4 20 L 4 19 C 2.343 19 1 17.657 1 16 L 0 16 L -1 16 C -1 18.761 1.239 21 4 21 L 4 20 Z M 20 16 L 19 16 C 19 17.657 17.657 19 16 19 L 16 20 L 16 21 C 18.761 21 21 18.761 21 16 L 20 16 Z M 16 0 L 16 1 C 17.657 1 19 2.343 19 4 L 20 4 L 21 4 C 21 1.239 18.761 -1 16 -1 L 16 0 Z M 4 0 L 4 -1 C 1.239 -1 -1 1.239 -1 4 L 0 4 L 1 4 C 1 2.343 2.343 1 4 1 L 4 0 Z",
    fill: "rgb(234,236,240)",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body8 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      color: "var(--icon-on-action)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "var(--surface-action-primary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      overflow: "hidden",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 10.286,
    height: 6.857,
    viewBox: "0 0 10.286 6.857",
    fill: "none",
    style: {
      position: "absolute",
      left: 2.857,
      top: 4.571,
      width: 10.286,
      height: 6.857
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 10.927 0.631 C 11.276 0.277 11.271 -0.293 10.917 -0.642 C 10.562 -0.99 9.992 -0.985 9.644 -0.631 L 10.286 0 L 10.927 0.631 Z M 3.543 6.857 L 2.917 7.504 C 3.272 7.848 3.838 7.841 4.185 7.488 L 3.543 6.857 Z M 0.626 2.782 C 0.269 2.436 -0.301 2.446 -0.647 2.803 C -0.992 3.16 -0.983 3.73 -0.626 4.075 L 0 3.429 L 0.626 2.782 Z M 10.286 0 L 9.644 -0.631 L 2.901 6.226 L 3.543 6.857 L 4.185 7.488 L 10.927 0.631 L 10.286 0 Z M 3.543 6.857 L 4.169 6.21 L 0.626 2.782 L 0 3.429 L -0.626 4.075 L 2.917 7.504 L 3.543 6.857 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body9 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      color: "var(--icon-disabled)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "var(--surface-disabled)",
      boxShadow: "inset 0 0 0 1px var(--border-disabled)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      overflow: "hidden",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 10.286,
    height: 6.857,
    viewBox: "0 0 10.286 6.857",
    fill: "none",
    style: {
      position: "absolute",
      left: 2.857,
      top: 4.571,
      width: 10.286,
      height: 6.857
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 10.927 0.631 C 11.276 0.277 11.271 -0.293 10.917 -0.642 C 10.562 -0.99 9.992 -0.985 9.644 -0.631 L 10.286 0 L 10.927 0.631 Z M 3.543 6.857 L 2.917 7.504 C 3.272 7.848 3.838 7.841 4.185 7.488 L 3.543 6.857 Z M 0.626 2.782 C 0.269 2.436 -0.301 2.446 -0.647 2.803 C -0.992 3.16 -0.983 3.73 -0.626 4.075 L 0 3.429 L 0.626 2.782 Z M 10.286 0 L 9.644 -0.631 L 2.901 6.226 L 3.543 6.857 L 4.185 7.488 L 10.927 0.631 L 10.286 0 Z M 3.543 6.857 L 4.169 6.21 L 0.626 2.782 L 0 3.429 L -0.626 4.075 L 2.917 7.504 L 3.543 6.857 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body10 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      color: "var(--icon-on-action)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "var(--surface-action-primary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      overflow: "hidden",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 8.686,
    height: 1.800,
    viewBox: "0 -0.900 8.686 1.800",
    fill: "none",
    style: {
      position: "absolute",
      left: 3.657,
      top: 8,
      width: 8.686,
      height: 1.7999999523162842
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 -0.9 C -0.497 -0.9 -0.9 -0.497 -0.9 0 C -0.9 0.497 -0.497 0.9 0 0.9 L 0 0 L 0 -0.9 Z M 8.686 0.9 C 9.183 0.9 9.586 0.497 9.586 0 C 9.586 -0.497 9.183 -0.9 8.686 -0.9 L 8.686 0 L 8.686 0.9 Z M 0 0 L 0 0.9 L 8.686 0.9 L 8.686 0 L 8.686 -0.9 L 0 -0.9 L 0 0 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body11 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      color: "var(--icon-disabled)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "var(--surface-disabled)",
      boxShadow: "inset 0 0 0 1px var(--border-disabled)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      overflow: "hidden",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 8.686,
    height: 1.800,
    viewBox: "0 -0.900 8.686 1.800",
    fill: "none",
    style: {
      position: "absolute",
      left: 3.657,
      top: 8,
      width: 8.686,
      height: 1.7999999523162842
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 -0.9 C -0.497 -0.9 -0.9 -0.497 -0.9 0 C -0.9 0.497 -0.497 0.9 0 0.9 L 0 0 L 0 -0.9 Z M 8.686 0.9 C 9.183 0.9 9.586 0.497 9.586 0 C 9.586 -0.497 9.183 -0.9 8.686 -0.9 L 8.686 0 L 8.686 0.9 Z M 0 0 L 0 0.9 L 8.686 0.9 L 8.686 0 L 8.686 -0.9 L 0 -0.9 L 0 0 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __impls = {
    // figma: Size=sm, Checked=Unchecked, State=Default
    "size=sm|checked=unchecked|state=default": __body0,
    // figma: Size=sm, Checked=Unchecked, State=Focused
    "size=sm|checked=unchecked|state=focused": __body0,
    // figma: Size=sm, Checked=Unchecked, State=Disabled
    "size=sm|checked=unchecked|state=disabled": __body1,
    // figma: Size=sm, Checked=Checked, State=Default
    "size=sm|checked=checked|state=default": __body2,
    // figma: Size=sm, Checked=Checked, State=Focused
    "size=sm|checked=checked|state=focused": __body2,
    // figma: Size=sm, Checked=Checked, State=Disabled
    "size=sm|checked=checked|state=disabled": __body3,
    // figma: Size=sm, Checked=Indeterminate, State=Default
    "size=sm|checked=indeterminate|state=default": __body4,
    // figma: Size=sm, Checked=Indeterminate, State=Focused
    "size=sm|checked=indeterminate|state=focused": __body4,
    // figma: Size=sm, Checked=Indeterminate, State=Disabled
    "size=sm|checked=indeterminate|state=disabled": __body5,
    // figma: Size=md, Checked=Unchecked, State=Default
    "size=md|checked=unchecked|state=default": __body6,
    // figma: Size=md, Checked=Unchecked, State=Focused
    "size=md|checked=unchecked|state=focused": __body6,
    // figma: Size=md, Checked=Unchecked, State=Disabled
    "size=md|checked=unchecked|state=disabled": __body7,
    // figma: Size=md, Checked=Checked, State=Default
    "size=md|checked=checked|state=default": __body8,
    // figma: Size=md, Checked=Checked, State=Focused
    "size=md|checked=checked|state=focused": __body8,
    // figma: Size=md, Checked=Checked, State=Disabled
    "size=md|checked=checked|state=disabled": __body9,
    // figma: Size=md, Checked=Indeterminate, State=Default
    "size=md|checked=indeterminate|state=default": __body10,
    // figma: Size=md, Checked=Indeterminate, State=Focused
    "size=md|checked=indeterminate|state=focused": __body10,
    // figma: Size=md, Checked=Indeterminate, State=Disabled
    "size=md|checked=indeterminate|state=disabled": __body11
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { Checkbox, __ds_default_components_forms_Checkbox_i1jt6f: Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
// figma node: 14:68 Radio (12 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "size=" + __venc(p.size) + '|' + "selected=" + __venc(p.selected) + '|' + "state=" + __venc(p.state);
function Radio(_p = {}) {
  const props = {
    ..._p,
    label: _p.label ?? "Monthly billing",
    size: _p.size ?? "sm",
    supportingText: _p.supportingText ?? "Cancel or change your plan any time.",
    selected: _p.selected ?? "unselected",
    showSupportingText: _p.showSupportingText ?? false,
    state: _p.state ?? "default"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 16,
    height: 16,
    viewBox: "0 0 16 16",
    fill: "none",
    style: {
      position: "relative",
      width: 16,
      height: 16,
      overflow: "hidden",
      borderRadius: 9999,
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0,
      color: "var(--surface-primary)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 8 C 0 3.582 3.582 0 8 0 L 8 0 C 12.418 0 16 3.582 16 8 L 16 8 C 16 12.418 12.418 16 8 16 L 8 16 C 3.582 16 0 12.418 0 8 L 0 8 Z",
    fill: "rgb(255,255,255)",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 0 8 M 16 8 M 16 8 M 0 8 M 8 0 M 16 8 M 8 16 M 0 8 M 8 16 L 8 15 C 4.134 15 1 11.866 1 8 L 0 8 L -1 8 C -1 12.971 3.029 17 8 17 L 8 16 Z M 16 8 L 15 8 C 15 11.866 11.866 15 8 15 L 8 16 L 8 17 C 12.971 17 17 12.971 17 8 L 16 8 Z M 8 0 L 8 1 C 11.866 1 15 4.134 15 8 L 16 8 L 17 8 C 17 3.029 12.971 -1 8 -1 L 8 0 Z M 8 0 L 8 -1 C 3.029 -1 -1 3.029 -1 8 L 0 8 L 1 8 C 1 4.134 4.134 1 8 1 L 8 0 Z",
    fill: "rgb(208,213,221)",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 16,
    height: 16,
    viewBox: "0 0 16 16",
    fill: "none",
    style: {
      position: "relative",
      width: 16,
      height: 16,
      overflow: "hidden",
      borderRadius: 9999,
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0,
      color: "var(--surface-disabled)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 8 C 0 3.582 3.582 0 8 0 L 8 0 C 12.418 0 16 3.582 16 8 L 16 8 C 16 12.418 12.418 16 8 16 L 8 16 C 3.582 16 0 12.418 0 8 L 0 8 Z",
    fill: "rgb(242,244,247)",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 0 8 M 16 8 M 16 8 M 0 8 M 8 0 M 16 8 M 8 16 M 0 8 M 8 16 L 8 15 C 4.134 15 1 11.866 1 8 L 0 8 L -1 8 C -1 12.971 3.029 17 8 17 L 8 16 Z M 16 8 L 15 8 C 15 11.866 11.866 15 8 15 L 8 16 L 8 17 C 12.971 17 17 12.971 17 8 L 16 8 Z M 8 0 L 8 1 C 11.866 1 15 4.134 15 8 L 16 8 L 17 8 C 17 3.029 12.971 -1 8 -1 L 8 0 Z M 8 0 L 8 -1 C 3.029 -1 -1 3.029 -1 8 L 0 8 L 1 8 C 1 4.134 4.134 1 8 1 L 8 0 Z",
    fill: "rgb(234,236,240)",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-primary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-on-action)",
      flexShrink: 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-disabled)",
      boxShadow: "inset 0 0 0 1px var(--border-disabled)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--icon-disabled)",
      flexShrink: 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body4 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 20,
    height: 20,
    viewBox: "0 0 20 20",
    fill: "none",
    style: {
      position: "relative",
      width: 20,
      height: 20,
      overflow: "hidden",
      borderRadius: 9999,
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0,
      color: "var(--surface-primary)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 10 C 0 4.477 4.477 0 10 0 L 10 0 C 15.523 0 20 4.477 20 10 L 20 10 C 20 15.523 15.523 20 10 20 L 10 20 C 4.477 20 0 15.523 0 10 L 0 10 Z",
    fill: "rgb(255,255,255)",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 0 10 M 20 10 M 20 10 M 0 10 M 10 0 M 20 10 M 10 20 M 0 10 M 10 20 L 10 19 C 5.029 19 1 14.971 1 10 L 0 10 L -1 10 C -1 16.075 3.925 21 10 21 L 10 20 Z M 20 10 L 19 10 C 19 14.971 14.971 19 10 19 L 10 20 L 10 21 C 16.075 21 21 16.075 21 10 L 20 10 Z M 10 0 L 10 1 C 14.971 1 19 5.029 19 10 L 20 10 L 21 10 C 21 3.925 16.075 -1 10 -1 L 10 0 Z M 10 0 L 10 -1 C 3.925 -1 -1 3.925 -1 10 L 0 10 L 1 10 C 1 5.029 5.029 1 10 1 L 10 0 Z",
    fill: "rgb(208,213,221)",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body5 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 20,
    height: 20,
    viewBox: "0 0 20 20",
    fill: "none",
    style: {
      position: "relative",
      width: 20,
      height: 20,
      overflow: "hidden",
      borderRadius: 9999,
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0,
      color: "var(--surface-disabled)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 10 C 0 4.477 4.477 0 10 0 L 10 0 C 15.523 0 20 4.477 20 10 L 20 10 C 20 15.523 15.523 20 10 20 L 10 20 C 4.477 20 0 15.523 0 10 L 0 10 Z",
    fill: "rgb(242,244,247)",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 0 10 M 20 10 M 20 10 M 0 10 M 10 0 M 20 10 M 10 20 M 0 10 M 10 20 L 10 19 C 5.029 19 1 14.971 1 10 L 0 10 L -1 10 C -1 16.075 3.925 21 10 21 L 10 20 Z M 20 10 L 19 10 C 19 14.971 14.971 19 10 19 L 10 20 L 10 21 C 16.075 21 21 16.075 21 10 L 20 10 Z M 10 0 L 10 1 C 14.971 1 19 5.029 19 10 L 20 10 L 21 10 C 21 3.925 16.075 -1 10 -1 L 10 0 Z M 10 0 L 10 -1 C 3.925 -1 -1 3.925 -1 10 L 0 10 L 1 10 C 1 5.029 5.029 1 10 1 L 10 0 Z",
    fill: "rgb(234,236,240)",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body6 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-primary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      borderRadius: "50%",
      backgroundColor: "var(--icon-on-action)",
      flexShrink: 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body7 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-disabled)",
      boxShadow: "inset 0 0 0 1px var(--border-disabled)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      borderRadius: "50%",
      backgroundColor: "var(--icon-disabled)",
      flexShrink: 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __impls = {
    // figma: Size=sm, Selected=Unselected, State=Default
    "size=sm|selected=unselected|state=default": __body0,
    // figma: Size=sm, Selected=Unselected, State=Focused
    "size=sm|selected=unselected|state=focused": __body0,
    // figma: Size=sm, Selected=Unselected, State=Disabled
    "size=sm|selected=unselected|state=disabled": __body1,
    // figma: Size=sm, Selected=Selected, State=Default
    "size=sm|selected=selected|state=default": __body2,
    // figma: Size=sm, Selected=Selected, State=Focused
    "size=sm|selected=selected|state=focused": __body2,
    // figma: Size=sm, Selected=Selected, State=Disabled
    "size=sm|selected=selected|state=disabled": __body3,
    // figma: Size=md, Selected=Unselected, State=Default
    "size=md|selected=unselected|state=default": __body4,
    // figma: Size=md, Selected=Unselected, State=Focused
    "size=md|selected=unselected|state=focused": __body4,
    // figma: Size=md, Selected=Unselected, State=Disabled
    "size=md|selected=unselected|state=disabled": __body5,
    // figma: Size=md, Selected=Selected, State=Default
    "size=md|selected=selected|state=default": __body6,
    // figma: Size=md, Selected=Selected, State=Focused
    "size=md|selected=selected|state=focused": __body6,
    // figma: Size=md, Selected=Selected, State=Disabled
    "size=md|selected=selected|state=disabled": __body7
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { Radio, __ds_default_components_forms_Radio_jyiy9r: Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Toggle.jsx
try { (() => {
// figma node: 11:74 Toggle (12 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "size=" + __venc(p.size) + '|' + "checked=" + __venc(p.checked) + '|' + "state=" + __venc(p.state);
function Toggle(_p = {}) {
  const props = {
    ..._p,
    label: _p.label ?? "Email notifications",
    size: _p.size ?? "sm",
    supportingText: _p.supportingText ?? "Receive a digest once per week.",
    checked: _p.checked ?? "off",
    showSupportingText: _p.showSupportingText ?? false,
    showLabel: _p.showLabel ?? true,
    state: _p.state ?? "default"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 36,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      display: "flex",
      flexDirection: "row",
      padding: "0px 2px 0px 2px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      borderRadius: "50%",
      backgroundColor: "var(--surface-primary)",
      flexShrink: 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 36,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-disabled)",
      display: "flex",
      flexDirection: "row",
      padding: "0px 2px 0px 2px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      borderRadius: "50%",
      backgroundColor: "var(--surface-primary)",
      flexShrink: 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 36,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-primary-default)",
      display: "flex",
      flexDirection: "row",
      padding: "0px 2px 0px 2px",
      justifyContent: "flex-end",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      borderRadius: "50%",
      backgroundColor: "var(--surface-primary)",
      flexShrink: 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 36,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-disabled)",
      display: "flex",
      flexDirection: "row",
      padding: "0px 2px 0px 2px",
      justifyContent: "flex-end",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      borderRadius: "50%",
      backgroundColor: "var(--surface-primary)",
      flexShrink: 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body4 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 44,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      display: "flex",
      flexDirection: "row",
      padding: "0px 2px 0px 2px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      borderRadius: "50%",
      backgroundColor: "var(--surface-primary)",
      flexShrink: 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body5 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 44,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-disabled)",
      display: "flex",
      flexDirection: "row",
      padding: "0px 2px 0px 2px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      borderRadius: "50%",
      backgroundColor: "var(--surface-primary)",
      flexShrink: 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body6 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 44,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-primary-default)",
      display: "flex",
      flexDirection: "row",
      padding: "0px 2px 0px 2px",
      justifyContent: "flex-end",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      borderRadius: "50%",
      backgroundColor: "var(--surface-primary)",
      flexShrink: 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __body7 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 44,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-disabled)",
      display: "flex",
      flexDirection: "row",
      padding: "0px 2px 0px 2px",
      justifyContent: "flex-end",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      borderRadius: "50%",
      backgroundColor: "var(--surface-primary)",
      flexShrink: 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.label), props.showSupportingText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.supportingText)));
  const __impls = {
    // figma: Size=sm, Checked=Off, State=Default
    "size=sm|checked=off|state=default": __body0,
    // figma: Size=sm, Checked=Off, State=Focused
    "size=sm|checked=off|state=focused": __body0,
    // figma: Size=sm, Checked=Off, State=Disabled
    "size=sm|checked=off|state=disabled": __body1,
    // figma: Size=sm, Checked=On, State=Default
    "size=sm|checked=on|state=default": __body2,
    // figma: Size=sm, Checked=On, State=Focused
    "size=sm|checked=on|state=focused": __body2,
    // figma: Size=sm, Checked=On, State=Disabled
    "size=sm|checked=on|state=disabled": __body3,
    // figma: Size=md, Checked=Off, State=Default
    "size=md|checked=off|state=default": __body4,
    // figma: Size=md, Checked=Off, State=Focused
    "size=md|checked=off|state=focused": __body4,
    // figma: Size=md, Checked=Off, State=Disabled
    "size=md|checked=off|state=disabled": __body5,
    // figma: Size=md, Checked=On, State=Default
    "size=md|checked=on|state=default": __body6,
    // figma: Size=md, Checked=On, State=Focused
    "size=md|checked=on|state=focused": __body6,
    // figma: Size=md, Checked=On, State=Disabled
    "size=md|checked=on|state=disabled": __body7
  };
  return (__impls[__vkey(props)] ?? __body0)();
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
  size,
  style,
  ...rest
}) {
  const d = __ds_scope.__ds_default_components_icons_icon_data_12stud1$1nb03e1[name];
  if (!d) return null;
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size ?? 16,
    height: size ?? 16,
    viewBox: d.viewBox,
    fill: "none",
    style: {
      color: 'var(--icon-primary)',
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

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const IconArrowRight = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconArrowRight"
}, p));
const IconPlus = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconPlus"
}, p));

// figma node: 5:154 Button (36 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "size=" + __venc(p.size) + '|' + "hierarchy=" + __venc(p.hierarchy) + '|' + "state=" + __venc(p.state);
function Button(_p = {}) {
  const props = {
    ..._p,
    label: _p.label ?? "Button CTA",
    size: _p.size ?? "sm",
    showLeadingIcon: _p.showLeadingIcon ?? false,
    hierarchy: _p.hierarchy ?? "primary",
    showTrailingIcon: _p.showTrailingIcon ?? false,
    state: _p.state ?? "default"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-action-primary-default)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 12px 8px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, null)));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-action-primary-hover)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 12px 8px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, null)));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-disabled)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 12px 8px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-disabled)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, null)));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 12px 8px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, null)));
  const __body4 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-secondary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 12px 8px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, null)));
  const __body5 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-disabled)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 12px 8px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-disabled)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, null)));
  const __body6 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 12px 8px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, null)));
  const __body7 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-secondary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 12px 8px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, null)));
  const __body8 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 12px 8px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-disabled)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, null)));
  const __body9 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-error)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 12px 8px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, null)));
  const __body10 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-action-error-hover)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 12px 8px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, null)));
  const __body11 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-action-primary-default)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body12 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-action-primary-hover)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body13 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-disabled)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-disabled)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body14 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body15 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-secondary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body16 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-disabled)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-disabled)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body17 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body18 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-secondary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body19 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-disabled)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body20 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-error)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body21 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-action-error-hover)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body22 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-action-primary-default)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 20px 12px 20px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-2xl) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-2xl) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body23 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-action-primary-hover)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 20px 12px 20px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-2xl) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-2xl) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body24 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-disabled)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 20px 12px 20px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-2xl) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-2xl) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-disabled)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body25 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 20px 12px 20px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-2xl) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-2xl) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body26 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-secondary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 20px 12px 20px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-2xl) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-2xl) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body27 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-disabled)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 20px 12px 20px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-2xl) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-2xl) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-disabled)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body28 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 20px 12px 20px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-2xl) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-2xl) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body29 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-secondary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 20px 12px 20px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-2xl) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-2xl) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body30 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 20px 12px 20px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-2xl) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-2xl) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-disabled)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body31 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-error)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 20px 12px 20px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-2xl) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-2xl) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __body32 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "var(--surface-action-error-hover)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 20px 12px 20px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-2xl) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-2xl) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconPlus, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "20px",
      color: "var(--text-on-action)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showTrailingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.trailingIcon ?? /*#__PURE__*/React.createElement(IconArrowRight, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })));
  const __impls = {
    // figma: Size=sm, Hierarchy=Primary, State=Default
    "size=sm|hierarchy=primary|state=default": __body0,
    // figma: Size=sm, Hierarchy=Primary, State=Hover
    "size=sm|hierarchy=primary|state=hover": __body1,
    // figma: Size=sm, Hierarchy=Primary, State=Disabled
    "size=sm|hierarchy=primary|state=disabled": __body2,
    // figma: Size=sm, Hierarchy=Secondary, State=Default
    "size=sm|hierarchy=secondary|state=default": __body3,
    // figma: Size=sm, Hierarchy=Secondary, State=Hover
    "size=sm|hierarchy=secondary|state=hover": __body4,
    // figma: Size=sm, Hierarchy=Secondary, State=Disabled
    "size=sm|hierarchy=secondary|state=disabled": __body5,
    // figma: Size=sm, Hierarchy=Tertiary, State=Default
    "size=sm|hierarchy=tertiary|state=default": __body6,
    // figma: Size=sm, Hierarchy=Tertiary, State=Hover
    "size=sm|hierarchy=tertiary|state=hover": __body7,
    // figma: Size=sm, Hierarchy=Tertiary, State=Disabled
    "size=sm|hierarchy=tertiary|state=disabled": __body8,
    // figma: Size=sm, Hierarchy=Destructive, State=Default
    "size=sm|hierarchy=destructive|state=default": __body9,
    // figma: Size=sm, Hierarchy=Destructive, State=Hover
    "size=sm|hierarchy=destructive|state=hover": __body10,
    // figma: Size=sm, Hierarchy=Destructive, State=Disabled
    "size=sm|hierarchy=destructive|state=disabled": __body2,
    // figma: Size=md, Hierarchy=Primary, State=Default
    "size=md|hierarchy=primary|state=default": __body11,
    // figma: Size=md, Hierarchy=Primary, State=Hover
    "size=md|hierarchy=primary|state=hover": __body12,
    // figma: Size=md, Hierarchy=Primary, State=Disabled
    "size=md|hierarchy=primary|state=disabled": __body13,
    // figma: Size=md, Hierarchy=Secondary, State=Default
    "size=md|hierarchy=secondary|state=default": __body14,
    // figma: Size=md, Hierarchy=Secondary, State=Hover
    "size=md|hierarchy=secondary|state=hover": __body15,
    // figma: Size=md, Hierarchy=Secondary, State=Disabled
    "size=md|hierarchy=secondary|state=disabled": __body16,
    // figma: Size=md, Hierarchy=Tertiary, State=Default
    "size=md|hierarchy=tertiary|state=default": __body17,
    // figma: Size=md, Hierarchy=Tertiary, State=Hover
    "size=md|hierarchy=tertiary|state=hover": __body18,
    // figma: Size=md, Hierarchy=Tertiary, State=Disabled
    "size=md|hierarchy=tertiary|state=disabled": __body19,
    // figma: Size=md, Hierarchy=Destructive, State=Default
    "size=md|hierarchy=destructive|state=default": __body20,
    // figma: Size=md, Hierarchy=Destructive, State=Hover
    "size=md|hierarchy=destructive|state=hover": __body21,
    // figma: Size=md, Hierarchy=Destructive, State=Disabled
    "size=md|hierarchy=destructive|state=disabled": __body13,
    // figma: Size=lg, Hierarchy=Primary, State=Default
    "size=lg|hierarchy=primary|state=default": __body22,
    // figma: Size=lg, Hierarchy=Primary, State=Hover
    "size=lg|hierarchy=primary|state=hover": __body23,
    // figma: Size=lg, Hierarchy=Primary, State=Disabled
    "size=lg|hierarchy=primary|state=disabled": __body24,
    // figma: Size=lg, Hierarchy=Secondary, State=Default
    "size=lg|hierarchy=secondary|state=default": __body25,
    // figma: Size=lg, Hierarchy=Secondary, State=Hover
    "size=lg|hierarchy=secondary|state=hover": __body26,
    // figma: Size=lg, Hierarchy=Secondary, State=Disabled
    "size=lg|hierarchy=secondary|state=disabled": __body27,
    // figma: Size=lg, Hierarchy=Tertiary, State=Default
    "size=lg|hierarchy=tertiary|state=default": __body28,
    // figma: Size=lg, Hierarchy=Tertiary, State=Hover
    "size=lg|hierarchy=tertiary|state=hover": __body29,
    // figma: Size=lg, Hierarchy=Tertiary, State=Disabled
    "size=lg|hierarchy=tertiary|state=disabled": __body30,
    // figma: Size=lg, Hierarchy=Destructive, State=Default
    "size=lg|hierarchy=destructive|state=default": __body31,
    // figma: Size=lg, Hierarchy=Destructive, State=Hover
    "size=lg|hierarchy=destructive|state=hover": __body32,
    // figma: Size=lg, Hierarchy=Destructive, State=Disabled
    "size=lg|hierarchy=destructive|state=disabled": __body24
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { Button, __ds_default_components_buttons_Button_1babiwk: Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/buttons/ButtonGroupItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const IconSettings = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconSettings"
}, p));

// figma node: 21:74 Button group item (12 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "position=" + __venc(p.position) + '|' + "state=" + __venc(p.state);
function ButtonGroupItem(_p = {}) {
  const props = {
    ..._p,
    label: _p.label ?? "Label",
    position: _p.position ?? "left",
    showIcon: _p.showIcon ?? false,
    state: _p.state ?? "default"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: "8px 0px 0px 8px",
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: "8px 0px 0px 8px",
      backgroundColor: "var(--surface-secondary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: "8px 0px 0px 8px",
      backgroundColor: "var(--surface-action-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: "8px 0px 0px 8px",
      backgroundColor: "var(--surface-disabled)",
      boxShadow: "inset 0 0 0 1px var(--border-disabled)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body4 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      backgroundColor: "var(--surface-primary)",
      borderTop: "1px solid var(--border-primary)",
      borderRight: "1px solid var(--border-primary)",
      borderBottom: "1px solid var(--border-primary)",
      borderLeft: "1px solid var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body5 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      backgroundColor: "var(--surface-secondary)",
      borderTop: "1px solid var(--border-primary)",
      borderRight: "1px solid var(--border-primary)",
      borderBottom: "1px solid var(--border-primary)",
      borderLeft: "1px solid var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body6 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      backgroundColor: "var(--surface-action-secondary-default)",
      borderTop: "1px solid var(--border-action-primary)",
      borderRight: "1px solid var(--border-action-primary)",
      borderBottom: "1px solid var(--border-action-primary)",
      borderLeft: "1px solid var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body7 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      backgroundColor: "var(--surface-disabled)",
      borderTop: "1px solid var(--border-disabled)",
      borderRight: "1px solid var(--border-disabled)",
      borderBottom: "1px solid var(--border-disabled)",
      borderLeft: "1px solid var(--border-disabled)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body8 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: "0px 8px 8px 0px",
      backgroundColor: "var(--surface-primary)",
      borderTop: "1px solid var(--border-primary)",
      borderRight: "1px solid var(--border-primary)",
      borderBottom: "1px solid var(--border-primary)",
      borderLeft: "1px solid var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body9 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: "0px 8px 8px 0px",
      backgroundColor: "var(--surface-secondary)",
      borderTop: "1px solid var(--border-primary)",
      borderRight: "1px solid var(--border-primary)",
      borderBottom: "1px solid var(--border-primary)",
      borderLeft: "1px solid var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body10 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: "0px 8px 8px 0px",
      backgroundColor: "var(--surface-action-secondary-default)",
      borderTop: "1px solid var(--border-action-primary)",
      borderRight: "1px solid var(--border-action-primary)",
      borderBottom: "1px solid var(--border-action-primary)",
      borderLeft: "1px solid var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __body11 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: "0px 8px 8px 0px",
      backgroundColor: "var(--surface-disabled)",
      borderTop: "1px solid var(--border-disabled)",
      borderRight: "1px solid var(--border-disabled)",
      borderBottom: "1px solid var(--border-disabled)",
      borderLeft: "1px solid var(--border-disabled)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "8px 16px 8px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label));
  const __impls = {
    // figma: Position=Left, State=Default
    "position=left|state=default": __body0,
    // figma: Position=Left, State=Hover
    "position=left|state=hover": __body1,
    // figma: Position=Left, State=Selected
    "position=left|state=selected": __body2,
    // figma: Position=Left, State=Disabled
    "position=left|state=disabled": __body3,
    // figma: Position=Middle, State=Default
    "position=middle|state=default": __body4,
    // figma: Position=Middle, State=Hover
    "position=middle|state=hover": __body5,
    // figma: Position=Middle, State=Selected
    "position=middle|state=selected": __body6,
    // figma: Position=Middle, State=Disabled
    "position=middle|state=disabled": __body7,
    // figma: Position=Right, State=Default
    "position=right|state=default": __body8,
    // figma: Position=Right, State=Hover
    "position=right|state=hover": __body9,
    // figma: Position=Right, State=Selected
    "position=right|state=selected": __body10,
    // figma: Position=Right, State=Disabled
    "position=right|state=disabled": __body11
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { ButtonGroupItem, __ds_default_components_buttons_ButtonGroupItem_mkj9v4: ButtonGroupItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/ButtonGroupItem.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const IconUser = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconUser"
}, p));

// figma node: 13:62 Avatar (15 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "size=" + __venc(p.size) + '|' + "type=" + __venc(p.type);
function Avatar(_p = {}) {
  const props = {
    ..._p,
    initials: _p.initials ?? "OR",
    size: _p.size ?? "xs",
    showStatus: _p.showStatus ?? false,
    type: _p.type ?? "initials"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 24,
      height: 24,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0
    }
  }, props.initials), props.showStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 17,
      top: 17,
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--surface-success)",
      boxShadow: "inset 0 0 0 1.500px var(--surface-primary)"
    }
  }));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 24,
      height: 24,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 14,
      height: 14,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconUser, {
    style: {
      transform: "scale(0.875, 0.875)",
      transformOrigin: "0 0"
    }
  })), props.showStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 17,
      top: 17,
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--surface-success)",
      boxShadow: "inset 0 0 0 1.500px var(--surface-primary)"
    }
  }));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 24,
      height: 24,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      background: "linear-gradient(90deg, rgb(161,178,250) 0.00%, rgb(69,77,232) 100.00%)",
      flexGrow: 1,
      alignSelf: "stretch"
    }
  }), props.showStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 17,
      top: 17,
      width: 6,
      height: 6,
      borderRadius: "50%",
      backgroundColor: "var(--surface-success)",
      boxShadow: "inset 0 0 0 1.500px var(--surface-primary)"
    }
  }));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 32,
      height: 32,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0
    }
  }, props.initials), props.showStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 23,
      top: 23,
      width: 8,
      height: 8,
      borderRadius: "50%",
      backgroundColor: "var(--surface-success)",
      boxShadow: "inset 0 0 0 1.500px var(--surface-primary)"
    }
  }));
  const __body4 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 32,
      height: 32,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconUser, null)), props.showStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 23,
      top: 23,
      width: 8,
      height: 8,
      borderRadius: "50%",
      backgroundColor: "var(--surface-success)",
      boxShadow: "inset 0 0 0 1.500px var(--surface-primary)"
    }
  }));
  const __body5 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 32,
      height: 32,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      background: "linear-gradient(90deg, rgb(161,178,250) 0.00%, rgb(69,77,232) 100.00%)",
      flexGrow: 1,
      alignSelf: "stretch"
    }
  }), props.showStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 23,
      top: 23,
      width: 8,
      height: 8,
      borderRadius: "50%",
      backgroundColor: "var(--surface-success)",
      boxShadow: "inset 0 0 0 1.500px var(--surface-primary)"
    }
  }));
  const __body6 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 40,
      height: 40,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0
    }
  }, props.initials), props.showStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 29,
      top: 29,
      width: 10,
      height: 10,
      borderRadius: "50%",
      backgroundColor: "var(--surface-success)",
      boxShadow: "inset 0 0 0 1.500px var(--surface-primary)"
    }
  }));
  const __body7 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 40,
      height: 40,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconUser, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), props.showStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 29,
      top: 29,
      width: 10,
      height: 10,
      borderRadius: "50%",
      backgroundColor: "var(--surface-success)",
      boxShadow: "inset 0 0 0 1.500px var(--surface-primary)"
    }
  }));
  const __body8 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 40,
      height: 40,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      background: "linear-gradient(90deg, rgb(161,178,250) 0.00%, rgb(69,77,232) 100.00%)",
      flexGrow: 1,
      alignSelf: "stretch"
    }
  }), props.showStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 29,
      top: 29,
      width: 10,
      height: 10,
      borderRadius: "50%",
      backgroundColor: "var(--surface-success)",
      boxShadow: "inset 0 0 0 1.500px var(--surface-primary)"
    }
  }));
  const __body9 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 48,
      height: 48,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0
    }
  }, props.initials), props.showStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 35,
      top: 35,
      width: 12,
      height: 12,
      borderRadius: "50%",
      backgroundColor: "var(--surface-success)",
      boxShadow: "inset 0 0 0 1.500px var(--surface-primary)"
    }
  }));
  const __body10 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 48,
      height: 48,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 24,
      height: 24,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconUser, {
    style: {
      transform: "scale(1.500, 1.500)",
      transformOrigin: "0 0"
    }
  })), props.showStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 35,
      top: 35,
      width: 12,
      height: 12,
      borderRadius: "50%",
      backgroundColor: "var(--surface-success)",
      boxShadow: "inset 0 0 0 1.500px var(--surface-primary)"
    }
  }));
  const __body11 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 48,
      height: 48,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      background: "linear-gradient(90deg, rgb(161,178,250) 0.00%, rgb(69,77,232) 100.00%)",
      flexGrow: 1,
      alignSelf: "stretch"
    }
  }), props.showStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 35,
      top: 35,
      width: 12,
      height: 12,
      borderRadius: "50%",
      backgroundColor: "var(--surface-success)",
      boxShadow: "inset 0 0 0 1.500px var(--surface-primary)"
    }
  }));
  const __body12 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 56,
      height: 56,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0
    }
  }, props.initials), props.showStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 41,
      top: 41,
      width: 14,
      height: 14,
      borderRadius: "50%",
      backgroundColor: "var(--surface-success)",
      boxShadow: "inset 0 0 0 1.500px var(--surface-primary)"
    }
  }));
  const __body13 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 56,
      height: 56,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 28,
      height: 28,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconUser, {
    style: {
      transform: "scale(1.750, 1.750)",
      transformOrigin: "0 0"
    }
  })), props.showStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 41,
      top: 41,
      width: 14,
      height: 14,
      borderRadius: "50%",
      backgroundColor: "var(--surface-success)",
      boxShadow: "inset 0 0 0 1.500px var(--surface-primary)"
    }
  }));
  const __body14 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 56,
      height: 56,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-quaternary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      background: "linear-gradient(90deg, rgb(161,178,250) 0.00%, rgb(69,77,232) 100.00%)",
      flexGrow: 1,
      alignSelf: "stretch"
    }
  }), props.showStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 41,
      top: 41,
      width: 14,
      height: 14,
      borderRadius: "50%",
      backgroundColor: "var(--surface-success)",
      boxShadow: "inset 0 0 0 1.500px var(--surface-primary)"
    }
  }));
  const __impls = {
    // figma: Size=xs, Type=Initials
    "size=xs|type=initials": __body0,
    // figma: Size=xs, Type=Icon
    "size=xs|type=icon": __body1,
    // figma: Size=xs, Type=Image
    "size=xs|type=image": __body2,
    // figma: Size=sm, Type=Initials
    "size=sm|type=initials": __body3,
    // figma: Size=sm, Type=Icon
    "size=sm|type=icon": __body4,
    // figma: Size=sm, Type=Image
    "size=sm|type=image": __body5,
    // figma: Size=md, Type=Initials
    "size=md|type=initials": __body6,
    // figma: Size=md, Type=Icon
    "size=md|type=icon": __body7,
    // figma: Size=md, Type=Image
    "size=md|type=image": __body8,
    // figma: Size=lg, Type=Initials
    "size=lg|type=initials": __body9,
    // figma: Size=lg, Type=Icon
    "size=lg|type=icon": __body10,
    // figma: Size=lg, Type=Image
    "size=lg|type=image": __body11,
    // figma: Size=xl, Type=Initials
    "size=xl|type=initials": __body12,
    // figma: Size=xl, Type=Icon
    "size=xl|type=icon": __body13,
    // figma: Size=xl, Type=Image
    "size=xl|type=image": __body14
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { Avatar, __ds_default_components_data_display_Avatar_1q90n9h: Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const IconMoreHorizontal = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconMoreHorizontal"
}, p));

// figma node: 17:52 Card (4 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "elevation=" + __venc(p.elevation) + '|' + "media=" + __venc(p.media);
function Card(_p = {}) {
  const props = {
    ..._p,
    title: _p.title ?? "Quarterly revenue",
    elevation: _p.elevation ?? "flat",
    showMenu: _p.showMenu ?? true,
    description: _p.description ?? "Revenue grew 18% against the previous quarter, driven mostly by renewals in the enterprise tier.",
    media: _p.media ?? "none",
    showFooter: _p.showFooter ?? true,
    actionLabel: _p.actionLabel ?? "View report"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 360,
      overflow: "hidden",
      borderRadius: 12,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      gap: 8,
      padding: "20px 20px 20px 20px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-2xl) * 1px)",
      paddingTop: "calc(var(--spacing-2xl) * 1px)",
      paddingRight: "calc(var(--spacing-2xl) * 1px)",
      paddingBottom: "calc(var(--spacing-2xl) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "row",
      gap: 12,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexGrow: 1
    }
  }, props.title), props.showMenu && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconMoreHorizontal, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.description), props.showFooter && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "row",
      gap: 12,
      padding: "8px 0px 8px 0px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      whiteSpace: "nowrap",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0
    }
  }, props.actionLabel))));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 360,
      overflow: "hidden",
      borderRadius: 12,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 160,
      background: "linear-gradient(108.435deg, rgb(161,178,250) -8.39%, rgb(46,48,130) 69.03%)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      gap: 8,
      padding: "20px 20px 20px 20px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-2xl) * 1px)",
      paddingTop: "calc(var(--spacing-2xl) * 1px)",
      paddingRight: "calc(var(--spacing-2xl) * 1px)",
      paddingBottom: "calc(var(--spacing-2xl) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "row",
      gap: 12,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexGrow: 1
    }
  }, props.title), props.showMenu && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconMoreHorizontal, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.description), props.showFooter && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "row",
      gap: 12,
      padding: "8px 0px 8px 0px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      whiteSpace: "nowrap",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0
    }
  }, props.actionLabel))));
  const __impls = {
    // figma: Elevation=Flat, Media=None
    "elevation=flat|media=none": __body0,
    // figma: Elevation=Flat, Media=Image
    "elevation=flat|media=image": __body1,
    // figma: Elevation=Raised, Media=None
    "elevation=raised|media=none": __body0,
    // figma: Elevation=Raised, Media=Image
    "elevation=raised|media=image": __body1
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { Card, __ds_default_components_data_display_Card_dmhxpc: Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Card.jsx", error: String((e && e.message) || e) }); }

// components/data-display/TableCell.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const IconChevronDown = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconChevronDown"
}, p));
const IconMoreHorizontal = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconMoreHorizontal"
}, p));

// figma node: 19:54 Table cell (10 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "type=" + __venc(p.type) + '|' + "state=" + __venc(p.state);
function TableCell(_p = {}) {
  const props = {
    ..._p,
    value: _p.value ?? "Acme Corporation",
    type: _p.type ?? "header",
    supporting: _p.supporting ?? "olivia@untitled.com",
    state: _p.state ?? "default"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      backgroundColor: "var(--surface-secondary)",
      borderTop: "1px solid var(--border-secondary)",
      borderRight: "1px solid var(--border-secondary)",
      borderBottom: "1px solid var(--border-secondary)",
      borderLeft: "1px solid var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "16px 24px 16px 24px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-3xl) * 1px)",
      paddingTop: "calc(var(--spacing-xl) * 1px)",
      paddingRight: "calc(var(--spacing-3xl) * 1px)",
      paddingBottom: "calc(var(--spacing-xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexGrow: 1,
      alignSelf: "stretch"
    }
  }, props.value), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 14,
      height: 14,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconChevronDown, {
    style: {
      transform: "scale(0.875, 0.875)",
      transformOrigin: "0 0"
    }
  })));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      backgroundColor: "var(--surface-primary)",
      borderTop: "1px solid var(--border-secondary)",
      borderRight: "1px solid var(--border-secondary)",
      borderBottom: "1px solid var(--border-secondary)",
      borderLeft: "1px solid var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "16px 24px 16px 24px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-3xl) * 1px)",
      paddingTop: "calc(var(--spacing-xl) * 1px)",
      paddingRight: "calc(var(--spacing-3xl) * 1px)",
      paddingBottom: "calc(var(--spacing-xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexGrow: 1,
      alignSelf: "stretch"
    }
  }, props.value));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      backgroundColor: "var(--surface-secondary)",
      borderTop: "1px solid var(--border-secondary)",
      borderRight: "1px solid var(--border-secondary)",
      borderBottom: "1px solid var(--border-secondary)",
      borderLeft: "1px solid var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "16px 24px 16px 24px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-3xl) * 1px)",
      paddingTop: "calc(var(--spacing-xl) * 1px)",
      paddingRight: "calc(var(--spacing-3xl) * 1px)",
      paddingBottom: "calc(var(--spacing-xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexGrow: 1,
      alignSelf: "stretch"
    }
  }, props.value));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      backgroundColor: "var(--surface-primary)",
      borderTop: "1px solid var(--border-secondary)",
      borderRight: "1px solid var(--border-secondary)",
      borderBottom: "1px solid var(--border-secondary)",
      borderLeft: "1px solid var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "16px 24px 16px 24px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-3xl) * 1px)",
      paddingTop: "calc(var(--spacing-xl) * 1px)",
      paddingRight: "calc(var(--spacing-3xl) * 1px)",
      paddingBottom: "calc(var(--spacing-xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 40,
      flexShrink: 0,
      alignSelf: "stretch",
      height: "auto"
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    size: "md",
    type: "initials"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.value), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.supporting)));
  const __body4 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      backgroundColor: "var(--surface-secondary)",
      borderTop: "1px solid var(--border-secondary)",
      borderRight: "1px solid var(--border-secondary)",
      borderBottom: "1px solid var(--border-secondary)",
      borderLeft: "1px solid var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "16px 24px 16px 24px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-3xl) * 1px)",
      paddingTop: "calc(var(--spacing-xl) * 1px)",
      paddingRight: "calc(var(--spacing-3xl) * 1px)",
      paddingBottom: "calc(var(--spacing-xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 40,
      flexShrink: 0,
      alignSelf: "stretch",
      height: "auto"
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    size: "md",
    type: "initials"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.value), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.supporting)));
  const __body5 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      backgroundColor: "var(--surface-primary)",
      borderTop: "1px solid var(--border-secondary)",
      borderRight: "1px solid var(--border-secondary)",
      borderBottom: "1px solid var(--border-secondary)",
      borderLeft: "1px solid var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "16px 24px 16px 24px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-3xl) * 1px)",
      paddingTop: "calc(var(--spacing-xl) * 1px)",
      paddingRight: "calc(var(--spacing-3xl) * 1px)",
      paddingBottom: "calc(var(--spacing-xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 67,
      flexShrink: 0,
      alignSelf: "stretch",
      height: "auto"
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    label: "Active",
    size: "md",
    color: "success",
    style2: "subtle"
  })));
  const __body6 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      backgroundColor: "var(--surface-secondary)",
      borderTop: "1px solid var(--border-secondary)",
      borderRight: "1px solid var(--border-secondary)",
      borderBottom: "1px solid var(--border-secondary)",
      borderLeft: "1px solid var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "16px 24px 16px 24px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-3xl) * 1px)",
      paddingTop: "calc(var(--spacing-xl) * 1px)",
      paddingRight: "calc(var(--spacing-3xl) * 1px)",
      paddingBottom: "calc(var(--spacing-xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 67,
      flexShrink: 0,
      alignSelf: "stretch",
      height: "auto"
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    label: "Active",
    size: "md",
    color: "success",
    style2: "subtle"
  })));
  const __body7 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      backgroundColor: "var(--surface-primary)",
      borderTop: "1px solid var(--border-secondary)",
      borderRight: "1px solid var(--border-secondary)",
      borderBottom: "1px solid var(--border-secondary)",
      borderLeft: "1px solid var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "16px 24px 16px 24px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-3xl) * 1px)",
      paddingTop: "calc(var(--spacing-xl) * 1px)",
      paddingRight: "calc(var(--spacing-3xl) * 1px)",
      paddingBottom: "calc(var(--spacing-xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      flexShrink: 0,
      alignSelf: "stretch",
      height: "auto"
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconMoreHorizontal, null)));
  const __body8 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      backgroundColor: "var(--surface-secondary)",
      borderTop: "1px solid var(--border-secondary)",
      borderRight: "1px solid var(--border-secondary)",
      borderBottom: "1px solid var(--border-secondary)",
      borderLeft: "1px solid var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "16px 24px 16px 24px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-3xl) * 1px)",
      paddingTop: "calc(var(--spacing-xl) * 1px)",
      paddingRight: "calc(var(--spacing-3xl) * 1px)",
      paddingBottom: "calc(var(--spacing-xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      flexShrink: 0,
      alignSelf: "stretch",
      height: "auto"
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconMoreHorizontal, null)));
  const __impls = {
    // figma: Type=Header, State=Default
    "type=header|state=default": __body0,
    // figma: Type=Header, State=Hover
    "type=header|state=hover": __body0,
    // figma: Type=Text, State=Default
    "type=text|state=default": __body1,
    // figma: Type=Text, State=Hover
    "type=text|state=hover": __body2,
    // figma: Type=User, State=Default
    "type=user|state=default": __body3,
    // figma: Type=User, State=Hover
    "type=user|state=hover": __body4,
    // figma: Type=Badge, State=Default
    "type=badge|state=default": __body5,
    // figma: Type=Badge, State=Hover
    "type=badge|state=hover": __body6,
    // figma: Type=Actions, State=Default
    "type=actions|state=default": __body7,
    // figma: Type=Actions, State=Hover
    "type=actions|state=hover": __body8
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { TableCell, __ds_default_components_data_display_TableCell_ctlnvy: TableCell });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/TableCell.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const IconClose = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconClose"
}, p));

// figma node: 14:141 Tag (12 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "size=" + __venc(p.size) + '|' + "state=" + __venc(p.state);
function Tag(_p = {}) {
  const props = {
    ..._p,
    label: _p.label ?? "Design",
    size: _p.size ?? "sm",
    showRemove: _p.showRemove ?? true,
    state: _p.state ?? "default",
    showAvatar: _p.showAvatar ?? false
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 6,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-md) * 1px)",
      paddingTop: "calc(var(--spacing-xxs) * 1px)",
      paddingRight: "calc(var(--spacing-md) * 1px)",
      paddingBottom: "calc(var(--spacing-xxs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showAvatar && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 12,
      height: 12,
      borderRadius: "50%",
      backgroundColor: "var(--surface-action-primary-default)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showRemove && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 12,
      height: 12,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconClose, {
    style: {
      transform: "scale(0.750, 0.750)",
      transformOrigin: "0 0"
    }
  })));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 6,
      backgroundColor: "var(--surface-secondary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-md) * 1px)",
      paddingTop: "calc(var(--spacing-xxs) * 1px)",
      paddingRight: "calc(var(--spacing-md) * 1px)",
      paddingBottom: "calc(var(--spacing-xxs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showAvatar && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 12,
      height: 12,
      borderRadius: "50%",
      backgroundColor: "var(--surface-action-primary-default)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showRemove && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 12,
      height: 12,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconClose, {
    style: {
      transform: "scale(0.750, 0.750)",
      transformOrigin: "0 0"
    }
  })));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 6,
      backgroundColor: "var(--surface-action-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-md) * 1px)",
      paddingTop: "calc(var(--spacing-xxs) * 1px)",
      paddingRight: "calc(var(--spacing-md) * 1px)",
      paddingBottom: "calc(var(--spacing-xxs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showAvatar && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 12,
      height: 12,
      borderRadius: "50%",
      backgroundColor: "var(--surface-action-primary-default)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showRemove && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 12,
      height: 12,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconClose, {
    style: {
      transform: "scale(0.750, 0.750)",
      transformOrigin: "0 0"
    }
  })));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 6,
      backgroundColor: "var(--surface-disabled)",
      boxShadow: "inset 0 0 0 1px var(--border-disabled)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-md) * 1px)",
      paddingTop: "calc(var(--spacing-xxs) * 1px)",
      paddingRight: "calc(var(--spacing-md) * 1px)",
      paddingBottom: "calc(var(--spacing-xxs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showAvatar && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 12,
      height: 12,
      borderRadius: "50%",
      backgroundColor: "var(--surface-action-primary-default)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showRemove && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 12,
      height: 12,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconClose, {
    style: {
      transform: "scale(0.750, 0.750)",
      transformOrigin: "0 0"
    }
  })));
  const __body4 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 6,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "4px 12px 4px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-xs) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-xs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showAvatar && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 14,
      height: 14,
      borderRadius: "50%",
      backgroundColor: "var(--surface-action-primary-default)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showRemove && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 14,
      height: 14,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconClose, {
    style: {
      transform: "scale(0.875, 0.875)",
      transformOrigin: "0 0"
    }
  })));
  const __body5 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 6,
      backgroundColor: "var(--surface-secondary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "4px 12px 4px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-xs) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-xs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showAvatar && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 14,
      height: 14,
      borderRadius: "50%",
      backgroundColor: "var(--surface-action-primary-default)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showRemove && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 14,
      height: 14,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconClose, {
    style: {
      transform: "scale(0.875, 0.875)",
      transformOrigin: "0 0"
    }
  })));
  const __body6 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 6,
      backgroundColor: "var(--surface-action-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "4px 12px 4px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-xs) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-xs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showAvatar && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 14,
      height: 14,
      borderRadius: "50%",
      backgroundColor: "var(--surface-action-primary-default)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showRemove && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 14,
      height: 14,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconClose, {
    style: {
      transform: "scale(0.875, 0.875)",
      transformOrigin: "0 0"
    }
  })));
  const __body7 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 6,
      backgroundColor: "var(--surface-disabled)",
      boxShadow: "inset 0 0 0 1px var(--border-disabled)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "4px 12px 4px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-xs) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-xs) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showAvatar && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 14,
      height: 14,
      borderRadius: "50%",
      backgroundColor: "var(--surface-action-primary-default)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showRemove && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 14,
      height: 14,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconClose, {
    style: {
      transform: "scale(0.875, 0.875)",
      transformOrigin: "0 0"
    }
  })));
  const __body8 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 6,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "6px 16px 6px 16px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-sm) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-sm) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showAvatar && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      borderRadius: "50%",
      backgroundColor: "var(--surface-action-primary-default)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showRemove && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconClose, null)));
  const __body9 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 6,
      backgroundColor: "var(--surface-secondary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "6px 16px 6px 16px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-sm) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-sm) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showAvatar && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      borderRadius: "50%",
      backgroundColor: "var(--surface-action-primary-default)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showRemove && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconClose, null)));
  const __body10 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 6,
      backgroundColor: "var(--surface-action-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "6px 16px 6px 16px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-sm) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-sm) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showAvatar && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      borderRadius: "50%",
      backgroundColor: "var(--surface-action-primary-default)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showRemove && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconClose, null)));
  const __body11 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      borderRadius: 6,
      backgroundColor: "var(--surface-disabled)",
      boxShadow: "inset 0 0 0 1px var(--border-disabled)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-sm) * 1px)",
      padding: "6px 16px 6px 16px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-sm) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-sm) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showAvatar && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      borderRadius: "50%",
      backgroundColor: "var(--surface-action-primary-default)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), props.showRemove && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconClose, null)));
  const __impls = {
    // figma: Size=sm, State=Default
    "size=sm|state=default": __body0,
    // figma: Size=sm, State=Hover
    "size=sm|state=hover": __body1,
    // figma: Size=sm, State=Selected
    "size=sm|state=selected": __body2,
    // figma: Size=sm, State=Disabled
    "size=sm|state=disabled": __body3,
    // figma: Size=md, State=Default
    "size=md|state=default": __body4,
    // figma: Size=md, State=Hover
    "size=md|state=hover": __body5,
    // figma: Size=md, State=Selected
    "size=md|state=selected": __body6,
    // figma: Size=md, State=Disabled
    "size=md|state=disabled": __body7,
    // figma: Size=lg, State=Default
    "size=lg|state=default": __body8,
    // figma: Size=lg, State=Hover
    "size=lg|state=hover": __body9,
    // figma: Size=lg, State=Selected
    "size=lg|state=selected": __body10,
    // figma: Size=lg, State=Disabled
    "size=lg|state=disabled": __body11
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { Tag, __ds_default_components_data_display_Tag_1v50dvm: Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Alert.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const IconAlertTriangle = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconAlertTriangle"
}, p));
const IconCheck = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconCheck"
}, p));
const IconClose = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconClose"
}, p));
const IconInfo = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconInfo"
}, p));

// figma node: 12:112 Alert (8 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "color=" + __venc(p.color) + '|' + "emphasis=" + __venc(p.emphasis);
function Alert(_p = {}) {
  const props = {
    ..._p,
    title: _p.title ?? "Update available",
    color: _p.color ?? "info",
    body: _p.body ?? "A new version of the workspace is ready to install.",
    emphasis: _p.emphasis ?? "subtle",
    showDismiss: _p.showDismiss ?? true,
    showActions: _p.showActions ?? true
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 460,
      height: 10,
      borderRadius: 12,
      backgroundColor: "var(--surface-action-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "16px 16px 16px 16px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-xl) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconInfo, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      gap: 4,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body), props.showActions && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 16,
      padding: "8px 0px 8px 0px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.text1 ?? "Dismiss"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0
    }
  }, props.text2 ?? "View details"))), props.showDismiss && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon2 ?? /*#__PURE__*/React.createElement(IconClose, null)));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 460,
      height: 10,
      borderRadius: 12,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "16px 16px 16px 16px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-xl) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconInfo, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      gap: 4,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body), props.showActions && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 16,
      padding: "8px 0px 8px 0px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.text1 ?? "Dismiss"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0
    }
  }, props.text2 ?? "View details"))), props.showDismiss && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon2 ?? /*#__PURE__*/React.createElement(IconClose, null)));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 460,
      height: 10,
      borderRadius: 12,
      backgroundColor: "var(--surface-success-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-success)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "16px 16px 16px 16px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-xl) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconCheck, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      gap: 4,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-success)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body), props.showActions && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 16,
      padding: "8px 0px 8px 0px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.text1 ?? "Dismiss"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-success)",
      flexShrink: 0
    }
  }, props.text2 ?? "View details"))), props.showDismiss && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon2 ?? /*#__PURE__*/React.createElement(IconClose, null)));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 460,
      height: 10,
      borderRadius: 12,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-success)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "16px 16px 16px 16px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-xl) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconCheck, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      gap: 4,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-success)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body), props.showActions && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 16,
      padding: "8px 0px 8px 0px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.text1 ?? "Dismiss"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-success)",
      flexShrink: 0
    }
  }, props.text2 ?? "View details"))), props.showDismiss && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon2 ?? /*#__PURE__*/React.createElement(IconClose, null)));
  const __body4 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 460,
      height: 10,
      borderRadius: 12,
      backgroundColor: "var(--surface-warning-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-warning)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "16px 16px 16px 16px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-xl) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconAlertTriangle, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      gap: 4,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-warning)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body), props.showActions && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 16,
      padding: "8px 0px 8px 0px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.text1 ?? "Dismiss"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-warning)",
      flexShrink: 0
    }
  }, props.text2 ?? "View details"))), props.showDismiss && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon2 ?? /*#__PURE__*/React.createElement(IconClose, null)));
  const __body5 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 460,
      height: 10,
      borderRadius: 12,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-warning)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "16px 16px 16px 16px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-xl) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconAlertTriangle, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      gap: 4,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-warning)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body), props.showActions && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 16,
      padding: "8px 0px 8px 0px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.text1 ?? "Dismiss"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-warning)",
      flexShrink: 0
    }
  }, props.text2 ?? "View details"))), props.showDismiss && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon2 ?? /*#__PURE__*/React.createElement(IconClose, null)));
  const __body6 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 460,
      height: 10,
      borderRadius: 12,
      backgroundColor: "var(--surface-error-secondary-default)",
      boxShadow: "inset 0 0 0 1px var(--border-error)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "16px 16px 16px 16px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-xl) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconAlertTriangle, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      gap: 4,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-error)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body), props.showActions && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 16,
      padding: "8px 0px 8px 0px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.text1 ?? "Dismiss"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-error)",
      flexShrink: 0
    }
  }, props.text2 ?? "View details"))), props.showDismiss && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon2 ?? /*#__PURE__*/React.createElement(IconClose, null)));
  const __body7 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 460,
      height: 10,
      borderRadius: 12,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-error)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "16px 16px 16px 16px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-xl) * 1px)",
      paddingTop: "calc(var(--spacing-xl) * 1px)",
      paddingRight: "calc(var(--spacing-xl) * 1px)",
      paddingBottom: "calc(var(--spacing-xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconAlertTriangle, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      gap: 4,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-error)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body), props.showActions && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 16,
      padding: "8px 0px 8px 0px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.text1 ?? "Dismiss"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-error)",
      flexShrink: 0
    }
  }, props.text2 ?? "View details"))), props.showDismiss && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon2 ?? /*#__PURE__*/React.createElement(IconClose, null)));
  const __impls = {
    // figma: Color=Info, Emphasis=Subtle
    "color=info|emphasis=subtle": __body0,
    // figma: Color=Info, Emphasis=Outline
    "color=info|emphasis=outline": __body1,
    // figma: Color=Success, Emphasis=Subtle
    "color=success|emphasis=subtle": __body2,
    // figma: Color=Success, Emphasis=Outline
    "color=success|emphasis=outline": __body3,
    // figma: Color=Warning, Emphasis=Subtle
    "color=warning|emphasis=subtle": __body4,
    // figma: Color=Warning, Emphasis=Outline
    "color=warning|emphasis=outline": __body5,
    // figma: Color=Error, Emphasis=Subtle
    "color=error|emphasis=subtle": __body6,
    // figma: Color=Error, Emphasis=Outline
    "color=error|emphasis=outline": __body7
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { Alert, __ds_default_components_feedback_Alert_s1ujgm: Alert });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Alert.jsx", error: String((e && e.message) || e) }); }

// components/feedback/EmptyState.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const IconAlertTriangle = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconAlertTriangle"
}, p));
const IconDownload = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconDownload"
}, p));
const IconSearch = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconSearch"
}, p));

// figma node: 25:87 Empty state (3 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "type=" + __venc(p.type);
function EmptyState(_p = {}) {
  const props = {
    ..._p,
    title: _p.title ?? "No projects yet",
    type: _p.type ?? "no-data",
    body: _p.body ?? "Create your first project to start organising work.",
    showActions: _p.showActions ?? true
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 420,
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-xl) * 1px)",
      padding: "48px 32px 48px 32px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-4xl) * 1px)",
      paddingTop: "calc(var(--spacing-6xl) * 1px)",
      paddingRight: "calc(var(--spacing-4xl) * 1px)",
      paddingBottom: "calc(var(--spacing-6xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 56,
      height: 56,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-secondary-default)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      gap: "calc(var(--spacing-none) * 1px)",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 26,
      height: 26,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconDownload, {
    style: {
      transform: "scale(1.625, 1.625)",
      transformOrigin: "0 0"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-sm) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      textAlign: "center",
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      textAlign: "center",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body)), props.showActions && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "8px 0px 8px 0px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    style: {
      position: "relative",
      flexShrink: 0
    },
    label: "Learn more",
    size: "md",
    hierarchy: "secondary",
    state: "default"
  }), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    style: {
      position: "relative",
      width: 126,
      flexShrink: 0
    },
    label: "New project",
    size: "md",
    hierarchy: "primary",
    state: "default"
  })));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 420,
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-xl) * 1px)",
      padding: "48px 32px 48px 32px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-4xl) * 1px)",
      paddingTop: "calc(var(--spacing-6xl) * 1px)",
      paddingRight: "calc(var(--spacing-4xl) * 1px)",
      paddingBottom: "calc(var(--spacing-6xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 56,
      height: 56,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-secondary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      gap: "calc(var(--spacing-none) * 1px)",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 26,
      height: 26,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconSearch, {
    style: {
      transform: "scale(1.625, 1.625)",
      transformOrigin: "0 0"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-sm) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      textAlign: "center",
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      textAlign: "center",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body)), props.showActions && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "8px 0px 8px 0px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    style: {
      position: "relative",
      flexShrink: 0
    },
    label: "Learn more",
    size: "md",
    hierarchy: "secondary",
    state: "default"
  }), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    style: {
      position: "relative",
      flexShrink: 0
    },
    label: "Clear filters",
    size: "md",
    hierarchy: "primary",
    state: "default"
  })));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 420,
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-xl) * 1px)",
      padding: "48px 32px 48px 32px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-4xl) * 1px)",
      paddingTop: "calc(var(--spacing-6xl) * 1px)",
      paddingRight: "calc(var(--spacing-4xl) * 1px)",
      paddingBottom: "calc(var(--spacing-6xl) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 56,
      height: 56,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-error-secondary-default)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      gap: "calc(var(--spacing-none) * 1px)",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 26,
      height: 26,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconAlertTriangle, {
    style: {
      transform: "scale(1.625, 1.625)",
      transformOrigin: "0 0"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-sm) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      textAlign: "center",
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      textAlign: "center",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body)), props.showActions && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "8px 0px 8px 0px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    style: {
      position: "relative",
      flexShrink: 0
    },
    label: "Learn more",
    size: "md",
    hierarchy: "secondary",
    state: "default"
  }), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    style: {
      position: "relative",
      width: 104,
      flexShrink: 0
    },
    label: "Try again",
    size: "md",
    hierarchy: "primary",
    state: "default"
  })));
  const __impls = {
    // figma: Type=No-data
    "type=no-data": __body0,
    // figma: Type=No-results
    "type=no-results": __body1,
    // figma: Type=Error
    "type=error": __body2
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { EmptyState, __ds_default_components_feedback_EmptyState_biap9a: EmptyState });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/EmptyState.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Modal.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const IconAlertTriangle = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconAlertTriangle"
}, p));
const IconClose = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconClose"
}, p));
const IconInfo = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconInfo"
}, p));
const IconTrash = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconTrash"
}, p));

// figma node: 18:103 Modal (3 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "color=" + __venc(p.color);
function Modal(_p = {}) {
  const props = {
    ..._p,
    title: _p.title ?? "Delete this project?",
    color: _p.color ?? "brand",
    body: _p.body ?? "This action cannot be undone.",
    showClose: _p.showClose ?? true
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 440,
      borderRadius: 16,
      backgroundColor: "var(--surface-primary)",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "row",
      gap: 16,
      padding: "24px 24px 24px 24px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-3xl) * 1px)",
      paddingTop: "calc(var(--spacing-3xl) * 1px)",
      paddingRight: "calc(var(--spacing-3xl) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 48,
      height: 48,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-secondary-default)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 24,
      height: 24,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconInfo, {
    style: {
      transform: "scale(1.500, 1.500)",
      transformOrigin: "0 0"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      gap: 6,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body)), props.showClose && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon2 ?? /*#__PURE__*/React.createElement(IconClose, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "row",
      gap: 12,
      padding: "32px 24px 24px 24px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-3xl) * 1px)",
      paddingTop: "calc(var(--spacing-4xl) * 1px)",
      paddingRight: "calc(var(--spacing-3xl) * 1px)",
      paddingBottom: "calc(var(--spacing-3xl) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    style: {
      position: "relative",
      flexGrow: 1,
      width: "auto"
    },
    label: "Cancel",
    size: "md",
    hierarchy: "secondary",
    state: "default"
  }), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    style: {
      position: "relative",
      flexGrow: 1,
      width: "auto"
    },
    label: "Publish",
    size: "md",
    hierarchy: "primary",
    state: "default"
  })));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 440,
      borderRadius: 16,
      backgroundColor: "var(--surface-primary)",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "row",
      gap: 16,
      padding: "24px 24px 24px 24px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-3xl) * 1px)",
      paddingTop: "calc(var(--spacing-3xl) * 1px)",
      paddingRight: "calc(var(--spacing-3xl) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 48,
      height: 48,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-warning-secondary-default)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 24,
      height: 24,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconAlertTriangle, {
    style: {
      transform: "scale(1.500, 1.500)",
      transformOrigin: "0 0"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      gap: 6,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body)), props.showClose && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon2 ?? /*#__PURE__*/React.createElement(IconClose, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "row",
      gap: 12,
      padding: "32px 24px 24px 24px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-3xl) * 1px)",
      paddingTop: "calc(var(--spacing-4xl) * 1px)",
      paddingRight: "calc(var(--spacing-3xl) * 1px)",
      paddingBottom: "calc(var(--spacing-3xl) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    style: {
      position: "relative",
      flexGrow: 1,
      width: "auto"
    },
    label: "Cancel",
    size: "md",
    hierarchy: "secondary",
    state: "default"
  }), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    style: {
      position: "relative",
      flexGrow: 1,
      width: "auto"
    },
    label: "Add payment method",
    size: "md",
    hierarchy: "primary",
    state: "default"
  })));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 440,
      borderRadius: 16,
      backgroundColor: "var(--surface-primary)",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "row",
      gap: 16,
      padding: "24px 24px 24px 24px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-3xl) * 1px)",
      paddingTop: "calc(var(--spacing-3xl) * 1px)",
      paddingRight: "calc(var(--spacing-3xl) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 48,
      height: 48,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-error-secondary-default)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 24,
      height: 24,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconTrash, {
    style: {
      transform: "scale(1.500, 1.500)",
      transformOrigin: "0 0"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      gap: 6,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexGrow: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.title), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.body)), props.showClose && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon2 ?? /*#__PURE__*/React.createElement(IconClose, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "row",
      gap: 12,
      padding: "32px 24px 24px 24px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-3xl) * 1px)",
      paddingTop: "calc(var(--spacing-4xl) * 1px)",
      paddingRight: "calc(var(--spacing-3xl) * 1px)",
      paddingBottom: "calc(var(--spacing-3xl) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    style: {
      position: "relative",
      flexGrow: 1,
      width: "auto"
    },
    label: "Cancel",
    size: "md",
    hierarchy: "secondary",
    state: "default"
  }), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    style: {
      position: "relative",
      flexGrow: 1,
      width: "auto"
    },
    label: "Delete project",
    size: "md",
    hierarchy: "destructive",
    state: "default"
  })));
  const __impls = {
    // figma: Color=Brand
    "color=brand": __body0,
    // figma: Color=Warning
    "color=warning": __body1,
    // figma: Color=Error
    "color=error": __body2
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { Modal, __ds_default_components_feedback_Modal_sadu4b: Modal });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Modal.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const IconAlertTriangle = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconAlertTriangle"
}, p));
const IconSearch = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconSearch"
}, p));

// figma node: 8:132 Input (10 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "size=" + __venc(p.size) + '|' + "state=" + __venc(p.state);
function Input(_p = {}) {
  const props = {
    ..._p,
    showLeadingIcon: _p.showLeadingIcon ?? false,
    label: _p.label ?? "Label",
    size: _p.size ?? "sm",
    showHint: _p.showHint ?? true,
    value: _p.value ?? "Placeholder text",
    state: _p.state ?? "default",
    showLabel: _p.showLabel ?? true,
    hint: _p.hint ?? "This is a hint text to help the user."
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 320,
      height: 10,
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-sm) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "8px 12px 8px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconSearch, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-placeholder)",
      flexGrow: 1
    }
  }, props.value)), props.showHint && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.hint));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 320,
      height: 10,
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-sm) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "8px 12px 8px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconSearch, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexGrow: 1
    }
  }, props.value)), props.showHint && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.hint));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 320,
      height: 10,
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-sm) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 2px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "8px 12px 8px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconSearch, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexGrow: 1
    }
  }, props.value)), props.showHint && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.hint));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 320,
      height: 10,
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-sm) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 2px var(--border-error)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "8px 12px 8px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconSearch, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexGrow: 1
    }
  }, props.value), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconAlertTriangle, null))), props.showHint && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-error)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.hint));
  const __body4 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 320,
      height: 10,
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-sm) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 8,
      backgroundColor: "var(--surface-disabled)",
      boxShadow: "inset 0 0 0 1px var(--border-disabled)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "8px 12px 8px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconSearch, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexGrow: 1
    }
  }, props.value)), props.showHint && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.hint));
  const __body5 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 320,
      height: 10,
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-sm) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconSearch, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-placeholder)",
      flexGrow: 1
    }
  }, props.value)), props.showHint && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.hint));
  const __body6 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 320,
      height: 10,
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-sm) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconSearch, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexGrow: 1
    }
  }, props.value)), props.showHint && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.hint));
  const __body7 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 320,
      height: 10,
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-sm) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 2px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconSearch, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexGrow: 1
    }
  }, props.value)), props.showHint && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.hint));
  const __body8 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 320,
      height: 10,
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-sm) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0
    }
  }, props.label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 2px var(--border-error)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconSearch, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexGrow: 1
    }
  }, props.value), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconAlertTriangle, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  }))), props.showHint && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-error)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.hint));
  const __body9 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 320,
      height: 10,
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-sm) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 8,
      backgroundColor: "var(--surface-disabled)",
      boxShadow: "inset 0 0 0 1px var(--border-disabled)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.showLeadingIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.leadingIcon ?? /*#__PURE__*/React.createElement(IconSearch, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexGrow: 1
    }
  }, props.value)), props.showHint && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.hint));
  const __impls = {
    // figma: Size=sm, State=Default
    "size=sm|state=default": __body0,
    // figma: Size=sm, State=Hover
    "size=sm|state=hover": __body1,
    // figma: Size=sm, State=Focused
    "size=sm|state=focused": __body2,
    // figma: Size=sm, State=Error
    "size=sm|state=error": __body3,
    // figma: Size=sm, State=Disabled
    "size=sm|state=disabled": __body4,
    // figma: Size=md, State=Default
    "size=md|state=default": __body5,
    // figma: Size=md, State=Hover
    "size=md|state=hover": __body6,
    // figma: Size=md, State=Focused
    "size=md|state=focused": __body7,
    // figma: Size=md, State=Error
    "size=md|state=error": __body8,
    // figma: Size=md, State=Disabled
    "size=md|state=disabled": __body9
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { Input, __ds_default_components_forms_Input_jsghkw: Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const IconChevronDown = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconChevronDown"
}, p));

// figma node: 22:42 Select (5 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "state=" + __venc(p.state);
function Select(_p = {}) {
  const props = {
    ..._p,
    label: _p.label ?? "Team",
    state: _p.state ?? "default",
    showHint: _p.showHint ?? true,
    value: _p.value ?? "Select a team",
    showLabel: _p.showLabel ?? true,
    hint: _p.hint ?? "Members of this team get access by default."
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 320,
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-sm) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-placeholder)",
      flexGrow: 1
    }
  }, props.value), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconChevronDown, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  }))), props.showHint && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.hint));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 320,
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-sm) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexGrow: 1
    }
  }, props.value), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconChevronDown, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  }))), props.showHint && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.hint));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 320,
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-sm) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 2px var(--border-action-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexGrow: 1
    }
  }, props.value), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      transform: "matrix(-1,0,0,-1,0,0)",
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconChevronDown, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  }))), props.showHint && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.hint));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 320,
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-sm) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 8,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 2px var(--border-error)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexGrow: 1
    }
  }, props.value), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconChevronDown, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  }))), props.showHint && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-error)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.hint));
  const __body4 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 320,
      display: "flex",
      flexDirection: "column",
      gap: "calc(var(--spacing-sm) * 1px)",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, props.showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 8,
      backgroundColor: "var(--surface-disabled)",
      boxShadow: "inset 0 0 0 1px var(--border-disabled)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexGrow: 1
    }
  }, props.value), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconChevronDown, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  }))), props.showHint && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.hint));
  const __impls = {
    // figma: State=Default
    "state=default": __body0,
    // figma: State=Hover
    "state=hover": __body1,
    // figma: State=Open
    "state=open": __body2,
    // figma: State=Error
    "state=error": __body3,
    // figma: State=Disabled
    "state=disabled": __body4
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { Select, __ds_default_components_forms_Select_k3ngq8: Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/navigation/BreadcrumbItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const IconChevronRight = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconChevronRight"
}, p));

// figma node: 20:468 Breadcrumb item (3 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "state=" + __venc(p.state);
function BreadcrumbItem(_p = {}) {
  const props = {
    ..._p,
    label: _p.label ?? "Projects",
    state: _p.state ?? "default"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 6,
      display: "flex",
      flexDirection: "row",
      padding: "4px 8px 4px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconChevronRight, null)));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 6,
      backgroundColor: "var(--surface-secondary)",
      display: "flex",
      flexDirection: "row",
      padding: "4px 8px 4px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconChevronRight, null)));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 6,
      display: "flex",
      flexDirection: "row",
      padding: "4px 8px 4px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.label)));
  const __impls = {
    // figma: State=Default
    "state=default": __body0,
    // figma: State=Hover
    "state=hover": __body1,
    // figma: State=Current
    "state=current": __body2
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { BreadcrumbItem, __ds_default_components_navigation_BreadcrumbItem_nstdfj: BreadcrumbItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/BreadcrumbItem.jsx", error: String((e && e.message) || e) }); }

// components/navigation/MenuItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const IconCheck = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconCheck"
}, p));
const IconSettings = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconSettings"
}, p));

// figma node: 20:52 Menu item (5 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "state=" + __venc(p.state);
function MenuItem(_p = {}) {
  const props = {
    ..._p,
    label: _p.label ?? "Workspace settings",
    state: _p.state ?? "default",
    shortcut: _p.shortcut ?? "⌘S",
    showIcon: _p.showIcon ?? true,
    showShortcut: _p.showShortcut ?? false
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 280,
      borderRadius: 6,
      backgroundColor: "var(--surface-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexGrow: 1,
      alignSelf: "stretch"
    }
  }, props.label), props.showShortcut && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.shortcut));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 280,
      borderRadius: 6,
      backgroundColor: "var(--surface-secondary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexGrow: 1,
      alignSelf: "stretch"
    }
  }, props.label), props.showShortcut && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.shortcut));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 280,
      borderRadius: 6,
      backgroundColor: "var(--surface-action-secondary-default)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexGrow: 1,
      alignSelf: "stretch"
    }
  }, props.label), props.showShortcut && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.shortcut), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(IconCheck, null)));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 280,
      borderRadius: 6,
      backgroundColor: "var(--surface-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexGrow: 1,
      alignSelf: "stretch"
    }
  }, props.label), props.showShortcut && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.shortcut));
  const __body4 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 280,
      borderRadius: 6,
      backgroundColor: "var(--surface-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      position: "relative",
      ...props.style
    }
  }, props.showIcon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 16,
      height: 16,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-error)",
      flexGrow: 1,
      alignSelf: "stretch"
    }
  }, props.label), props.showShortcut && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 400,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.shortcut));
  const __impls = {
    // figma: State=Default
    "state=default": __body0,
    // figma: State=Hover
    "state=hover": __body1,
    // figma: State=Selected
    "state=selected": __body2,
    // figma: State=Disabled
    "state=disabled": __body3,
    // figma: State=Destructive
    "state=destructive": __body4
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { MenuItem, __ds_default_components_navigation_MenuItem_1sn9gql: MenuItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/MenuItem.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const IconSettings = p => /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
  name: "IconSettings"
}, p));

// figma node: 23:34 Nav item (4 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "state=" + __venc(p.state);
function NavItem(_p = {}) {
  const props = {
    ..._p,
    label: _p.label ?? "Dashboard",
    state: _p.state ?? "default",
    count: _p.count ?? "8",
    showCount: _p.showCount ?? false
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      borderRadius: 6,
      backgroundColor: "var(--surface-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "8px 12px 8px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexGrow: 1,
      alignSelf: "stretch"
    }
  }, props.label), props.showCount && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 100,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-tertiary-default)",
      display: "flex",
      flexDirection: "row",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.count)));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      borderRadius: 6,
      backgroundColor: "var(--surface-secondary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "8px 12px 8px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-body-secondary)",
      flexGrow: 1,
      alignSelf: "stretch"
    }
  }, props.label), props.showCount && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 100,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-tertiary-default)",
      display: "flex",
      flexDirection: "row",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.count)));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      borderRadius: 6,
      backgroundColor: "var(--surface-action-secondary-default)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "8px 12px 8px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexGrow: 1,
      alignSelf: "stretch"
    }
  }, props.label), props.showCount && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 100,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-primary)",
      display: "flex",
      flexDirection: "row",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0
    }
  }, props.count)));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 260,
      borderRadius: 6,
      backgroundColor: "var(--surface-primary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-lg) * 1px)",
      padding: "8px 12px 8px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-md) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-md) * 1px)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon ?? /*#__PURE__*/React.createElement(IconSettings, {
    style: {
      transform: "scale(1.250, 1.250)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexGrow: 1,
      alignSelf: "stretch"
    }
  }, props.label), props.showCount && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 100,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-neutral-tertiary-default)",
      display: "flex",
      flexDirection: "row",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.count)));
  const __impls = {
    // figma: State=Default
    "state=default": __body0,
    // figma: State=Hover
    "state=hover": __body1,
    // figma: State=Active
    "state=active": __body2,
    // figma: State=Disabled
    "state=disabled": __body3
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { NavItem, __ds_default_components_navigation_NavItem_zxdqgd: NavItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavItem.jsx", error: String((e && e.message) || e) }); }

// components/navigation/PaginationItem.jsx
try { (() => {
// figma node: 20:506 Pagination item (5 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "state=" + __venc(p.state);
function PaginationItem(_p = {}) {
  const props = {
    ..._p,
    number: _p.number ?? "1",
    state: _p.state ?? "default"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 40,
      height: 40,
      borderRadius: 8,
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.number));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 40,
      height: 40,
      borderRadius: 8,
      backgroundColor: "var(--surface-secondary)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.number));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 40,
      height: 40,
      borderRadius: 8,
      backgroundColor: "var(--surface-action-secondary-default)",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0
    }
  }, props.number));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 40,
      height: 40,
      borderRadius: 8,
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.number));
  const __impls = {
    // figma: State=Default
    "state=default": __body0,
    // figma: State=Hover
    "state=hover": __body1,
    // figma: State=Current
    "state=current": __body2,
    // figma: State=Disabled
    "state=disabled": __body3,
    // figma: State=Ellipsis
    "state=ellipsis": __body0
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { PaginationItem, __ds_default_components_navigation_PaginationItem_po4e4y: PaginationItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/PaginationItem.jsx", error: String((e && e.message) || e) }); }

// components/navigation/TabItem.jsx
try { (() => {
// figma node: 15:74 Tab item (12 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "style2=" + __venc(p.style2) + '|' + "state=" + __venc(p.state);
function TabItem(_p = {}) {
  const props = {
    ..._p,
    label: _p.label ?? "Overview",
    style2: _p.style2 ?? "underline",
    count: _p.count ?? "12",
    state: _p.state ?? "default",
    showCount: _p.showCount ?? false
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.label), props.showCount && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 100,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-secondary)",
      display: "flex",
      flexDirection: "row",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.count))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 2,
      backgroundColor: "var(--border-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0
    }
  }, props.label), props.showCount && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 100,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-secondary-default)",
      display: "flex",
      flexDirection: "row",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0
    }
  }, props.count))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 2,
      backgroundColor: "var(--surface-action-primary-default)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.label), props.showCount && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 100,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-secondary)",
      display: "flex",
      flexDirection: "row",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.count))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 2,
      backgroundColor: "var(--border-secondary)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 9999,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.label), props.showCount && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 100,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-secondary)",
      display: "flex",
      flexDirection: "row",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.count))));
  const __body4 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-secondary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.label), props.showCount && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 100,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-secondary)",
      display: "flex",
      flexDirection: "row",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.count))));
  const __body5 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-secondary-default)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexShrink: 0
    }
  }, props.label), props.showCount && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 100,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-secondary-default)",
      display: "flex",
      flexDirection: "row",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0
    }
  }, props.count))));
  const __body6 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 9999,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.label), props.showCount && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 100,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-secondary)",
      display: "flex",
      flexDirection: "row",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.count))));
  const __body7 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 6,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.label), props.showCount && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 100,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-secondary)",
      display: "flex",
      flexDirection: "row",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.count))));
  const __body8 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 6,
      backgroundColor: "var(--surface-primary)",
      boxShadow: "inset 0 0 0 1px var(--border-secondary)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-body-primary)",
      flexShrink: 0
    }
  }, props.label), props.showCount && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 100,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-action-secondary-default)",
      display: "flex",
      flexDirection: "row",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-action-primary)",
      flexShrink: 0
    }
  }, props.count))));
  const __body9 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 6,
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-md) * 1px)",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-lg) * 1px)",
      paddingTop: "calc(var(--spacing-lg) * 1px)",
      paddingRight: "calc(var(--spacing-lg) * 1px)",
      paddingBottom: "calc(var(--spacing-lg) * 1px)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-disabled)",
      flexShrink: 0
    }
  }, props.label), props.showCount && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 100,
      overflow: "hidden",
      borderRadius: 9999,
      backgroundColor: "var(--surface-secondary)",
      display: "flex",
      flexDirection: "row",
      padding: "2px 8px 2px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      color: "var(--text-neutral-tertiary)",
      flexShrink: 0
    }
  }, props.count))));
  const __impls = {
    // figma: Style=Underline, State=Default
    "style2=underline|state=default": __body0,
    // figma: Style=Underline, State=Hover
    "style2=underline|state=hover": __body0,
    // figma: Style=Underline, State=Active
    "style2=underline|state=active": __body1,
    // figma: Style=Underline, State=Disabled
    "style2=underline|state=disabled": __body2,
    // figma: Style=Pill, State=Default
    "style2=pill|state=default": __body3,
    // figma: Style=Pill, State=Hover
    "style2=pill|state=hover": __body4,
    // figma: Style=Pill, State=Active
    "style2=pill|state=active": __body5,
    // figma: Style=Pill, State=Disabled
    "style2=pill|state=disabled": __body6,
    // figma: Style=Segmented, State=Default
    "style2=segmented|state=default": __body7,
    // figma: Style=Segmented, State=Hover
    "style2=segmented|state=hover": __body7,
    // figma: Style=Segmented, State=Active
    "style2=segmented|state=active": __body8,
    // figma: Style=Segmented, State=Disabled
    "style2=segmented|state=disabled": __body9
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { TabItem, __ds_default_components_navigation_TabItem_lmh3mn: TabItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/TabItem.jsx", error: String((e && e.message) || e) }); }

if (__ds_scope.__ds_default_components_icons_icon_data_12stud1$1nb03e1 === undefined) __ds_scope.__ds_default_components_icons_icon_data_12stud1$1nb03e1 = __ds_scope.__ds_default_components_icons_icon_data_12stud1;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.ButtonGroupItem = __ds_scope.ButtonGroupItem;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.TableCell = __ds_scope.TableCell;

__ds_ns.Tag = __ds_scope.Tag;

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

})();
