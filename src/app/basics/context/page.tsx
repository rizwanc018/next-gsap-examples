"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";

const Context = () => {
    const container = useRef(null);
    const box = useRef(null);

    const { contextSafe } = useGSAP({ scope: container });

    const rotateOnClick = contextSafe(() => {
        gsap.to(box.current, {
            rotate: "+=360",
            duration: 1,
            stagger: 0,
        });
    });

    return (
        <div ref={container} className="flex flex-col h-full items-center justify-center">
            <div
                ref={box}
                onClick={rotateOnClick}
                className="box bg-green-400 flex items-center justify-center"
            >
                Selector
            </div>
        </div>
    );
};

export default Context;

// "use client";

// import { useGSAP } from "@gsap/react";
// import { useRef } from "react";
// import gsap from "gsap";

// const Context = () => {
//     const container = useRef(null);
//     const box = useRef(null);

//     const rotateOnClick = () => {
//         gsap.to(box.current, {
//             rotate: "+=360",
//             duration: 1,
//             stagger: 2,
//         });
//     };

//     return (
//         <div ref={container} className="flex flex-col h-full items-center justify-center">
//             <div
//                 ref={box}
//                 onClick={rotateOnClick}
//                 className="box bg-green-400 flex items-center justify-center"
//             >
//                 Selector
//             </div>
//         </div>
//     );
// };

// export default Context;
