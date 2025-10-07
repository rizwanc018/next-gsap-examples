import Link from "next/link";

export default function Home() {
    return (
        <div className="grid place-content-center h-screen">
            <ul className="space-y-2 list-[upper-roman]">
                <li className="underline underline-offset-4">
                    <Link href="/basics">Basics</Link>
                </li>
                <li className="underline underline-offset-4">
                    <Link href="/flip">Flip</Link>
                </li>
            </ul>
        </div>
    );
}
