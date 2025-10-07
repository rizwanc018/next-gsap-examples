"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Flip } from "gsap/all";

import "./style.css";

gsap.registerPlugin(useGSAP, Flip);

const FlipText2 = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const curLayoutRef = useRef(0);
    const layouts = ["first", "second", "third", "fourth", "fifth", "sixth"];

    useGSAP(() => {
        const container = containerRef.current;
        if (!container) return;

        const nextState = () => {
            const state = Flip.getState(".letter, .for, .gsap", {
                props: "color,backgroundColor",
                simple: true,
            });

            container.classList.remove(layouts[curLayoutRef.current]);
            curLayoutRef.current = (curLayoutRef.current + 1) % layouts.length;
            container.classList.add(layouts[curLayoutRef.current]);

            Flip.from(state, {
                absolute: true,
                stagger: 0.07,
                duration: 0.7,
                ease: "power2.inOut",
                // spin: curLayoutRef.current === 1,
                simple: true,
                onEnter: (elements) => gsap.fromTo(elements, { opacity: 0 }, { opacity: 1, delay: 0.6 }),
                onLeave: (elements) => gsap.to(elements, { opacity: 0 }),
            });

            gsap.delayedCall(curLayoutRef.current === 5 ? 3.5 : 1.5, nextState);
        };
        gsap.delayedCall(1, nextState);
    }, []);

    return (
        <div className="fixed top-0 left-0 w-screen h-screen overflow-hidden bg-[#0c0c0c]">
            <div ref={containerRef} className="flip-container">
                <div className="letter G">G</div>
                <div className="letter l">l</div>
                <div className="letter o">o</div>
                <div className="letter w">w</div>
            </div>
        </div>
    );
};

export default FlipText2;
