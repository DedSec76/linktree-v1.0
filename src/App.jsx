import { useState } from "react";
import { Footer } from "./components/Footer";
import { MainHero } from "./components/MainHero";
import { ProfileContent } from "./components/ProfileContent";
import { LinkGridShop } from "./components/LinkGridShop";
import { AnimatePresence, motion } from "motion/react";

const sections = ["links", "shop"];

function App() {
  const [toggle, setToggle] = useState(sections[0]);
  const [direction, setDirection] = useState("next");

  const handleClick = ({ currentTarget }) => {
    const nextSection = currentTarget.dataset.name

    const currentIndex = sections.indexOf(toggle)
    const nextIndex = sections.indexOf(nextSection)

    setDirection(nextIndex > currentIndex ? "next" : "prev")
    setToggle(nextSection)
  }

  const showSection = toggle === sections[0]

  // Variants to Animation
  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),

    center: {
      x: 0,
      opacity: 1,
    },

    exit: (direction) => ({
      x: direction > 0 ? -100 : 100,
      opacity: 0,
    }),
  };

  return (
    <div className="sm:pt-10">
      <div className="sm:max-w-145 rounded-t-4xl shadow-2xl overflow-hidden mx-auto relative bg-principal-green">
        <MainHero toggle={toggle} handleClick={handleClick} />
        
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={toggle}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: 0.2,
              ease: "easeInOut",
            }}
          >
            {showSection 
            ? <ProfileContent />
            : <LinkGridShop />}
          </motion.div>
        </AnimatePresence>
        
        <Footer />
      </div>
    </div>
  )
}

export default App
