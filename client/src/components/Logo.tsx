import logo from "../assets/logo.png";

export default function Logo() {
    return (
        <div className="flex items-center gap-2.5">
            <img
                src={logo}
                alt=""
                className="h-10 w-auto object-contain md:h-12"
            />

            <span className="text-2xl font-bold tracking-tight text-black md:text-[28px]">
                Listify
            </span>
        </div>
    );
}