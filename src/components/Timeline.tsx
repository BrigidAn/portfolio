import styles from "./Timeline.module.css";
import { experience } from "../data/experience";

function Timeline() {
  return (
    <ol className={styles.timeline}>
      {experience.map((item) => (
        <li key={item.title} className={styles.item}>
          <span className={styles.period}>{item.period}</span>
          <h4 className={styles.title}>{item.title}</h4>
          <p className={styles.org}>{item.org}</p>
          <p className={styles.description}>{item.description}</p>
        </li>
      ))}
    </ol>
  );
}

export default Timeline;