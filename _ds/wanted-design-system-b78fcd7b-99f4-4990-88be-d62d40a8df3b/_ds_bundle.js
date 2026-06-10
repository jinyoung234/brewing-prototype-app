/* @ds-bundle: {"format":3,"namespace":"DesignSystem_b78fcd","components":[{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"SegmentedControl","sourcePath":"components/navigation/SegmentedControl.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/brand/Logo.jsx":"77dab5c6136c","components/core/Avatar.jsx":"9905fed7822c","components/core/Badge.jsx":"e26c3418174f","components/core/Button.jsx":"5643c401960d","components/core/Card.jsx":"c12cdabae718","components/core/Icon.jsx":"853482022e62","components/core/Tag.jsx":"cc49ad31c438","components/forms/Checkbox.jsx":"89bbb7ec0909","components/forms/Input.jsx":"11bb86c76992","components/forms/Switch.jsx":"4c6faab3de77","components/navigation/SegmentedControl.jsx":"352f00640d79","components/navigation/Tabs.jsx":"21e9d88e1ed5","ui_kits/wanted/App.jsx":"1d52affcc979","ui_kits/wanted/JobCard.jsx":"ae8f0d4d5d18","ui_kits/wanted/JobDetail.jsx":"31f210b085cd","ui_kits/wanted/JobFeed.jsx":"905b5efc97cd","ui_kits/wanted/TopNav.jsx":"9c695708251c","ui_kits/wanted/data.js":"25a32601cfb6"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DesignSystem_b78fcd = window.DesignSystem_b78fcd || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SYMBOL_VB = "0 0 1272 869";
const SYMBOL_PATH = "M 442 869 C 477 869 508 841 508 797 L 508 457 L 413 457 L 413 716 C 413 724 406 726 401 721 L 147 470 C 141 463 144 457 153 457 L 781 457 L 781 362 L 73 362 C 28 362 0 393 0 429 C 0 446 7 464 24 481 L 389 846 C 405 863 424 869 442 869 Z M 1026 853 C 1161 853 1272 742 1272 607 C 1272 472 1161 362 1026 362 L 876 362 L 876 457 L 1026 457 C 1107 457 1177 523 1177 607 C 1177 691 1108 758 1026 758 C 944 758 876 689 876 607 L 876 82 C 876 35 840 0 794 0 L 496 0 C 448 0 413 36 413 83 L 413 362 L 508 362 L 508 106 C 508 100 512 95 518 95 L 770 95 C 776 95 781 100 781 106 L 781 607 C 781 742 891 853 1026 853 Z";
const WORDMARK_VB = "0 0 3213 730";
const WORDMARK_PATH = "M 2964 730 C 3027 730 3080 703 3109 661 L 3109 720 L 3213 720 L 3213 0 L 3109 0 L 3109 274 C 3080 235 3026 210 2963 210 C 2818 210 2707 327 2707 470 C 2707 613 2819 730 2964 730 Z M 2964 630 C 2879 630 2809 557 2809 470 C 2809 383 2879 310 2964 310 C 3049 310 3119 383 3119 470 C 3119 557 3049 630 2964 630 Z M 2269 428 C 2273 364 2336 303 2414 303 C 2492 303 2551 364 2555 428 L 2269 428 Z M 2423 730 C 2524 730 2612 672 2648 592 L 2565 564 C 2541 607 2485 637 2424 637 C 2336 637 2273 583 2269 510 L 2654 510 C 2674 342 2573 210 2423 210 C 2273 210 2167 317 2167 470 C 2167 623 2272 730 2423 730 Z M 2050 729 C 2081 729 2112 722 2132 711 L 2132 620 C 2108 632 2087 637 2073 637 C 2033 637 2013 613 2013 564 L 2013 302 L 2132 302 L 2132 220 L 2013 220 L 2013 120 L 1909 120 L 1909 220 L 1829 220 L 1829 302 L 1909 302 L 1909 568 C 1909 669 1961 729 2050 729 Z M 1337 720 L 1441 720 L 1441 436 C 1441 349 1490 300 1561 300 C 1632 300 1680 349 1680 436 L 1680 720 L 1784 720 L 1784 430 C 1784 289 1719 210 1593 210 C 1526 210 1466 237 1441 284 L 1441 220 L 1337 220 L 1337 720 Z M 998 630 C 913 630 843 557 843 470 C 843 383 913 310 998 310 C 1083 310 1153 383 1153 470 C 1153 557 1083 630 998 630 Z M 998 730 C 1061 730 1114 703 1143 661 L 1143 720 L 1247 720 L 1247 220 L 1143 220 L 1143 274 C 1114 235 1060 210 997 210 C 852 210 741 327 741 470 C 741 613 853 730 998 730 Z M 176 720 L 275 720 L 368 440 L 461 720 L 560 720 L 736 220 L 627 220 L 512 572 L 407 220 L 329 220 L 224 572 L 109 220 L 0 220 L 176 720 Z";
let gid = 0;
function SymbolGlyph({
  size,
  mono
}) {
  const id = React.useMemo(() => `wds-logo-grad-${gid++}`, []);
  const h = size;
  const w = 1272 / 869 * size;
  return /*#__PURE__*/React.createElement("svg", {
    width: w,
    height: h,
    viewBox: SYMBOL_VB,
    fill: "none",
    style: {
      display: "block",
      flex: "0 0 auto"
    },
    role: "img",
    "aria-label": "Wanted"
  }, !mono && /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: id,
    x1: "0",
    y1: "0",
    x2: "1272",
    y2: "869",
    gradientUnits: "userSpaceOnUse"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0",
    stopColor: "#0066FF"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "0.38",
    stopColor: "#7C4DFF"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "0.64",
    stopColor: "#E83AB0"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "1",
    stopColor: "#FF5A28"
  }))), /*#__PURE__*/React.createElement("path", {
    d: SYMBOL_PATH,
    fill: mono ? "currentColor" : `url(#${id})`,
    fillRule: "nonzero"
  }));
}
function Wordmark({
  size
}) {
  const h = size * 0.62;
  const w = 3213 / 730 * h;
  return /*#__PURE__*/React.createElement("svg", {
    width: w,
    height: h,
    viewBox: WORDMARK_VB,
    fill: "none",
    style: {
      display: "block",
      flex: "0 0 auto"
    },
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: WORDMARK_PATH,
    fill: "currentColor",
    fillRule: "nonzero"
  }));
}
function Logo({
  variant = "horizontal",
  size = 28,
  mono = false,
  tone,
  className = "",
  style,
  ...rest
}) {
  const color = tone || "var(--label-normal)";
  if (variant === "symbol") {
    return /*#__PURE__*/React.createElement("span", _extends({
      className: className,
      style: {
        display: "inline-flex",
        color,
        ...style
      }
    }, rest), /*#__PURE__*/React.createElement(SymbolGlyph, {
      size: size,
      mono: mono
    }));
  }
  if (variant === "wordmark") {
    return /*#__PURE__*/React.createElement("span", _extends({
      className: className,
      style: {
        display: "inline-flex",
        color,
        ...style
      }
    }, rest), /*#__PURE__*/React.createElement(Wordmark, {
      size: size
    }));
  }
  return /*#__PURE__*/React.createElement("span", _extends({
    className: className,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: size * 0.34,
      color,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(SymbolGlyph, {
    size: size,
    mono: mono
  }), /*#__PURE__*/React.createElement(Wordmark, {
    size: size
  }));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const STYLE_ID = "wds-avatar-styles";
function useAvatarStyles() {
  React.useEffect(() => {
    if (document.getElementById(STYLE_ID)) return;
    const el = document.createElement("style");
    el.id = STYLE_ID;
    el.textContent = `
.wds-avatar{ position:relative; display:inline-flex; align-items:center; justify-content:center;
  box-sizing:border-box; overflow:hidden; flex:0 0 auto; background:var(--fill-strong);
  color:var(--label-alternative); font-family:var(--font-ui); font-weight:var(--weight-semibold);
  box-shadow:var(--border-inset-neutral); }
.wds-avatar img{ width:100%; height:100%; object-fit:cover; display:block; }
.wds-avatar--circle{ border-radius:var(--radius-full); }
.wds-avatar--rounded{ border-radius:30%; }
.wds-avatar--xs{ width:24px; height:24px; font-size:11px; }
.wds-avatar--sm{ width:32px; height:32px; font-size:13px; }
.wds-avatar--md{ width:40px; height:40px; font-size:15px; }
.wds-avatar--lg{ width:56px; height:56px; font-size:20px; }
.wds-avatar--xl{ width:80px; height:80px; font-size:28px; }
`;
    document.head.appendChild(el);
  }, []);
}
function Avatar({
  src,
  alt = "",
  name,
  shape = "circle",
  size = "md",
  className = "",
  ...rest
}) {
  useAvatarStyles();
  const cls = ["wds-avatar", `wds-avatar--${shape}`, `wds-avatar--${size}`, className].filter(Boolean).join(" ");
  const initials = name ? name.trim().slice(0, 2) : null;
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt
  }) : initials);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const STYLE_ID = "wds-badge-styles";
function useBadgeStyles() {
  React.useEffect(() => {
    if (document.getElementById(STYLE_ID)) return;
    const el = document.createElement("style");
    el.id = STYLE_ID;
    el.textContent = `
.wds-badge{ display:inline-flex; align-items:center; justify-content:center; box-sizing:border-box;
  font-family:var(--font-ui); font-weight:var(--weight-bold); color:#fff;
  background:var(--status-negative); border-radius:var(--radius-full); }
.wds-badge--dot{ width:6px; height:6px; padding:0; }
.wds-badge--count{ min-width:18px; height:18px; padding:0 5px; font-size:11px; letter-spacing:0.02em; }
.wds-badge--new{ min-width:16px; height:16px; padding:0 4px; font-size:10px; }
.wds-badge--primary{ background:var(--primary-normal); }
.wds-badge--neutral{ background:var(--cool-neutral-50); }
`;
    document.head.appendChild(el);
  }, []);
}
function Badge({
  variant = "count",
  color = "negative",
  max = 99,
  count,
  className = "",
  children,
  ...rest
}) {
  useBadgeStyles();
  const cls = ["wds-badge", `wds-badge--${variant}`, color !== "negative" ? `wds-badge--${color}` : "", className].filter(Boolean).join(" ");
  let label = children;
  if (variant === "count" && typeof count === "number") label = count > max ? `${max}+` : count;
  if (variant === "new") label = label ?? "N";
  if (variant === "dot") label = null;
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), label);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Inject the Button stylesheet once. Real :hover / :active states,
   driven by CSS so the component stays declarative. */
const STYLE_ID = "wds-button-styles";
function useButtonStyles() {
  React.useEffect(() => {
    if (document.getElementById(STYLE_ID)) return;
    const el = document.createElement("style");
    el.id = STYLE_ID;
    el.textContent = `
.wds-btn{
  position:relative; display:inline-flex; align-items:center; justify-content:center;
  gap:6px; box-sizing:border-box; border:0; cursor:pointer; white-space:nowrap;
  font-family:var(--font-ui); letter-spacing:0.006em; text-decoration:none;
  transition: background-color var(--duration-fast) var(--ease-standard),
              box-shadow var(--duration-fast) var(--ease-standard),
              transform var(--duration-fast) var(--ease-standard);
  -webkit-tap-highlight-color:transparent; user-select:none;
}
.wds-btn:active{ transform:scale(0.98); }
.wds-btn:disabled{ cursor:not-allowed; transform:none; }
.wds-btn:focus-visible{ outline:2px solid var(--primary-normal); outline-offset:2px; }

/* sizes */
.wds-btn--large{ height:48px; padding:0 28px; border-radius:var(--radius-12); font-size:16px; }
.wds-btn--medium{ height:40px; padding:0 20px; border-radius:var(--radius-12); font-size:15px; }
.wds-btn--small{ height:32px; padding:0 14px; border-radius:var(--radius-8); font-size:14px; }
.wds-btn--xsmall{ height:28px; padding:0 12px; border-radius:var(--radius-8); font-size:13px; }
.wds-btn--full{ width:100%; }

/* solid / primary */
.wds-btn--solid.wds-btn--primary{ background:var(--primary-normal); color:#fff; font-weight:var(--weight-bold); }
.wds-btn--solid.wds-btn--primary:hover:not(:disabled){ background:var(--primary-strong); }
.wds-btn--solid.wds-btn--primary:active:not(:disabled){ background:var(--primary-heavy); }
/* solid / assistive (neutral grey) */
.wds-btn--solid.wds-btn--assistive{ background:var(--fill-strong); color:var(--label-normal); font-weight:var(--weight-semibold); }
.wds-btn--solid.wds-btn--assistive:hover:not(:disabled){ background:rgba(112,115,124,0.22); }

/* outlined */
.wds-btn--outlined{ background:transparent; box-shadow:var(--border-inset-neutral); font-weight:var(--weight-semibold); }
.wds-btn--outlined.wds-btn--primary{ color:var(--primary-normal); box-shadow:inset 0 0 0 1px var(--primary-normal); }
.wds-btn--outlined.wds-btn--assistive{ color:var(--label-normal); }
.wds-btn--outlined:hover:not(:disabled){ background:var(--fill-normal); }

/* text */
.wds-btn--text{ background:transparent; font-weight:var(--weight-semibold); padding-left:8px; padding-right:8px; }
.wds-btn--text.wds-btn--primary{ color:var(--primary-normal); }
.wds-btn--text.wds-btn--assistive{ color:var(--label-alternative); }
.wds-btn--text:hover:not(:disabled){ background:var(--fill-normal); }

/* disabled */
.wds-btn--solid:disabled{ background:var(--interaction-disable); color:var(--label-disable); box-shadow:none; }
.wds-btn--outlined:disabled{ color:var(--label-disable); box-shadow:inset 0 0 0 1px var(--line-neutral); }
.wds-btn--text:disabled{ color:var(--label-disable); }
`;
    document.head.appendChild(el);
  }, []);
}
function Button({
  variant = "solid",
  color = "primary",
  size = "large",
  fullWidth = false,
  leadingIcon,
  trailingIcon,
  disabled = false,
  as = "button",
  className = "",
  children,
  ...rest
}) {
  useButtonStyles();
  const Tag = as;
  const cls = ["wds-btn", `wds-btn--${variant}`, `wds-btn--${color}`, `wds-btn--${size}`, fullWidth ? "wds-btn--full" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls,
    disabled: Tag === "button" ? disabled : undefined
  }, rest), leadingIcon ? /*#__PURE__*/React.createElement("span", {
    className: "wds-btn__icon",
    style: {
      display: "inline-flex"
    }
  }, leadingIcon) : null, children ? /*#__PURE__*/React.createElement("span", null, children) : null, trailingIcon ? /*#__PURE__*/React.createElement("span", {
    className: "wds-btn__icon",
    style: {
      display: "inline-flex"
    }
  }, trailingIcon) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const STYLE_ID = "wds-card-styles";
function useCardStyles() {
  React.useEffect(() => {
    if (document.getElementById(STYLE_ID)) return;
    const el = document.createElement("style");
    el.id = STYLE_ID;
    el.textContent = `
.wds-card{ box-sizing:border-box; background:var(--background-elevated);
  border-radius:var(--radius-16); transition: box-shadow var(--duration-normal) var(--ease-standard),
  transform var(--duration-normal) var(--ease-standard); }
.wds-card--outlined{ box-shadow:var(--border-inset-neutral); }
.wds-card--raised{ box-shadow:var(--shadow-emphasize); }
.wds-card--floating{ box-shadow:var(--shadow-normal); }
.wds-card--pad-none{ padding:0; }
.wds-card--pad-sm{ padding:16px; }
.wds-card--pad-md{ padding:20px; }
.wds-card--pad-lg{ padding:24px; }
.wds-card--interactive{ cursor:pointer; }
.wds-card--interactive:hover{ box-shadow:var(--shadow-strong); transform:translateY(-2px); }
.wds-card--interactive:active{ transform:translateY(0); }
`;
    document.head.appendChild(el);
  }, []);
}
function Card({
  elevation = "outlined",
  padding = "md",
  interactive = false,
  as = "div",
  className = "",
  children,
  ...rest
}) {
  useCardStyles();
  const Tag = as;
  const cls = ["wds-card", `wds-card--${elevation}`, `wds-card--pad-${padding}`, interactive ? "wds-card--interactive" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Icon — renders a Lucide glyph. NOTE: Wanted ships a proprietary icon set
 * (chevronRightTightSmall, check, etc.); it is not CDN-distributed, so this
 * design system substitutes Lucide, which matches the brand's clean ~1.5px
 * rounded-stroke style. Load Lucide once on the page:
 *   <script src="https://unpkg.com/lucide@latest"></script>
 */
function Icon({
  name = "circle",
  size = 20,
  strokeWidth = 1.75,
  color = "currentColor",
  style,
  ...rest
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const lucide = typeof window !== "undefined" ? window.lucide : null;
    if (lucide && ref.current) {
      ref.current.innerHTML = "";
      const el = document.createElement("i");
      el.setAttribute("data-lucide", name);
      ref.current.appendChild(el);
      try {
        lucide.createIcons({
          attrs: {
            "stroke-width": strokeWidth,
            width: size,
            height: size
          },
          nameAttr: "data-lucide"
        });
      } catch (e) {}
    }
  }, [name, size, strokeWidth]);
  return /*#__PURE__*/React.createElement("span", _extends({
    ref: ref,
    "aria-hidden": "true",
    style: {
      display: "inline-flex",
      width: size,
      height: size,
      color,
      flex: "0 0 auto",
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const STYLE_ID = "wds-tag-styles";
function useTagStyles() {
  React.useEffect(() => {
    if (document.getElementById(STYLE_ID)) return;
    const el = document.createElement("style");
    el.id = STYLE_ID;
    el.textContent = `
.wds-tag{ display:inline-flex; align-items:center; gap:4px; box-sizing:border-box;
  font-family:var(--font-ui); font-weight:var(--weight-semibold); white-space:nowrap; }
.wds-tag--sm{ height:24px; padding:0 8px; border-radius:var(--radius-8); font-size:12px; letter-spacing:0.025em; }
.wds-tag--md{ height:28px; padding:0 10px; border-radius:var(--radius-8); font-size:13px; letter-spacing:0.019em; }
.wds-tag--neutral{ background:var(--fill-normal); color:var(--label-neutral); }
.wds-tag--blue{ background:var(--accent-bg-blue); color:var(--accent-blue); }
.wds-tag--purple{ background:var(--accent-bg-purple); color:var(--accent-purple); }
.wds-tag--green{ background:var(--accent-bg-green); color:var(--accent-green); }
.wds-tag--red{ background:var(--accent-bg-red); color:var(--accent-red); }
.wds-tag--orange{ background:var(--accent-bg-orange); color:var(--accent-orange); }
.wds-tag--solid{ background:var(--primary-normal); color:#fff; }
`;
    document.head.appendChild(el);
  }, []);
}
function Tag({
  color = "neutral",
  size = "sm",
  leadingIcon,
  className = "",
  children,
  ...rest
}) {
  useTagStyles();
  const cls = ["wds-tag", `wds-tag--${size}`, `wds-tag--${color}`, className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), leadingIcon ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex"
    }
  }, leadingIcon) : null, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const STYLE_ID = "wds-checkbox-styles";
function useCheckboxStyles() {
  React.useEffect(() => {
    if (document.getElementById(STYLE_ID)) return;
    const el = document.createElement("style");
    el.id = STYLE_ID;
    el.textContent = `
.wds-check{ display:inline-flex; align-items:center; gap:8px; font-family:var(--font-ui);
  font-size:15px; color:var(--label-normal); cursor:pointer; user-select:none; letter-spacing:0.009em; }
.wds-check input{ position:absolute; opacity:0; width:0; height:0; }
.wds-check__box{ position:relative; display:inline-flex; align-items:center; justify-content:center;
  width:20px; height:20px; box-sizing:border-box; border-radius:6px; flex:0 0 auto;
  background:var(--background-normal); box-shadow:var(--border-inset-normal);
  transition: background-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard); }
.wds-check__box svg{ width:14px; height:14px; stroke:#fff; stroke-width:2.4; fill:none;
  stroke-linecap:round; stroke-linejoin:round; opacity:0; transition:opacity var(--duration-fast) var(--ease-standard); }
.wds-check input:checked + .wds-check__box{ background:var(--primary-normal); box-shadow:none; }
.wds-check input:checked + .wds-check__box svg{ opacity:1; }
.wds-check input:focus-visible + .wds-check__box{ outline:2px solid var(--primary-normal); outline-offset:2px; }
.wds-check--round .wds-check__box{ border-radius:var(--radius-full); }
.wds-check--disabled{ cursor:not-allowed; color:var(--label-disable); }
.wds-check--disabled .wds-check__box{ background:var(--interaction-disable); box-shadow:var(--border-inset-neutral); }
`;
    document.head.appendChild(el);
  }, []);
}
function Checkbox({
  checked,
  defaultChecked,
  onChange,
  label,
  shape = "square",
  disabled = false,
  className = "",
  ...rest
}) {
  useCheckboxStyles();
  const cls = ["wds-check", shape === "round" ? "wds-check--round" : "", disabled ? "wds-check--disabled" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("label", {
    className: cls
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    checked: checked,
    defaultChecked: defaultChecked,
    onChange: onChange,
    disabled: disabled
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "wds-check__box"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 14 14"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2.5 7.5 L6 11 L11.5 3.5"
  }))), label ? /*#__PURE__*/React.createElement("span", null, label) : null);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const STYLE_ID = "wds-input-styles";
function useInputStyles() {
  React.useEffect(() => {
    if (document.getElementById(STYLE_ID)) return;
    const el = document.createElement("style");
    el.id = STYLE_ID;
    el.textContent = `
.wds-field{ display:flex; flex-direction:column; gap:6px; font-family:var(--font-ui); }
.wds-field__label{ font-size:14px; font-weight:var(--weight-semibold); color:var(--label-neutral); letter-spacing:0.014em; }
.wds-field__req{ color:var(--status-negative); margin-left:2px; }
.wds-input{ display:flex; align-items:center; gap:8px; box-sizing:border-box; width:100%;
  background:var(--background-normal); border-radius:var(--radius-12);
  box-shadow:var(--border-inset-neutral); transition:box-shadow var(--duration-fast) var(--ease-standard); }
.wds-input--lg{ height:48px; padding:0 16px; }
.wds-input--md{ height:40px; padding:0 14px; }
.wds-input:hover{ box-shadow:inset 0 0 0 1px var(--line-normal); }
.wds-input:focus-within{ box-shadow:inset 0 0 0 1.5px var(--primary-normal); }
.wds-input--error{ box-shadow:inset 0 0 0 1.5px var(--status-negative) !important; }
.wds-input--disabled{ background:var(--interaction-disable); box-shadow:inset 0 0 0 1px var(--line-neutral); }
.wds-input input{ flex:1; min-width:0; border:0; outline:0; background:transparent;
  font-family:var(--font-ui); font-size:16px; line-height:24px; letter-spacing:0.006em; color:var(--label-normal); }
.wds-input input::placeholder{ color:var(--label-assistive); }
.wds-input input:disabled{ color:var(--label-disable); cursor:not-allowed; }
.wds-input__affix{ display:inline-flex; align-items:center; color:var(--label-alternative); flex:0 0 auto; }
.wds-field__help{ font-size:13px; letter-spacing:0.019em; color:var(--label-alternative); }
.wds-field__help--error{ color:var(--status-negative); }
`;
    document.head.appendChild(el);
  }, []);
}
function Input({
  label,
  required = false,
  size = "lg",
  leading,
  trailing,
  helperText,
  error,
  disabled = false,
  className = "",
  id,
  ...rest
}) {
  useInputStyles();
  const autoId = React.useId ? React.useId() : undefined;
  const inputId = id || autoId;
  const boxCls = ["wds-input", `wds-input--${size}`, error ? "wds-input--error" : "", disabled ? "wds-input--disabled" : ""].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", {
    className: ["wds-field", className].filter(Boolean).join(" ")
  }, label ? /*#__PURE__*/React.createElement("label", {
    className: "wds-field__label",
    htmlFor: inputId
  }, label, required ? /*#__PURE__*/React.createElement("span", {
    className: "wds-field__req"
  }, "*") : null) : null, /*#__PURE__*/React.createElement("div", {
    className: boxCls
  }, leading ? /*#__PURE__*/React.createElement("span", {
    className: "wds-input__affix"
  }, leading) : null, /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    disabled: disabled,
    "aria-invalid": !!error
  }, rest)), trailing ? /*#__PURE__*/React.createElement("span", {
    className: "wds-input__affix"
  }, trailing) : null), error || helperText ? /*#__PURE__*/React.createElement("span", {
    className: ["wds-field__help", error ? "wds-field__help--error" : ""].filter(Boolean).join(" ")
  }, error || helperText) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const STYLE_ID = "wds-switch-styles";
function useSwitchStyles() {
  React.useEffect(() => {
    if (document.getElementById(STYLE_ID)) return;
    const el = document.createElement("style");
    el.id = STYLE_ID;
    el.textContent = `
.wds-switch{ display:inline-flex; align-items:center; gap:10px; font-family:var(--font-ui);
  font-size:15px; color:var(--label-normal); cursor:pointer; user-select:none; }
.wds-switch input{ position:absolute; opacity:0; width:0; height:0; }
.wds-switch__track{ position:relative; box-sizing:border-box; width:52px; height:32px; flex:0 0 auto;
  border-radius:var(--radius-full); background:var(--cool-neutral-90);
  transition: background-color var(--duration-normal) var(--ease-standard); }
.wds-switch__thumb{ position:absolute; top:3px; left:3px; width:26px; height:26px; border-radius:var(--radius-full);
  background:#fff; box-shadow:0 2px 4px rgba(23,23,23,0.18);
  transition: transform var(--duration-normal) var(--ease-emphasized); }
.wds-switch input:checked + .wds-switch__track{ background:var(--primary-normal); }
.wds-switch input:checked + .wds-switch__track .wds-switch__thumb{ transform:translateX(20px); }
.wds-switch input:focus-visible + .wds-switch__track{ outline:2px solid var(--primary-normal); outline-offset:2px; }
.wds-switch--sm .wds-switch__track{ width:40px; height:24px; }
.wds-switch--sm .wds-switch__thumb{ width:18px; height:18px; }
.wds-switch--sm input:checked + .wds-switch__track .wds-switch__thumb{ transform:translateX(16px); }
.wds-switch--disabled{ cursor:not-allowed; color:var(--label-disable); }
.wds-switch--disabled .wds-switch__track{ background:var(--interaction-disable); }
`;
    document.head.appendChild(el);
  }, []);
}
function Switch({
  checked,
  defaultChecked,
  onChange,
  label,
  size = "md",
  disabled = false,
  className = "",
  ...rest
}) {
  useSwitchStyles();
  const cls = ["wds-switch", size === "sm" ? "wds-switch--sm" : "", disabled ? "wds-switch--disabled" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("label", {
    className: cls
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    role: "switch",
    checked: checked,
    defaultChecked: defaultChecked,
    onChange: onChange,
    disabled: disabled
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "wds-switch__track"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wds-switch__thumb"
  })), label ? /*#__PURE__*/React.createElement("span", null, label) : null);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SegmentedControl.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const STYLE_ID = "wds-segmented-styles";
function useSegStyles() {
  React.useEffect(() => {
    if (document.getElementById(STYLE_ID)) return;
    const el = document.createElement("style");
    el.id = STYLE_ID;
    el.textContent = `
.wds-seg{ display:inline-flex; box-sizing:border-box; padding:4px; gap:2px;
  background:var(--fill-normal); border-radius:var(--radius-12); font-family:var(--font-ui); }
.wds-seg__item{ position:relative; border:0; cursor:pointer; background:transparent;
  font-family:var(--font-ui); font-weight:var(--weight-semibold); font-size:14px; letter-spacing:0.014em;
  color:var(--label-alternative); padding:0 16px; height:32px; border-radius:var(--radius-8);
  display:inline-flex; align-items:center; justify-content:center; white-space:nowrap;
  transition: color var(--duration-fast) var(--ease-standard), background-color var(--duration-fast) var(--ease-standard); }
.wds-seg__item:hover:not(.wds-seg__item--active){ color:var(--label-neutral); }
.wds-seg__item--active{ background:var(--background-elevated); color:var(--label-normal);
  box-shadow:var(--shadow-emphasize); }
.wds-seg--lg .wds-seg__item{ height:40px; font-size:15px; padding:0 20px; }
`;
    document.head.appendChild(el);
  }, []);
}
function SegmentedControl({
  items = [],
  value,
  defaultValue,
  onChange,
  size = "md",
  className = "",
  ...rest
}) {
  useSegStyles();
  const norm = items.map(it => typeof it === "string" ? {
    value: it,
    label: it
  } : it);
  const [internal, setInternal] = React.useState(defaultValue ?? norm[0]?.value);
  const active = value !== undefined ? value : internal;
  const select = v => {
    if (value === undefined) setInternal(v);
    onChange && onChange(v);
  };
  const cls = ["wds-seg", size === "lg" ? "wds-seg--lg" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls,
    role: "tablist"
  }, rest), norm.map(it => /*#__PURE__*/React.createElement("button", {
    key: it.value,
    type: "button",
    role: "tab",
    "aria-selected": active === it.value,
    className: ["wds-seg__item", active === it.value ? "wds-seg__item--active" : ""].filter(Boolean).join(" "),
    onClick: () => select(it.value)
  }, it.label)));
}
Object.assign(__ds_scope, { SegmentedControl });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SegmentedControl.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const STYLE_ID = "wds-tabs-styles";
function useTabsStyles() {
  React.useEffect(() => {
    if (document.getElementById(STYLE_ID)) return;
    const el = document.createElement("style");
    el.id = STYLE_ID;
    el.textContent = `
.wds-tabs{ position:relative; display:flex; gap:24px; font-family:var(--font-ui);
  box-shadow:inset 0 -1px 0 var(--line-neutral); }
.wds-tabs__item{ position:relative; border:0; background:transparent; cursor:pointer;
  font-family:var(--font-ui); font-weight:var(--weight-semibold); font-size:16px; letter-spacing:0.006em;
  color:var(--label-alternative); padding:12px 2px; white-space:nowrap;
  transition: color var(--duration-fast) var(--ease-standard); }
.wds-tabs__item:hover:not(.wds-tabs__item--active){ color:var(--label-neutral); }
.wds-tabs__item--active{ color:var(--label-strong); }
.wds-tabs__item--active::after{ content:""; position:absolute; left:0; right:0; bottom:-1px; height:2px;
  background:var(--label-strong); border-radius:2px; }
.wds-tabs__count{ margin-left:4px; color:var(--primary-normal); }
`;
    document.head.appendChild(el);
  }, []);
}
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  className = "",
  ...rest
}) {
  useTabsStyles();
  const norm = items.map(it => typeof it === "string" ? {
    value: it,
    label: it
  } : it);
  const [internal, setInternal] = React.useState(defaultValue ?? norm[0]?.value);
  const active = value !== undefined ? value : internal;
  const select = v => {
    if (value === undefined) setInternal(v);
    onChange && onChange(v);
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["wds-tabs", className].filter(Boolean).join(" "),
    role: "tablist"
  }, rest), norm.map(it => /*#__PURE__*/React.createElement("button", {
    key: it.value,
    type: "button",
    role: "tab",
    "aria-selected": active === it.value,
    className: ["wds-tabs__item", active === it.value ? "wds-tabs__item--active" : ""].filter(Boolean).join(" "),
    onClick: () => select(it.value)
  }, it.label, it.count != null ? /*#__PURE__*/React.createElement("span", {
    className: "wds-tabs__count"
  }, it.count) : null)));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wanted/App.jsx
try { (() => {
// Root app — feed ↔ detail navigation, bookmarks, apply flow with toast
const {
  Icon
} = window.DesignSystem_b78fcd;
function Toast({
  message
}) {
  if (!message) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      bottom: 96,
      left: "50%",
      transform: "translateX(-50%)",
      zIndex: 50,
      display: "flex",
      alignItems: "center",
      gap: 8,
      padding: "12px 18px",
      borderRadius: "var(--radius-12)",
      background: "var(--inverse-background)",
      color: "var(--inverse-label)",
      boxShadow: "var(--shadow-heavy)",
      font: "var(--weight-medium) 14px/1 var(--font-ui)",
      animation: "wToastIn var(--duration-normal) var(--ease-emphasized)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check-circle",
    size: 18,
    color: "var(--inverse-primary)"
  }), " ", message);
}
function App() {
  const [view, setView] = React.useState({
    name: "feed",
    job: null
  });
  const [bookmarks, setBookmarks] = React.useState(new Set([3]));
  const [applied, setApplied] = React.useState(new Set());
  const [toast, setToast] = React.useState("");
  const flashToast = msg => {
    setToast(msg);
    clearTimeout(window.__wt);
    window.__wt = setTimeout(() => setToast(""), 2200);
  };
  const toggleBookmark = id => {
    setBookmarks(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      flashToast(next.has(id) ? "북마크에 저장했어요" : "북마크를 해제했어요");
      return next;
    });
  };
  const openJob = job => {
    setView({
      name: "detail",
      job
    });
    window.scrollTo(0, 0);
  };
  const back = () => {
    setView({
      name: "feed",
      job: null
    });
    window.scrollTo(0, 0);
  };
  const apply = () => {
    setApplied(prev => new Set(prev).add(view.job.id));
    flashToast("지원이 완료됐어요. 행운을 빌어요!");
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: "100vh",
      background: "var(--background-normal)"
    }
  }, /*#__PURE__*/React.createElement(TopNav, {
    onHome: back
  }), view.name === "feed" ? /*#__PURE__*/React.createElement(JobFeed, {
    bookmarks: bookmarks,
    onToggleBookmark: toggleBookmark,
    onOpen: openJob
  }) : /*#__PURE__*/React.createElement(JobDetail, {
    job: view.job,
    bookmarked: bookmarks.has(view.job.id),
    onToggleBookmark: toggleBookmark,
    onBack: back,
    onApply: apply,
    applied: applied.has(view.job.id)
  }), /*#__PURE__*/React.createElement(Toast, {
    message: toast
  }));
}
window.WantedApp = App;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wanted/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wanted/JobCard.jsx
try { (() => {
// A single job card in the Wanted feed grid
const {
  Tag,
  Icon
} = window.DesignSystem_b78fcd;
function JobCard({
  job,
  bookmarked,
  onToggleBookmark,
  onOpen
}) {
  return /*#__PURE__*/React.createElement("article", {
    onClick: () => onOpen(job),
    style: {
      cursor: "pointer",
      borderRadius: "var(--radius-16)",
      overflow: "hidden",
      background: "var(--background-elevated)",
      boxShadow: "var(--border-inset-neutral)",
      transition: "box-shadow var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-standard)"
    },
    onMouseEnter: e => {
      e.currentTarget.style.boxShadow = "var(--shadow-strong)";
      e.currentTarget.style.transform = "translateY(-2px)";
    },
    onMouseLeave: e => {
      e.currentTarget.style.boxShadow = "var(--border-inset-neutral)";
      e.currentTarget.style.transform = "none";
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      aspectRatio: "4 / 3",
      background: `var(${job.bg})`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 64,
      borderRadius: "var(--radius-16)",
      background: `var(${job.tint})`,
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      font: "var(--weight-bold) 26px var(--font-brand)",
      boxShadow: "var(--shadow-emphasize)"
    }
  }, job.initials), /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      onToggleBookmark(job.id);
    },
    "aria-label": "\uBD81\uB9C8\uD06C",
    style: {
      position: "absolute",
      top: 12,
      right: 12,
      width: 36,
      height: 36,
      borderRadius: "var(--radius-full)",
      border: 0,
      cursor: "pointer",
      background: "rgba(255,255,255,0.9)",
      backdropFilter: "blur(4px)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "var(--shadow-emphasize)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "bookmark",
    size: 18,
    color: bookmarked ? "var(--primary-normal)" : "var(--label-alternative)",
    strokeWidth: bookmarked ? 2.4 : 1.75,
    style: bookmarked ? {
      fill: "var(--primary-normal)"
    } : {}
  })), job.deadline !== "상시채용" && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      bottom: 12,
      left: 12,
      padding: "4px 8px",
      borderRadius: "var(--radius-8)",
      background: "var(--label-normal)",
      color: "#fff",
      font: "var(--weight-bold) 11px var(--font-ui)"
    }
  }, job.deadline)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "14px 16px 16px"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      font: "var(--weight-bold) 16px/1.35 var(--font-ui)",
      letterSpacing: "-0.01em",
      color: "var(--label-normal)"
    }
  }, job.role), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "6px 0 0",
      font: "var(--weight-medium) 14px/1 var(--font-ui)",
      color: "var(--label-neutral)"
    }
  }, job.company), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "3px 0 0",
      font: "400 13px/1 var(--font-ui)",
      color: "var(--label-alternative)"
    }
  }, job.location, " \xB7 ", job.exp), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      marginTop: 12,
      flexWrap: "wrap"
    }
  }, job.tags.map(t => /*#__PURE__*/React.createElement(Tag, {
    key: t,
    color: "neutral",
    size: "sm"
  }, t))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "12px 0 0",
      font: "var(--weight-bold) 13px/1 var(--font-ui)",
      color: "var(--primary-normal)"
    }
  }, "\uD569\uACA9\uBCF4\uC0C1\uAE08 ", job.reward.toLocaleString(), "\uB9CC\uC6D0")));
}
window.JobCard = JobCard;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wanted/JobCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wanted/JobDetail.jsx
try { (() => {
// Job detail view with a sticky apply bar
const {
  Tag,
  Button,
  Icon,
  Card,
  Avatar
} = window.DesignSystem_b78fcd;
function InfoRow({
  icon,
  label,
  value
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "12px 0",
      boxShadow: "inset 0 -1px 0 var(--line-alternative)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 18,
    color: "var(--label-alternative)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 88,
      font: "400 14px/1 var(--font-ui)",
      color: "var(--label-alternative)"
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--weight-medium) 14px/1 var(--font-ui)",
      color: "var(--label-normal)"
    }
  }, value));
}
function JobDetail({
  job,
  bookmarked,
  onToggleBookmark,
  onBack,
  onApply,
  applied
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 96
    }
  }, /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 760,
      margin: "0 auto",
      padding: "0 20px"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
      border: 0,
      background: "none",
      cursor: "pointer",
      margin: "20px 0 16px",
      padding: 0,
      font: "var(--weight-medium) 14px/1 var(--font-ui)",
      color: "var(--label-alternative)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-left",
    size: 18
  }), " \uD3EC\uC9C0\uC158 \uBAA9\uB85D"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 72,
      height: 72,
      borderRadius: "var(--radius-16)",
      background: `var(${job.tint})`,
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      font: "var(--weight-bold) 28px var(--font-brand)"
    }
  }, job.initials), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      font: "var(--weight-bold) 28px/1.3 var(--font-ui)",
      letterSpacing: "-0.02em",
      color: "var(--label-strong)"
    }
  }, job.role), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "6px 0 0",
      font: "var(--weight-medium) 16px/1 var(--font-ui)",
      color: "var(--label-neutral)"
    }
  }, job.company, " \xB7 ", job.location))), /*#__PURE__*/React.createElement(Card, {
    elevation: "outlined",
    padding: "lg",
    style: {
      marginBottom: 24,
      background: "var(--accent-bg-blue)",
      boxShadow: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "gift",
    size: 22,
    color: "var(--primary-normal)"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: "var(--weight-bold) 17px/1 var(--font-ui)",
      color: "var(--primary-heavy)"
    }
  }, "\uD569\uACA9\uBCF4\uC0C1\uAE08 ", job.reward.toLocaleString(), "\uB9CC\uC6D0"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "5px 0 0",
      font: "400 13px/1 var(--font-ui)",
      color: "var(--accent-blue)"
    }
  }, "\uCD94\uCC9C\uD55C \uC9C0\uC778\uC774 \uD569\uACA9\uD558\uBA74 \uCD94\uCC9C\uC778\uB3C4 \uBCF4\uC0C1\uAE08\uC744 \uBC1B\uC544\uC694.")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      flexWrap: "wrap",
      marginBottom: 24
    }
  }, job.tags.map(t => /*#__PURE__*/React.createElement(Tag, {
    key: t,
    color: "blue"
  }, t)), /*#__PURE__*/React.createElement(Tag, {
    color: "neutral"
  }, job.exp)), /*#__PURE__*/React.createElement("section", {
    style: {
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "0 0 4px",
      font: "var(--weight-bold) 18px/1.4 var(--font-ui)",
      color: "var(--label-normal)"
    }
  }, "\uCC44\uC6A9 \uC815\uBCF4"), /*#__PURE__*/React.createElement(InfoRow, {
    icon: "briefcase",
    label: "\uC9C1\uAD70",
    value: job.role
  }), /*#__PURE__*/React.createElement(InfoRow, {
    icon: "map-pin",
    label: "\uADFC\uBB34\uC9C0\uC5ED",
    value: job.location
  }), /*#__PURE__*/React.createElement(InfoRow, {
    icon: "bar-chart-2",
    label: "\uACBD\uB825",
    value: job.exp
  }), /*#__PURE__*/React.createElement(InfoRow, {
    icon: "clock",
    label: "\uB9C8\uAC10",
    value: job.deadline
  })), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "0 0 10px",
      font: "var(--weight-bold) 18px/1.4 var(--font-ui)",
      color: "var(--label-normal)"
    }
  }, "\uC8FC\uC694 \uC5C5\uBB34"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: "400 15px/1.7 var(--font-ui)",
      color: "var(--label-neutral)"
    }
  }, "\uD300\uACFC \uD568\uAED8 \uC81C\uD488\uC758 \uD575\uC2EC \uACBD\uD5D8\uC744 \uC124\uACC4\uD558\uACE0 \uAC1C\uC120\uD569\uB2C8\uB2E4. \uB370\uC774\uD130\uB97C \uAE30\uBC18\uC73C\uB85C \uAC00\uC124\uC744 \uC138\uC6B0\uACE0, \uBE60\uB974\uAC8C \uC2E4\uD5D8\uD558\uBA70, \uC0AC\uC6A9\uC790\uC5D0\uAC8C \uC0AC\uB791\uBC1B\uB294 \uAE30\uB2A5\uC744 \uB9CC\uB4E4\uC5B4 \uAC11\uB2C8\uB2E4. \uB3D9\uB8CC\uB4E4\uACFC \uAE34\uBC00\uD558\uAC8C \uD611\uC5C5\uD558\uBA70 \uB354 \uB098\uC740 \uCEE4\uB9AC\uC5B4\uB97C \uD568\uAED8 \uB9CC\uB4E4\uC5B4 \uAC08 \uBD84\uC744 \uCC3E\uC2B5\uB2C8\uB2E4."))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left: 0,
      right: 0,
      bottom: 0,
      background: "rgba(255,255,255,0.92)",
      backdropFilter: "blur(12px)",
      boxShadow: "inset 0 1px 0 var(--line-normal)",
      zIndex: 30
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 760,
      margin: "0 auto",
      padding: "14px 20px",
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => onToggleBookmark(job.id),
    "aria-label": "\uBD81\uB9C8\uD06C",
    style: {
      width: 48,
      height: 48,
      flex: "0 0 auto",
      borderRadius: "var(--radius-12)",
      cursor: "pointer",
      background: "var(--background-elevated)",
      boxShadow: "var(--border-inset-normal)",
      border: 0,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "bookmark",
    size: 22,
    color: bookmarked ? "var(--primary-normal)" : "var(--label-alternative)",
    style: bookmarked ? {
      fill: "var(--primary-normal)"
    } : {}
  })), /*#__PURE__*/React.createElement(Button, {
    variant: "solid",
    color: "primary",
    size: "large",
    fullWidth: true,
    disabled: applied,
    onClick: onApply
  }, applied ? "지원 완료" : "지원하기"))));
}
window.JobDetail = JobDetail;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wanted/JobDetail.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wanted/JobFeed.jsx
try { (() => {
// The Wanted job feed — hero, category bar, filter chips, card grid
const {
  Tag,
  Button,
  Icon,
  SegmentedControl
} = window.DesignSystem_b78fcd;
function CategoryBar() {
  const [active, setActive] = React.useState("추천");
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      overflowX: "auto",
      paddingBottom: 4
    }
  }, window.WANTED_DATA.categories.map(c => /*#__PURE__*/React.createElement("button", {
    key: c,
    onClick: () => setActive(c),
    style: {
      flex: "0 0 auto",
      border: 0,
      cursor: "pointer",
      padding: "9px 16px",
      borderRadius: "var(--radius-full)",
      font: "var(--weight-semibold) 14px/1 var(--font-ui)",
      letterSpacing: "-0.01em",
      background: active === c ? "var(--label-normal)" : "var(--fill-normal)",
      color: active === c ? "#fff" : "var(--label-neutral)"
    }
  }, c)));
}
function FilterChips() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, window.WANTED_DATA.filters.map(f => /*#__PURE__*/React.createElement("button", {
    key: f,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
      padding: "8px 12px 8px 14px",
      borderRadius: "var(--radius-8)",
      cursor: "pointer",
      background: "var(--background-elevated)",
      boxShadow: "var(--border-inset-normal)",
      font: "var(--weight-medium) 14px/1 var(--font-ui)",
      color: "var(--label-neutral)"
    }
  }, f, /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-down",
    size: 16,
    color: "var(--label-alternative)"
  }))));
}
function JobFeed({
  bookmarks,
  onToggleBookmark,
  onOpen
}) {
  const {
    jobs
  } = window.WANTED_DATA;
  return /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 1060,
      margin: "0 auto",
      padding: "0 20px 80px"
    }
  }, /*#__PURE__*/React.createElement("section", {
    style: {
      margin: "24px 0 28px",
      padding: "36px 40px",
      borderRadius: "var(--radius-20)",
      background: "var(--background-alternative)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: "var(--weight-bold) 13px/1 var(--font-ui)",
      letterSpacing: "0.02em",
      color: "var(--primary-normal)"
    }
  }, "WANTED"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "10px 0 0",
      font: "var(--weight-bold) 32px/1.3 var(--font-brand)",
      letterSpacing: "-0.025em",
      color: "var(--label-strong)"
    }
  }, "\uC6D0\uD558\uB294 \uC77C\uC744 \uB9CC\uB098\uB2E4"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "8px 0 0",
      font: "400 16px/1.5 var(--font-ui)",
      color: "var(--label-neutral)"
    }
  }, "\uC9C0\uC778 \uCD94\uCC9C\uC73C\uB85C \uD569\uACA9\uD558\uACE0, \uBCF4\uC0C1\uAE08\uAE4C\uC9C0 \uBC1B\uC544 \uBCF4\uC138\uC694."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "solid",
    color: "primary",
    size: "medium"
  }, "\uB0B4\uAC8C \uB9DE\uB294 \uD3EC\uC9C0\uC158 \uCC3E\uAE30")))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement(CategoryBar, null)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 20,
      gap: 16,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(FilterChips, null), /*#__PURE__*/React.createElement(SegmentedControl, {
    items: ["전체", "북마크"],
    defaultValue: "\uC804\uCCB4"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 16
    }
  }, jobs.map(job => /*#__PURE__*/React.createElement(JobCard, {
    key: job.id,
    job: job,
    bookmarked: bookmarks.has(job.id),
    onToggleBookmark: onToggleBookmark,
    onOpen: onOpen
  }))));
}
window.JobFeed = JobFeed;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wanted/JobFeed.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wanted/TopNav.jsx
try { (() => {
// Wanted top navigation bar
const {
  Logo,
  Button,
  Icon,
  Avatar
} = window.DesignSystem_b78fcd;
function TopNav({
  onHome
}) {
  const navItems = ["홈", "커리어", "소셜", "마이"];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 20,
      background: "rgba(255,255,255,0.92)",
      backdropFilter: "saturate(180%) blur(12px)",
      boxShadow: "inset 0 -1px 0 var(--line-normal)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1060,
      margin: "0 auto",
      height: 60,
      padding: "0 20px",
      display: "flex",
      alignItems: "center",
      gap: 28
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onHome,
    style: {
      border: 0,
      background: "none",
      cursor: "pointer",
      padding: 0,
      display: "inline-flex"
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "horizontal",
    size: 26
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: 4
    }
  }, navItems.map((it, i) => /*#__PURE__*/React.createElement("a", {
    key: it,
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      padding: "8px 14px",
      borderRadius: "var(--radius-8)",
      textDecoration: "none",
      font: "var(--weight-semibold) 15px/1 var(--font-ui)",
      letterSpacing: "-0.01em",
      color: i === 0 ? "var(--label-normal)" : "var(--label-alternative)"
    }
  }, it))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto",
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: iconBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 20,
    color: "var(--label-neutral)"
  })), /*#__PURE__*/React.createElement("button", {
    style: iconBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "bell",
    size: 20,
    color: "var(--label-neutral)"
  })), /*#__PURE__*/React.createElement(Avatar, {
    name: "\uAE40\uC6D0\uD2F0",
    size: "sm"
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "solid",
    color: "primary",
    size: "small"
  }, "\uCC44\uC6A9\uACF5\uACE0 \uB4F1\uB85D"))));
}
const iconBtn = {
  width: 40,
  height: 40,
  borderRadius: "var(--radius-full)",
  border: 0,
  background: "none",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center"
};
window.TopNav = TopNav;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wanted/TopNav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wanted/data.js
try { (() => {
// Fake content for the Wanted job-platform UI kit. Korean, matching the product voice.
window.WANTED_DATA = {
  categories: ["추천", "개발", "경영·비즈니스", "마케팅·광고", "디자인", "영업", "AI·데이터"],
  filters: ["직군", "경력", "지역", "연봉"],
  jobs: [{
    id: 1,
    role: "프로덕트 디자이너",
    company: "토스",
    initials: "to",
    tint: "--blue-50",
    location: "서울 강남구",
    exp: "경력 3-7년",
    reward: 1000,
    tags: ["Figma", "UX"],
    deadline: "상시채용",
    bg: "--blue-95"
  }, {
    id: 2,
    role: "프론트엔드 개발자",
    company: "당근",
    initials: "당",
    tint: "--orange-50",
    location: "서울 서초구",
    exp: "경력 무관",
    reward: 500,
    tags: ["React", "TypeScript"],
    deadline: "D-7",
    bg: "--orange-95"
  }, {
    id: 3,
    role: "백엔드 엔지니어",
    company: "네이버",
    initials: "N",
    tint: "--green-50",
    location: "경기 성남시",
    exp: "경력 5년 이상",
    reward: 800,
    tags: ["Java", "Kotlin"],
    deadline: "D-3",
    bg: "--green-95"
  }, {
    id: 4,
    role: "그로스 마케터",
    company: "무신사",
    initials: "MU",
    tint: "--cool-neutral-15",
    location: "서울 성동구",
    exp: "경력 2-5년",
    reward: 300,
    tags: ["Growth", "Performance"],
    deadline: "상시채용",
    bg: "--cool-neutral-97"
  }, {
    id: 5,
    role: "데이터 분석가",
    company: "쿠팡",
    initials: "C",
    tint: "--red-50",
    location: "서울 송파구",
    exp: "경력 무관",
    reward: 600,
    tags: ["SQL", "Python"],
    deadline: "D-14",
    bg: "--red-95"
  }, {
    id: 6,
    role: "AI 리서치 엔지니어",
    company: "스캐터랩",
    initials: "SL",
    tint: "--purple-50",
    location: "서울 강남구",
    exp: "경력 3년 이상",
    reward: 1200,
    tags: ["PyTorch", "LLM"],
    deadline: "D-5",
    bg: "--purple-95"
  }]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wanted/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.SegmentedControl = __ds_scope.SegmentedControl;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
