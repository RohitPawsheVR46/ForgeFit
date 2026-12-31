export default function StorySection() {
  return (
    <section className="story-section" id="story" aria-labelledby="story-title">
      <div className="story-photo">
        <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85" alt="Warm light across the ForgeFit training floor" loading="lazy" />
        <span className="story-photo-note">GOOD THINGS ARE BUILT HERE</span>
      </div>
      <div className="story-copy">
        <span className="section-kicker"><i /> OUR STORY</span>
        <h2 id="story-title">More than<br />a place to <em>lift.</em></h2>
        <p>ForgeFit started with a simple idea: getting stronger is better when you do it together. So we built a gym for real people, honest effort, and the small wins that add up.</p>
        <p>No egos. No shortcuts. Just a welcoming space, coaches who care, and a community that shows up for each other.</p>
        <div className="story-stats"><div><strong>01</strong><span>ONE GOOD REP<br />AT A TIME</span></div><div><strong>∞</strong><span>ROOM TO<br />GROW TOGETHER</span></div></div>
        <a className="story-link" href="#training">See how we train <span>↗</span></a>
      </div>
    </section>
  )
}
