"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(Flip);

const FlipContainer = () => {
    const boxRef = useRef<HTMLDivElement>(null);
    const windowRef = useRef<HTMLDivElement>(null);
    const finalContainerRef = useRef<HTMLDivElement>(null);
    const [isFlipped, setIsFlipped] = useState(false);

    useGSAP(() => {
        gsap.defaults({ duration: 0.4, overwrite: "auto" });
    }, []);

    const toggleFlip = () => {
        const box = boxRef.current;
        const windowEl = windowRef.current;
        const finalContainer = finalContainerRef.current;

        if (!box || !windowEl || !finalContainer) return;

        // Get current state
        const state = Flip.getState(box);

        // Move to the opposite container
        if (isFlipped) {
            windowEl.appendChild(box);
        } else {
            finalContainer.appendChild(box);
        }

        // Animate with FLIP
        Flip.from(state, {
            scale: true,
            duration: 1,
            ease: "power1.inOut",
        });

        setIsFlipped(!isFlipped);
    };

    return (
        <div className="flex items-center justify-center w-full min-h-screen bg-gray-900 text-white">
            <section className="flex flex-col items-center justify-center w-full px-4 gap-8 border-4 ">
                <div
                    ref={windowRef}
                    className="relative h-[70vh] w-[40vw] min-w-[300px] border-t-[2rem] border-gray-700 rounded-lg bg-gray-950 overflow-hidden "
                >
                    <div
                        ref={boxRef}
                        className="absolute top-2 left-2 w-[10vmin] h-[10vmin] flex items-center justify-center text-black text-[3.5vmin] font-normal rounded-[1vmin] bg-gradient-to-br from-blue-400 to-blue-600"
                        style={{ boxSizing: "content-box" }}
                    >
                        Flip
                    </div>

                    <div
                        ref={finalContainerRef}
                        className="absolute bottom-0 right-0 w-[36vmin] h-[36vmin] border border-dashed border-gray-600 rounded-[10px] p-[1vmin] text-gray-500 text-[2vmin] overflow-visible"
                        style={{
                            transform: "translate(15vmin, -12vmin) scale(1.5) rotate(-30deg)",
                        }}
                    >
                        <div className="absolute bottom-full left-0 pb-1 text-sm -z-10 outline-dashed rounded-sm outline-1 outline-white outline-offset-4 about">
                            new container
                        </div>
                    </div>
                </div>

                <button
                    onClick={toggleFlip}
                    className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors duration-300 focus:outline-none"
                >
                    Toggle Flip
                </button>
            </section>

            <a
                href="https://gsap.com"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-5 right-8 w-[100px]"
            >
                <img src="https://assets.codepen.io/16327/gsap-logo-light.svg" alt="GSAP" />
            </a>
        </div>
    );
};

export default FlipContainer;
