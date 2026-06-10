/*IIFE*/;(function(){
// shared.jsx — common app chrome + the live taste pentagon.
// Exports to window for the flow files.
const { Button, Tag, Icon, SegmentedControl, Switch, Input, Card } = window.DesignSystem_b78fcd;
const { AXES } = window.BW;

// ── App screen shell: clears the status bar, gives a scroll body ───
function Screen({ children, bg = 'var(--background-normal)', pad = true, footer }) {
  return (
    <div className="bw-app" style={{ display: 'flex', flexDirection: 'column', height: '100%', background: bg }}>
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', paddingTop: 54 }}>
        <div className="bw-screen-enter" style={{ padding: pad ? '0 0 24px' : 0, minHeight: '100%' }}>{children}</div>
      </div>
      {footer && (
        <div style={{ flex: '0 0 auto', padding: '12px 20px calc(20px + env(safe-area-inset-bottom))',
          background: 'linear-gradient(to top, var(--background-normal) 72%, transparent)', position: 'relative', zIndex: 4 }}>
          {footer}
        </div>
      )}
    </div>
  );
}

// ── App top bar (custom, not the iOS nav) ──────────────────────────
function TopBar({ title, onBack, right, subtitle, transparent }) {
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 6, padding: '8px 16px 10px',
      background: transparent ? 'transparent' : 'rgba(255,255,255,0.86)',
      backdropFilter: transparent ? 'none' : 'blur(12px) saturate(180%)',
      WebkitBackdropFilter: transparent ? 'none' : 'blur(12px) saturate(180%)',
      boxShadow: transparent ? 'none' : '0 1px 0 var(--line-neutral)',
      display: 'flex', alignItems: 'center', gap: 8, minHeight: 44,
    }}>
      {onBack ? (
        <button className="bw-press" onClick={onBack} aria-label="뒤로"
          style={{ width: 36, height: 36, borderRadius: 18, border: 0, background: 'var(--fill-normal)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto' }}>
          <Icon name="chevron-left" size={20} color="var(--label-normal)" />
        </button>
      ) : <div style={{ width: 4 }} />}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ font: 'var(--weight-bold) 17px/1.2 var(--font-ui)', letterSpacing: '-0.02em',
          color: 'var(--label-normal)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{title}</div>
        {subtitle && <div style={{ font: '500 12px/1.3 var(--font-ui)', color: 'var(--label-alternative)', marginTop: 1 }}>{subtitle}</div>}
      </div>
      {right}
    </div>
  );
}

// ── Coffee bean glyph (simple, on-brand placeholder art) ───────────
function Bean({ size = 28, color = '#fff' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <ellipse cx="16" cy="16" rx="9.5" ry="13" transform="rotate(35 16 16)" fill={color} />
      <path d="M9 22C13 18 19 14 23 10" stroke="var(--coffee-roast)" strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

// ── Recipe thumbnail (gradient + bean) ─────────────────────────────
function RecipeThumb({ tint, size = 56, radius = 16, badge }) {
  return (
    <div style={{ position: 'relative', width: size, height: size, borderRadius: radius, flex: '0 0 auto',
      background: `linear-gradient(145deg, ${tint}, var(--coffee-roast))`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-emphasize)', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.28), transparent 60%)' }} />
      <Bean size={size * 0.5} color="rgba(255,255,255,0.92)" />
    </div>
  );
}

// ── Star rating ────────────────────────────────────────────────────
function Stars({ value = 0, size = 14, onPick }) {
  return (
    <div style={{ display: 'inline-flex', gap: 2 }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={onPick ? 'bw-press' : ''} onClick={onPick ? () => onPick(n) : undefined}
          style={{ display: 'inline-flex', padding: onPick ? 2 : 0 }}>
          <Icon name="star" size={size} strokeWidth={1.5}
            color={n <= Math.round(value) ? 'var(--coffee-crema)' : 'var(--line-strong)'}
            style={n <= Math.round(value) ? { fill: 'var(--coffee-crema)' } : {}} />
        </span>
      ))}
    </div>
  );
}

// ── THE PENTAGON — live taste radar ────────────────────────────────
// props: values {sweet,acid,clean,body,bitter} 0..1, optional ghost (prev),
// size, showLabels. Smoothly animates via CSS transition on points.
function Pentagon({ values, ghost, size = 220, showLabels = true, accent = 'var(--primary-normal)' }) {
  const cx = size / 2, cy = size / 2;
  const R = size * 0.36;
  const n = AXES.length;
  const angle = (i) => (-Math.PI / 2) + (i * 2 * Math.PI / n);
  const pt = (i, r) => [cx + Math.cos(angle(i)) * R * r, cy + Math.sin(angle(i)) * R * r];
  const poly = (vals) => AXES.map((a, i) => pt(i, vals[a.key]).join(',')).join(' ');
  const rings = [1, 0.75, 0.5, 0.25];

  const labelPos = (i) => {
    const [x, y] = pt(i, 1.26);
    return { x, y };
  };

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ overflow: 'visible' }}>
      {/* grid rings */}
      {rings.map((r, ri) => (
        <polygon key={ri} points={AXES.map((a, i) => pt(i, r).join(',')).join(' ')}
          fill={ri === 0 ? 'var(--coffee-cream)' : 'none'} fillOpacity={ri === 0 ? 0.5 : 1}
          stroke="var(--coffee-line)" strokeWidth="1" />
      ))}
      {/* spokes */}
      {AXES.map((a, i) => {
        const [x, y] = pt(i, 1);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="var(--coffee-line)" strokeWidth="1" />;
      })}
      {/* ghost (previous) */}
      {ghost && (
        <polygon points={poly(ghost)} fill="var(--label-assistive)" fillOpacity="0.18"
          stroke="var(--label-alternative)" strokeWidth="1.5" strokeDasharray="4 4"
          style={{ transition: 'all 0.4s cubic-bezier(0.2,0.7,0.3,1)' }} />
      )}
      {/* current */}
      <polygon points={poly(values)}
        fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="2.5" strokeLinejoin="round"
        style={{ transition: 'all 0.4s cubic-bezier(0.2,0.7,0.3,1)' }} />
      {AXES.map((a, i) => {
        const [x, y] = pt(i, values[a.key]);
        return <circle key={i} cx={x} cy={y} r="3.5" fill={accent} stroke="#fff" strokeWidth="1.5"
          style={{ transition: 'all 0.4s cubic-bezier(0.2,0.7,0.3,1)' }} />;
      })}
      {/* labels */}
      {showLabels && AXES.map((a, i) => {
        const p = labelPos(i);
        return (
          <text key={i} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle"
            style={{ font: 'var(--weight-bold) 12px var(--font-ui)', fill: 'var(--label-neutral)' }}>{a.label}</text>
        );
      })}
    </svg>
  );
}

// ── Variable slider (drag = live update) ───────────────────────────
function VarSlider({ label, unit, value, min, max, step, onChange, hint, accent = 'var(--primary-normal)', display }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div style={{ padding: '10px 0' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{ font: 'var(--weight-semibold) 14px/1 var(--font-ui)', color: 'var(--label-neutral)' }}>{label}</span>
        <span style={{ font: 'var(--weight-bold) 17px/1 var(--font-ui)', color: 'var(--label-normal)', fontVariantNumeric: 'tabular-nums' }}>
          {display ? display(value) : value}<span style={{ font: 'var(--weight-medium) 12px var(--font-ui)', color: 'var(--label-alternative)', marginLeft: 2 }}>{unit}</span>
        </span>
      </div>
      <div style={{ position: 'relative', height: 28, display: 'flex', alignItems: 'center' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, height: 6, borderRadius: 3, background: 'var(--fill-strong)' }} />
        <div style={{ position: 'absolute', left: 0, width: `${pct}%`, height: 6, borderRadius: 3, background: accent }} />
        <input type="range" min={min} max={max} step={step} value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          style={{ position: 'absolute', left: -2, right: -2, width: 'calc(100% + 4px)', margin: 0, opacity: 0, height: 28, cursor: 'grab' }} />
        <div style={{ position: 'absolute', left: `calc(${pct}% - 13px)`, width: 26, height: 26, borderRadius: 13,
          background: '#fff', boxShadow: '0 2px 6px rgba(0,0,0,0.18), 0 0 0 1px var(--line-neutral)', pointerEvents: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 10, height: 10, borderRadius: 5, background: accent }} />
        </div>
      </div>
      {hint && <div style={{ font: '500 11px/1.4 var(--font-ui)', color: 'var(--label-assistive)', marginTop: 4 }}>{hint}</div>}
    </div>
  );
}

// ── Chip ───────────────────────────────────────────────────────────
function Chip({ children, tone = 'var(--coffee-roast)', solid }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, font: 'var(--weight-bold) 11px/1 var(--font-ui)',
      color: solid ? '#fff' : tone, background: solid ? tone : 'color-mix(in srgb, ' + tone + ' 12%, white)',
      padding: '5px 9px', borderRadius: 7, letterSpacing: '0.01em', whiteSpace: 'nowrap' }}>{children}</span>
  );
}

// ── Stepper (− value +) ────────────────────────────────────────────
function Stepper({ value, fmt, onDec, onInc, minHit, w = 54 }) {
  const btn = (label, fn, dis) => (
    <button className="bw-press" onClick={fn} disabled={dis}
      style={{ width: 32, height: 32, borderRadius: 9, border: 0, flex: '0 0 auto',
        background: dis ? 'var(--fill-alternative)' : 'var(--fill-strong)',
        color: dis ? 'var(--label-disable)' : 'var(--label-normal)', font: 'var(--weight-bold) 19px/1 var(--font-ui)',
        display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{label}</button>
  );
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      {btn('−', onDec, minHit)}
      <span style={{ minWidth: w, textAlign: 'center', font: 'var(--weight-bold) 15px/1 var(--font-ui)', color: 'var(--label-normal)', fontVariantNumeric: 'tabular-nums' }}>{fmt ? fmt(value) : value}</span>
      {btn('+', onInc)}
    </div>
  );
}

// ── Bottom sheet modal ─────────────────────────────────────────────
function Sheet({ open, onClose, title, children, footer }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: 'absolute', inset: 0, zIndex: 40, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(23,15,9,0.42)', animation: 'bwFade 0.2s both' }} />
      <div onClick={(e) => e.stopPropagation()} className="bw-app" style={{ position: 'relative', background: 'var(--background-normal)',
        borderRadius: '24px 24px 0 0', padding: '10px 20px calc(20px + env(safe-area-inset-bottom))', boxShadow: '0 -8px 32px rgba(0,0,0,0.18)',
        animation: 'bwSheetUp 0.34s cubic-bezier(0.2,0.8,0.25,1) both', maxHeight: '88%', display: 'flex', flexDirection: 'column' }}>
        <div style={{ width: 38, height: 4, borderRadius: 2, background: 'var(--line-strong)', margin: '4px auto 14px', flex: '0 0 auto' }} />
        {title && <div style={{ font: 'var(--weight-bold) 18px/1.3 var(--font-ui)', color: 'var(--label-normal)', letterSpacing: '-0.02em', marginBottom: 14, flex: '0 0 auto' }}>{title}</div>}
        <div style={{ overflowY: 'auto', flex: 1, minHeight: 0 }}>{children}</div>
        {footer && <div style={{ flex: '0 0 auto', paddingTop: 14 }}>{footer}</div>}
      </div>
    </div>
  );
}

// ── Bean thumbnail (rounded square) ────────────────────────────────
function BeanThumb({ tint = 'var(--coffee-caramel)', size = 56, radius = 14 }) {
  return (
    <div style={{ position: 'relative', width: size, height: size, borderRadius: radius, flex: '0 0 auto', overflow: 'hidden',
      background: `linear-gradient(145deg, ${tint}, var(--coffee-espresso))`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 28% 22%, rgba(255,255,255,0.3), transparent 60%)' }} />
      <Bean size={size * 0.46} color="rgba(255,255,255,0.95)" />
    </div>
  );
}

// ── Read-only pour-step timeline ───────────────────────────────────
function PourTimeline({ steps, fmt }) {
  return (
    <div className="bw-hair" style={{ borderRadius: 14, overflow: 'hidden', background: 'var(--background-elevated)' }}>
      {steps.map((s, i) => {
        const cum = steps.slice(0, i + 1).reduce((a, b) => a + b.pour, 0);
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '12px 14px', boxShadow: i < steps.length - 1 ? 'inset 0 -1px 0 var(--line-neutral)' : 'none' }}>
            <span style={{ width: 22, height: 22, borderRadius: 11, background: 'var(--coffee-cream)', color: 'var(--coffee-roast)', font: 'var(--weight-bold) 11px var(--font-ui)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto' }}>{i + 1}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ font: 'var(--weight-semibold) 13px/1.3 var(--font-ui)', color: 'var(--label-normal)' }}>{s.label}</div>
              {s.tip && <div style={{ font: '400 11px/1.4 var(--font-ui)', color: 'var(--label-assistive)', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.tip}</div>}
            </div>
            <span style={{ font: '600 12px/1 var(--font-ui)', color: 'var(--coffee-caramel)', flex: '0 0 auto' }}>{fmt(s.at)}</span>
            <span style={{ width: 48, textAlign: 'right', font: 'var(--weight-bold) 13px/1 var(--font-ui)', color: 'var(--label-normal)', flex: '0 0 auto' }}>+{s.pour}<span style={{ font: '500 10px var(--font-ui)', color: 'var(--label-alternative)' }}>ml</span></span>
            <span style={{ width: 44, textAlign: 'right', font: '500 11px/1 var(--font-ui)', color: 'var(--label-assistive)', flex: '0 0 auto' }}>{cum}ml</span>
          </div>
        );
      })}
    </div>
  );
}

Object.assign(window, { Screen, TopBar, Bean, RecipeThumb, Stars, Pentagon, VarSlider, Chip, Stepper, Sheet, BeanThumb, PourTimeline });

})();
