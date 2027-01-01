import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AppArrow } from "@/components/app-icons";
import { AppScreenshot } from "@/components/app-screenshot";
import { AppScreenshotGallery } from "@/components/app-screenshot-gallery";
import { AppMotion } from "@/components/app-motion";
import { AppOverview } from "@/components/app-overview";
import { APP_PRODUCTS } from "@/lib/app-products";
import { paperAndGrainJsonLd } from "@/lib/json-ld";
import shared from "@/app/app-pages.module.css";
import styles from "@/app/paper-and-grain.module.css";

const app = APP_PRODUCTS.paperAndGrain;

export const metadata: Metadata = {
  title: "Paper & Grain — A calm origami game for iPhone & iPad",
  description: app.description,
  alternates: { canonical: "/paper-and-grain" },
  openGraph: {
    title: "Paper & Grain — Fold paper at your own pace",
    description: app.description,
    url: "/paper-and-grain",
    type: "website",
    images: [
      {
        url: app.duoScreenshots[0].src,
        width: app.duoScreenshots[0].width,
        height: app.duoScreenshots[0].height,
        alt: app.duoScreenshots[0].alt,
      },
    ],
  },
};

function DownloadLink() {
  return (
    <a
      className={styles.download}
      href={app.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      View in App Store <AppArrow />
    </a>
  );
}

export default function PaperAndGrainPage() {
  return (
    <div
      className={`${shared.page} ${styles.page}`}
      data-app-page="paper-and-grain"
    >
      <AppMotion app="paper-and-grain" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            ...paperAndGrainJsonLd,
          }).replace(/</g, "\\u003c"),
        }}
      />
      <a className={styles.skipLink} href="#main-content">
        Skip to content
      </a>
      <div className={styles.header} role="banner">
        <Link href="/paper-and-grain" className={styles.brand}>
          <Image src={app.icon} width={36} height={36} alt="" />
          Paper &amp; Grain
        </Link>
        <nav
          className={styles.navigation}
          aria-label="Paper & Grain navigation"
        >
          <a href="#workshop">The workshop</a>
          <a href="#starting-points">Starting points</a>
          <Link href="/paper-and-grain/support">Help</Link>
        </nav>
        <Link href="/" className={styles.maker}>
          Jeremy Collins <AppArrow />
        </Link>
      </div>
      <main id="main-content">
        <section className={styles.hero} aria-labelledby="paper-title">
          <div className={styles.heroCopy}>
            <h1 id="paper-title">Fold paper at your own pace</h1>
            <p className={styles.lead}>
              A calm origami game on a warm wooden table.
            </p>
            <p className={styles.duoNote}>
              On iPhone Duo, close the phone to fold along the hinge.
            </p>
            <div className={styles.heroActions}>
              <DownloadLink />
              <p className={styles.requirements}>
                iOS &amp; iPadOS {app.minimumOS} or later.
                <br />
                Duo folding requires iOS 27.1 or later.
              </p>
            </div>
          </div>
          <div
            className={styles.heroArt}
            data-duo-hero
            data-app-motion="paper-settle"
            data-motion-replay
          >
            <AppScreenshot
              shot={app.duoScreenshots[0]}
              priority
              sizes="(max-width:760px) calc(100vw - 48px), (max-width:1100px) 85vw, 920px"
            />
          </div>
          <div className={styles.heroDetails}>
            <p className={styles.intro}>
              Drag a corner or an edge across the sheet, and the crease forms
              where the paper bends. Flaps stay where you leave them, so what
              you make can stand up off the table. There’s no timer, no score,
              and nothing to lose.
            </p>
            <p className={styles.note}>
              Free, with no ads and no account. An optional Tip Jar supports
              the app and doesn’t unlock anything.
            </p>
          </div>
        </section>

        <section
          id="workshop"
          className={styles.workshop}
          aria-labelledby="workshop-title"
        >
          <div className={styles.sectionHeading}>
            <h2 id="workshop-title">A sheet of paper. Three ways to play.</h2>
            <p>
              Warm light, washi paper colors, and a quiet room sound you can
              switch off. Pinch or drag the wood to move and zoom.
            </p>
          </div>
          <div className={styles.workbench}>
            <ul
              className={styles.process}
              data-app-motion="paper-tools"
              data-motion-replay
            >
              <li>
                <h3>Fold</h3>
                <p>
                  Drag a corner or an edge to where it should land. Pull a flap
                  back toward its crease and it rests at any angle. On iPhone
                  Duo, close the phone to fold along the hinge.
                </p>
              </li>
              <li>
                <h3>Cut</h3>
                <p>
                  Fold the sheet as many times as you like, snip a shape with
                  the scissors, then tap Open to see the pattern you made.
                </p>
              </li>
              <li>
                <h3>Keep</h3>
                <p>
                  Sign a finished piece with a pencil line, keep it on your
                  wall, or share it. Big Undo and Redo buttons let you try
                  another idea.
                </p>
              </li>
            </ul>
            <section
              id="overview"
              className={styles.overview}
              aria-labelledby="overview-title"
            >
              <h3 id="overview-title">See the paper come to life</h3>
              <AppOverview app="paper-and-grain" />
            </section>
          </div>
        </section>

        <section
          id="starting-points"
          className={styles.lessons}
          aria-labelledby="starting-points-title"
        >
          <div className={styles.lessonHeading}>
            <h2 id="starting-points-title">Start from a finished piece</h2>
            <dl className={styles.facts}>
              <div>
                <dt>Six starting points</dt>
                <dd>From a crane to paper dolls</dd>
              </div>
              <div>
                <dt>Play</dt>
                <dd>Watch it being made</dd>
              </div>
              <div>
                <dt>No timer</dt>
                <dd>Work at your pace</dd>
              </div>
            </dl>
          </div>
          <div className={styles.lessonLedger}>
            <article className={styles.lessonEntry}>
              <AppScreenshot shot={app.screenshots[3]} />
              <div className={styles.lessonNotes}>
                <p>
                  Open a crane, a card box, a dart plane, a cup, a snowflake, or
                  paper dolls. Tap Play to watch it being made, or step through
                  it fold by fold.
                </p>
                <p>
                  Fold it yourself at any step and it becomes your own copy to
                  keep.
                </p>
              </div>
            </article>
            <article className={styles.lessonEntry}>
              <AppScreenshot shot={app.screenshots[4]} />
              <div className={styles.lessonNotes}>
                <h3>See how it was made</h3>
                <p>
                  Pull the little box open by hand, or tap Open to lay it flat
                  and see how one square became a box. If something seems
                  tricky, gentle help appears with a hint or a short
                  demonstration.
                </p>
                <Link
                  className={styles.textLink}
                  href="/paper-and-grain/support"
                >
                  Gesture help and getting started <AppArrow />
                </Link>
              </div>
            </article>
          </div>
        </section>

        <section className={styles.freeFold} aria-labelledby="free-fold-title">
          <div className={styles.freeFoldInner}>
            <h2 id="free-fold-title">Or start with a blank sheet</h2>
            <div>
              <p>
                Open the app and start folding straight away. Fold, snip with
                the scissors, then tap Open to see what you made.
              </p>
              <p>
                A sheet takes many folds, and holding Undo shows every step.
                Spend a few quiet minutes folding, or see how far one sheet can
                go.
              </p>
            </div>
          </div>
        </section>

        <section
          id="screenshots"
          className={styles.screenshots}
          aria-labelledby="screenshots-title"
        >
          <div className={styles.sectionHeading}>
            <h2 id="screenshots-title">Inside the paper workshop</h2>
            <p>See the table, Starting points, and the scissors.</p>
          </div>
          <div className={shared.duoGalleryBlock}>
            <h3 className={shared.galleryDeviceHeading}>iPhone Duo</h3>
            <AppScreenshotGallery
              shots={app.duoScreenshots}
              appName="Paper & Grain"
              variant="duo"
              label="Paper & Grain iPhone Duo screenshots"
            />
          </div>
          <h3 className={shared.galleryDeviceHeading}>iPhone</h3>
          <AppScreenshotGallery
            shots={app.screenshots}
            appName="Paper & Grain"
            label="Paper & Grain iPhone screenshots"
          />
        </section>

        <section
          className={styles.downloadSection}
          aria-labelledby="download-title"
        >
          <div className={styles.downloadInner}>
            <div>
              <div className={styles.downloadTitle}>
                <Image src={app.icon} width={60} height={60} alt="" />
                <h2 id="download-title">
                  Paper &amp; Grain
                  <br />
                  for iPhone and iPad
                </h2>
              </div>
              <p>
                Every Starting point is included.
                <br />
                Pick a sheet and see what you can make.
              </p>
            </div>
            <div className={styles.downloadActions}>
              <DownloadLink />
              <p>Free · iOS &amp; iPadOS {app.minimumOS} or later</p>
            </div>
          </div>
          <p className={styles.compatibility}>
            Touch controls work without a folding device. Optional folding along
            the device seam on a supported iPhone Duo requires iOS 27.1 or
            later.
          </p>
        </section>
      </main>
      <footer className={styles.footer}>
        <Link href="/">Made by Jeremy Collins</Link>
        <nav aria-label="Other apps">
          <Link href="/codable">Codable</Link>
          <Link href="/taktung">Taktung</Link>
          <Link href="/tabforge">TabForge</Link>
          <Link href="/flight-sim">1942 flight sim</Link>
        </nav>
        <div>
          <Link href="/paper-and-grain/support">Support</Link>
          <Link href="/paper-and-grain/privacy">Privacy</Link>
        </div>
      </footer>
    </div>
  );
}
