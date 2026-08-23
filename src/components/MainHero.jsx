import { motion, useScroll, useTransform, useMotionTemplate } from "motion/react";
import { ActionButton } from "../ui/ActionButton"
import { SpanIcon } from "../ui/SpanIcon"
import { useRef } from "react";

const toggleButtons = [
    {name: "links"},
    {name: "shop"},
]
export const MainHero = ({ toggle, handleClick }) => {
    const isActive = (button) => toggle === button.name ? "opacity-100 bg-white text-black" : ""
    const heroRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"]
    });
    
    const opacity = useTransform(
        scrollYProgress,
        [0, 1],
        [1, 0]
    )

    const blur = useTransform(
        scrollYProgress,
        [0, 1],
        [0, 12]
    );

    const scale = useTransform(
        scrollYProgress,
        [0, 1],
        [1, 1.05]
    )

    const filter = useMotionTemplate`blur(${blur}px)`

    return (
        <section ref={heroRef} className="relative w-full"> 
            <div>
                {/* Buttons */}
                <div className={`sticky top-1/12 z-40 px-8 lg:px-12 flex justify-between pointer-events-none`}>
                    <div className="pointer-events-auto">
                        <ActionButton icon="person" />   
                    </div>
                    <div className="pointer-events-auto">
                        <ActionButton icon="upload" />
                    </div>
                </div>

                {/* Hero Image Animated */}
                <motion.section className="-mt-20 flex flex-col justify-between" style={{opacity, filter, scale}}>                                   
                    <section className="relative h-[calc(100vw-80px)] sm:max-h-125 w-full px-4 pt-4">
                        <div className="absolute mt-10 inset-0 rounded-t-4xl overflow-hidden
                                        bg-[url('/assets/hero/heroImage.webp')] 
                                        bg-cover
                                        bg-center 
                                        blur-[0.6px]
                                        mask-b-from-70%
                                        mask-radial-[90%_70%]
                                        mask-radial-from-90%" 
                        />
                    </section>
                </motion.section>

                {/* Brand logo */}
                <div className="mx-6 md:mx-8">
                    <div className="mx-auto max-w-[90%]">
                        <h1><img src="/assets/hero/logoPistakio.png" alt="Titulo principal pistakio" /></h1>
                    </div>
                </div>
            </div>
            
            {/* Description */}
            <p className="pt-2 font-semibold text-principalText text-base w-3xs text-center mx-auto">pistachio spreads for a new generation of pistachio lovers</p>
            
            {/* verified badge */}
            <div className="mt-4 w-20 mx-auto flex gap-1.5 justify-center items-center text-xs bg-white/40 py-1 rounded-full">
                <div className="bg-[#e7c586] w-4 h-4 rounded-full flex flex-col items-center"><SpanIcon className={"text-white"} text={"check"}/></div> 
                <p>Verified</p>
            </div>

            {/* toggle buttons */}
            <div className="flex justify-center mt-5 mb-10">
                <div className="p-0.5 rounded-full overflow-hidden font-semibold flex gap-0 bg-bg-toggleButton ">
                    {toggleButtons ? toggleButtons.map(button => (
                        <button key={button.name} onClick={handleClick} data-name={button.name} className={`${isActive(button)} cursor-pointer transition-all duration-500 bg-transparent rounded-full px-8 py-3 capitalize`}>{button.name}</button>
                    ))
                    : <p>Algo salio mal</p>}
                </div>
            </div>
        </section>
    )
}