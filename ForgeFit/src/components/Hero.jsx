export default function Hero() {
  return (
    <main id="home">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-line" /> Built for the ones who show up</div>
          <h1 id="hero-title">Strength<br />is <span>forged.</span></h1>
          <p className="hero-copy">A little grit. A lot of heart. Find your edge in a space built to help you become your strongest self.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#membership">Find your strength <span aria-hidden="true">↗</span></a>
            <a className="button-secondary" href="/gym"><span className="play-icon" aria-hidden="true">▶</span> Explore the gym</a>
          </div>
          <div className="hero-proof"><div className="proof-avatars" aria-hidden="true"><span>J</span><span>M</span><span>A</span></div><div><strong>Good people. Great energy.</strong><small>Your next chapter starts here.</small></div></div>
        </div>
        <div className="hero-side-note"><span>01 / 03</span><i /><span>MAKE IT COUNT</span></div>
        <a className="scroll-cue" href="#training"><span className="scroll-mark" /> Scroll to explore</a>
      </section>
      <section className="below-fold" id="training"><span className="below-kicker">01 — YOUR SPACE TO GROW</span><h2>Show up. Get stronger. <em>Repeat.</em></h2><a id="story" href="#membership">Meet your new favorite place <span>↗</span></a><span id="membership" className="anchor-target" /></section>
    </main>
  )
}
