import styles from "./page.module.css";
import { ThemeToggle } from "./theme-toggle";
import { workHistory, type Job, type Role } from "./work-history";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const SOCIALS = [
  { name: "Twitter", href: "https://twitter.com/aarondunphy" },
  { name: "GitHub", href: "https://github.com/aarondunphy" },
  { name: "LinkedIn", href: "https://linkedin.com/in/aarondunphy" },
  { name: "Instagram", href: "https://instagram.com/aarondunphy" },
];

function YearMonth({ value }: { value: string }) {
  const [year, month] = value.split("-");
  return (
    <time dateTime={value}>
      {MONTHS[Number(month) - 1]} {year}
    </time>
  );
}

function DateRange({ start, end }: { start: string; end?: string }) {
  return (
    <p className={styles.dates}>
      <YearMonth value={start} />
      {" – "}
      {end ? (
        <YearMonth value={end} />
      ) : (
        <span className={styles.present}>Present</span>
      )}
    </p>
  );
}

/** What the line below a role leads to. */
type Connector = "promotion" | "job" | "none";

const SPACING: Record<Connector, string> = {
  promotion: styles.beforePromotion,
  job: styles.beforeJob,
  none: "",
};

function RoleEntry({
  role,
  job,
  connector,
}: {
  role: Role;
  job: Job;
  connector: Connector;
}) {
  const isGrouped = job.roles.length > 1;
  const isCurrent = !role.end;
  const Heading = isGrouped ? "h4" : "h3";

  let dotVariant = "";
  if (isCurrent) dotVariant = styles.currentDot;
  else if (isGrouped) dotVariant = styles.groupedDot;

  return (
    <div className={`${styles.row} ${SPACING[connector]}`}>
      {connector !== "none" && <span aria-hidden className={styles.rail} />}
      <span aria-hidden className={`${styles.dot} ${dotVariant}`} />

      <DateRange start={role.start} end={role.end} />

      <div className={styles.details}>
        <Heading className={styles.role}>{role.title}</Heading>
        {!isGrouped && (
          <p className={styles.employer}>
            {job.company}{" "}
            <span className={styles.location}>({job.location})</span>
          </p>
        )}
        {role.highlights && (
          <ul className={styles.highlights}>
            {role.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}
        {role.tech && (
          <p className={styles.tech}>
            <span className={styles.visuallyHidden}>Tech used: </span>
            {role.tech.join(", ")}
          </p>
        )}
      </div>
    </div>
  );
}

function JobEntry({
  job,
  isFirst,
  isLast,
}: {
  job: Job;
  isFirst: boolean;
  isLast: boolean;
}) {
  const afterJob: Connector = isLast ? "none" : "job";

  if (job.roles.length === 1) {
    return (
      <li>
        <RoleEntry role={job.roles[0]} job={job} connector={afterJob} />
      </li>
    );
  }

  return (
    <li>
      <div className={`${styles.row} ${styles.companyRow}`}>
        {!isFirst && <span aria-hidden className={styles.rail} />}
        <h3 className={styles.company}>
          {job.company}{" "}
          <span className={styles.companyLocation}>({job.location})</span>
        </h3>
      </div>
      <ol>
        {job.roles.map((role, index) => (
          <li key={role.start}>
            <RoleEntry
              role={role}
              job={job}
              connector={index < job.roles.length - 1 ? "promotion" : afterJob}
            />
          </li>
        ))}
      </ol>
    </li>
  );
}

export default function Home() {
  return (
    <main className={styles.page}>
      <ThemeToggle />
      <header className={styles.intro}>
        <h1 className={styles.name}>Aaron Dunphy</h1>
        <p className={styles.tagline}>Software Engineer based in Essex</p>
        <nav aria-label="Social profiles">
          <ul className={styles.socials}>
            {SOCIALS.map(({ name, href }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className={styles.socialLink}
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <section aria-labelledby="work-history" className={styles.history}>
        <h2 id="work-history" className={styles.historyHeading}>
          Work history
        </h2>
        <ol>
          {workHistory.map((job, index) => (
            <JobEntry
              key={`${job.company}-${job.roles[0].start}`}
              job={job}
              isFirst={index === 0}
              isLast={index === workHistory.length - 1}
            />
          ))}
        </ol>
      </section>
    </main>
  );
}
