import { LINKS } from '../data.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-id">
        <strong>Prajay Prakash</strong>
        <span>Operation Executive</span>
      </div>
      <ul className="footer-links" aria-label="Footer links">
        {LINKS.map(({ id, label, href, external }) => (
          <li key={id}>
            <a href={href} data-cursor="link" {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{label}</a>
          </li>
        ))}
      </ul>
      <p className="footer-copy">© {new Date().getFullYear()} Prajay Prakash</p>
    </footer>
  )
}
