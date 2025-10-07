"use client";

import { useRef } from "react";
import gsap from "gsap";
import { Flip } from "gsap/all";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, Flip);

const Menu = () => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const bgRef = useRef<HTMLSpanElement>(null);
    useGSAP(() => {
        const button = buttonRef.current;
        const bg = bgRef.current;

        if (!button || !bg) return;
        const handleClick = () => {
            const state = Flip.getState(bg);
            bg.classList.toggle("big");
            Flip.from(state, {
                duration: 0.5,
                ease: "expo.inOut",
                absolute: true,
            });
        };
        button.addEventListener("click", handleClick);
        return () => {
            button.removeEventListener("click", handleClick);
        };
    }, []);

    return (
        <div className="h-dvh bg-black">
            <button
                ref={buttonRef}
                className="fixed top-1 right-1 size-20 flex items-center justify-center text-black  cursor-pointer"
            >
                <span>Menu</span>
                <span
                    ref={bgRef}
                    className="absolute inset-0 size-full rounded-[10px] bg-yellow-200 right-1 z-[-1]  menu-background"
                ></span>
            </button>
        </div>
    );
};

export default Menu;