/*IIFE*/;(function(){
// ui-brew.jsx — 브루 어시스턴트 (PRD 2.3) + 추출 후 평가
const { Button, Icon } = window.DesignSystem_b78fcd;
const { Screen, TopBar, Bean, Stars } = window;
const fmt = window.bwFmt;

// ── 브루 어시스턴트 (실시간 가이드) ───────────────────────────────
function BrewAssistant({ recipe, onBack, onDone, haptics = true }) {
  const steps = recipe.steps;
  const lastAt = steps[steps.length - 1].at;
  const total = lastAt + 40;
  const [t, setT] = React.useState(0);
  const [run, setRun] = React.useState(false);
  const lastCount = React.useRef(-1);

  React.useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setT((x) => Math.min(total, +(x + 0.1).toFixed(1))), 100);
    return () => clearInterval(id);
  }, [run, total]);
  React.useEffect(() => { if (t >= total && run) setRun(false); }, [t, total, run]);

  let curIdx = -1;
  for (let i = 0; i < steps.length; i++) if (steps[i].at <= t + 0.001) curIdx = i;
  const next = steps[curIdx + 1];
  const cum = steps.slice(0, curIdx + 1).reduce((a, b) => a + b.pour, 0);
  const totalWater = steps.reduce((a, b) => a + b.pour, 0);
  const countdown = next ? Math.ceil(next.at - t) : null;
  const counting = next && (next.at - t) <= 3 && (next.at - t) > 0;
  const done = t >= total;
  const cur = curIdx >= 0 ? steps[curIdx] : null;
  const target = next ? next.pour : 0;

  React.useEffect(() => {
    if (counting && countdown !== lastCount.current) {
      lastCount.current = countdown;
      if (haptics && navigator.vibrate) navigator.vibrate(40);
    }
    if (!counting) lastCount.current = -1;
  }, [counting, countdown, haptics]);

  const R = 92, C = 2 * Math.PI * R;
  const prog = Math.min(1, t / total);
  const accent = counting ? 'var(--coffee-caramel)' : 'var(--primary-normal)';

  return (
    <div className="bw-app" style={{ position: 'relative', height: '100%', background: 'var(--coffee-espresso)', display: 'flex', flexDirection: 'column' }}>
      {/* 3초 전 화면 깜빡임 */}
      {counting && <div style={{ position: 'absolute', inset: 0, background: 'var(--coffee-caramel)', opacity: 0.18, animation: 'bwFlash 1s ease-in-out infinite', pointerEvents: 'none', zIndex: 1 }} />}

      <div style={{ flex: 1, overflowY: 'auto', paddingTop: 56, position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#fff', padding: '8px 20px 16px' }}>
          <button className="bw-press" onClick={onBack} style={{ position: 'absolute', top: 4, left: 16, width: 36, height: 36, borderRadius: 18, border: 0, background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="chevron-left" size={20} color="#fff" />
          </button>
          <div style={{ font: '600 12px/1 var(--font-ui)', color: 'var(--coffee-crema)', letterSpacing: '0.06em', marginBottom: 4 }}>BREW ASSISTANT</div>
          <div style={{ font: '500 13px/1.3 var(--font-ui)', color: 'rgba(255,255,255,0.6)', marginBottom: 18, textAlign: 'center', maxWidth: 240 }}>{recipe.title}</div>

          {/* 타이머 링 */}
          <div style={{ position: 'relative', width: 230, height: 230, marginBottom: 6 }}>
            {counting && <div style={{ position: 'absolute', inset: 8, borderRadius: '50%', border: '3px solid var(--coffee-caramel)', animation: 'bwPulseRing 1s ease-out infinite' }} />}
            <svg width="230" height="230" viewBox="0 0 230 230" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="115" cy="115" r={R} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="12" />
              <circle cx="115" cy="115" r={R} fill="none" stroke={accent} strokeWidth="12" strokeLinecap="round"
                strokeDasharray={C} strokeDashoffset={C * (1 - prog)} style={{ transition: 'stroke-dashoffset 0.1s linear, stroke 0.3s' }} />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              {counting ? (
                <>
                  <div key={countdown} style={{ font: 'var(--weight-bold) 76px/1 var(--font-ui)', color: 'var(--coffee-crema)', animation: 'bwPop 0.4s' }}>{countdown}</div>
                  <div style={{ font: 'var(--weight-bold) 14px/1 var(--font-ui)', color: '#fff', marginTop: 4 }}>{next.label} 준비!</div>
                </>
              ) : (
                <>
                  <div style={{ font: 'var(--weight-bold) 52px/1 var(--font-ui)', color: '#fff', fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.02em' }}>{fmt(t)}</div>
                  <div style={{ font: '500 13px/1 var(--font-ui)', color: 'rgba(255,255,255,0.5)', marginTop: 6 }}>목표 {fmt(total)}</div>
                </>
              )}
            </div>
          </div>

          {/* 현재 단계 목표 물량 + 다음까지 남은 시간 (PRD: 중앙 크게) */}
          <div style={{ display: 'flex', gap: 10, width: 'calc(100% - 8px)', marginTop: 10 }}>
            <div style={{ flex: 1, borderRadius: 14, padding: '12px 14px', background: 'rgba(255,255,255,0.08)' }}>
              <div style={{ font: '500 11px/1 var(--font-ui)', color: 'rgba(255,255,255,0.55)', marginBottom: 6 }}>이번 단계</div>
              <div style={{ font: 'var(--weight-bold) 17px/1.2 var(--font-ui)', color: '#fff' }}>{done ? '추출 완료' : (cur ? cur.label : '시작 대기')}</div>
            </div>
            <div style={{ flex: '0 0 auto', minWidth: 96, borderRadius: 14, padding: '12px 14px', background: 'rgba(255,255,255,0.08)', textAlign: 'right' }}>
              <div style={{ font: '500 11px/1 var(--font-ui)', color: 'rgba(255,255,255,0.55)', marginBottom: 6 }}>다음까지</div>
              <div style={{ font: 'var(--weight-bold) 17px/1.2 var(--font-ui)', color: counting ? 'var(--coffee-crema)' : '#fff', fontVariantNumeric: 'tabular-nums' }}>{next ? `${fmt(Math.max(0, next.at - t))}` : '—'}</div>
            </div>
          </div>

          {/* 누적 푸어링 */}
          <div style={{ width: 'calc(100% - 8px)', marginTop: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
              <span style={{ font: '500 12px/1 var(--font-ui)', color: 'rgba(255,255,255,0.6)' }}>누적 푸어링</span>
              <span style={{ font: 'var(--weight-bold) 15px/1 var(--font-ui)', color: '#fff' }}>{cum} <span style={{ color: 'rgba(255,255,255,0.45)', fontWeight: 500, fontSize: 12 }}>/ {totalWater}ml</span></span>
            </div>
            <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.12)', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${(cum / totalWater) * 100}%`, background: 'linear-gradient(90deg, var(--coffee-caramel), var(--coffee-crema))', borderRadius: 4, transition: 'width 0.4s var(--ease-standard)' }} />
            </div>
          </div>

          {/* 단계 목록 */}
          <div style={{ width: 'calc(100% - 8px)', marginTop: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {steps.map((s, i) => {
              const active = i === curIdx && !done;
              const passed = i < curIdx || done;
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 14,
                  background: active ? '#fff' : 'rgba(255,255,255,0.07)', transition: 'all 0.3s var(--ease-standard)' }}>
                  <div style={{ width: 26, height: 26, borderRadius: 13, flex: '0 0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: active ? 'var(--coffee-caramel)' : passed ? 'var(--coffee-crema)' : 'rgba(255,255,255,0.14)',
                    color: active ? '#fff' : passed ? 'var(--coffee-espresso)' : 'rgba(255,255,255,0.6)', font: 'var(--weight-bold) 12px var(--font-ui)' }}>
                    {passed ? <Icon name="check" size={15} color="var(--coffee-espresso)" /> : i + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ font: 'var(--weight-bold) 14px/1.2 var(--font-ui)', color: active ? 'var(--coffee-espresso)' : '#fff' }}>{s.label}</div>
                    {active && s.tip && <div style={{ font: '500 12px/1.4 var(--font-ui)', color: 'var(--label-alternative)', marginTop: 3 }}>{s.tip}</div>}
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ font: 'var(--weight-bold) 13px/1 var(--font-ui)', color: active ? 'var(--coffee-caramel)' : 'rgba(255,255,255,0.8)' }}>+{s.pour}ml</div>
                    <div style={{ font: '600 11px/1 var(--font-ui)', color: active ? 'var(--label-assistive)' : 'rgba(255,255,255,0.45)', marginTop: 3, fontVariantNumeric: 'tabular-nums' }}>{fmt(s.at)}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 컨트롤 */}
      <div style={{ flex: '0 0 auto', padding: '12px 20px calc(18px + env(safe-area-inset-bottom))', position: 'relative', zIndex: 3 }}>
        {done ? (
          <Button variant="solid" color="primary" size="large" fullWidth onClick={onDone}>추출 완료 · 맛 평가하기</Button>
        ) : (
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="bw-press" onClick={() => { setT(0); setRun(false); }}
              style={{ width: 56, height: 56, borderRadius: 28, border: 0, background: 'rgba(255,255,255,0.12)', flex: '0 0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="rotate-ccw" size={22} color="#fff" />
            </button>
            <button className="bw-press" onClick={() => setRun((x) => !x)}
              style={{ flex: 1, height: 56, borderRadius: 28, border: 0, background: run ? 'rgba(255,255,255,0.16)' : '#fff', color: run ? '#fff' : 'var(--coffee-espresso)', font: 'var(--weight-bold) 17px var(--font-ui)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <Icon name={run ? 'pause' : 'play'} size={20} color={run ? '#fff' : 'var(--coffee-espresso)'} style={run ? {} : { fill: 'var(--coffee-espresso)' }} />
              {run ? '일시정지' : (t > 0 ? '이어서' : '추출 시작')}
            </button>
            <button className="bw-press" onClick={() => setT(next ? next.at : total)} title="다음 단계로 건너뛰기"
              style={{ width: 56, height: 56, borderRadius: 28, border: 0, background: 'rgba(255,255,255,0.12)', flex: '0 0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
              <Icon name="chevrons-right" size={20} color="#fff" />
              <span style={{ font: 'var(--weight-bold) 8px/1 var(--font-ui)', color: 'rgba(255,255,255,0.8)' }}>건너뛰기</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── 추출 후 평가 (별점 + 태그 → 레시피에 누적) ────────────────────
function RateScreen({ recipe, onSave, onSkip }) {
  const [stars, setStars] = React.useState(0);
  const [tag, setTag] = React.useState(null);
  const tags = ['완벽해요', '생각보다 셔요', '조금 써요', '밍밍해요', '향이 좋아요'];
  return (
    <Screen footer={
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Button variant="solid" color="primary" size="large" fullWidth disabled={!stars} onClick={() => onSave({ stars, tag })}>레시피에 기록 저장</Button>
        <Button variant="text" color="assistive" size="medium" fullWidth onClick={onSkip}>건너뛰기</Button>
      </div>
    }>
      <TopBar title="오늘의 한 잔, 어땠나요?" />
      <div style={{ padding: '8px 20px 0', textAlign: 'center' }}>
        <div style={{ width: 88, height: 88, borderRadius: 44, margin: '8px auto 18px', background: 'linear-gradient(140deg, var(--coffee-caramel), var(--coffee-espresso))', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-strong)', animation: 'bwPop 0.5s' }}>
          <Bean size={44} color="#fff" />
        </div>
        <div style={{ font: 'var(--weight-bold) 18px/1.3 var(--font-ui)', color: 'var(--label-normal)', marginBottom: 4 }}>추출을 완료했어요!</div>
        <div style={{ font: '400 13px/1.5 var(--font-ui)', color: 'var(--label-alternative)', marginBottom: 20 }}>{recipe.title}</div>
        <div style={{ marginBottom: 22 }}><Stars value={stars} size={36} onPick={setStars} /></div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          {tags.map((tg) => (
            <button key={tg} className="bw-press" onClick={() => setTag(tg)}
              style={{ padding: '9px 14px', borderRadius: 999, border: 0, font: 'var(--weight-semibold) 13px var(--font-ui)',
                background: tag === tg ? 'var(--coffee-bean)' : 'var(--fill-normal)', color: tag === tg ? '#fff' : 'var(--label-neutral)', transition: 'all 0.15s' }}>{tg}</button>
          ))}
        </div>
        {tag && <div className="bw-screen-enter" style={{ marginTop: 18, font: '500 13px/1.6 var(--font-ui)', color: 'var(--label-alternative)' }}>이 평가는 <b style={{ color: 'var(--coffee-roast)' }}>{recipe.title}</b> 데이터에 누적돼요.</div>}
      </div>
    </Screen>
  );
}

Object.assign(window, { BrewAssistant, RateScreen });
})();
