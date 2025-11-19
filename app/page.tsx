"use client";

import { motion, type Transition } from "framer-motion";
import styles from "./page.module.css";

const driftTransition: Transition = {
  duration: 6.5,
  repeat: Infinity,
  repeatType: "mirror",
  ease: "easeInOut"
};

const angelFloatTransition: Transition = {
  duration: 4.2,
  repeat: Infinity,
  repeatType: "mirror",
  ease: "easeInOut"
};

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.textPanel}>
          <h1 className={styles.title}>Ángel descendiendo del Sinaí</h1>
          <p className={styles.subtitle}>
            Una visión etérea del mensajero celestial que desciende sobre la sagrada cima, portando luz y
            esperanza desde lo alto del monte Sinaí.
          </p>
          <p className={styles.verse}>
            “Y el monte Sinaí humeaba, porque Jehová había descendido sobre él en fuego; y el humo subía como
            el humo de un horno, y todo el monte se estremecía en gran manera.” — Éxodo 19:18
          </p>
          <span className={styles.attribution}>
            Ilustración interactiva creada con React, animaciones suaves y capas atmosféricas.
          </span>
          <span className={styles.scrollHint}>Explora la escena</span>
        </section>

        <section className={styles.scene}>
          <motion.div
            className={styles.sky}
            animate={{ scale: [1.02, 1.05, 1.02] }}
            transition={driftTransition}
          />
          <motion.div
            className={styles.clouds}
            animate={{ y: [-10, 0, -8] }}
            transition={driftTransition}
          />
          <div className={styles.sun} />
          <div className={styles.glow} />

          <motion.div
            className={styles.angel}
            animate={{ y: [-14, 12, -10] }}
            transition={angelFloatTransition}
          >
            <div className={styles.halo} />
            <div className={`${styles.wing} ${styles.wingLeft}`} />
            <div className={`${styles.wing} ${styles.wingRight}`} />
            <motion.div
              className={styles.body}
              animate={{ filter: ["brightness(1.02)", "brightness(1.15)", "brightness(1.02)"] }}
              transition={angelFloatTransition}
            />
            <motion.div
              className={styles.lightTrail}
              animate={{ height: [120, 150, 120], opacity: [0.35, 0.75, 0.35] }}
              transition={angelFloatTransition}
            />
          </motion.div>

          <div className={`${styles.mountainBack} ${styles.mountain}`} />
          <div className={`${styles.mountainMid} ${styles.mountain}`} />
          <div className={`${styles.mountainFront} ${styles.mountain}`} />
        </section>
      </main>
    </div>
  );
}
