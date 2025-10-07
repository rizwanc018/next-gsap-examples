import Link from "next/link";

const page = () => {
    return (
        <div className="grid place-content-center h-screen">
            <ul className="space-y-2 list-disc">
                <li>
                    <Link className="underline underline-offset-4" href="/flip/start">
                        Start
                    </Link>
                </li>
                <li>
                    <Link className="underline underline-offset-4" href="/flip/flip-text">
                        Flip Text
                    </Link>
                </li>
                <li>
                    <Link className="underline underline-offset-4" href="/flip/flip-text-2">
                        Flip Text 2
                    </Link>
                </li>
                <li>
                    <Link className="underline underline-offset-4" href="/flip/flip-container">
                        Flip Between Containers
                    </Link>
                </li>
                <li>
                    <Link className="underline underline-offset-4" href="/flip/menu">
                        Menu
                    </Link>
                </li>
 
            </ul>
        </div>
    );
};

export default page;
