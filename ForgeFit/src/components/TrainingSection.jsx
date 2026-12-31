const programs = [
  { number: '01', title: 'Strength', text: 'Build real, useful strength with thoughtful coaching and a plan that meets you where you are.', image: 'photo-1583454110551-21f2fa2afe61', tag: 'LIFT WITH INTENTION' },
  { number: '02', title: 'Conditioning', text: 'Move with purpose, build your engine, and leave each session feeling more capable.', image: 'photo-1579758629938-03607ccdbaba', tag: 'FIND YOUR PACE' },
  { number: '03', title: 'Small group', text: 'Good coaching and better company. Train alongside people who keep you coming back.', image: 'photo-1517836357463-d25dfeac3438', tag: 'STRONGER TOGETHER' },
]

export default function TrainingSection() {
  return (
    <section className="training-section" id="training" aria-labelledby="training-title">
      <div className="training-heading">
        <div><span className="section-kicker"><i /> FIND YOUR WAY IN</span><h2 id="training-title">Training that<br /><em>moves you.</em></h2></div>
        <p>Whatever strong looks like for you, there’s a way to get there. Start with what feels right and build from the ground up.</p>
      </div>
      <div className="program-grid">
        {programs.map((program) => (
          <article className="program-card" key={program.number}>
            <div className="program-image"><img src={`https://images.unsplash.com/${program.image}?auto=format&fit=crop&w=900&q=85`} alt="" loading="lazy" /><span>{program.number}</span></div>
            <div className="program-info"><span>{program.tag}</span><h3>{program.title}</h3><p>{program.text}</p><a href="/gym" aria-label={`Explore the gym and see ${program.title} training`}>Explore the space <b>↗</b></a></div>
          </article>
        ))}
      </div>
      <div className="training-cta" id="membership"><span>YOUR FIRST REP STARTS HERE</span><a href="/gym">Come see what we’re about <b>↗</b></a></div>
    </section>
  )
}
