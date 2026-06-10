/*IIFE*/;(function(){
// ui-edit.jsx — 레시피 수정 + 맛 방향성 예측(텍스트) + 농도 비교 + 단계 편집 (PRD 2.2)
const { Button, Icon } = window.DesignSystem_b78fcd;
const { Screen, TopBar, Pentagon, VarSlider, Stepper, Chip } = window;
const { VARS, predict, varEffect, concentrationDelta, fmt } = window.BW;
const clone = (o) => JSON.parse(JSON.stringify(o));

function EditRecipe({ base, onBack, onSave }) {
  const [vars, setVars] = React.useState(clone(base.vars));
  const [steps, setSteps] = React.useState(clone(base.steps));
  const setV = (k) => (val) => setVars((s) => ({ ...s, [k]: val }));
  const varsChanged = JSON.stringify(vars) !== JSON.stringify(base.vars);
  const stepsChanged = JSON.stringify(steps) !== JSON.stringify(base.steps);
  const changed = varsChanged || stepsChanged;

  const clicks = VARS.grind.clicks(vars.grind);
  const totalWater = steps.reduce((a, b) => a + b.pour, 0);
  const totalTime = steps.length ? steps[steps.length - 1].at + 40 : 40;
  const conc = concentrationDelta(base.vars.ratio, vars.ratio);

  const VARDEF = [{ k: 'temp', label: '물 온도' }, { k: 'grind', label: '분쇄도' }, { k: 'dose', label: '원두량' }, { k: 'ratio', label: '물 비율' }];
  const changedVars = VARDEF.filter((d) => vars[d.k] !== base.vars[d.k]);

  const editStep = (i, key, delta, min) => setSteps((s) => s.map((st, j) => j === i ? { ...st, [key]: Math.max(min, st[key] + delta) } : st));
  const delStep = (i) => setSteps((s) => s.filter((_, j) => j !== i));
  const addStep = () => setSteps((s) => { const lastAt = s.length ? s[s.length - 1].at : 0; return [...s, { at: lastAt + 35, pour: 50, label: `${s.length + 1}차 푸어`, tip: '' }]; });

  const Feedback = ({ k }) => {
    const txt = varEffect(k, base.vars[k], vars[k]);
    if (!txt) return null;
    const up = vars[k] > base.vars[k];
    return (
      <div className="bw-screen-enter" style={{ display: 'flex', gap: 7, alignItems: 'flex-start', margin: '2px 0 4px', padding: '9px 11px', borderRadius: 10, background: 'var(--coffee-cream)' }}>
        <Icon name={up ? 'trending-up' : 'trending-down'} size={15} color="var(--coffee-roast)" style={{ flex: '0 0 auto', marginTop: 1 }} />
        <span style={{ font: '500 12px/1.5 var(--font-ui)', color: 'var(--coffee-roast)' }}>{txt}</span>
      </div>
    );
  };

  return (
    <Screen bg="var(--background-alternative)" footer={
      <div style={{ display: 'flex', gap: 10 }}>
        <Button variant="outlined" color="assistive" size="large" onClick={() => { setVars(clone(base.vars)); setSteps(clone(base.steps)); }} disabled={!changed}>되돌리기</Button>
        <div style={{ flex: 1 }}><Button variant="solid" color="primary" size="large" fullWidth disabled={!changed} onClick={() => onSave({ vars, steps })}>새 버전으로 저장</Button></div>
      </div>
    }>
      <TopBar title="변수 수정" subtitle="원본은 보존돼요 · 변수별 영향을 확인하세요" onBack={onBack} />
      <div style={{ padding: '0 20px' }}>
        {/* 예상 영향 요약 (텍스트 중심) */}
        <div style={{ borderRadius: 16, padding: 16, marginBottom: 16, background: changed ? 'var(--coffee-espresso)' : 'var(--fill-normal)', transition: 'background 0.2s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: changed ? 12 : 0 }}>
            <Icon name="message-circle" size={16} color={changed ? 'var(--coffee-crema)' : 'var(--label-alternative)'} />
            <span style={{ font: 'var(--weight-bold) 13px/1 var(--font-ui)', color: changed ? '#fff' : 'var(--label-alternative)' }}>이번 수정의 예상 영향</span>
          </div>
          {!changed && <div style={{ font: '500 12px/1.5 var(--font-ui)', color: 'var(--label-assistive)', marginTop: 8 }}>변수를 조절하면 각 항목이 맛에 주는 영향을 한 줄씩 알려드려요.</div>}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {changedVars.map((d) => {
              const up = vars[d.k] > base.vars[d.k];
              return (
                <div key={d.k} style={{ display: 'flex', gap: 9, alignItems: 'flex-start' }}>
                  <span style={{ flex: '0 0 auto', font: 'var(--weight-bold) 11px/1 var(--font-ui)', color: 'var(--coffee-espresso)', background: 'var(--coffee-crema)', padding: '4px 7px', borderRadius: 6, marginTop: 1 }}>{d.label} {up ? '▲' : '▼'}</span>
                  <span style={{ font: '500 12px/1.5 var(--font-ui)', color: 'rgba(255,255,255,0.92)' }}>{varEffect(d.k, base.vars[d.k], vars[d.k])}</span>
                </div>
              );
            })}
            {/* 농도(Brew Ratio) 비교 */}
            {conc.dir !== 0 && (
              <div style={{ display: 'flex', gap: 9, alignItems: 'flex-start' }}>
                <span style={{ flex: '0 0 auto', font: 'var(--weight-bold) 11px/1 var(--font-ui)', color: 'var(--coffee-espresso)', background: 'var(--coffee-crema)', padding: '4px 7px', borderRadius: 6, marginTop: 1 }}>농도 {conc.dir > 0 ? '▲' : '▼'}</span>
                <span style={{ font: '500 12px/1.5 var(--font-ui)', color: 'rgba(255,255,255,0.92)' }}>{conc.text}</span>
              </div>
            )}
            {stepsChanged && (
              <div style={{ display: 'flex', gap: 9, alignItems: 'flex-start' }}>
                <span style={{ flex: '0 0 auto', font: 'var(--weight-bold) 11px/1 var(--font-ui)', color: 'var(--coffee-espresso)', background: 'var(--coffee-crema)', padding: '4px 7px', borderRadius: 6, marginTop: 1 }}>푸어 단계</span>
                <span style={{ font: '500 12px/1.5 var(--font-ui)', color: 'rgba(255,255,255,0.92)' }}>주입량·타이밍을 조정했어요. 총 {totalWater}ml · {fmt(totalTime)}로 추출돼요.</span>
              </div>
            )}
          </div>
        </div>

        {/* 변수 슬라이더 + 변수별 피드백 */}
        <div className="bw-hair" style={{ borderRadius: 18, background: 'var(--background-elevated)', padding: '8px 16px 14px', marginBottom: 16 }}>
          <VarSlider label="물 온도" unit="°C" value={vars.temp} min={VARS.temp.min} max={VARS.temp.max} step={1} onChange={setV('temp')} hint={`원본 ${base.vars.temp}°C`} />
          <Feedback k="temp" />
          <div style={{ height: 1, background: 'var(--line-neutral)', margin: '4px 0' }} />
          <VarSlider label="분쇄도" unit="μm" value={vars.grind} min={VARS.grind.min} max={VARS.grind.max} step={VARS.grind.step} onChange={setV('grind')} hint={`코만단테 약 ${clicks}클릭 · 원본 ${base.vars.grind}μm`} />
          <Feedback k="grind" />
          <div style={{ height: 1, background: 'var(--line-neutral)', margin: '4px 0' }} />
          <VarSlider label="원두량" unit="g" value={vars.dose} min={VARS.dose.min} max={VARS.dose.max} step={0.5} onChange={setV('dose')} hint={`원본 ${base.vars.dose}g`} />
          <Feedback k="dose" />
          <div style={{ height: 1, background: 'var(--line-neutral)', margin: '4px 0' }} />
          <VarSlider label="물 비율" unit=":1" value={vars.ratio} min={VARS.ratio.min} max={VARS.ratio.max} step={0.5} onChange={setV('ratio')} display={(x) => `1:${x}`} hint={`원본 1:${base.vars.ratio}`} />
          <Feedback k="ratio" />
        </div>

        {/* 푸어 단계 편집 (ml / 시간) */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', margin: '4px 0 10px' }}>
          <span style={{ font: 'var(--weight-bold) 14px/1 var(--font-ui)', color: 'var(--label-normal)' }}>푸어 단계</span>
          <span style={{ font: '500 12px/1 var(--font-ui)', color: 'var(--label-alternative)' }}>총 {totalWater}ml · {fmt(totalTime)}</span>
        </div>
        <div className="bw-hair" style={{ borderRadius: 16, overflow: 'hidden', background: 'var(--background-elevated)', marginBottom: 12 }}>
          {steps.map((s, i) => {
            const cum = steps.slice(0, i + 1).reduce((a, b) => a + b.pour, 0);
            return (
              <div key={i} style={{ padding: '12px 14px', boxShadow: i < steps.length - 1 ? 'inset 0 -1px 0 var(--line-neutral)' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <span style={{ width: 22, height: 22, borderRadius: 11, background: 'var(--coffee-bean)', color: '#fff', font: 'var(--weight-bold) 11px var(--font-ui)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto' }}>{i + 1}</span>
                  <span style={{ flex: 1, font: 'var(--weight-bold) 13px/1.2 var(--font-ui)', color: 'var(--label-normal)' }}>{s.label}</span>
                  <span style={{ font: '500 11px/1 var(--font-ui)', color: 'var(--label-assistive)' }}>누적 {cum}ml</span>
                  {steps.length > 1 && (
                    <button className="bw-press" onClick={() => delStep(i)} style={{ width: 26, height: 26, borderRadius: 8, border: 0, background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon name="trash-2" size={15} color="var(--label-assistive)" />
                    </button>
                  )}
                </div>
                <div style={{ display: 'flex', gap: 16 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <span style={{ font: '600 11px/1 var(--font-ui)', color: 'var(--label-alternative)' }}>시작 시간</span>
                    <Stepper value={s.at} fmt={(v) => fmt(v)} w={44} minHit={s.at <= 0} onDec={() => editStep(i, 'at', -5, 0)} onInc={() => editStep(i, 'at', 5, 0)} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <span style={{ font: '600 11px/1 var(--font-ui)', color: 'var(--label-alternative)' }}>물 투입량</span>
                    <Stepper value={s.pour} fmt={(v) => `${v}ml`} w={46} minHit={s.pour <= 5} onDec={() => editStep(i, 'pour', -5, 0)} onInc={() => editStep(i, 'pour', 5, 0)} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <button className="bw-press" onClick={addStep} style={{ width: '100%', padding: '13px', borderRadius: 14, border: 0, background: 'var(--fill-normal)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, font: 'var(--weight-bold) 14px var(--font-ui)', color: 'var(--label-neutral)' }}>
          <Icon name="plus" size={17} color="var(--label-neutral)" /> 단계 추가
        </button>
        <div style={{ font: '400 11px/1.5 var(--font-ui)', color: 'var(--label-assistive)', textAlign: 'center', margin: '14px 0 0' }}>
          원본은 그대로 보존되고, 수정본은 다음 버전으로 파생 저장돼요.
        </div>
      </div>
    </Screen>
  );
}

// ── 버전 저장 완료 / 비교 ─────────────────────────────────────────
function CompareScreen({ base, next, newVersion, onBack, onBrew }) {
  const tA = predict(base.vars), tB = predict(next.vars);
  const rows = [
    ['물 온도', `${base.vars.temp}°C`, `${next.vars.temp}°C`],
    ['분쇄도', `${base.vars.grind}μm`, `${next.vars.grind}μm`],
    ['원두량', `${base.vars.dose}g`, `${next.vars.dose}g`],
    ['물 비율', `1:${base.vars.ratio}`, `1:${next.vars.ratio}`],
  ].filter((r) => r[1] !== r[2]);
  const baseW = base.steps.reduce((a, b) => a + b.pour, 0), nextW = next.steps.reduce((a, b) => a + b.pour, 0);
  const baseT = base.steps[base.steps.length - 1].at + 40, nextT = next.steps[next.steps.length - 1].at + 40;
  if (baseW !== nextW || baseT !== nextT || base.steps.length !== next.steps.length) rows.push(['푸어 단계', `${baseW}ml·${fmt(baseT)}`, `${nextW}ml·${fmt(nextT)}`]);
  const conc = concentrationDelta(base.vars.ratio, next.vars.ratio);
  const pv = newVersion - 1;

  return (
    <Screen footer={
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Button variant="solid" color="primary" size="large" fullWidth onClick={onBrew} leadingIcon={<Icon name="play" size={17} color="#fff" style={{ fill: '#fff' }} />}>v{newVersion}로 바로 추출</Button>
        <Button variant="text" color="assistive" size="medium" fullWidth onClick={onBack}>내 레시피로</Button>
      </div>
    }>
      <TopBar title={`버전 ${newVersion} 저장 완료`} subtitle="원본과 나란히 비교해 보세요" />
      <div style={{ padding: '4px 20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, marginBottom: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: 4, background: 'var(--coffee-caramel)' }} />
          <span style={{ font: '600 11px/1 var(--font-ui)', color: 'var(--label-alternative)', marginRight: 12 }}>원본 v{pv}</span>
          <div style={{ width: 8, height: 8, borderRadius: 4, background: 'var(--primary-normal)' }} />
          <span style={{ font: '600 11px/1 var(--font-ui)', color: 'var(--label-alternative)' }}>새 버전 v{newVersion}</span>
        </div>
        <div className="bw-hair" style={{ borderRadius: 20, background: 'var(--background-elevated)', padding: 16, display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
          <div style={{ position: 'relative', width: 224, height: 224 }}>
            <div style={{ position: 'absolute', inset: 0 }}><Pentagon values={tA} size={224} accent="var(--coffee-caramel)" /></div>
            <div style={{ position: 'absolute', inset: 0 }}><Pentagon values={tB} size={224} showLabels={false} accent="var(--primary-normal)" /></div>
          </div>
        </div>
        {conc.dir !== 0 && (
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '11px 14px', borderRadius: 12, background: 'var(--coffee-cream)', marginBottom: 14 }}>
            <Icon name="droplet" size={15} color="var(--coffee-roast)" />
            <span style={{ font: '500 12px/1.4 var(--font-ui)', color: 'var(--coffee-roast)' }}>{conc.text}</span>
          </div>
        )}
        <div className="bw-hair" style={{ borderRadius: 16, overflow: 'hidden', background: 'var(--background-elevated)' }}>
          <div style={{ display: 'flex', padding: '10px 16px', boxShadow: 'inset 0 -1px 0 var(--line-neutral)' }}>
            <span style={{ flex: 1, font: '600 11px/1 var(--font-ui)', color: 'var(--label-alternative)' }}>변경 사항</span>
            <span style={{ width: 78, textAlign: 'right', font: '600 11px/1 var(--font-ui)', color: 'var(--coffee-caramel)' }}>v{pv}</span>
            <span style={{ width: 78, textAlign: 'right', font: '600 11px/1 var(--font-ui)', color: 'var(--primary-normal)' }}>v{newVersion}</span>
          </div>
          {rows.length ? rows.map((r, i) => (
            <div key={r[0]} style={{ display: 'flex', padding: '13px 16px', boxShadow: i < rows.length - 1 ? 'inset 0 -1px 0 var(--line-neutral)' : 'none' }}>
              <span style={{ flex: 1, font: '500 13px/1.2 var(--font-ui)', color: 'var(--label-neutral)' }}>{r[0]}</span>
              <span style={{ width: 78, textAlign: 'right', font: '500 13px/1.2 var(--font-ui)', color: 'var(--label-alternative)' }}>{r[1]}</span>
              <span style={{ width: 78, textAlign: 'right', font: 'var(--weight-bold) 13px/1.2 var(--font-ui)', color: 'var(--label-normal)' }}>{r[2]}</span>
            </div>
          )) : <div style={{ padding: 16, font: '500 13px var(--font-ui)', color: 'var(--label-assistive)', textAlign: 'center' }}>변경된 값이 없어요</div>}
        </div>
      </div>
    </Screen>
  );
}

Object.assign(window, { EditRecipe, CompareScreen });
})();
