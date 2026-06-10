/*IIFE*/;(function(){
// ui-record.jsx — 레시피 기록 위저드 (PRD 2.1): 세팅 → 변수 → 단계 타임라인
const { Button, Icon, Input, SegmentedControl } = window.DesignSystem_b78fcd;
const { Screen, TopBar, Stepper, BeanThumb, Chip } = window;
const { VARS, SETUP, BEANS, fmt } = window.BW;
const clone = (o) => JSON.parse(JSON.stringify(o));

// 선택 Pill 그룹
function PickRow({ label, options, value, onPick }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ font: 'var(--weight-semibold) 13px/1 var(--font-ui)', color: 'var(--label-neutral)', marginBottom: 10 }}>{label}</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {options.map((o) => (
          <button key={o} className="bw-press" onClick={() => onPick(o)}
            style={{ padding: '10px 14px', borderRadius: 999, border: 0, font: 'var(--weight-semibold) 13px var(--font-ui)',
              background: value === o ? 'var(--coffee-bean)' : 'var(--fill-normal)', color: value === o ? '#fff' : 'var(--label-neutral)', transition: 'all 0.15s' }}>{o}</button>
        ))}
      </div>
    </div>
  );
}

// 변수 행 (스테퍼)
function VarRow({ label, value, unit, fmtV, onDec, onInc, sub }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', boxShadow: 'inset 0 -1px 0 var(--line-neutral)' }}>
      <div>
        <div style={{ font: 'var(--weight-semibold) 14px/1 var(--font-ui)', color: 'var(--label-normal)' }}>{label}</div>
        {sub && <div style={{ font: '500 11px/1 var(--font-ui)', color: 'var(--label-assistive)', marginTop: 4 }}>{sub}</div>}
      </div>
      <Stepper value={value} fmt={fmtV} onDec={onDec} onInc={onInc} />
    </div>
  );
}

function RecordWizard({ presetBean, onCancel, onComplete }) {
  const [step, setStep] = React.useState(0);
  const [setup, setSetup] = React.useState({ type: 'HOT', dripper: SETUP.dripper[0], filter: SETUP.filter[0], grinder: SETUP.grinder[0], beanId: presetBean ? presetBean.id : (BEANS[0] && BEANS[0].id) });
  const [vars, setVars] = React.useState({ temp: 92, grind: 800, dose: 16, ratio: 16 });
  const [steps, setSteps] = React.useState([
    { at: 0, pour: 40, label: '뜸들이기 (블루밍)', tip: '' },
    { at: 45, pour: 100, label: '2차 푸어', tip: '' },
  ]);
  const [title, setTitle] = React.useState('');

  const beans = BEANS.concat(presetBean && !BEANS.some((b) => b.id === presetBean.id) ? [presetBean] : []);
  const bean = beans.find((b) => b.id === setup.beanId);
  const totalWater = steps.reduce((a, b) => a + b.pour, 0);
  const totalTime = steps.length ? steps[steps.length - 1].at + 40 : 40;
  const clicks = VARS.grind.clicks(vars.grind);

  const setVar = (k, d, min, max) => setVars((s) => ({ ...s, [k]: Math.min(max, Math.max(min, +(s[k] + d).toFixed(1))) }));
  const editStep = (i, key, delta, min) => setSteps((s) => s.map((st, j) => j === i ? { ...st, [key]: Math.max(min, st[key] + delta) } : st));
  const setStepLabel = (i, v) => setSteps((s) => s.map((st, j) => j === i ? { ...st, label: v } : st));
  const setStepTip = (i, v) => setSteps((s) => s.map((st, j) => j === i ? { ...st, tip: v } : st));
  const delStep = (i) => setSteps((s) => s.filter((_, j) => j !== i));
  const addStep = () => setSteps((s) => { const lastAt = s.length ? s[s.length - 1].at : 0; return [...s, { at: lastAt + 35, pour: 50, label: `${s.length + 1}차 푸어`, tip: '' }]; });

  const titles = ['기본 세팅', '추출 변수', '단계 타임라인'];
  const next = () => step < 2 ? setStep(step + 1) : onComplete({
    id: 'r-' + Date.now(), title: title || `${bean ? bean.name : '나의'} 레시피`, beanId: setup.beanId,
    author: { name: '나', isMe: true }, tint: bean ? bean.tint : 'var(--coffee-caramel)', type: setup.type,
    dripper: setup.dripper, filter: setup.filter, grinder: setup.grinder, vars, steps, version: 1,
    note: '', updated: '방금', rating: 0,
  });

  return (
    <Screen footer={
      <div style={{ display: 'flex', gap: 10 }}>
        {step > 0 && <Button variant="outlined" color="assistive" size="large" onClick={() => setStep(step - 1)}>이전</Button>}
        <div style={{ flex: 1 }}><Button variant="solid" color="primary" size="large" fullWidth onClick={next}>{step < 2 ? '다음' : '레시피 저장'}</Button></div>
      </div>
    }>
      <TopBar title={`레시피 기록 · ${titles[step]}`} subtitle={`${step + 1} / 3`} onBack={step === 0 ? onCancel : () => setStep(step - 1)} />
      <div style={{ padding: '0 20px' }}>
        {/* progress */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 22 }}>
          {[0, 1, 2].map((i) => <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i <= step ? 'var(--coffee-caramel)' : 'var(--fill-strong)', transition: 'background 0.3s' }} />)}
        </div>

        {step === 0 && (
          <div key="s0" className="bw-screen-enter">
            {/* 원두 선택 */}
            <div style={{ font: 'var(--weight-semibold) 13px/1 var(--font-ui)', color: 'var(--label-neutral)', marginBottom: 10 }}>원두</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
              {beans.map((b) => (
                <button key={b.id} className="bw-press" onClick={() => setSetup((s) => ({ ...s, beanId: b.id }))}
                  style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 10, borderRadius: 14, border: 0, textAlign: 'left',
                    background: setup.beanId === b.id ? 'var(--coffee-cream)' : 'var(--background-elevated)', boxShadow: setup.beanId === b.id ? 'inset 0 0 0 2px var(--coffee-caramel)' : 'var(--border-inset-neutral)' }}>
                  <BeanThumb tint={b.tint} size={44} radius={11} />
                  <div style={{ flex: 1 }}>
                    <div style={{ font: 'var(--weight-bold) 14px/1.3 var(--font-ui)', color: 'var(--label-normal)' }}>{b.name}</div>
                    <div style={{ font: '500 11px/1 var(--font-ui)', color: 'var(--label-assistive)', marginTop: 3 }}>{b.process} · {b.roast}</div>
                  </div>
                  {setup.beanId === b.id && <Icon name="check" size={18} color="var(--coffee-caramel)" />}
                </button>
              ))}
            </div>
            {/* 추출 타입 */}
            <div style={{ marginBottom: 18 }}>
              <div style={{ font: 'var(--weight-semibold) 13px/1 var(--font-ui)', color: 'var(--label-neutral)', marginBottom: 10 }}>추출 타입</div>
              <SegmentedControl items={['HOT', 'ICE']} defaultValue={setup.type} onChange={(v) => setSetup((s) => ({ ...s, type: v }))} />
            </div>
            <PickRow label="드리퍼" options={SETUP.dripper} value={setup.dripper} onPick={(v) => setSetup((s) => ({ ...s, dripper: v }))} />
            <PickRow label="필터" options={SETUP.filter} value={setup.filter} onPick={(v) => setSetup((s) => ({ ...s, filter: v }))} />
            <PickRow label="그라인더" options={SETUP.grinder} value={setup.grinder} onPick={(v) => setSetup((s) => ({ ...s, grinder: v }))} />
          </div>
        )}

        {step === 1 && (
          <div key="s1" className="bw-screen-enter">
            <div className="bw-hair" style={{ borderRadius: 16, background: 'var(--background-elevated)', padding: '4px 16px', marginBottom: 16 }}>
              <VarRow label="원두량" value={vars.dose} fmtV={(v) => `${v}g`} onDec={() => setVar('dose', -0.5, VARS.dose.min, VARS.dose.max)} onInc={() => setVar('dose', 0.5, VARS.dose.min, VARS.dose.max)} />
              <VarRow label="물 온도" value={vars.temp} fmtV={(v) => `${v}°C`} onDec={() => setVar('temp', -1, VARS.temp.min, VARS.temp.max)} onInc={() => setVar('temp', 1, VARS.temp.min, VARS.temp.max)} />
              <VarRow label="분쇄도" value={vars.grind} fmtV={(v) => `${v}μm`} sub={`코만단테 약 ${clicks}클릭`} onDec={() => setVar('grind', -20, VARS.grind.min, VARS.grind.max)} onInc={() => setVar('grind', 20, VARS.grind.min, VARS.grind.max)} />
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0' }}>
                <div>
                  <div style={{ font: 'var(--weight-semibold) 14px/1 var(--font-ui)', color: 'var(--label-normal)' }}>물 비율</div>
                  <div style={{ font: '500 11px/1 var(--font-ui)', color: 'var(--label-assistive)', marginTop: 4 }}>물 약 {Math.round(vars.dose * vars.ratio)}ml</div>
                </div>
                <Stepper value={vars.ratio} fmt={(v) => `1:${v}`} onDec={() => setVar('ratio', -0.5, VARS.ratio.min, VARS.ratio.max)} onInc={() => setVar('ratio', 0.5, VARS.ratio.min, VARS.ratio.max)} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '12px 14px', borderRadius: 12, background: 'var(--coffee-cream)' }}>
              <Icon name="info" size={15} color="var(--coffee-roast)" />
              <span style={{ font: '500 12px/1.5 var(--font-ui)', color: 'var(--coffee-roast)' }}>목표 추출 시간은 다음 단계의 마지막 푸어 시점으로 자동 계산돼요.</span>
            </div>
          </div>
        )}

        {step === 2 && (
          <div key="s2" className="bw-screen-enter">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
              <Input label="" placeholder="레시피 이름 (선택)" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', margin: '4px 0 10px' }}>
              <span style={{ font: 'var(--weight-bold) 14px/1 var(--font-ui)', color: 'var(--label-normal)' }}>단계별 타임라인</span>
              <span style={{ font: '500 12px/1 var(--font-ui)', color: 'var(--label-alternative)' }}>총 {totalWater}ml · {fmt(totalTime)}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {steps.map((s, i) => {
                const cum = steps.slice(0, i + 1).reduce((a, b) => a + b.pour, 0);
                return (
                  <div key={i} className="bw-hair" style={{ borderRadius: 14, background: 'var(--background-elevated)', padding: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                      <span style={{ width: 22, height: 22, borderRadius: 11, background: 'var(--coffee-bean)', color: '#fff', font: 'var(--weight-bold) 11px var(--font-ui)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto' }}>{i + 1}</span>
                      <input value={s.label} onChange={(e) => setStepLabel(i, e.target.value)}
                        style={{ flex: 1, border: 0, background: 'transparent', font: 'var(--weight-bold) 14px var(--font-ui)', color: 'var(--label-normal)', outline: 'none', minWidth: 0 }} />
                      <span style={{ font: '500 11px/1 var(--font-ui)', color: 'var(--label-assistive)' }}>누적 {cum}ml</span>
                      {steps.length > 1 && (
                        <button className="bw-press" onClick={() => delStep(i)} style={{ width: 26, height: 26, borderRadius: 8, border: 0, background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Icon name="trash-2" size={15} color="var(--label-assistive)" />
                        </button>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: 16, marginBottom: 10 }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <span style={{ font: '600 11px/1 var(--font-ui)', color: 'var(--label-alternative)' }}>시작 시간</span>
                        <Stepper value={s.at} fmt={(v) => fmt(v)} w={44} minHit={s.at <= 0} onDec={() => editStep(i, 'at', -5, 0)} onInc={() => editStep(i, 'at', 5, 0)} />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <span style={{ font: '600 11px/1 var(--font-ui)', color: 'var(--label-alternative)' }}>물 투입량</span>
                        <Stepper value={s.pour} fmt={(v) => `${v}ml`} w={46} minHit={s.pour <= 5} onDec={() => editStep(i, 'pour', -5, 0)} onInc={() => editStep(i, 'pour', 5, 0)} />
                      </div>
                    </div>
                    <input value={s.tip} onChange={(e) => setStepTip(i, e.target.value)} placeholder="부가 설명 (예: 중심부 푸어링)"
                      style={{ width: '100%', border: 0, background: 'var(--fill-normal)', borderRadius: 9, padding: '9px 11px', font: '400 12px var(--font-ui)', color: 'var(--label-neutral)', outline: 'none' }} />
                  </div>
                );
              })}
            </div>
            <button className="bw-press" onClick={addStep} style={{ width: '100%', marginTop: 10, padding: '13px', borderRadius: 14, border: 0, background: 'var(--fill-normal)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, font: 'var(--weight-bold) 14px var(--font-ui)', color: 'var(--label-neutral)' }}>
              <Icon name="plus" size={17} color="var(--label-neutral)" /> 단계 추가
            </button>
          </div>
        )}
      </div>
    </Screen>
  );
}

Object.assign(window, { RecordWizard });
})();
