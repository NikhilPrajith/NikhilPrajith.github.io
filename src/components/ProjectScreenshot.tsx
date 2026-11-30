import styles from "./ProjectScreenshot.module.css";

export type ProjectScreenshotKind = "board" | "book" | "field";
export type ProjectScreenshotVariant = "standard" | "featured";

type ProjectScreenshotProps = {
  kind: ProjectScreenshotKind;
  title: string;
  url: string;
  variant?: ProjectScreenshotVariant;
};

const screenshots: Record<ProjectScreenshotKind, string> = {
  board: "projects/openboard.jpg",
  book: "projects/collabbook.jpg",
  field: "projects/fieldfrenzy.jpg",
};

export default function ProjectScreenshot({
  kind,
  title,
  url,
  variant = "standard",
}: ProjectScreenshotProps) {
  return (
    <div className={styles.art} data-kind={kind} data-variant={variant}>
      <div className={styles.window}>
        <div className={styles.chrome} aria-hidden="true">
          <div className={styles.controls}>
            <span />
            <span />
            <span />
          </div>
          <div className={styles.address}>{url}</div>
          <span className={styles.chromeMark} />
        </div>
        <div className={styles.viewport}>
          <img
            className={styles.image}
            src={screenshots[kind]}
            alt={`${title} ${kind === "field" ? "game" : "website"} screenshot`}
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
