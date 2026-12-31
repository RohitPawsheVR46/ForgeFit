const plans = [
  { name: 'Open Gym', price: '39', detail: 'For your own kind of routine.', features: ['Anytime gym floor access', 'Free weights & machines', 'Locker room access'] },
  { name: 'Forge', price: '69', detail: 'A little more support, built in.', features: ['Everything in Open Gym', 'Four group classes monthly', 'Monthly progress check-in'], featured: true },
  { name: 'All Access', price: '99', detail: 'Make the most of every visit.', features: ['Everything in Forge', 'Unlimited group classes', 'Recovery room access'] },
]

export default function MembershipSection() {
  return (
    <section className="membership-section" id="membership" aria-labelledby="membership-title">
      <div className="membership-heading">
        <span className="section-kicker"><i /> MEMBERSHIP</span>
        <h2 id="membership-title">Your work.<br /><em>Your terms.</em></h2>
        <p>Pick a plan that fits your life right now. You can always make it your own as you go.</p>
        <span className="sample-price-note">Sample pricing shown — final rates may vary.</span>
      </div>
      <div className="plan-grid">
        {plans.map((plan) => (
          <article className={`plan-card ${plan.featured ? 'plan-featured' : ''}`} key={plan.name}>
            {plan.featured && <span className="plan-badge">MOST POPULAR</span>}
            <span className="plan-name">{plan.name}</span>
            <p className="plan-detail">{plan.detail}</p>
            <div className="plan-price"><span>$</span>{plan.price}<small>/ month</small></div>
            <a href="/gym" className={plan.featured ? 'plan-button plan-button-filled' : 'plan-button'}>Choose {plan.name} <b>↗</b></a>
            <ul>{plan.features.map((feature) => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
          </article>
        ))}
      </div>
      <article className="personal-training">
        <div className="trainer-image"><img src="https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=1000&q=85" alt="Personal trainer coaching a gym member" loading="lazy" /><span>ONE-ON-ONE COACHING</span></div>
        <div className="trainer-copy"><span className="section-kicker"><i /> PERSONAL TRAINING</span><h3>Make a plan.<br /><em>Make it yours.</em></h3><p>Work one-on-one with a coach who listens, meets you where you are, and helps you build a routine that fits your goals and your life.</p><div className="trainer-details"><span>From <strong>$45</strong> / session</span><span>Flexible session times</span></div><a className="trainer-button" href="mailto:hello@forgefit.example?subject=Personal%20training%20enquiry">Ask about a trainer <b>↗</b></a></div>
      </article>
    </section>
  )
}
