"use client";

import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";
import gsap from "gsap";

const DependencyPage = () => {
    const [xpos, setxPos] = useState(0);
    const container = useRef(null);

    const randomGen = () => {
        return Math.floor(Math.random() * (200 - -200 + 1)) + -200;
    };

    useGSAP(
        () => {
            gsap.to(".box", {
                x: xpos,
                duration: 1,
                stagger: 2,
            });
        },
        { scope: container, dependencies: [xpos] }
    );

    // useGSAP(
    //     () => {
    //         gsap.to(".box", {
    //             x: xpos,
    //             duration: 1,
    //             stagger: 2,
    //         });
    //     },
    //     { scope: container, dependencies: [xpos], revertOnUpdate: true }
    // );

    return (
        <div ref={container} className="flex flex-col h-full items-center justify-center">
            <button className="w-[200px] p-4 rounded-full border" onClick={() => setxPos(randomGen)}>
                Click
            </button>
            <div className="box bg-green-400 flex items-center justify-center">{xpos}</div>
        </div>
    );
};

export default DependencyPage;
