import { FaFacebook, FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

export default function SocialLogin() {
    return (
        <div className="mt-8 flex items-center justify-center gap-8">
            <button
                type="button"
                disabled
                aria-label="Facebook login unavailable"
                title="Facebook login is not available"
                className="flex size-10 items-center justify-center rounded-full bg-white/60"
            >
                <FaFacebook size={24} color="#1877F2" />
            </button>

            <button
                type="button"
                disabled
                aria-label="Google login unavailable"
                title="Google login is not available"
                className="flex size-10 items-center justify-center rounded-full bg-white/60"
            >
                <FcGoogle size={24} />
            </button>

            <button
                type="button"
                disabled
                aria-label="Apple login unavailable"
                title="Apple login is not available"
                className="flex size-10 items-center justify-center rounded-full bg-white/60"
            >
                <FaApple size={26} color="#000000" />
            </button>
        </div>
    );
}