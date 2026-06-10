/*IIFE*/ (function () {
  // ui-recipe.jsx — 레시피 상세 + 공유(딥링크) + 가져오기/포크 (PRD 2.5)
  const { Button, Icon } = window.DesignSystem_b78fcd;
  const { Screen, TopBar, Pentagon, Chip, Sheet, BeanThumb, PourTimeline } = window;
  const { predict, VARS, fmt, waterOf, timeOf, BEANS } = window.BW;

  function Fact({ k, v }) {
    return (
      <div
        className="bw-hair"
        style={{ borderRadius: 12, padding: '12px 10px', background: 'var(--coffee-cream)' }}
      >
        <div
          style={{
            font: '600 11px/1 var(--font-ui)',
            color: 'var(--label-alternative)',
            marginBottom: 6,
          }}
        >
          {k}
        </div>
        <div
          style={{
            font: 'var(--weight-bold) 14px/1.2 var(--font-ui)',
            color: 'var(--coffee-roast)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {v}
        </div>
      </div>
    );
  }

  // recipe.context: 'mine' | 'community'
  function RecipeDetail({ recipe: r, context, onBack, onBrew, onEdit, onImport, imported }) {
    const [share, setShare] = React.useState(false);
    const [copied, setCopied] = React.useState(false);
    const bean = BEANS.find((b) => b.id === r.beanId);
    const taste = predict(r.vars);
    const clicks = VARS.grind.clicks(r.vars.grind);
    const water = Math.round(r.vars.dose * r.vars.ratio);
    const total = timeOf(r.steps);
    const link = `brewmaster.app/r/${r.id.slice(-6)}`;

    const footer =
      context === 'community' ? (
        imported ? (
          <Button
            variant="solid"
            color="primary"
            size="large"
            fullWidth
            onClick={onBrew}
            leadingIcon={<Icon name="play" size={17} color="#fff" style={{ fill: '#fff' }} />}
          >
            바로 추출
          </Button>
        ) : (
          <Button
            variant="solid"
            color="primary"
            size="large"
            fullWidth
            onClick={() => onImport(r)}
            leadingIcon={<Icon name="download" size={17} color="#fff" />}
          >
            저장
          </Button>
        )
      ) : (
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ flex: 1 }}>
            <Button
              variant="solid"
              color="primary"
              size="large"
              fullWidth
              onClick={onBrew}
              leadingIcon={<Icon name="play" size={17} color="#fff" style={{ fill: '#fff' }} />}
            >
              바로 추출
            </Button>
          </div>
          <Button
            variant="outlined"
            color="assistive"
            size="large"
            onClick={onEdit}
            leadingIcon={<Icon name="copy" size={16} />}
          >
            복제·수정
          </Button>
        </div>
      );

    return (
      <Screen footer={footer}>
        <TopBar
          title={r.title}
          onBack={onBack}
          right={
            <button
              className="bw-press"
              onClick={() => setShare(true)}
              aria-label="공유"
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                border: 0,
                background: 'var(--fill-normal)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="share-2" size={18} color="var(--label-neutral)" />
            </button>
          }
        />
        <div style={{ padding: '0 20px' }}>
          {/* 헤더 */}
          <div
            style={{
              height: 150,
              borderRadius: 20,
              marginBottom: 14,
              position: 'relative',
              overflow: 'hidden',
              background: `linear-gradient(140deg, ${r.tint}, var(--coffee-espresso))`,
              display: 'flex',
              alignItems: 'flex-end',
              padding: 16,
            }}
          >
            <div style={{ position: 'absolute', right: -10, top: -10, opacity: 0.2 }}>
              <window.Bean size={130} color="#fff" />
            </div>
            <div>
              <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                {r.badge && (
                  <Chip tone="var(--coffee-espresso)" solid>
                    {r.badge}
                  </Chip>
                )}
                <Chip tone="var(--coffee-espresso)" solid>
                  {r.type}
                </Chip>
                {r.version && (
                  <Chip tone="var(--coffee-espresso)" solid>
                    v{r.version}
                  </Chip>
                )}
              </div>
              <div
                style={{
                  font: 'var(--weight-medium) 13px/1.3 var(--font-ui)',
                  color: 'rgba(255,255,255,0.9)',
                }}
              >
                {r.author.name} · {r.dripper}
              </div>
            </div>
          </div>

          {/* 포크 출처 표기 */}
          {r.forkOf && (
            <div
              style={{
                display: 'flex',
                gap: 8,
                alignItems: 'center',
                padding: '10px 14px',
                borderRadius: 12,
                background: 'var(--coffee-cream)',
                marginBottom: 14,
              }}
            >
              <Icon name="git-fork" size={15} color="var(--coffee-roast)" />
              <span style={{ font: '500 12px/1.4 var(--font-ui)', color: 'var(--coffee-roast)' }}>
                <b>{r.forkOf.name}</b> 님의 레시피에서 포크함
              </span>
            </div>
          )}

          {/* 맛 오각형 */}
          <div
            className="bw-hair"
            style={{
              borderRadius: 20,
              padding: '16px 16px 12px',
              background: 'var(--background-elevated)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              marginBottom: 14,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                alignSelf: 'flex-start',
                marginBottom: 2,
              }}
            >
              <span
                style={{
                  font: 'var(--weight-bold) 13px/1 var(--font-ui)',
                  color: 'var(--label-neutral)',
                }}
              >
                맛 프로필
              </span>
              {r.rating > 0 && (
                <span
                  style={{
                    font: '600 11px/1 var(--font-ui)',
                    color: 'var(--label-assistive)',
                    background: 'var(--fill-normal)',
                    padding: '3px 7px',
                    borderRadius: 6,
                  }}
                >
                  ★ {r.rating}.0 {r.ratingTag || ''}
                </span>
              )}
            </div>
            <Pentagon
              values={taste}
              size={220}
              accent={context === 'community' ? 'var(--primary-normal)' : 'var(--coffee-caramel)'}
            />
          </div>

          {bean && (
            <div
              className="bw-press bw-hair"
              style={{
                borderRadius: 14,
                padding: 10,
                background: 'var(--background-elevated)',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 14,
              }}
            >
              <BeanThumb tint={bean.tint} size={40} radius={10} />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    font: '600 11px/1 var(--font-ui)',
                    color: 'var(--label-alternative)',
                    marginBottom: 3,
                  }}
                >
                  원두
                </div>
                <div
                  style={{
                    font: 'var(--weight-bold) 13px/1.3 var(--font-ui)',
                    color: 'var(--label-normal)',
                  }}
                >
                  {bean.name}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 5 }}>
                {bean.notes.slice(0, 2).map((n) => (
                  <Chip key={n} tone="var(--coffee-caramel)">
                    {n}
                  </Chip>
                ))}
              </div>
            </div>
          )}

          {r.desc && (
            <p
              style={{
                font: '400 14px/1.65 var(--font-ui)',
                color: 'var(--label-neutral)',
                margin: '0 0 16px',
              }}
            >
              {r.desc}
            </p>
          )}

          {/* 변수 */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: 8,
              marginBottom: 14,
            }}
          >
            <Fact k="원두량" v={`${r.vars.dose}g`} />
            <Fact k="물 온도" v={`${r.vars.temp}°C`} />
            <Fact k="분쇄도" v={`${r.vars.grind}μm`} />
            <Fact k="물 비율" v={`1:${r.vars.ratio}`} />
            <Fact k="물 / 추출" v={`${water}ml · ${fmt(total)}`} />
            <Fact k="그라인더" v={`${clicks}클릭`} />
          </div>

          {/* 단계 타임라인 */}
          <div
            style={{
              font: 'var(--weight-bold) 14px/1 var(--font-ui)',
              color: 'var(--label-normal)',
              margin: '4px 0 10px',
            }}
          >
            단계 타임라인 {r.steps.length}
          </div>
          <PourTimeline steps={r.steps} fmt={fmt} />

          {r.note && (
            <div
              style={{
                borderRadius: 14,
                padding: 14,
                background: 'var(--coffee-cream)',
                marginTop: 14,
                display: 'flex',
                gap: 10,
              }}
            >
              <Icon
                name="sticky-note"
                size={18}
                color="var(--coffee-roast)"
                style={{ flex: '0 0 auto', marginTop: 1 }}
              />
              <div style={{ font: '400 13px/1.6 var(--font-ui)', color: 'var(--coffee-roast)' }}>
                {r.note}
              </div>
            </div>
          )}
        </div>

        {/* 공유 시트 (딥링크) */}
        <Sheet open={share} onClose={() => setShare(false)} title="레시피 공유">
          <div
            style={{
              display: 'flex',
              gap: 10,
              alignItems: 'center',
              padding: 12,
              borderRadius: 14,
              background: 'var(--fill-normal)',
              marginBottom: 16,
            }}
          >
            <Icon
              name="link"
              size={16}
              color="var(--label-alternative)"
              style={{ flex: '0 0 auto' }}
            />
            <span
              style={{
                flex: 1,
                font: '500 13px/1.2 var(--font-ui)',
                color: 'var(--label-neutral)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {link}
            </span>
            <button
              className="bw-press"
              onClick={() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 1400);
              }}
              style={{
                border: 0,
                background: copied ? 'var(--coffee-bean)' : 'var(--coffee-cream)',
                color: copied ? '#fff' : 'var(--coffee-roast)',
                padding: '8px 12px',
                borderRadius: 9,
                font: 'var(--weight-bold) 12px var(--font-ui)',
                flex: '0 0 auto',
              }}
            >
              {copied ? '복사됨' : '복사'}
            </button>
          </div>
          <div style={{ display: 'flex', gap: 12, marginBottom: 8 }}>
            {[
              ['카카오톡', '#FEE500', 'var(--coffee-espresso)', 'message-circle'],
              ['링크 공유', 'var(--coffee-bean)', '#fff', 'share-2'],
              ['이미지 저장', 'var(--fill-strong)', 'var(--label-normal)', 'image'],
            ].map((b) => (
              <div key={b[0]} className="bw-press" style={{ flex: 1, textAlign: 'center' }}>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 16,
                    background: b[1],
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 7px',
                  }}
                >
                  <Icon name={b[3]} size={22} color={b[2]} />
                </div>
                <div style={{ font: '500 11px/1 var(--font-ui)', color: 'var(--label-neutral)' }}>
                  {b[0]}
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              font: '400 11px/1.5 var(--font-ui)',
              color: 'var(--label-assistive)',
              textAlign: 'center',
              padding: '8px 0 0',
            }}
          >
            앱이 없는 분도 웹뷰로 레시피를 열어볼 수 있어요.
          </div>
        </Sheet>
      </Screen>
    );
  }

  Object.assign(window, { RecipeDetail });
})();
