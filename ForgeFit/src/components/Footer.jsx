import Brand from './Brand.jsx'

const footerLinks = [
  { label: 'Our story', href: '/#story' },
  { label: 'Training', href: '/#training' },
  { label: 'Membership', href: '/#membership' },
  { label: 'Explore the gym', href: '/gym' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Brand />
          <p>Show up as you are.<br />Leave a little stronger.</p>
        </div>
        <div className="footer-nav-block">
          <span className="footer-label">FIND YOUR WAY</span>
          <nav aria-label="Footer navigation">
            {footerLinks.map((link) => <a key={link.label} href={link.href}>{link.label}<span aria-hidden="true">↗</span></a>)}
          </nav>
        </div>
        <div className="footer-visit-block">
          <span className="footer-label">COME THROUGH</span>
          <p>Good people. Good work.<br />Your next rep starts here.</p>
          <a className="footer-cta" href="/gym">Take a look around <span>↗</span></a>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} ForgeFit. Built one rep at a time.</span><a href="/#home">Back to top <b>↑</b></a></div>
    </footer>
  )
}
