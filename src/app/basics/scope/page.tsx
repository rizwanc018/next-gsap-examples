import ScopeComponent from "@/components/scope/scope";

const Scope = () => {
    return (
        <div className="flex items-center justify-center gap-x-16 h-screen">
            <ScopeComponent />
            <div className="box bg-green-400 flex items-center justify-center">
                Selector
            </div>
            <div className="circle bg-blue-400  flex items-center justify-center">
                Ref-no leaking
            </div>
        </div>
    );
};

export default Scope;
