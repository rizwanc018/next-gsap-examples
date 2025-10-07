// "use client";

// import { useRef } from "react";
// import { Flip } from "gsap/all";
// import { useGSAP } from "@gsap/react";
// import gsap from "gsap";

// gsap.registerPlugin(useGSAP, Flip);

// const Start = () => {
//     const elementRef = useRef<HTMLDivElement>(null);
//     const buttonRef = useRef<HTMLButtonElement>(null);

//     useGSAP(() => {
//         const element = elementRef.current;
//         const button = buttonRef.current;

//         if (!element || !button) return;

//         const handleClick = () => {
//             // Get the current state (before we make changes)
//             const state = Flip.getState(element, { props: "background" });

//             // Now make our changes
//             element.classList.toggle("absolute");
//             element.innerText = element.classList.contains("absolute") ? "absolute" : "relative";

//             // "FLIP" animate from that previous state
//             Flip.from(state, {
//                 duration: 1,
//                 ease: "ease.inOut",
//                 spin: 2,
//             });
//         };

//         button.addEventListener("click", handleClick);

//         return () => {
//             button.removeEventListener("click", handleClick);
//         };
//     }, []);
//     return (
//         <div className="flex items-center justify-center bg-black h-dvh">
//             <div className="relative size-[90%] rounded-lg">
//                 <div
//                     ref={elementRef}
//                     id="element"
//                     className="bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl w-[100px] h-[100px] flex items-center justify-center text-black border-2 border-transparent"
//                 >
//                     relative
//                 </div>{" "}
//                 <div
//                     id="absolute-marker"
//                     className="absolute bottom-[30px] right-[30px] w-[100px] h-[100px] rounded-2xl outline-dashed outline-2 outline-white outline-offset-4 pointer-events-none"
//                 />
//                 <button
//                     ref={buttonRef}
//                     className="absolute top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-white text-black rounded-lg hover:bg-gray-200 transition-colors"
//                 >
//                     Change the position
//                 </button>
//             </div>

//             {/* Style */}
//             <style jsx>{`
//                 #element.absolute {
//                     position: absolute;
//                     bottom: 30px;
//                     right: 30px;
//                 }
//             `}</style>
//         </div>
//     );
// };

// export default Start;

"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Flip } from "gsap/all";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, Flip);

const Start = () => {
    const cont1Ref = useRef<HTMLDivElement>(null);
    const cont2Ref = useRef<HTMLDivElement>(null);
    const boxRef = useRef<HTMLDivElement>(null);

    // const [isFlipped, setIsFlipped] = useState(false);

    useGSAP(() => {
        gsap.defaults({ duration: 0.4, overwrite: "auto" });
    }, []);

    const handleFlip = () => {
        const box = boxRef.current;
        const cont1 = cont1Ref.current;
        const cont2 = cont2Ref.current;

        if (!box || !cont1 || !cont2) return;
        const state = Flip.getState(box);

        // Move the div to cont2
        if (box.parentElement === cont1) {
            cont2.appendChild(box);
        } else {
            cont1.appendChild(box);
        }

        Flip.from(state, {
            duration: 1,
            scale: true,
            simple: true,
            ease: "power1.inOut",
        });
    };

    return (
        <div className=" h-screen  p-4">
            <button onClick={handleFlip} className="py-2 px-6 text-sm border rounded-lg">
                flip
            </button>
            <div ref={cont1Ref} className="">
                <div
                    ref={boxRef}
                    className=" rounded-2xl size-36 m-2 bg-gradient-to-bl from-pink-500 via-blue-600 to-violet-600"
                ></div>
            </div>
            <div
                ref={cont2Ref}
                className="absolute border-4 border-green-500 rounded-3xl size-[350px] mt-16 top-1/3 right-0 "
                style={{ transform: "rotate(-45deg)" }}
            ></div>
        </div>
    );
};

export default Start;
