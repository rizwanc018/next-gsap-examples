import Link from "next/link";

const page = () => {
    return (
        <div className="grid place-content-center h-screen">
            <ul className="space-y-2 list-disc">
                <li>
                    <Link className="underline underline-offset-4" href="/basics/context">
                        Context
                    </Link>
                </li>
                <li>
                    <Link className="underline underline-offset-4" href="/basics/dependency">
                        Dependency
                    </Link>
                </li>
                <li>
                    <Link className="underline underline-offset-4" href="/basics/scope">
                        Scope
                    </Link>
                </li>
            </ul>
        </div>
    );
};

export default page;
