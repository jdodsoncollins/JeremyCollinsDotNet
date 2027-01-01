"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import type { StoryImage } from "@/lib/flight-sim-story";
import styles from "@/app/flight-sim.module.css";

/** Two pictures from the same camera, with a divider the reader can drag. */
export function ThenNow({
  before,
  after,
  label,
}: {
  before: StoryImage;
  after: StoryImage;
  label: string;
}) {
  const [position, setPosition] = useState(50);
  const sizes = "(max-width: 760px) 100vw, 1248px";

  return (
    <div
      className={styles.wipe}
      style={{ "--position": `${position}%` } as CSSProperties}
    >
      <Image
        src={after.src}
        alt={after.alt}
        width={after.width}
        height={after.height}
        sizes={sizes}
      />
      <Image
        className={styles.wipeBefore}
        src={before.src}
        alt={before.alt}
        width={before.width}
        height={before.height}
        sizes={sizes}
      />
      <span className={styles.wipeLabelBefore} aria-hidden="true">
        {before.label}
      </span>
      <span className={styles.wipeLabelAfter} aria-hidden="true">
        {after.label}
      </span>
      <input
        type="range"
        min="0"
        max="100"
        value={position}
        aria-label={label}
        aria-valuetext={`${position}% ${before.label}, ${100 - position}% ${after.label}`}
        onChange={(event) => setPosition(Number(event.target.value))}
      />
      <span className={styles.wipeHandle} aria-hidden="true" />
    </div>
  );
}
