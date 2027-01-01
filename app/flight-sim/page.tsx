import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
// Shared styles first: this page’s own rules have to come after them.
import base from "@/app/app-pages.module.css";
import styles from "@/app/flight-sim.module.css";
import { AppArrow } from "@/components/app-icons";
import { ThenNow } from "@/components/then-now";
import {
  CANTERBURY_EARLY,
  GAME_DATA_NOTICES,
  GAME_ELEVATION_NOTICE,
  PAIRS,
  SPITFIRE,
  TAKEOFF,
  type StoryImage,
  type StoryPair,
} from "@/lib/flight-sim-story";
import { flightSimJsonLd } from "@/lib/json-ld";

const title = "Building a 1942 flight sim from old maps";
const description =
  "How I’m building a Spitfire flight sim for iPhone, with 1940s Ordnance Survey maps, an Admiralty chart and a Navy photograph next to the same places in the game.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/flight-sim" },
  openGraph: {
    title,
    description,
    url: "/flight-sim",
    type: "article",
    images: [
      {
        url: SPITFIRE.src,
        width: SPITFIRE.width,
        height: SPITFIRE.height,
        alt: SPITFIRE.alt,
      },
    ],
  },
  twitter: { card: "summary_large_image", title, images: [SPITFIRE.src] },
};

function Picture({ image, sizes }: { image: StoryImage; sizes: string }) {
  return (
    <div className={styles.picture}>
      <p className={styles.pictureLabel}>{image.label}</p>
      <a
        href={image.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open full size: ${image.alt}`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
        />
      </a>
    </div>
  );
}

function Pair({ pair }: { pair: StoryPair }) {
  const sizes = "(max-width: 760px) calc(100vw - 48px), 616px";
  return (
    <figure className={styles.pair} id={pair.id} data-story-pair>
      <div className={styles.pairPictures}>
        <Picture image={pair.source} sizes={sizes} />
        <Picture image={pair.game} sizes={sizes} />
      </div>
      <figcaption>
        <h3>{pair.title}</h3>
        <p>{pair.caption}</p>
      </figcaption>
    </figure>
  );
}

export default function FlightSimPage() {
  return (
    <div className={`${base.page} ${styles.page}`} data-app-page="flight-sim">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            ...flightSimJsonLd,
          }).replace(/</g, "\\u003c"),
        }}
      />
      <a className={base.skipLink} href="#main-content">
        Skip to content
      </a>
      <div className={base.navigation} role="banner">
        <Link href="/flight-sim" className={base.brand}>
          1942 flight sim
        </Link>
        <nav className={base.navLinks} aria-label="Flight sim navigation">
          <a href="#maps">Maps</a>
          <a href="#airfields">Airfields</a>
          <a href="#london">London</a>
          <a href="#credits">Credits</a>
        </nav>
        <Link href="/" className={base.portfolioLink}>
          Jeremy Collins <AppArrow />
        </Link>
      </div>

      <main id="main-content">
        <section className={styles.hero} aria-labelledby="flight-sim-title">
          <div className={styles.heroCopy}>
            <h1 id="flight-sim-title">
              Building a 1942 flight sim from old maps
            </h1>
            <div>
              <p className={styles.lead}>
                I’m making a flight sim for iPhone. You take a Spitfire off the
                grass in Kent in August 1942, and the country underneath is the
                one that was there that summer.
              </p>
              <p>
                This is how the first stretch went in late December, from an empty folder to much of southern England. It’s still in testing, so everything here is a work in progress.
              </p>
            </div>
          </div>
          <figure className={styles.wide}>
            <Image
              src={SPITFIRE.src}
              alt={SPITFIRE.alt}
              width={SPITFIRE.width}
              height={SPITFIRE.height}
              sizes="(max-width: 1360px) 100vw, 1360px"
              priority
              fetchPriority="high"
            />
          </figure>
        </section>

        <section className={styles.chapter} aria-labelledby="start-title">
          <div className={styles.prose}>
            <h2 id="start-title">First, something that flies</h2>
            <p>
              It began with decisions: one airplane, one summer, one
              stretch of coast, and a new engine written for Apple’s graphics
              chips instead of an off-the-shelf one. Then the first code went in.
            </p>
            <p>
              I work on it with AI agents. I choose what gets built, fly it, and
              say what looks or feels wrong. They write most of the code. That’s
              the only way one person gets through more than a thousand changes this quickly.
            </p>
            <p>
              The first version had terrain, sea, sky, and a
              Spitfire that flew by the numbers. The numbers are real ones. In
              1942 the American research agency NACA published a report on how a
              Spitfire handled, and the British test pilots at Boscombe Down
              wrote up theirs. The game’s airplane has to match 15 of those
              measurements before a change is allowed in.
            </p>
            <p>The iPhone version came soon after.</p>
          </div>
          <figure className={styles.sideFigure}>
            <Image
              src={TAKEOFF.src}
              alt={TAKEOFF.alt}
              width={TAKEOFF.width}
              height={TAKEOFF.height}
              sizes="(max-width: 1000px) calc(100vw - 48px), 600px"
            />
            <figcaption>
              The cockpit, on the grass and looking up at the weather.
            </figcaption>
          </figure>
        </section>

        <section
          id="maps"
          className={styles.chapter}
          aria-labelledby="maps-title"
        >
          <div className={styles.prose}>
            <h2 id="maps-title">Taking the modern world back out</h2>
            <p>
              Free map data is very good, and it’s all of today. It has
              motorways, container ports, reservoirs, and eighty years of new
              housing that a pilot in 1942 never saw.
            </p>
            <p>
              So the ground starts from modern heights and coastlines, and old
              maps decide what stays. The main source is the Ordnance Survey’s
              one-inch map of the 1940s, scanned sheet by sheet. If a building
              stands today but the old map shows a field, the building goes.
            </p>
          </div>
          <div className={styles.pairs}>
            <Pair pair={PAIRS.dover} />
            <Pair pair={PAIRS.canterbury} />
          </div>
          <figure className={styles.wipeFigure}>
            <ThenNow
              before={CANTERBURY_EARLY}
              after={{ ...PAIRS.canterbury.game, label: "Later build" }}
              label="Compare an early and a later build of Canterbury"
            />
            <figcaption>
              <h3>Canterbury, early and later</h3>
              <p>
                Both pictures are from the same camera over the same streets.
                Drag the divider to see the town arrive.
              </p>
            </figcaption>
          </figure>
        </section>

        <section
          id="airfields"
          className={`${styles.band} ${styles.airfields}`}
          aria-labelledby="airfields-title"
        >
          <div className={styles.bandInner}>
            <div className={styles.prose}>
              <h2 id="airfields-title">The airfields weren’t on the map</h2>
              <p>
                The maps sold to the public left the military airfields out.
                Where a fighter station stood, there’s often just white paper.
              </p>
              <p>
                For those I worked from Royal Air Force photographs taken from
                straight overhead, many of them in 1941 and 1942, and from the
                outlines that Historic England has traced. There are 131
                airfields laid out so far, in England and northern France. Some
                are measured to a few metres and some are still estimates.
              </p>
            </div>
            <div className={styles.pairs}>
              <Pair pair={PAIRS.hawkinge} />
            </div>
          </div>
        </section>

        <section className={styles.chapter} aria-labelledby="coast-title">
          <div className={styles.prose}>
            <h2 id="coast-title">Along the coast</h2>
            <p>
              The coast is how you find your way in this game, so it gets the
              most care. Piers, lighthouses and harbour walls are the things you
              look for when you come home low over the Channel.
            </p>
          </div>
          <div className={styles.pairs}>
            <Pair pair={PAIRS.beachyHead} />
            <Pair pair={PAIRS.eastbourne} />
            <Pair pair={PAIRS.ramsgate} />
            <Pair pair={PAIRS.cattistock} />
          </div>
        </section>

        <section
          id="london"
          className={styles.chapter}
          aria-labelledby="london-title"
        >
          <div className={styles.prose}>
            <h2 id="london-title">Then London</h2>
            <p>
              The first towns came to about 180,000 buildings, all in Kent.
              London alone needed 2.5 million. Nobody places those by hand, so
              the game’s tools read the dark blocks on the old map and line them
              with the right sort of house for the area.
            </p>
            <p>
              Then the bombs take some away. The Blitz had ended more than a year before August 1942, and the cleared plots and roofless shells were part of
              the view. Known bombed streets are drawn from written accounts and
              checked against photographs where there are any. Elsewhere, which
              house is missing is a guess.
            </p>
            <p>
              By the end of the year the map ran from the Isle of Wight to Colchester,
              with about 4.9 million buildings.
            </p>
          </div>
          <div className={styles.pairs}>
            <Pair pair={PAIRS.poplar} />
            <Pair pair={PAIRS.camberwell} />
          </div>
        </section>

        <section className={styles.band} aria-labelledby="checking-title">
          <div className={`${styles.bandInner} ${styles.checking}`}>
            <h2 id="checking-title">Finding out what’s wrong</h2>
            <div className={styles.prose}>
              <p>
                Partway through, I had the whole map checked against photographs,
                maps and records of the time. The list of what was missing came
                back long: 111 airfields and flying-boat stations, and 111
                railway lines that have closed since.
              </p>
              <p>
                It also turned up things that shouldn’t have been there, like
                reservoirs and cuttings dug decades later. Much of that is fixed
                now. Some isn’t. A few of the old sheets don’t line up with the
                ground as well as they should, so some houses there are still wrong.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.chapter} aria-labelledby="phone-title">
          <div className={styles.prose}>
            <h2 id="phone-title">Fitting it in a phone</h2>
            <p>
              All of this has to run on an iPhone, and I want 60 frames a second.
              In late December an iPhone Duo, unfolded and on the highest settings, held 55 to 59 over London.
            </p>
            <p>
              The first test builds went to TestFlight, Apple’s service for trying apps before release, in late December. You can fly it true to life or pick a more forgiving style. After flying an early build I still couldn’t get the nose down easily near the ground, so the dive was reworked.
            </p>
            <h3 className={styles.nextTitle}>What’s next</h3>
            <p>
              Better-fitting map sheets, more of France, and a lot more flying.
              There’s no release date yet.
            </p>
          </div>
        </section>

        <section
          id="credits"
          className={styles.credits}
          aria-labelledby="credits-title"
        >
          <h2 id="credits-title">Maps, pictures and data</h2>
          <div className={styles.creditColumns}>
            <div>
              <h3>Historical material</h3>
              <ul>
                <li>
                  Ordnance Survey one-inch map, New Popular Edition: sheets 161
                  (published 1940), 170 (first published 1945), 173 (published
                  1945) and 183 (first published 1940). Some scans are later
                  printings with corrections. Crown copyright expired. Scans from
                  Wikimedia Commons.
                </li>
                <li>
                  Admiralty chart 1827, Plans on the South-East Coast of England,
                  published 1943, with later corrections. United Kingdom
                  Hydrographic Office. Crown copyright expired. Scan from
                  Wikimedia Commons.
                </li>
                <li>
                  HMS Cattistock, 1941. Royal Navy official photographer, Imperial
                  War Museums FL 24373. Public domain. From Wikimedia Commons.
                </li>
              </ul>
              <p>
                The maps, chart and photograph are cropped and resized, and
                otherwise as scanned.
              </p>
            </div>
            <div>
              <h3>In the game pictures</h3>
              {GAME_DATA_NOTICES.map((notice) => (
                <p key={notice.link}>
                  {notice.text}{" "}
                  <a
                    href={notice.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {notice.link}
                  </a>
                  .
                </p>
              ))}
              <p>{GAME_ELEVATION_NOTICE}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className={base.footer}>
        <div className={base.footerIdentity}>
          <Link href="/">Made by Jeremy Collins</Link>
        </div>
        <nav aria-label="My apps">
          <Link href="/codable">Codable</Link>
          <Link href="/taktung">Taktung</Link>
          <Link href="/tabforge">TabForge</Link>
          <Link href="/paper-and-grain">Paper &amp; Grain</Link>
        </nav>
      </footer>
    </div>
  );
}
