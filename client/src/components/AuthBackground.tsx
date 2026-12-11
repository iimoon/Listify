import background from "../assets/auth-background.png";

export default function AuthBackground() {
    return (
        <img
            src={background}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 w-full select-none"
        />
    );
}