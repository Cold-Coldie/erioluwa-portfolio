import React, { useState } from "react";
import styles from "./styles/Project.module.css";
import Link from "next/link";
import Image from "next/image";
import ProjectCard from "@/components/Project/ProjectCard";
import { motion } from "framer-motion";
import Head from "next/head";

const Index = () => {
  const [goHomeText, setGoHomeText] = useState("erioluwa.");

  return (
    <div className={styles.container}>
      <Head>
        <title>Eriolwa's Portfolio | Projects</title>
        <meta name="description" content="Eriowa's portfolio projects page" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className={styles.seeExperience}>
        <Link href={"/work/experience"}>
          View experience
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

      <section className={styles.project}>
        <div className={styles.projectHeadingWrapper}>
          <h2 className={styles.projectHeading}>Projects</h2>
        </div>

        <ProjectCard
          imageOne={"/static/movlix/movlix-loginscreen-desktop.png"}
          imageTwo={"/static/movlix/movlix-loginscreen-mobile.png"}
          imageThree={"/static/movlix/movlix-homescreen-desktop.png"}
          imageFour={"/static/movlix/movlix-homescreen-mobile.png"}
          imageFive={"/static/movlix/movlix-playscreen-desktop.png"}
          altText={"Movlix App"}
          projectTitle={"Movlix"}
          projectShortInfo={
            "I wanted to deeply understand how authentication works in a real product, not just the theory. So I built Movlix: a Netflix-inspired streaming catalogue that ditches the traditional password entirely, using Magic Auth for a passwordless login experience. Built with Next.js and styled with Modular CSS, this project pushed me to think seriously about user experience, SSR patterns, and what it actually takes to ship something that feels production-ready."
          }
          demolink={"https://movllix.netlify.app/"}
          githubLink={"https://github.com/Cold-Coldie/movlix"}
          key={1}
        />

        <ProjectCard
          imageOne={"/static/gadget/gadget-homescreen-desktop.png"}
          imageTwo={"/static/gadget/gadget-homescreen-mobile.png"}
          imageThree={"/static/gadget/gadget-individualscreen-desktop.png"}
          imageFour={"/static/gadget/gadget-individualscreen-mobile.png"}
          imageFive={"/static/gadget/gadget-displayscreen-desktop.png"}
          altText={"Gadget Connoisseur App"}
          projectTitle={"Gadget Connoisseur"}
          projectShortInfo={
            "This one started with a simple question: what if you could instantly find gadget stores near you, anywhere in Lagos? I built Gadget Connoisseur to answer that. It uses your device's location to surface nearby stores in real time via the Foursquare API, and even lets you upvote your favourite stores, with ratings that persist across all users through Airtable as the backend. Next.js, Modular CSS, React Context for state. A problem I actually wanted solved, turned into a project I'm genuinely proud of."
          }
          demolink={"https://gadget-connoisseur.netlify.app/"}
          githubLink={"https://github.com/Cold-Coldie/gadget-stores-around"}
          key={2}
        />

        <ProjectCard
          imageOne={"/static/tour/tour-landingscreen-desktop.png"}
          imageTwo={"/static/tour/tour-landingscreen-mobile.png"}
          imageThree={"/static/tour/tour-emptyscreen-desktop.png"}
          imageFour={"/static/tour/tour-emptyscreen-mobile.png"}
          imageFive={"/static/tour/tour-randomscreen-desktop.png"}
          altText={"Tour App"}
          projectTitle={"Tour Display App"}
          projectShortInfo={
            "This was me getting serious with React. I wanted to build something that felt like a real product, not just a counter or a to-do list. The Tour Display App lets users browse travel destinations with images, prices, and descriptions, filter out the ones they're not interested in, and read more about the ones that catch their eye. Built with React JS and Tailwind CSS. Clean, functional, and exactly the kind of detail-oriented UI work I love doing."
          }
          demolink={"https://erioluwa-tour-app.netlify.app/"}
          githubLink={"https://github.com/Cold-Coldie/react-tour-app"}
          key={3}
        />

        <ProjectCard
          imageOne={"/static/country/country-lightlanding-desktop.png"}
          imageTwo={"/static/country/country-lightlanding-mobile.png"}
          imageThree={"/static/country/country-darklanding-desktop.png"}
          imageFour={"/static/country/country-darklanding-mobile.png"}
          imageFive={"/static/country/country-individualscreen-desktop.png"}
          altText={"Country Info App"}
          projectTitle={"Country Info App"}
          projectShortInfo={
            "I built this to get comfortable with external APIs, Context API, and state management across a real multi-view application. Pick any country, filter by region, read up on capitals, currencies, and populations, and toggle between light and dark mode based on your preference. React JS, Tailwind CSS, and a public REST countries API. What I liked most about this one was figuring out how to keep the state clean and predictable as the app grew."
          }
          demolink={"https://my-country-info.netlify.app/"}
          githubLink={"https://github.com/Cold-Coldie/country-info-app"}
          key={4}
        />

        <ProjectCard
          imageOne={"/static/quizster/quizster-homescreen-desktop.png"}
          imageTwo={"/static/quizster/quizster-homescreen-mobile.png"}
          imageThree={"/static/quizster/quizster-computerscreen-desktop.png"}
          imageFour={"/static/quizster/quizster-computerscreen-mobile.png"}
          imageFive={"/static/quizster/quizster-questionscreen-desktop.png"}
          altText={"Quizster App"}
          projectTitle={"Quizster"}
          projectShortInfo={
            "I built Quizster because I wanted to challenge myself with something interactive and dynamic, something where the user experience had to actually be good. Players pick a subject and difficulty level, work through the questions, and get a score with a percentage rating at the end. Built with React JS and Tailwind CSS, pulling questions from a third-party API in real time. It's fast, clean, and genuinely fun to use. Which, honestly, is the whole point."
          }
          demolink={"https://quizster-v1.netlify.app/"}
          githubLink={"https://github.com/Cold-Coldie/quizster-v1.0"}
          key={5}
        />

        <ProjectCard
          imageOne={"/static/cgpa/cgpa-landingscreen-desktop.png"}
          imageTwo={"/static/cgpa/cgpa-landingscreen-mobile.png"}
          imageThree={"/static/cgpa/cgpa-list-desktop.png"}
          imageFour={"/static/cgpa/cgpa-list-mobile.png"}
          imageFive={"/static/cgpa/cgpa-one-desktop.png"}
          altText={"CGPA Calculator"}
          projectTitle={"CGPA Calculator"}
          projectShortInfo={
            <span style={{ display: "grid" }}>
              <span>
                This is where everything started. My very first project as a
                developer, and I can still feel the rush I got when I finally
                hosted it and it actually worked.
              </span>
              <br />
              <span>
                I built it because I needed it. Calculating CGPA at the end of
                every semester at Unilag was tedious and error-prone, so I sat
                down and solved it with HTML, CSS, and vanilla JavaScript.
                Simple, fast, and built for Nigerian schools on a 5.0 scale.
              </span>
              <br />
              <span>
                The UI is not going to win any awards. But this project taught
                me what it feels like to identify a problem, build a solution,
                and ship it to the world. That feeling never gets old, and it's
                why I still do this. Solid 10 in my book. ❤️
              </span>
            </span>
          }
          demolink={"https://my-cgpa-calculator.netlify.app/"}
          githubLink={"https://github.com/Cold-Coldie/cgpa-calculator"}
          key={6}
        />
      </section>
    </div>
  );
};

export default Index;
