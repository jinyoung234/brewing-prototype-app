/*IIFE*/ (function () {
  // app-main.jsx — 통합 컨테이너: 탭바 + 네비 스택 + 앱 상태(레시피/원두/포크)
  const { Icon } = window.DesignSystem_b78fcd;
  const { IOSDevice } = window;
  const { MY_RECIPES, BEANS, COMMUNITY } = window.BW;
  const { useState, useEffect } = React;

  // ── 뷰포트에 맞춰 폰을 스케일하는 무대 ────────────────────────────
  function FitStage({ children }) {
    const [scale, setScale] = useState(1);
    useEffect(() => {
      const fit = () => {
        const m = 24;
        const s = Math.min((window.innerWidth - m) / 402, (window.innerHeight - m) / 874, 1.15);
        setScale(s);
      };
      fit();
      window.addEventListener('resize', fit);
      return () => window.removeEventListener('resize', fit);
    }, []);
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#e7ddd0',
        }}
      >
        <div style={{ transform: `scale(${scale})`, transformOrigin: 'center' }}>{children}</div>
      </div>
    );
  }

  // ── 하단 탭바 (가운데 기록 FAB) ───────────────────────────────────
  function TabBar({ tab, setTab, onRecord }) {
    const left = [
      ['home', 'home', '홈'],
      ['beans', 'package', '원두'],
    ];
    const right = [
      ['mine', 'book-marked', '내 레시피'],
      ['gear', 'sliders-horizontal', '기물'],
    ];
    const item = (t) => {
      const on = tab === t[0];
      return (
        <button
          key={t[0]}
          className="bw-press"
          onClick={() => setTab(t[0])}
          style={{
            flex: 1,
            border: 0,
            background: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 3,
            padding: '4px 0',
            cursor: 'pointer',
          }}
        >
          <Icon
            name={t[1]}
            size={22}
            color={on ? 'var(--primary-normal)' : 'var(--label-assistive)'}
            strokeWidth={on ? 2.2 : 1.8}
          />
          <span
            style={{
              font: `${on ? 700 : 500} 10px/1 var(--font-ui)`,
              color: on ? 'var(--primary-normal)' : 'var(--label-alternative)',
            }}
          >
            {t[2]}
          </span>
        </button>
      );
    };
    return (
      <div
        style={{
          flex: '0 0 auto',
          display: 'flex',
          alignItems: 'flex-start',
          padding: '8px 12px 22px',
          background: 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(12px) saturate(180%)',
          WebkitBackdropFilter: 'blur(12px) saturate(180%)',
          boxShadow: '0 -1px 0 var(--line-neutral)',
          position: 'relative',
          zIndex: 8,
        }}
      >
        {left.map(item)}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <button
            className="bw-press"
            onClick={onRecord}
            aria-label="레시피 기록"
            style={{
              width: 52,
              height: 52,
              borderRadius: 18,
              border: 0,
              marginTop: -16,
              background: 'linear-gradient(140deg, var(--coffee-caramel), var(--coffee-roast))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 6px 16px rgba(111,74,47,0.4)',
            }}
          >
            <Icon name="plus" size={26} color="#fff" />
          </button>
        </div>
        {right.map(item)}
      </div>
    );
  }

  function App() {
    const [tab, setTab] = useState('home');
    const [stack, setStack] = useState([]);
    const [myRecipes, setMyRecipes] = useState(MY_RECIPES);
    const [beans, setBeans] = useState(BEANS);
    const [importedIds, setImportedIds] = useState([]);

    const push = (s) => setStack((x) => [...x, s]);
    const pop = () => setStack((x) => x.slice(0, -1));
    const reset = () => setStack([]);
    const replaceTop = (s) => setStack((x) => [...x.slice(0, -1), s]);

    // ── 액션 ──
    const openRecipe = (r, context) => push({ name: 'recipe', recipe: r, context });
    const brew = (r) => push({ name: 'brew', recipe: r });
    const importRecipe = (r) => {
      const fork = {
        id: 'r-fork-' + r.id,
        title: r.title,
        beanId: r.beanId,
        author: { name: '나', isMe: true },
        forkOf: { name: r.author.name },
        tint: r.tint,
        type: r.type,
        dripper: r.dripper,
        filter: r.filter,
        grinder: r.grinder,
        vars: { ...r.vars },
        steps: JSON.parse(JSON.stringify(r.steps)),
        version: 1,
        note: `${r.author.name} 님의 레시피를 가져옴.`,
        updated: '방금',
        rating: 0,
      };
      setMyRecipes((m) => (m.some((x) => x.id === fork.id) ? m : [fork, ...m]));
      setImportedIds((s) => [...s, r.id]);
    };
    const saveEdit = (base, next) => {
      const newVersion = (base.version || 1) + 1;
      setMyRecipes((m) =>
        m.map((x) =>
          x.id === base.id
            ? { ...x, vars: next.vars, steps: next.steps, version: newVersion, updated: '방금' }
            : x,
        ),
      );
      replaceTop({ name: 'compare', base, next, newVersion });
    };
    const completeRecord = (recipe) => {
      setMyRecipes((m) => [recipe, ...m]);
      reset();
      setTab('mine');
    };
    const saveBean = (bean) => {
      setBeans((b) => [bean, ...b]);
      pop();
    };
    const saveRating = (recipeId, rating) => {
      setMyRecipes((m) =>
        m.map((x) =>
          x.id === recipeId ? { ...x, rating: rating.stars, ratingTag: rating.tag } : x,
        ),
      );
      reset();
    };

    // ── 스택 화면 ──
    let screen = null;
    if (stack.length) {
      const top = stack[stack.length - 1];
      switch (top.name) {
        case 'recipe':
          screen = (
            <window.RecipeDetail
              recipe={top.recipe}
              context={top.context}
              imported={importedIds.includes(top.recipe.id)}
              onBack={pop}
              onBrew={() => brew(top.recipe)}
              onEdit={() => push({ name: 'edit', base: top.recipe })}
              onImport={importRecipe}
            />
          );
          break;
        case 'brew':
          screen = (
            <window.BrewAssistant
              recipe={top.recipe}
              onBack={pop}
              onDone={() => push({ name: 'rate', recipe: top.recipe })}
            />
          );
          break;
        case 'rate':
          screen = (
            <window.RateScreen
              recipe={top.recipe}
              onSave={(r) => saveRating(top.recipe.id, r)}
              onSkip={reset}
            />
          );
          break;
        case 'edit':
          screen = (
            <window.EditRecipe
              base={top.base}
              onBack={pop}
              onSave={(next) => saveEdit(top.base, next)}
            />
          );
          break;
        case 'compare':
          screen = (
            <window.CompareScreen
              base={top.base}
              next={top.next}
              newVersion={top.newVersion}
              onBack={() => {
                reset();
                setTab('mine');
              }}
              onBrew={() => {
                const r = myRecipes.find((x) => x.id === top.base.id);
                reset();
                setTab('mine');
                setTimeout(() => brew(r || top.base), 0);
              }}
            />
          );
          break;
        case 'record':
          screen = (
            <window.RecordWizard
              presetBean={top.presetBean}
              onCancel={pop}
              onComplete={completeRecord}
            />
          );
          break;
        case 'scan':
          screen = <window.OcrScanner onCancel={pop} onSave={saveBean} />;
          break;
        case 'beanDetail':
          screen = (
            <window.BeanDetail
              bean={top.bean}
              recipes={myRecipes.filter((r) => r.beanId === top.bean.id)}
              onBack={pop}
              onOpenRecipe={(r) => openRecipe(r, 'mine')}
              onUseInRecord={(b) => replaceTop({ name: 'record', presetBean: b })}
            />
          );
          break;
      }
    }

    return (
      <FitStage>
        <IOSDevice width={402} height={874}>
          {screen || (
            <div
              className="bw-app"
              style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                background: 'var(--background-normal)',
              }}
            >
              <div style={{ flex: 1, minHeight: 0, position: 'relative' }}>
                {tab === 'home' && (
                  <window.HomeFeed
                    onOpen={(r) => openRecipe(r, 'community')}
                    importedIds={importedIds}
                  />
                )}
                {tab === 'beans' && (
                  <window.BeanShelf
                    beans={beans}
                    onScan={() => push({ name: 'scan' })}
                    onOpen={(b) => push({ name: 'beanDetail', bean: b })}
                  />
                )}
                {tab === 'mine' && (
                  <window.MyRecipes
                    recipes={myRecipes}
                    onOpen={(r) => openRecipe(r, 'mine')}
                    onBrew={brew}
                  />
                )}
                {tab === 'gear' && <window.GearFlow />}
              </div>
              <TabBar tab={tab} setTab={setTab} onRecord={() => push({ name: 'record' })} />
            </div>
          )}
        </IOSDevice>
      </FitStage>
    );
  }

  ReactDOM.createRoot(document.getElementById('root')).render(<App />);
})();
