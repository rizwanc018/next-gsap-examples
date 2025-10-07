"use client"

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

const ScopeComponent = () => {
    const circle = useRef(null);
    const container = useRef(null)

    useGSAP(() => {
        gsap.to(".box", {
            rotation: "+=360",
            duration: 3,
            repeat: -1,
            ease: "none",
            stagger: 100
        });
    }, {scope: container});

    return (
        <div className="flex flex-col border p-5 items-center justify-center gap-5 " ref={container}>
            <div className="box bg-green-400 flex items-center justify-center">
                Selector
            </div>
            <div ref={circle} className="circle bg-blue-400  flex items-center justify-center">Ref</div>
        </div>
    );
};

export default ScopeComponent;
