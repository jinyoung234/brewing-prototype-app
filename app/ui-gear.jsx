/*IIFE*/;(function(){
// ui-gear.jsx — 맞춤형 기물 추천 (PRD 2.6): 진단 → 결과 + 구매 연동
const { Button, Icon } = window.DesignSystem_b78fcd;
const { Screen, TopBar, Bean } = window;

const Q = [
  { id: 'budget', q: '예산은 어느 정도 생각하세요?', opts: [['5만원 이하', '가볍게 시작'], ['10–20만원', '제일 인기'], ['50만원 이상', '하이엔드']] },
  { id: 'style', q: '어떤 커피 맛을 좋아하세요?', opts: [['과일 같은 산미와 깔끔함', '플로럴·시트러스'], ['초콜릿 같은 단맛과 바디', '묵직·고소']] },
  { id: 'conv', q: '그라인더는 어떤 게 편하세요?', opts: [['수동도 괜찮아요', '천천히 즐기는 타입'], ['무조건 전동', '편의성 우선']] },
];

function GearFlow() {
  const [scr, setScr] = React.useState('intro');
  const [step, setStep] = React.useState(0);
  const [ans, setAns] = React.useState({});

  if (scr === 'intro') return (
    <Screen footer={<Button variant="solid" color="primary" size="large" fullWidth onClick={() => { setScr('diag'); setStep(0); setAns({}); }}>진단 시작하기</Button>}>
      <TopBar title="기물 추천" subtitle="나에게 맞는 홈카페 장비" />
      <div style={{ padding: '0 20px' }}>
        <div style={{ height: 170, borderRadius: 20, marginBottom: 20, position: 'relative', overflow: 'hidden',
          background: 'linear-gradient(140deg, var(--coffee-bean), var(--coffee-espresso))', display: 'flex', alignItems: 'flex-end', padding: 20 }}>
          <div style={{ position: 'absolute', right: -14, top: -14, opacity: 0.18 }}><Bean size={150} color="#fff" /></div>
          <div>
            <div style={{ font: '600 12px/1 var(--font-ui)', color: 'var(--coffee-crema)', marginBottom: 8 }}>3문항 · 30초</div>
            <div style={{ font: 'var(--weight-bold) 22px/1.3 var(--font-ui)', color: '#fff', letterSpacing: '-0.02em' }}>나에게 맞는<br />홈카페 장비 찾기</div>
          </div>
        </div>
        <p style={{ font: '400 14px/1.65 var(--font-ui)', color: 'var(--label-neutral)', margin: '0 0 18px' }}>예산과 취향, 편의성만 알려주시면 드리퍼 · 그라인더 · 저울 · 주전자를 한 세트로 추천하고, 바로 구매할 수 있는 링크까지 드려요.</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[['wallet', '예산에 딱 맞는 구성'], ['coffee', '취향(산미/단맛) 반영'], ['shopping-bag', '쇼핑몰 구매 링크 연동']].map((f) => (
            <div key={f[0]} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--coffee-cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto' }}>
                <Icon name={f[0]} size={18} color="var(--coffee-roast)" />
              </div>
              <span style={{ font: '500 14px/1.4 var(--font-ui)', color: 'var(--label-neutral)' }}>{f[1]}</span>
            </div>
          ))}
        </div>
      </div>
    </Screen>
  );

  if (scr === 'diag') {
    const cur = Q[step];
    const pick = (i) => {
      const na = { ...ans, [cur.id]: i };
      setAns(na);
      if (step < Q.length - 1) setTimeout(() => setStep(step + 1), 180);
      else setTimeout(() => setScr('result'), 220);
    };
    return (
      <Screen>
        <TopBar title="기물 추천 진단" subtitle={`${step + 1} / ${Q.length}`} onBack={step === 0 ? () => setScr('intro') : () => setStep(step - 1)} />
        <div style={{ padding: '0 20px' }}>
          <div style={{ height: 6, borderRadius: 3, background: 'var(--fill-strong)', marginBottom: 28, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${((step + 1) / Q.length) * 100}%`, background: 'var(--coffee-caramel)', borderRadius: 3, transition: 'width 0.3s var(--ease-standard)' }} />
          </div>
          <div key={step} className="bw-screen-enter">
            <div style={{ font: 'var(--weight-bold) 22px/1.4 var(--font-ui)', color: 'var(--label-normal)', letterSpacing: '-0.02em', marginBottom: 24 }}>{cur.q}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {cur.opts.map((o, i) => (
                <button key={i} className="bw-press bw-hair" onClick={() => pick(i)}
                  style={{ textAlign: 'left', padding: '18px', borderRadius: 16, border: 0, background: ans[cur.id] === i ? 'var(--coffee-cream)' : 'var(--background-elevated)',
                    boxShadow: ans[cur.id] === i ? 'inset 0 0 0 2px var(--coffee-caramel)' : 'var(--border-inset-neutral)' }}>
                  <div style={{ font: 'var(--weight-bold) 16px/1.3 var(--font-ui)', color: 'var(--label-normal)' }}>{o[0]}</div>
                  <div style={{ font: '500 12px/1 var(--font-ui)', color: 'var(--label-alternative)', marginTop: 5 }}>{o[1]}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </Screen>
    );
  }

  // result
  const acidic = ans.style === 0;
  const set = acidic
    ? { dripper: '하리오 V60', grinder: ans.conv === 0 ? '타임모어 C3' : '바라짜 엔코어', scale: '아카이아 펄', kettle: '펠로우 스타그 EKG', price: ans.budget === 0 ? 7 : ans.budget === 1 ? 16 : 58,
        why: '깔끔하고 산미 있는 커피를 좋아하시니, 물 빠짐이 빠른 V60와 분쇄 균일도가 높은 그라인더 조합을 추천해요. 밝은 산미가 또렷하게 살아납니다.' }
    : { dripper: '칼리타 웨이브 155', grinder: ans.conv === 0 ? '코만단테 C40' : '펠로우 오드', scale: '브루이스타', kettle: '브루이스타 아티산', price: ans.budget === 0 ? 8 : ans.budget === 1 ? 19 : 62,
        why: '묵직한 단맛을 좋아하시니, 추출이 고르게 일어나는 칼리타 웨이브와 바디감을 살리는 그라인더를 추천해요. 초콜릿 같은 무게감이 잘 표현됩니다.' };
  const items = [['드리퍼', set.dripper, 'filter'], ['그라인더', set.grinder, 'settings'], ['저울', set.scale, 'scale'], ['주전자', set.kettle, 'coffee']];
  return (
    <Screen footer={
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Button variant="solid" color="primary" size="large" fullWidth leadingIcon={<Icon name="shopping-bag" size={17} color="#fff" />}>이 세트 구매하기 · 약 {set.price}만원</Button>
        <Button variant="text" color="assistive" size="medium" fullWidth onClick={() => { setScr('diag'); setStep(0); setAns({}); }}>다시 진단하기</Button>
      </div>
    }>
      <TopBar title="이 조합을 추천해요" onBack={() => setScr('intro')} />
      <div style={{ padding: '0 20px' }}>
        <div style={{ borderRadius: 20, padding: 20, marginBottom: 16, background: 'linear-gradient(140deg, var(--coffee-roast), var(--coffee-espresso))', color: '#fff', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: -16, bottom: -16, opacity: 0.16 }}><Bean size={120} color="#fff" /></div>
          <div style={{ font: '600 12px/1 var(--font-ui)', color: 'var(--coffee-crema)', marginBottom: 8 }}>맞춤 스타터 세트</div>
          <div style={{ font: 'var(--weight-bold) 24px/1.1 var(--font-ui)', letterSpacing: '-0.02em' }}>약 {set.price}만원</div>
          <p style={{ font: '400 13px/1.6 var(--font-ui)', color: 'rgba(255,255,255,0.82)', margin: '12px 0 0', maxWidth: 270 }}>{set.why}</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {items.map((it) => (
            <div key={it[0]} className="bw-press bw-hair" style={{ borderRadius: 14, padding: 14, background: 'var(--background-elevated)', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 42, height: 42, borderRadius: 11, background: 'var(--coffee-cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto' }}>
                <Icon name={it[2]} size={20} color="var(--coffee-roast)" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ font: '600 11px/1 var(--font-ui)', color: 'var(--label-alternative)', marginBottom: 4 }}>{it[0]}</div>
                <div style={{ font: 'var(--weight-bold) 15px/1 var(--font-ui)', color: 'var(--label-normal)' }}>{it[1]}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, font: 'var(--weight-bold) 12px var(--font-ui)', color: 'var(--primary-normal)' }}>
                구매 <Icon name="external-link" size={14} color="var(--primary-normal)" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Screen>
  );
}

Object.assign(window, { GearFlow });
})();
