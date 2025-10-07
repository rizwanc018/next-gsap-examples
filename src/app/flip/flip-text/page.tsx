"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Flip } from "gsap/all";

gsap.registerPlugin(useGSAP, Flip);

const FlipText = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const curLayoutRef = useRef(0);
    const layouts = ["final", "plain", "columns", "grid"];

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
                // spin: curLayoutRef.current === 0,
                simple: true,
                onEnter: (elements) => gsap.fromTo(elements, { opacity: 0 }, { opacity: 1, delay: 0.6 }),
                onLeave: (elements) => gsap.to(elements, { opacity: 0 }),
            });

            gsap.delayedCall(curLayoutRef.current === 0 ? 3.5 : 1.5, nextState);
        };

        const timer = gsap.delayedCall(1, nextState);

        return () => {
            timer.kill();
            gsap.killTweensOf("*");
        };
    }, []);

    return (
        <div className="flip-container bg-black">
            <div ref={containerRef} className="container grid">
                <div className="letter F">F</div>
                <div className="letter l">L</div>
                <div className="letter i">I</div>
                <div className="letter p">P</div>
                <div className="for">for</div>
                <div className="gsap">GSAP</div>
            </div>
            <a href="https://gsap.com/">
                <img src="https://assets.codepen.io/16327/gsap-logo-light.svg" className="logo" alt="GSAP" />
            </a>

            <style jsx>{`
                * {
                    box-sizing: border-box;
                }
                .flip-container {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100vw;
                    height: 100vh;
                    overflow: hidden;
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
                    font-weight: 300;
                }
                .container {
                    display: flex;
                    height: 100%;
                    width: 100%;
                    justify-content: center;
                    align-items: center;
                    overflow: hidden;
                }
                .container.grid,
                .container.columns {
                    align-content: stretch;
                    align-items: stretch;
                    flex-wrap: wrap;
                }
                .letter {
                    text-align: center;
                    color: black;
                    font-size: 10vmax;
                    font-weight: 400;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 2px 6px;
                }
                .container.grid .letter {
                    flex-basis: 50%;
                }
                .container.columns .letter {
                    flex-basis: 25%;
                }

                .container.final .for,
                .container.final .gsap {
                    display: block;
                }
                .F {
                    background: #88ce02;
                }
                .l {
                    background: #ff6b9d;
                }
                .i {
                    background: #c9f0ff;
                }
                .p {
                    background: #0ae448;
                }
                .container.plain .letter {
                    background: transparent;
                    color: white;
                    padding: 0;
                }
                .logo {
                    position: fixed;
                    width: 100px;
                    bottom: 20px;
                    right: 30px;
                }
                .for,
                .gsap {
                    font-size: 5vmax;
                    color: white;
                }
                .for {
                    padding: 2px 1.6vmax;
                    font-weight: 300;
                    display: none;
                }
                .gsap {
                    padding: 2px 0;
                    font-weight: 600;
                    display: none;
                }
            `}</style>
        </div>
    );
};

export default FlipText;
