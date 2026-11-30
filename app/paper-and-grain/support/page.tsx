import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AppArrow } from "@/components/app-icons";
import { APP_PRODUCTS } from "@/lib/app-products";
import shared from "@/app/app-pages.module.css";
import styles from "@/app/paper-and-grain.module.css";

const app = APP_PRODUCTS.paperAndGrain;

export const metadata: Metadata = {
  title: "Paper & Grain Support",
  description:
    "Get started with Paper & Grain. Gesture help, saved-paper recovery, compatibility, and support for the paper-folding game on iPhone and iPad.",
  alternates: { canonical: "/paper-and-grain/support" },
  openGraph: {
    title: "Paper & Grain Support",
    description: "Gesture help, saved papers, and support for Paper & Grain.",
    url: "/paper-and-grain/support",
    type: "website",
  },
};

export default function PaperAndGrainSupport() {
  return (
    <div className={`${shared.page} ${styles.page}`}>
      <a className={styles.skipLink} href="#main-content">
        Skip to content
      </a>
      <div className={styles.header} role="banner">
        <Link href="/paper-and-grain" className={styles.brand}>
          <Image src={app.icon} width={36} height={36} alt="" />
          Paper &amp; Grain
        </Link>
        <Link href="/paper-and-grain" className={styles.maker}>
          Back to the app <AppArrow direction="left" />
        </Link>
      </div>
      <main id="main-content" className={styles.support}>
        <div className={styles.supportIntro}>
          <h1>
            Paper &amp; Grain
            <br />
            support
          </h1>
          <p>Help with folding, Starting points, saved papers, and sharing.</p>
          <p>
            Paper &amp; Grain is free for iPhone and iPad running iOS or iPadOS
            26 or later. Touch controls work on any iPhone or iPad, and on
            iPhone Duo you can also close the phone to fold. The optional Tip
            Jar supports the app without unlocking anything. There are no
            accounts, ads, or subscriptions.
          </p>
        </div>
        <div className={styles.supportSections}>
          <section aria-labelledby="begin">
            <h2 id="begin">Where to begin</h2>
            <p>
              Open the app and start folding straight away: drag a corner or an
              edge of the sheet to where it should land. Snip with the
              scissors, then tap Open to see what you made.
            </p>
            <p>
              For ideas, open Starting points: a crane, a card box, a dart
              plane, a cup, a snowflake, and paper dolls. Tap Play to watch one
              being made, or step through it fold by fold. Fold it yourself at
              any step and it becomes your own copy. Papers made with lessons in
              earlier versions stay on your wall.
            </p>
          </section>
          <section aria-labelledby="gestures">
            <h2 id="gestures">Move the view and fold the paper</h2>
            <ul>
              <li>
                Drag a corner or an edge of the sheet to where it should land.
                The crease forms where the paper bends.
              </li>
              <li>
                Pull a folded flap back toward its crease and it lifts with your
                finger. Let go and it rests at any angle.
              </li>
              <li>
                Pinch or drag the wood to move and zoom.
              </li>
              <li>
                Tap Undo to step back, or hold it to see every step. If
                something seems tricky, the app offers a hint or a short
                demonstration.
              </li>
              <li>
                On iPhone Duo, close the phone to fold the paper along the
                hinge. Device folding requires iOS 27.1 or later and is
                optional: everything also works with touch.
              </li>
            </ul>
          </section>
          <section aria-labelledby="recover-view">
            <h2 id="recover-view">Bring the paper back into view</h2>
            <p>
              Choose Center &amp; top view if the paper moves off screen or
              becomes difficult to see. It centers the paper and restores a view
              from above without undoing your folds. Use Undo and Redo to change
              the paper itself.
            </p>
          </section>
          <section aria-labelledby="saved">
            <h2 id="saved">Saved papers and sharing</h2>
            <p>
              The app saves completed edits on your device. Open your wall to
              return to a saved paper. If a save fails, keep the current paper
              open and retry the save. If an earlier save can be recovered, the
              app offers Open earlier save.
            </p>
            <p>
              Sharing starts with an image preview. Choose Share image to open
              the system share sheet and select a destination. Cancelling leaves
              your paper unchanged.
            </p>
            <p>
              Folding and the Starting points work offline. The app does not
              provide cloud sync. Exported images and system backups are
              separate from your local gallery.
            </p>
          </section>
          <section aria-labelledby="contact">
            <h2 id="contact">Contact Jeremy</h2>
            <p>
              <a href="mailto:jeremy@jeremycollins.net?subject=Paper%20%26%20Grain%20support">
                Email jeremy@jeremycollins.net
              </a>{" "}
              with your app version, device model, iOS or iPadOS version, and
              the steps that led to the issue. A screenshot or short recording
              can help explain a gesture problem.
            </p>
            <p>
              <Link href="/paper-and-grain/privacy">
                Read the Paper &amp; Grain privacy policy
              </Link>
              .
            </p>
          </section>
        </div>
      </main>
      <footer className={styles.footer}>
        <Link href="/">Made by Jeremy Collins</Link>
        <div>
          <Link href="/paper-and-grain">Paper &amp; Grain</Link>
          <Link href="/paper-and-grain/privacy">Privacy</Link>
        </div>
      </footer>
    </div>
  );
}
