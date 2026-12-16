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
    <p className="text-sm leading-6 text-muted tabular-nums sm:text-right">
      <YearMonth value={start} />
      {" – "}
      {end ? (
        <YearMonth value={end} />
      ) : (
        <span className="font-semibold text-accent">Present</span>
      )}
    </p>
  );
}

const ROW =
  "relative pl-8 sm:grid sm:grid-cols-[9.5rem_1fr] sm:gap-x-16 sm:pl-0";
const RAIL = "absolute -bottom-3 left-[5px] w-0.5 sm:left-[11.5rem]";

/** What the line below a role leads to. */
type Connector = "promotion" | "job" | "none";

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

  let dot = "border-muted bg-background";
  if (isCurrent) dot = "border-accent bg-accent";
  else if (isGrouped) dot = "border-accent bg-background";

  return (
    <div
      className={`${ROW} ${{ promotion: "pb-10", job: "pb-14", none: "" }[connector]}`}
    >
      {connector !== "none" && (
        <span
          aria-hidden
          className={`${RAIL} top-3 ${connector === "promotion" ? "bg-accent" : "bg-rail"}`}
        />
      )}
      <span
        aria-hidden
        className={`absolute top-1.5 left-0 size-3 rounded-full border-2 sm:left-[calc(11.5rem-5px)] ${dot}`}
      />

      <DateRange start={role.start} end={role.end} />

      <div className="mt-1 sm:mt-0">
        <Heading className="font-display text-xl leading-6 font-semibold">
          {role.title}
        </Heading>
        {!isGrouped && (
          <p className="mt-1">
            {job.company} <span className="text-muted">({job.location})</span>
          </p>
        )}
        {role.highlights && (
          <ul className="mt-4 list-disc space-y-2 pl-4 leading-relaxed marker:text-muted">
            {role.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}
        {role.tech && (
          <p className="mt-4 text-sm leading-relaxed text-muted">
            <span className="sr-only">Tech used: </span>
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
      <div className={`${ROW} pb-6`}>
        {!isFirst && <span aria-hidden className={`${RAIL} top-0 bg-rail`} />}
        <h3 className="font-display text-2xl leading-7 font-bold sm:col-start-2">
          {job.company}{" "}
          <span className="font-sans text-base font-normal text-muted">
            ({job.location})
          </span>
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
    <main className="relative px-6">
      <ThemeToggle />
      <header className="flex min-h-[78svh] flex-col items-center justify-center py-20 text-center">
        <h1 className="font-display text-[clamp(3.25rem,13vw,9rem)] leading-[0.9] font-bold tracking-[-0.04em] text-balance">
          Aaron Dunphy
        </h1>
        <p className="mt-6 text-lg text-balance text-muted sm:mt-8 sm:text-2xl">
          Software Engineer based in Essex
        </p>
        <nav aria-label="Social profiles" className="mt-6 sm:mt-8">
          <ul className="flex flex-wrap justify-center gap-x-5 sm:gap-x-8">
            {SOCIALS.map(({ name, href }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-block rounded-sm py-2 font-medium underline decoration-muted decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <section
        aria-labelledby="work-history"
        className="mx-auto max-w-3xl pb-28"
      >
        <h2
          id="work-history"
          className="mb-10 font-display text-3xl font-bold tracking-tight sm:mb-14 sm:pl-[13.5rem]"
        >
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
