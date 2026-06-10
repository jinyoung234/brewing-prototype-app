/*IIFE*/;(function(){
// ui-beans.jsx — 원두 보관함 + 원두 카드 OCR 스캐너 (PRD 2.4)
const { Button, Icon, Input } = window.DesignSystem_b78fcd;
const { Screen, TopBar, Bean, BeanThumb, Chip } = window;
const { OCR_RESULT } = window.BW;

// ── 원두 보관함 ───────────────────────────────────────────────────
function BeanShelf({ beans, onScan, onOpen }) {
  return (
    <Screen footer={
      <Button variant="solid" color="primary" size="large" fullWidth onClick={onScan}
        leadingIcon={<Icon name="scan-line" size={18} color="#fff" />}>원두 카드 스캔</Button>
    }>
      <TopBar title="원두 보관함" subtitle={`보관 중인 원두 ${beans.length}종`} />
      <div style={{ padding: '4px 20px 0' }}>
        {/* 스캔 유도 배너 */}
        <div className="bw-press" onClick={onScan} style={{ borderRadius: 18, padding: 16, marginBottom: 16, display: 'flex', gap: 14, alignItems: 'center',
          background: 'linear-gradient(135deg, var(--coffee-bean), var(--coffee-espresso))', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: -10, top: -10, opacity: 0.16 }}><Bean size={90} color="#fff" /></div>
          <div style={{ width: 46, height: 46, borderRadius: 13, background: 'rgba(255,255,255,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto' }}>
            <Icon name="scan-line" size={24} color="#fff" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ font: 'var(--weight-bold) 15px/1.3 var(--font-ui)', color: '#fff' }}>원두 카드를 스캔해 보세요</div>
            <div style={{ font: '500 12px/1.4 var(--font-ui)', color: 'rgba(255,255,255,0.72)', marginTop: 3 }}>패키지를 찍으면 정보가 자동으로 입력돼요</div>
          </div>
          <Icon name="chevron-right" size={18} color="rgba(255,255,255,0.7)" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {beans.map((b) => (
            <div key={b.id} className="bw-press bw-hair" onClick={() => onOpen(b)}
              style={{ borderRadius: 16, background: 'var(--background-elevated)', padding: 12, display: 'flex', gap: 12, alignItems: 'center' }}>
              <BeanThumb tint={b.tint} size={60} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 4 }}>
                  <Chip tone="var(--coffee-bean)">{b.process}</Chip>
                  <span style={{ font: '500 11px/1 var(--font-ui)', color: 'var(--label-alternative)' }}>{b.roast}</span>
                </div>
                <div style={{ font: 'var(--weight-bold) 15px/1.3 var(--font-ui)', color: 'var(--label-normal)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.name}</div>
                <div style={{ font: '500 12px/1 var(--font-ui)', color: 'var(--label-assistive)', marginTop: 4 }}>{b.roaster} · {b.origin}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Screen>
  );
}

// ── OCR 스캐너: 카메라 → 인식 → 수동 보정 ─────────────────────────
function OcrScanner({ onCancel, onSave }) {
  const [phase, setPhase] = React.useState('camera'); // camera | scanning | correct
  const [form, setForm] = React.useState(null);

  const startScan = () => {
    setPhase('scanning');
    setTimeout(() => {
      setForm({ ...OCR_RESULT, notes: OCR_RESULT.notes.join(', ') });
      setPhase('correct');
    }, 1900);
  };

  if (phase === 'camera' || phase === 'scanning') {
    const scanning = phase === 'scanning';
    return (
      <div className="bw-app" style={{ position: 'relative', height: '100%', background: '#13110f', display: 'flex', flexDirection: 'column' }}>
        <div style={{ paddingTop: 56, display: 'flex', alignItems: 'center', gap: 8, padding: '56px 16px 8px' }}>
          <button className="bw-press" onClick={onCancel} style={{ width: 36, height: 36, borderRadius: 18, border: 0, background: 'rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="x" size={20} color="#fff" />
          </button>
          <span style={{ font: 'var(--weight-bold) 16px var(--font-ui)', color: '#fff' }}>원두 카드 스캔</span>
        </div>

        {/* 카메라 뷰파인더 */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ position: 'relative', width: '100%', aspectRatio: '3/4', borderRadius: 20, overflow: 'hidden',
            background: 'linear-gradient(150deg, #3a281c, #1a1410)', boxShadow: '0 0 0 1px rgba(255,255,255,0.08)' }}>
            {/* mock 원두 카드 */}
            <div style={{ position: 'absolute', inset: '12% 10%', borderRadius: 12, background: 'linear-gradient(160deg, #f4ece1, #e3d3bf)', padding: 18, transform: 'rotate(-1.5deg)', boxShadow: '0 8px 24px rgba(0,0,0,0.4)' }}>
              <div style={{ font: 'var(--weight-bold) 13px/1.3 var(--font-ui)', color: 'var(--coffee-espresso)' }}>KENYA</div>
              <div style={{ font: 'var(--weight-bold) 17px/1.2 var(--font-ui)', color: 'var(--coffee-roast)', marginTop: 2 }}>KIRINYAGA AA</div>
              <div style={{ height: 1, background: 'rgba(74,47,30,0.25)', margin: '10px 0' }} />
              <div style={{ font: '500 10px/1.7 var(--font-ui)', color: 'var(--coffee-bean)' }}>Washed Process<br />Roast · Medium-Light<br />Notes · Blackcurrant,<br />Grapefruit, Tomato<br />Brew · V60 93℃ 1:16</div>
            </div>
            {/* 코너 가이드 */}
            {[['top:14;left:14','border-top;border-left'],['top:14;right:14','border-top;border-right'],['bottom:14;left:14','border-bottom;border-left'],['bottom:14;right:14','border-bottom;border-right']].map((c,i)=>{
              const pos=Object.fromEntries(c[0].split(';').map(s=>s.split(':')));
              const bd={}; c[1].split(';').forEach(s=>{ bd[{ 'border-top':'borderTop','border-bottom':'borderBottom','border-left':'borderLeft','border-right':'borderRight'}[s]]='2.5px solid var(--coffee-crema)'; });
              return <div key={i} style={{ position:'absolute', width:26, height:26, ...Object.fromEntries(Object.entries(pos).map(([k,v])=>[k, v+'px'])), ...bd, borderRadius:3 }} />;
            })}
            {/* 스캔 라인 */}
            {scanning && <div style={{ position: 'absolute', left: '8%', right: '8%', height: 3, borderRadius: 2, background: 'linear-gradient(90deg, transparent, var(--coffee-crema), transparent)', boxShadow: '0 0 16px var(--coffee-crema)', animation: 'bwScan 1.1s ease-in-out infinite alternate' }} />}
          </div>
        </div>

        <div style={{ padding: '0 24px calc(28px + env(safe-area-inset-bottom))', textAlign: 'center' }}>
          {scanning ? (
            <div style={{ font: 'var(--weight-semibold) 14px var(--font-ui)', color: 'var(--coffee-crema)', padding: '18px 0' }}>텍스트를 인식하는 중…</div>
          ) : (
            <>
              <div style={{ font: '500 13px/1.5 var(--font-ui)', color: 'rgba(255,255,255,0.6)', marginBottom: 16 }}>원두 카드를 사각형 안에 맞춰주세요</div>
              <button className="bw-press" onClick={startScan} style={{ width: 72, height: 72, borderRadius: 40, border: '4px solid rgba(255,255,255,0.3)', background: '#fff', margin: '0 auto', display: 'block' }} aria-label="촬영" />
            </>
          )}
        </div>
      </div>
    );
  }

  // 수동 보정
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  return (
    <Screen footer={
      <Button variant="solid" color="primary" size="large" fullWidth
        onClick={() => onSave({
          id: 'bean-' + Date.now(), name: form.name, origin: form.origin, process: form.process,
          roast: form.roast, roaster: form.roaster, notes: form.notes.split(',').map((s) => s.trim()).filter(Boolean),
          recRecipe: form.recRecipe, tint: 'var(--coffee-crema)', scanned: true,
        })}>보관함에 저장</Button>
    }>
      <TopBar title="인식 결과 확인" subtitle="잘못된 정보를 수정해 주세요" onBack={onCancel} />
      <div style={{ padding: '0 20px' }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '12px 14px', borderRadius: 12, background: 'var(--coffee-cream)', marginBottom: 18 }}>
          <Icon name="sparkles" size={16} color="var(--coffee-roast)" />
          <span style={{ font: '500 12px/1.5 var(--font-ui)', color: 'var(--coffee-roast)' }}>OCR로 자동 입력했어요. 확인 후 저장하세요.</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Input label="원두명" value={form.name} onChange={set('name')} />
          <Input label="생산국 · 지역" value={form.origin} onChange={set('origin')} />
          <div style={{ display: 'flex', gap: 12 }}>
            <div style={{ flex: 1 }}><Input label="가공 방식" value={form.process} onChange={set('process')} /></div>
            <div style={{ flex: 1 }}><Input label="로스팅 포인트" value={form.roast} onChange={set('roast')} /></div>
          </div>
          <Input label="로스터리" value={form.roaster} onChange={set('roaster')} />
          <Input label="테이스팅 노트 (쉼표로 구분)" value={form.notes} onChange={set('notes')} />
          <Input label="추천 레시피" value={form.recRecipe} onChange={set('recRecipe')} helper="원두 카드에 기재된 경우 자동 인식돼요." />
        </div>
      </div>
    </Screen>
  );
}

// ── 원두 상세 ─────────────────────────────────────────────────────
function BeanDetail({ bean, recipes, onBack, onOpenRecipe, onUseInRecord }) {
  return (
    <Screen footer={
      <Button variant="solid" color="primary" size="large" fullWidth onClick={() => onUseInRecord(bean)}
        leadingIcon={<Icon name="plus" size={17} color="#fff" />}>이 원두로 레시피 기록</Button>
    }>
      <TopBar title={bean.name} onBack={onBack} subtitle={`${bean.roaster} · ${bean.origin}`} />
      <div style={{ padding: '0 20px' }}>
        <div style={{ height: 140, borderRadius: 20, marginBottom: 16, position: 'relative', overflow: 'hidden',
          background: `linear-gradient(140deg, ${bean.tint}, var(--coffee-espresso))`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'absolute', right: -8, top: -8, opacity: 0.18 }}><Bean size={120} color="#fff" /></div>
          <Bean size={56} color="rgba(255,255,255,0.95)" />
          {bean.scanned && <div style={{ position: 'absolute', top: 12, left: 12 }}><Chip tone="var(--coffee-espresso)" solid>스캔 입력</Chip></div>}
        </div>
        {/* 노트 */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
          {bean.notes.map((n) => <Chip key={n} tone="var(--coffee-caramel)">{n}</Chip>)}
        </div>
        {/* 정보 그리드 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 18 }}>
          {[['가공 방식', bean.process], ['로스팅', bean.roast], ['생산지', bean.origin], ['로스터리', bean.roaster]].map((r) => (
            <div key={r[0]} className="bw-hair" style={{ borderRadius: 12, padding: '12px 14px', background: 'var(--background-elevated)' }}>
              <div style={{ font: '600 11px/1 var(--font-ui)', color: 'var(--label-alternative)', marginBottom: 6 }}>{r[0]}</div>
              <div style={{ font: 'var(--weight-bold) 14px/1.3 var(--font-ui)', color: 'var(--label-normal)' }}>{r[1]}</div>
            </div>
          ))}
        </div>
        {bean.recRecipe && (
          <div style={{ borderRadius: 14, padding: 14, background: 'var(--coffee-cream)', marginBottom: 18, display: 'flex', gap: 10, alignItems: 'center' }}>
            <Icon name="sparkles" size={18} color="var(--coffee-roast)" style={{ flex: '0 0 auto' }} />
            <div>
              <div style={{ font: '600 11px/1 var(--font-ui)', color: 'var(--label-alternative)', marginBottom: 3 }}>카드에 기재된 추천 추출</div>
              <div style={{ font: 'var(--weight-bold) 13px/1.4 var(--font-ui)', color: 'var(--coffee-roast)' }}>{bean.recRecipe}</div>
            </div>
          </div>
        )}
        {/* 이 원두를 쓰는 레시피 */}
        {recipes.length > 0 && (
          <>
            <div style={{ font: 'var(--weight-bold) 14px/1 var(--font-ui)', color: 'var(--label-normal)', margin: '4px 0 10px' }}>이 원두를 쓰는 레시피</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {recipes.map((r) => (
                <div key={r.id} className="bw-press bw-hair" onClick={() => onOpenRecipe(r)}
                  style={{ borderRadius: 14, padding: 12, background: 'var(--background-elevated)', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 4, background: r.tint, flex: '0 0 auto' }} />
                  <div style={{ flex: 1, font: 'var(--weight-semibold) 14px/1.3 var(--font-ui)', color: 'var(--label-normal)' }}>{r.title}</div>
                  <Icon name="chevron-right" size={16} color="var(--label-assistive)" />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </Screen>
  );
}

Object.assign(window, { BeanShelf, OcrScanner, BeanDetail });
})();
