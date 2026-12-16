import styles from "./Hero.module.css";
import cv from "../assets/cv.pdf";

function Hero() {
  return (
    <section className={styles.hero} id="top">
      <p className={styles.badge}>
        <span className={styles.dot} aria-hidden="true" />
        Open to opportunities
      </p>
      <h1 className={styles.name}>Hi, I'm Brigid</h1>
      <p className={styles.description}>
        Full-stack developer building web and mobile apps with React, React
        Native, Laravel and .NET, based in Johannesburg.
      </p>
      <div className={styles.actions}>
        <a className="button" href="#projects">
          View projects
        </a>
        <a
          className="button button-secondary"
          href={cv}
          download="Brigid-A-CV.pdf"
        >
          Download CV
        </a>
      </div>
    </section>
  );
}

export default Hero;
