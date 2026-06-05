import React, { useState } from "react";
import styles from "./styles/Experience.module.css";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import Head from "next/head";

const Experience = () => {
  const [goHomeText, setGoHomeText] = useState("erioluwa.");

  return (
    <div className={styles.container}>
      <Head>
        <title>Eriolwa's Portfolio | Experience</title>
        <meta name="description" content="Eriowa's portfolio experience page" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className={styles.seeProjects}>
        <Link href={"/work"}>
          View personal projects
          <span>
            <Image
              src={"/icons/chevron-double-right.svg"}
              className={styles.chevron}
              width={20}
              height={20}
              alt="right arrow icon"
            />
          </span>
        </Link>
      </div>

      <motion.div
        initial={{ y: 150, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        whileHover={{
          translateX: "30%",
          transition: { duration: 0.5 },
        }}
        className={styles.goHome}
        onMouseOver={() => {
          setGoHomeText("erioluwa.home");
        }}
        onMouseLeave={() => {
          setGoHomeText("erioluwa.");
        }}
      >
        <Link href={"/"}>{goHomeText}</Link>
      </motion.div>

      <section className={styles.experience}>
        <div className={styles.experienceHeading}>
          <h2 className={styles.firstHeading}>Experience</h2>
        </div>

        <motion.div
          className={styles.firstExperienceWrapper}
          initial={{ y: 150, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <div className={styles.firstExperience}>
            <h3 className={styles.firstExperienceHeading}>
              Software Developer
            </h3>

            <div className={styles.individualExperienceBody}>
              <p className={styles.role}>Software Developer (Remote)</p>
              <p className={styles.organization}>iBCScorp</p>
              <p className={styles.date}>
                <span>06/2022 - Present</span> <span>Idaho, United States</span>
              </p>
              <p className={styles.organizationDetails}>
                iBCScorp empowers businesses with web-based tools and
                technologies, serving 1,000+ users across its admin and
                customer-facing platforms.
              </p>
              <div className={styles.achievementsWrapper}>
                <p className={styles.achievementsHeading}>Achievements/Tasks</p>
                <p className={styles.achievements}>
                  <span className={styles.dash}>L</span> ed the TypeScript
                  migration of a large-scale JavaScript codebase across a
                  4-engineer team, improving type safety, maintainability, and
                  onboarding speed.
                </p>
                <p className={styles.achievements}>
                  <span className={styles.dash}>I</span> dentified and resolved
                  60%+ of recurring system bugs through systematic debugging,
                  resulting in measurable improvements in stability for 1,000+
                  active users.
                </p>
                <p className={styles.achievements}>
                  <span className={styles.dash}>B</span> uilt and shipped new
                  features for admin tooling and customer-facing web products
                  using React, Gatsby, Next.js, and GraphQL; improved UX and
                  reduced admin task completion time.
                </p>
                <p className={styles.achievements}>
                  <span className={styles.dash}>I</span> ntroduced test-driven
                  development (TDD) with Jest across the team, increasing code
                  coverage and reducing regression incidents in production
                  deployments.
                </p>
                <p className={styles.achievements}>
                  <span className={styles.dash}>A</span> uthored internal
                  technical documentation on performance optimization and
                  engineering best practices, reducing knowledge silos across
                  the team.
                </p>
                <p className={styles.achievements}>
                  <span className={styles.dash}>E</span> valuated and integrated
                  new technologies to ensure scalability of the company's
                  software platform as the user base grew.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className={styles.firstExperienceWrapper}
          initial={{ y: 150, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <div className={styles.firstExperience}>
            <h3 className={styles.secondExperienceHeading}>
              Frontend Developer
            </h3>

            <div className={styles.individualExperienceBody}>
              <p className={styles.role}>Frontend Developer, Intern (Remote)</p>
              <p className={styles.organization}>SideHustle</p>
              <p className={styles.date}>
                <span>10/2021 - 12/2021</span> <span>Lagos Sate, Nigeria</span>
              </p>
              <p className={styles.organizationDetails}>
                SideHustle is a skill management platform that is aimed at
                empowering youths with digital skills.
              </p>
              <div className={styles.achievementsWrapper}>
                <p className={styles.achievementsHeading}>Achievements/Tasks</p>
                <p className={styles.achievements}>
                  <span className={styles.dash}>B</span> uilt multiple frontend
                  projects focused on responsiveness and cross-browser
                  compatibility, consuming REST APIs to render dynamic content.
                </p>
                <p className={styles.achievements}>
                  <span className={styles.dash}>C</span> ollaborated with remote
                  teammates using Git/GitHub for version control and
                  asynchronous code review workflows.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Experience;
