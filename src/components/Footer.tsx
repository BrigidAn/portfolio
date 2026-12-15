import styles from "./Footer.module.css";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/BrigidAn" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/brigid-anyawu-1a0815240/" },
  { label: "Email", href: "mailto:ochimerema@gmail.com" },
];

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p>© {new Date().getFullYear()} Brigid A.</p>
        <ul className={styles.links}>
          {socialLinks.map((link) => {
            const isExternal = link.href.startsWith("http");
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;