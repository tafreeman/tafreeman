/* @ds-bundle: {"format":4,"namespace":"ConsoleDesignSystem_e08854","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"Tag","sourcePath":"components/content/Tag.jsx"},{"name":"Tile","sourcePath":"components/content/Tile.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"140f6dfe4ed8","components/actions/IconButton.jsx":"4088deddee2e","components/content/Tag.jsx":"ee0865e5b75d","components/content/Tile.jsx":"901dc5fa0ea1","components/feedback/Tooltip.jsx":"12539d79a87d","components/navigation/Tabs.jsx":"dbf1d5fd98af"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.ConsoleDesignSystem_e08854 = window.ConsoleDesignSystem_e08854 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
const css = `
.con-btn {
  appearance: none; border: 1px solid transparent; cursor: pointer;
  display: inline-flex; align-items: center; justify-content: space-between;
  white-space: nowrap; flex: none;
  gap: var(--spacing-05); border-radius: var(--radius-0);
  font: var(--type-body-01); letter-spacing: var(--tracking-body);
  padding: 0 var(--spacing-05); text-decoration: none;
  transition: background-color var(--duration-fast-02) var(--ease-productive),
              border-color var(--duration-fast-02) var(--ease-productive),
              color var(--duration-fast-02) var(--ease-productive);
}
.con-btn:focus-visible { outline: 2px solid var(--focus); outline-offset: -2px; }
.con-btn--sm { height: var(--size-sm); }
.con-btn--md { height: var(--size-md); }
.con-btn--lg { height: var(--size-lg); padding-right: var(--spacing-10); }
.con-btn--primary { background: var(--interactive); color: var(--text-on-color); }
.con-btn--primary:hover { background: var(--interactive-hover); }
.con-btn--primary:active { background: var(--interactive-active); }
.con-btn--secondary { background: transparent; color: var(--text-primary); border-color: var(--gray-10); }
.con-btn--secondary:hover { background: var(--gray-10); color: var(--text-inverse); }
.con-btn--ghost { background: transparent; color: var(--link-primary); }
.con-btn--ghost:hover { background: var(--background-hover); color: var(--link-primary-hover); }
.con-btn--danger { background: var(--support-error); color: var(--white); }
.con-btn--danger:hover { background: #ee0713; }
.con-btn[disabled], .con-btn--disabled {
  background: var(--gray-80); color: var(--text-disabled);
  border-color: transparent; cursor: not-allowed;
}
.con-btn__icon { width: 16px; height: 16px; flex: none; display: inline-flex; }
.con-btn__icon svg, .con-btn__icon img { width: 100%; height: 100%; }
`;
function useInjectedCss(id, text) {
  if (typeof document !== 'undefined' && !document.getElementById(id)) {
    const el = document.createElement('style');
    el.id = id;
    el.textContent = text;
    document.head.appendChild(el);
  }
}
function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  icon = null,
  href,
  onClick,
  style
}) {
  useInjectedCss('con-btn-css', css);
  const cls = ['con-btn', `con-btn--${variant}`, `con-btn--${size}`, disabled ? 'con-btn--disabled' : ''].filter(Boolean).join(' ');
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", null, children), icon ? /*#__PURE__*/React.createElement("span", {
    className: "con-btn__icon",
    "aria-hidden": "true"
  }, icon) : null);
  if (href && !disabled) {
    return /*#__PURE__*/React.createElement("a", {
      className: cls,
      href: href,
      style: style
    }, inner);
  }
  return /*#__PURE__*/React.createElement("button", {
    className: cls,
    disabled: disabled,
    onClick: onClick,
    style: style,
    type: "button"
  }, inner);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
const css = `
.con-iconbtn {
  appearance: none; background: transparent; border: 1px solid transparent;
  cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
  color: var(--icon-primary); border-radius: var(--radius-0);
  transition: background-color var(--duration-fast-02) var(--ease-productive);
}
.con-iconbtn:hover { background: var(--background-hover); }
.con-iconbtn:active { background: var(--background-active); }
.con-iconbtn:focus-visible { outline: 2px solid var(--focus); outline-offset: -2px; }
.con-iconbtn--sm { width: var(--size-sm); height: var(--size-sm); }
.con-iconbtn--md { width: var(--size-md); height: var(--size-md); }
.con-iconbtn--lg { width: var(--size-lg); height: var(--size-lg); }
.con-iconbtn[disabled] { color: var(--icon-disabled); cursor: not-allowed; background: transparent; }
.con-iconbtn > * { width: 16px; height: 16px; }
.con-iconbtn--lg > * { width: 20px; height: 20px; }
`;
function useInjectedCss(id, text) {
  if (typeof document !== 'undefined' && !document.getElementById(id)) {
    const el = document.createElement('style');
    el.id = id;
    el.textContent = text;
    document.head.appendChild(el);
  }
}
function IconButton({
  children,
  label,
  size = 'md',
  disabled = false,
  onClick,
  style
}) {
  useInjectedCss('con-iconbtn-css', css);
  return /*#__PURE__*/React.createElement("button", {
    className: `con-iconbtn con-iconbtn--${size}`,
    "aria-label": label,
    title: label,
    disabled: disabled,
    onClick: onClick,
    style: style,
    type: "button"
  }, children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/content/Tag.jsx
try { (() => {
const css = `
.con-tag {
  display: inline-flex; align-items: center; gap: var(--spacing-02);
  height: 20px; padding: 0 var(--spacing-03);
  font: var(--type-code-01); letter-spacing: 0.32px;
  border-radius: var(--radius-full); white-space: nowrap;
}
.con-tag--gray { background: var(--gray-80); color: var(--gray-20); }
.con-tag--horizon { background: #012749; color: #82cfff; }
.con-tag--teal { background: #022b30; color: #3ddbd9; }
.con-tag--green { background: #022d0d; color: #6fdc8c; }
.con-tag--red { background: #520408; color: var(--red-40); }
.con-tag--yellow { background: #302400; color: var(--yellow-30); }
.con-tag--blue { background: #001d6c; color: var(--blue-40); }
.con-tag--outline { background: transparent; border: 1px solid var(--border-strong-01); color: var(--text-secondary); }
.con-tag__dot { width: 6px; height: 6px; border-radius: var(--radius-full); background: currentColor; flex: none; }
`;
function useInjectedCss(id, text) {
  if (typeof document !== 'undefined' && !document.getElementById(id)) {
    const el = document.createElement('style');
    el.id = id;
    el.textContent = text;
    document.head.appendChild(el);
  }
}
function Tag({
  children,
  color = 'gray',
  dot = false,
  style
}) {
  useInjectedCss('con-tag-css', css);
  return /*#__PURE__*/React.createElement("span", {
    className: `con-tag con-tag--${color}`,
    style: style
  }, dot ? /*#__PURE__*/React.createElement("span", {
    className: "con-tag__dot",
    "aria-hidden": "true"
  }) : null, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Tag.jsx", error: String((e && e.message) || e) }); }

// components/content/Tile.jsx
try { (() => {
const css = `
.con-tile {
  background: var(--layer-01); border: 1px solid var(--border-subtle-00);
  border-radius: var(--radius-0); padding: var(--spacing-05);
  color: var(--text-primary); display: block; text-decoration: none;
  transition: background-color var(--duration-fast-02) var(--ease-productive),
              border-color var(--duration-fast-02) var(--ease-productive);
}
a.con-tile:hover, .con-tile--clickable:hover { background: var(--layer-hover-01); text-decoration: none; color: var(--text-primary); cursor: pointer; }
/* A tile driven by onClick (rather than href) carries a real <button> stretched
   over the tile's padding box, so the whole card is reachable with Tab and
   activated by Enter/Space with native button semantics. The tile itself stays
   a <div> because <button> may not contain flow content (h3/p), while <a> may. */
.con-tile--clickable { position: relative; }
.con-tile__action {
  position: absolute; inset: 0; appearance: none; -webkit-appearance: none;
  background: transparent; border: 0; padding: 0; margin: 0;
  font: inherit; color: inherit; cursor: pointer;
}
/* Stated explicitly rather than left to the global :focus-visible in
   tokens/base.css, so a later reset cannot silently remove the card's ring. */
.con-tile__action:focus-visible { outline: 2px solid var(--focus); outline-offset: -2px; }
.con-tile--selected { border-left: 3px solid var(--horizon-40); padding-left: calc(var(--spacing-05) - 2px); }
.con-tile--tier-l1 { border-top: 3px solid var(--tier-l1); }
.con-tile--tier-l2 { border-top: 3px solid var(--tier-l2); }
.con-tile--tier-l3 { border-top: 3px solid var(--tier-l3); }
.con-tile__eyebrow {
  font: var(--type-label-01); letter-spacing: var(--tracking-label);
  text-transform: uppercase; color: var(--text-helper); display: block;
  margin-bottom: var(--spacing-03);
}
.con-tile--tier-l1 .con-tile__eyebrow { color: var(--tier-l1); }
.con-tile--tier-l2 .con-tile__eyebrow { color: var(--tier-l2); }
.con-tile--tier-l3 .con-tile__eyebrow { color: var(--tier-l3); }
`;
function useInjectedCss(id, text) {
  if (typeof document !== 'undefined' && !document.getElementById(id)) {
    const el = document.createElement('style');
    el.id = id;
    el.textContent = text;
    document.head.appendChild(el);
  }
}
function Tile({
  children,
  eyebrow,
  tier,
  selected = false,
  href,
  onClick,
  actionLabel,
  style
}) {
  useInjectedCss('con-tile-css', css);
  const cls = ['con-tile', tier ? `con-tile--tier-${tier}` : '', selected ? 'con-tile--selected' : '', onClick ? 'con-tile--clickable' : ''].filter(Boolean).join(' ');
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, eyebrow ? /*#__PURE__*/React.createElement("span", {
    className: "con-tile__eyebrow"
  }, eyebrow) : null, children);
  if (href) return /*#__PURE__*/React.createElement("a", {
    className: cls,
    href: href,
    style: style
  }, inner);
  // onClick tiles: the click target is the stretched button, not the div, so
  // the handler fires once and keyboard users get it for free. actionLabel is
  // required whenever onClick is set — it names the button for assistive tech.
  if (onClick) return /*#__PURE__*/React.createElement("div", {
    className: cls,
    style: style
  }, inner, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "con-tile__action",
    onClick: onClick,
    "aria-label": actionLabel
  }));
  return /*#__PURE__*/React.createElement("div", {
    className: cls,
    style: style
  }, inner);
}
Object.assign(__ds_scope, { Tile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Tile.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
const css = `
.con-tip { position: relative; display: inline-flex; }
.con-tip__bubble {
  position: absolute; bottom: calc(100% + 8px); left: 50%; transform: translateX(-50%);
  background: var(--gray-10); color: var(--text-inverse);
  font: var(--type-code-01); padding: var(--spacing-02) var(--spacing-04);
  white-space: nowrap; z-index: 50; pointer-events: none;
  opacity: 0; transition: opacity var(--duration-moderate-01) var(--ease-productive);
}
.con-tip__bubble::after {
  content: ''; position: absolute; top: 100%; left: 50%; transform: translateX(-50%);
  border: 5px solid transparent; border-top-color: var(--gray-10);
}
.con-tip:hover .con-tip__bubble, .con-tip:focus-within .con-tip__bubble { opacity: 1; }
`;
function useInjectedCss(id, text) {
  if (typeof document !== 'undefined' && !document.getElementById(id)) {
    const el = document.createElement('style');
    el.id = id;
    el.textContent = text;
    document.head.appendChild(el);
  }
}
function Tooltip({
  children,
  text,
  style
}) {
  useInjectedCss('con-tip-css', css);
  return /*#__PURE__*/React.createElement("span", {
    className: "con-tip",
    style: style
  }, children, /*#__PURE__*/React.createElement("span", {
    className: "con-tip__bubble",
    role: "tooltip"
  }, text));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
const css = `
.con-tabs { display: flex; flex-direction: column; }
.con-tabs__list { display: flex; border-bottom: 1px solid var(--border-subtle-00); }
.con-tabs__tab {
  appearance: none; background: transparent; border: none; cursor: pointer;
  height: var(--size-md); padding: 0 var(--spacing-05);
  font: var(--type-body-01); color: var(--text-secondary);
  border-bottom: 2px solid transparent; margin-bottom: -1px;
  transition: color var(--duration-fast-02) var(--ease-productive);
}
.con-tabs__tab:hover { color: var(--text-primary); }
.con-tabs__tab:focus-visible { outline: 2px solid var(--focus); outline-offset: -2px; }
.con-tabs__tab--active {
  color: var(--text-primary); font-weight: var(--fw-semibold);
  border-bottom-color: var(--horizon-40);
}
.con-tabs__panel { padding: var(--spacing-05) 0; }
`;
function useInjectedCss(id, text) {
  if (typeof document !== 'undefined' && !document.getElementById(id)) {
    const el = document.createElement('style');
    el.id = id;
    el.textContent = text;
    document.head.appendChild(el);
  }
}
function Tabs({
  tabs = [],
  selected,
  defaultSelected = 0,
  onChange,
  style
}) {
  useInjectedCss('con-tabs-css', css);
  const [internal, setInternal] = React.useState(defaultSelected);
  const idx = selected !== undefined ? selected : internal;
  const current = tabs[idx];
  return /*#__PURE__*/React.createElement("div", {
    className: "con-tabs",
    style: style
  }, /*#__PURE__*/React.createElement("div", {
    className: "con-tabs__list",
    role: "tablist"
  }, tabs.map((t, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    role: "tab",
    "aria-selected": i === idx,
    className: `con-tabs__tab${i === idx ? ' con-tabs__tab--active' : ''}`,
    onClick: () => {
      if (selected === undefined) setInternal(i);
      if (onChange) onChange(i);
    },
    type: "button"
  }, t.label))), current && current.content !== undefined ? /*#__PURE__*/React.createElement("div", {
    className: "con-tabs__panel",
    role: "tabpanel"
  }, current.content) : null);
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Tile = __ds_scope.Tile;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
