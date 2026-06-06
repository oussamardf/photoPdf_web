const links = [
  { label: 'Privacy Policy', href: '#privacy' },
  { label: 'Support', href: '#support' },
  { label: 'Contact', href: '#contact' },
]

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">ProScan</span>
          <p className="footer__tagline">Photo PDF Editor</p>
        </div>
        <nav className="footer__nav" aria-label="Footer">
          <ul className="footer__links">
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="footer__copy">
          &copy; {year} ProScan. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
