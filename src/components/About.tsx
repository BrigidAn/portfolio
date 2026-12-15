import styles from "./About.module.css";
import { skillGroups } from "../data/skills";
import Timeline from "./Timeline";

function About() {
  return (
    <section id="about" className={styles.about}>
      <h2>About</h2>

      <div className={styles.layout}>
        <div className={styles.bio}>
          <p>
            I'm a junior software developer at Devscience in Johannesburg,
            working on a services marketplace (a mobile app plus an admin/CRM
            platform) covering bookings, service requests, payments, real-time
            chat and live tracking. Before that, I completed a 12-month
            full-stack learnership at Singular Systems, building features with
            C#/.NET and React.{" "}
          </p>
          <p>
            I like working closely with designers and project managers. On an HR
            system, I built a salary benchmarking feature to match the Figma
            designs, and a tax upload tool that let finance staff update tax
            rules themselves. When the PM changed the requirements mid-build
            (benchmarking by position instead of job grade), I adapted the
            feature, kept the PM updated throughout, and still delivered on
            time.
          </p>
        </div>

        <div className={styles.skills}>
          {skillGroups.map((group) => (
            <div key={group.category} className={styles.group}>
              <h3>{group.category}</h3>
              <ul className={styles.list}>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <h3 className={styles.subheading}>Experience</h3>
      <Timeline />
    </section>
  );
}

export default About;
