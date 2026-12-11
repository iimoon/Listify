import { ToastContainer } from "react-toastify";
import { useTheme } from "../hooks/useTheme";
import App from "../App";

export default function AppContent() {
    const { theme } = useTheme();

    return (
        <>
            <App />

            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar
                closeOnClick
                pauseOnHover
                theme={theme}
            />
        </>
    );
}