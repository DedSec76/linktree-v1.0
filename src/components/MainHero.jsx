import { useState } from "react"
import { motion, useScroll, useTransform } from "motion/react";
import { ActionButton } from "../ui/ActionButton"
import { SpanIcon } from "../ui/SpanIcon"
import { useEffect } from "react";

export const MainHero = ({ toggle, handleClick }) => {
    const { scrollY } = useScroll();
    const isActive = (button) => toggle === button.name ? "opacity-100 bg-white text-black" : ""

    const opacity = useTransform(
        scrollY,
        [0, 500],
        [1, 0]
    )

    const blur = useTransform(
        scrollY,
        [0, 500],
        [0, 10]
    );

    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 295)
        }

        window.addEventListener("scroll", handleScroll)

        return () => {
            window.removeEventListener("scroll", handleScroll)
        }
    }, [])

    const toggleButtons = [
        {name: "links"},
        {name: "shop"},
    ]

    return (
        <section className="">
            <motion.section className="min-h-20" style={{opacity, filter: blur.get() ? `blur(${blur.get()}px)`: undefined}}>
            <section className="relative h-[calc(100vw-80px)] sm:max-h-125 w-full px-4 pt-4">
                <div className="absolute inset-0
                                bg-[url('/assets/hero/heroImage.webp')] 
                                bg-cover
                                bg-center
                                mask-b-from-70%
                                mask-radial-[90%_70%]
                                mask-radial-from-90%" 
                />

                <div className={`sticky top-4 z-10 flex justify-between transition-all duration-500 ease-out ${isScrolled ? "opacity-0 scrollFade pointer-events-none" : "opacity-100"}`}>
                    <ActionButton icon="person" />
                    <ActionButton icon="upload" />
                </div>
            </section>
            </motion.section>

            {/* Brand logo */}
            <div className="mx-6">
                <div className="mx-auto max-w-[90%]">
                    <h1><img src="/assets/hero/logoPistakio.png" alt="Titulo principal pistakio" /></h1>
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