import { FaEnvelope, FaGithub, FaLinkedin, FaUserTie } from "react-icons/fa";
import { RiGlobalLine } from "react-icons/ri";
import Link from "next/link";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/moeidheidari", icon: FaGithub },
  { label: "LinkedIn", href: "https://linkedin.com/in/moeidheidari", icon: FaLinkedin },
  { label: "ADPList", href: "https://adplist.org/mentors/moeid-heidari", icon: FaUserTie },
  { label: "Email", href: "mailto:hello@moeidheidari.com", icon: FaEnvelope },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Writing", href: "/blog" },
  { label: "Publications", href: "/publications" },
  { label: "Mentorship", href: "/mentorship" },
  { label: "Open source", href: "/opensource" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-identity">
          <p className="footer-name">Moeid Heidari</p>
          <p className="footer-description">
            Senior Platform Engineer<br />
            Cloud-native infrastructure, open source, and thoughtful engineering.
          </p>
          <a className="footer-link" href="https://moeidheidari.com" target="_blank" rel="noreferrer">
            <RiGlobalLine aria-hidden="true" /> moeidheidari.com
          </a>
        </div>

        <nav aria-label="Connect">
          <p className="footer-heading">Connect</p>
          <div className="footer-links">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                className="footer-link"
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              >
                <link.icon aria-hidden="true" /> {link.label}
              </a>
            ))}
          </div>
        </nav>

        <nav aria-label="Footer navigation">
          <p className="footer-heading">Navigate</p>
          <div className="footer-links">
            {navLinks.map((link) => (
              <Link key={link.href} className="footer-link" href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Moeid Heidari. All rights reserved.
      </div>
    </footer>
  );
}
