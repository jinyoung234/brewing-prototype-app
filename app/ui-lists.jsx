/*IIFE*/;(function(){
// ui-lists.jsx — 홈 피드 + 내 레시피
const { Icon, SegmentedControl } = window.DesignSystem_b78fcd;
const { Screen, TopBar, Pentagon, RecipeThumb, Stars, Bean, Chip } = window;
const { predict, COMMUNITY } = window.BW;

// ── 홈: 커뮤니티 인기 레시피 피드 ────────────────────────────────
function HomeFeed({ onOpen, importedIds }) {
  const [tab, setTab] = React.useState('전체');
  const list = COMMUNITY.filter((r) => tab === '전체' || (tab === 'HOT' && r.type === 'HOT') || (tab === 'ICE' && r.type === 'ICE'));
  return (
    <Screen>
      <TopBar title="오늘 뭐 내려볼까요?" subtitle="커피 애호가들의 인기 레시피"
        right={<div style={{ width: 36, height: 36, borderRadius: 18, background: 'var(--coffee-cream)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Bean size={20} color="var(--coffee-bean)" /></div>} />
      <div style={{ padding: '4px 20px 0' }}>
        <div style={{ borderRadius: 20, padding: '20px 20px 18px', marginBottom: 18, position: 'relative', overflow: 'hidden',
          background: 'linear-gradient(135deg, var(--coffee-roast), var(--coffee-espresso))' }}>
          <div style={{ position: 'absolute', right: -18, top: -14, opacity: 0.18 }}><Bean size={120} color="#fff" /></div>
          <div style={{ font: '600 12px/1 var(--font-ui)', color: 'var(--coffee-crema)', letterSpacing: '0.04em', marginBottom: 8 }}>이번 주 추천</div>
          <div style={{ font: 'var(--weight-bold) 22px/1.3 var(--font-ui)', color: '#fff', letterSpacing: '-0.02em', maxWidth: 230 }}>따라만 해도<br />완벽한 한 잔</div>
          <div style={{ font: '500 13px/1.5 var(--font-ui)', color: 'rgba(255,255,255,0.72)', marginTop: 8, maxWidth: 240 }}>레시피를 받아 브루 어시스턴트로 그대로 추출해 보세요.</div>
        </div>
        <div style={{ marginBottom: 14 }}>
          <SegmentedControl items={['전체', 'HOT', 'ICE']} defaultValue="전체" onChange={setTab} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {list.map((r) => (
            <div key={r.id} className="bw-press bw-hair" onClick={() => onOpen(r)}
              style={{ borderRadius: 16, background: 'var(--background-elevated)', padding: 12, display: 'flex', gap: 12, alignItems: 'center' }}>
              <RecipeThumb tint={r.tint} size={64} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 4 }}>
                  <Chip tone="var(--coffee-bean)">{r.badge}</Chip>
                  <span style={{ font: '600 11px/1 var(--font-ui)', color: r.type === 'ICE' ? 'var(--primary-normal)' : 'var(--coffee-caramel)' }}>{r.type}</span>
                  {importedIds.includes(r.id) && <span style={{ font: '600 10px/1 var(--font-ui)', color: 'var(--status-positive)' }}>· 저장됨</span>}
                </div>
                <div style={{ font: 'var(--weight-bold) 15px/1.3 var(--font-ui)', color: 'var(--label-normal)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.title}</div>
                <div style={{ font: '500 12px/1 var(--font-ui)', color: 'var(--label-alternative)', marginTop: 4 }}>{r.author.name}</div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 6 }}>
                  <Stars value={r.stars} size={12} />
                  <span style={{ font: '600 11px/1 var(--font-ui)', color: 'var(--label-neutral)' }}>{r.stars}</span>
                  <span style={{ font: '500 11px/1 var(--font-ui)', color: 'var(--label-assistive)' }}>· {(r.downloads / 1000).toFixed(1)}k 받음</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Screen>
  );
}

// ── 내 레시피 (만든 것 + 포크한 것, 버전/맛 오각형) ───────────────
function MyRecipes({ recipes, onOpen, onBrew }) {
  return (
    <Screen>
      <TopBar title="내 레시피" subtitle={`기록한 레시피 ${recipes.length}개`}
        right={<div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 10px', borderRadius: 999, background: 'var(--coffee-cream)' }}>
          <div style={{ width: 7, height: 7, borderRadius: 4, background: 'var(--coffee-caramel)' }} />
          <span style={{ font: 'var(--weight-bold) 12px var(--font-ui)', color: 'var(--coffee-roast)' }}>프로</span></div>} />
      <div style={{ padding: '4px 20px 0' }}>
        {recipes.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ width: 64, height: 64, borderRadius: 20, margin: '0 auto 16px', background: 'var(--coffee-cream)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bean size={30} color="var(--coffee-bean)" />
            </div>
            <div style={{ font: 'var(--weight-bold) 16px/1.4 var(--font-ui)', color: 'var(--label-normal)' }}>아직 기록한 레시피가 없어요</div>
            <div style={{ font: '400 13px/1.6 var(--font-ui)', color: 'var(--label-alternative)', marginTop: 6 }}>＋ 기록 탭에서 첫 레시피를 만들거나<br />홈에서 마음에 드는 레시피를 가져오세요.</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {recipes.map((r) => {
              const taste = predict(r.vars);
              return (
                <div key={r.id} className="bw-press bw-hair" onClick={() => onOpen(r)}
                  style={{ borderRadius: 18, background: 'var(--background-elevated)', padding: 14, display: 'flex', gap: 13, alignItems: 'center' }}>
                  <div style={{ flex: '0 0 auto' }}><Pentagon values={taste} size={76} showLabels={false} accent={r.tint} /></div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 5 }}>
                      <span style={{ font: 'var(--weight-bold) 10px/1 var(--font-ui)', color: 'var(--coffee-caramel)' }}>v{r.version}</span>
                      {r.forkOf && <Chip tone="var(--coffee-bean)">포크</Chip>}
                      {r.rating > 0 && <span style={{ font: '600 10px/1 var(--font-ui)', color: 'var(--label-assistive)' }}>★ {r.rating}.0</span>}
                    </div>
                    <div style={{ font: 'var(--weight-bold) 15px/1.3 var(--font-ui)', color: 'var(--label-normal)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.title}</div>
                    <div style={{ font: '500 12px/1 var(--font-ui)', color: 'var(--label-assistive)', marginTop: 6 }}>{r.vars.dose}g · {r.vars.temp}°C · 1:{r.vars.ratio} · {r.updated}</div>
                  </div>
                  <div className="bw-press" onClick={(e) => { e.stopPropagation(); onBrew(r); }} title="바로 추출"
                    style={{ width: 40, height: 40, borderRadius: 20, background: 'var(--primary-normal)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto' }}>
                    <Icon name="play" size={17} color="#fff" style={{ fill: '#fff' }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Screen>
  );
}

Object.assign(window, { HomeFeed, MyRecipes });
})();
