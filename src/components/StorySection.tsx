import { useRef } from "react";
import {motion, useScroll, useTransform} from "framer-motion";

interface StorySectionProps {
    year: string;
    title: string;
    description: string;
    image: string;
    color: string;
    align?: "left" | "right"
}

export function StorySection({year, title, description, image, color, align = "left"}: StorySectionProps) {
    const ref = useRef(null);

    const { scrollYProgress } = useScroll ({
        target: ref,
        offset: ["start end", "end start"]
    });

    const yBg = useTransform(scrollYProgress, [0,1], ["-20%", "20%"]);
    const yText = useTransform(scrollYProgress, [0,1], ["50%", "-50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.8, 1], [0, 1, 1, 0]);

    return (
        <section
            ref={ref}
            className="h-screen w-full relative overflow-hidden flex items-center"
        >

            <motion.div
                style={{ y: yBg}}
                className="absolute inset-0 z-0"
            >

                <div className="absloute inset-0 bg-black/60 z-10" />
                <img
                    src={image}
                    alt={title}
                    className="w-full h-[120%] object-cover opacity-80"
                />
                
            </motion.div>

            <div className={`container mx-auto px-6 z-20 relative flex ${align === "right" ? "justify-end" : "justify-start"}`}>
                <motion.div
                    style={{y: yText, opacity }}
                    className="max-w-2xl"
                >

                    <span
                        className="font-pixel text-4xl opacity-50 block mb-4"
                        style={{color : color }}
                    >
                        {year}
                    </span>

                    <h2 className="text-6xl md:text-8xl font-black uppercase leading-tight mb-6 drop-shadow-lg font-pixel text-white">
                        {title}
                    </h2>

                    <div className={`h-1 w-24 mb-6`} style={{backgroundColor: color}}></div>

                    <p className="text-xl md:text-2xl text-slate-200 font-medium leading-relaxed bg-black/40 backdrop-blur-md p-6 rounded-xl border border-white/20">
                        {description}
                    </p>
                </motion.div>
            </div>
        </section>
    );
}