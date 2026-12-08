export default function HomePage() {
  return (
    <main className="nb-page">
      <section className="nb-panel nb-panel--hero" aria-label="Next.js migration foundation check">
        <div className="nb-panel-body">
          <div className="nb-panel-inner">
            <div className="nb-card" style={{ maxWidth: '640px', padding: '28px 30px' }}>
              <span className="nb-eyebrow">Phase 2A / Next.js + TypeScript</span>
              <h1 className="nb-section-title" style={{ marginTop: '8px' }}>
                Foundation <span>Ready.</span>
              </h1>
              <p className="nb-hero-desc" style={{ marginTop: '14px', marginBottom: 0 }}>
                Next.js 16 App Router, React 19, TypeScript, and the preserved Neo-Brutalist global stylesheet are initialized while all original CRA modules remain intact for staged component migration.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
