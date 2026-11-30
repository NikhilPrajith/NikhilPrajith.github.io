import styles from "./ExperienceTimeline.module.css";

type TimelineItem = {
  date: string;
  organization: string;
  role: string;
  details: string[];
  current?: boolean;
  education?: boolean;
  honors?: boolean;
};

const timeline: TimelineItem[] = [
  {
    date: "July 2024 — Present",
    organization: "Snap Inc.",
    role: "Software Engineer · Sharing Team · iOS",
    details: [
      "Introduced automatic copy-link sharing for Memories, profiles, and groups in Snapchat iOS, lifting new-user app opens by 2.85%.",
      "Extended media processing for camera-roll Memories, cutting share-link creation failures by 26%.",
      "Updated the SendTo interface and added long-press actions, helping lift two-way communication with friends by 0.42%.",
    ],
    current: true,
  },
  {
    date: "May — August 2023",
    organization: "Snap Inc.",
    role: "Software Engineer Intern · iOS",
    details: [
      "Built an iOS disk-caching performer with live metrics and configurable rules by file type, increasing available space by 14% on average.",
      "Validated the improvement with A/B testing and data analysis before a full Snapchat rollout.",
      "Created file-based upload and encryption APIs so large media could be sent without loading entire files into memory.",
    ],
  },
  {
    date: "August 2020 — May 2024",
    organization: "The City College of New York",
    role: "B.S. in Computer Science",
    details: [],
    education: true,
    honors: true,
  },
  {
    date: "September 2016 — May 2020",
    organization: "Brooklyn Technical High School",
    role: "High school diploma",
    details: [],
    education: true,
  },
];

function EducationIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d="m2.5 9 9.5-4 9.5 4-9.5 4-9.5-4Zm3.5 2.1V16c3.8 3.4 8.2 3.4 12 0v-4.9M21.5 9v6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WorkIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d="M3.5 8.5h17v10h-17v-10Zm5-3h7a1 1 0 0 1 1 1v2h-9v-2a1 1 0 0 1 1-1ZM3.5 12l8.5 2.5 8.5-2.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ExperienceTimeline() {
  return (
    <section className={styles.timeline} aria-labelledby="experience-title">
      <div className={styles.heading}>
        <p className={styles.kicker}>A FEW CHAPTERS</p>
        <h2 id="experience-title">Experience &amp; education</h2>
      </div>
      <ol className={styles.list}>
        {timeline.map((item) => (
          <li className={styles.item} key={`${item.organization}-${item.date}`}>
            <span
              className={`${styles.marker} ${item.current ? styles.current : ""}`}
              aria-hidden="true"
            />
            <div className={styles.content}>
              <div className={styles.meta}>
                <time>{item.date}</time>
                {item.current && <span className={styles.badge}>CURRENT</span>}
              </div>
              <h3 className={styles.organization}>
                {item.education ? <EducationIcon /> : <WorkIcon />}
                {item.organization}
              </h3>
              <p className={styles.role}>{item.role}</p>
              {item.details.length > 0 && (
                <ul className={styles.details}>
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              )}
              {item.honors && (
                <div className={styles.accolades}>
                  <span className={styles.honor}>✳ Summa Cum Laude</span>
                  <a
                    className={styles.fellowship}
                    href="https://www.ccny.cuny.edu/sjaylevy"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Learn about the S Jay Levy Fellowship at City College"
                  >
                    S Jay Levy Fellow <span aria-hidden="true">↗</span>
                  </a>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
