import Image from "next/image";
import Link from "next/link";
import { APP_PRODUCTS } from "@/lib/app-products";
import { PAIRS } from "@/lib/flight-sim-story";
import { AppArrow } from "@/components/app-icons";
import { HomeLandscape } from "@/components/home-landscape";
import { AppOverview } from "@/components/app-overview";
import styles from "@/app/home.module.css";

const projects = [
  {
    app: APP_PRODUCTS.tabforge,
    kind: "tabforge",
    category: "Code keyboard",
    title: "A code keyboard for iPhone and iPad",
    description:
      "Braces, brackets, Tab, and terminal controls beside the letter keys. Keep writing in the app you’re already using, without Full Access.",
    features: ["Indentation & snippets", "Code & terminal layouts"],
  },
  {
    app: APP_PRODUCTS.paperAndGrain,
    kind: "paper",
    category: "Paper folding",
    title: "Drag a corner. Make a fold.",
    description:
      "A calm origami game on a warm wooden table. Fold, snip, and open the paper, start from six finished pieces, or close your iPhone Duo to fold along the hinge.",
    features: ["Six Starting points", "Big Undo & Redo"],
  },
  {
    app: APP_PRODUCTS.codable,
    kind: "codable",
    category: "Safari tools",
    title: "Inspect the web in Safari",
    description:
      "Explore the live page’s DOM and styles, run JavaScript, and follow network requests. Web developer tools for your iPhone and iPad.",
    features: ["Elements, console & network", "Responsive viewport testing"],
  },
  {
    app: APP_PRODUCTS.taktung,
    kind: "taktung",
    category: "Vercel deployments",
    title: "Inspect your Vercel deployments",
    description:
      "See what’s live, read build logs, and compare real page captures. Save deployment evidence in a local Field Log.",
    features: ["Production checks & comparisons", "Home Screen status widgets"],
  },
] as const;

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className={styles.projects}
      aria-labelledby="apps-title"
    >
      <HomeLandscape placement="middle" />
      <div className={styles.sectionHeading}>
        <div>
          <h2 id="apps-title">Side projects</h2>
        </div>
      </div>
      <nav className={styles.appIndex} aria-label="Jump to an app">
        {projects.map(({ app, kind, category }) => (
          <a key={kind} href={`#app-${kind}`}>
            <span>{app.name}</span>
            <span>{category}</span>
            <AppArrow direction="right" />
          </a>
        ))}
      </nav>
      <div className={styles.projectList}>
        {projects.map(({ app, kind, title, description, features }) => (
          <article
            id={`app-${kind}`}
            key={app.name}
            className={`${styles.project} ${styles[kind]}`}
            data-home-project
          >
            <div className={styles.projectCopy}>
              <div className={styles.appBrand}>
                <Image src={app.icon} width={50} height={50} alt="" />
                <h3>
                  <Link href={app.detailHref}>{app.name}</Link>
                </h3>
              </div>
              <h4>{title}</h4>
              <p className={styles.projectDescription}>{description}</p>
              {"duoScreenshots" in app && (
                <p className={styles.duoNote}>Best on iPhone Duo.</p>
              )}
              <ul className={styles.features}>
                {features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <p className={styles.freeNote}>
                {kind === "paper" ? (
                  <>
                    Free, with no ads and no account. An optional Tip Jar
                    supports the app and doesn’t unlock anything.
                  </>
                ) : kind === "codable" || kind === "tabforge" ? (
                  <>
                    Free to use. Optional tips support the app. No ads,
                    tracking, or subscriptions.
                  </>
                ) : (
                  <>
                    Free to use. No ads, tracking, subscriptions, or in-app
                    purchases.
                  </>
                )}
              </p>
              <div className={styles.projectActions}>
                <Link
                  href={app.detailHref}
                  className={styles.readMore}
                  aria-label={"Read more about " + app.name}
                >
                  Read more <AppArrow direction="right" />
                </Link>
                <a href={app.href} target="_blank" rel="noopener noreferrer">
                  View in App Store <AppArrow />
                </a>
              </div>
            </div>
            <div className={styles.projectArt}>
              <div
                className={styles.projectLight}
                data-home-light
                aria-hidden="true"
              />
              <div className={styles.projectVisual} data-home-artwork>
                <AppOverview
                  app={kind === "paper" ? "paper-and-grain" : kind}
                  square
                  preview
                />
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className={styles.inProgress}>
        <Image
          src={PAIRS.dover.source.src}
          width={PAIRS.dover.source.width}
          height={PAIRS.dover.source.height}
          sizes="(max-width: 760px) 50vw, 360px"
          alt="Dover harbour on a 1940s Ordnance Survey map"
        />
        <Image
          src={PAIRS.dover.game.src}
          width={PAIRS.dover.game.width}
          height={PAIRS.dover.game.height}
          sizes="(max-width: 760px) 50vw, 360px"
          alt="The same harbour in the flight sim"
        />
        <div>
          <h3>In progress: a 1942 flight sim</h3>
          <p>
            A Spitfire over southern England, built from the maps of the time.
          </p>
          <Link href="/flight-sim">
            See how it’s being built <AppArrow direction="right" />
          </Link>
        </div>
      </div>
    </section>
  );
}
