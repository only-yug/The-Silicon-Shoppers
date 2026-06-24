import { useState, useRef } from "react";
import { useDispatch } from "react-redux";
import { closeLoginModal } from "../store/reduxSlices/authSlice";
import { X } from "lucide-react";

const LoginForm = () => {
    const dispatch = useDispatch();
    const [isLogin, setIsLogin] = useState<boolean>(false);
    const [message, setMessage] = useState<string | null>(null);

    const name = useRef<HTMLInputElement>(null);
    const email = useRef<HTMLInputElement>(null);
    const password = useRef<HTMLInputElement>(null);

    const toggleForm = () => {
        setIsLogin(!isLogin);
        setMessage(null);
    };

    const handleAuth = async () => {
        const extractedEmail = email.current?.value;
        const extractedPassword = password.current?.value;
        const extractedName = name.current?.value;

        if (!extractedEmail || !extractedPassword) {
            setMessage("Please fill in all fields.");
            return;
        }

        const url = isLogin
            ? "http://localhost:5000/auth/login"
            : "http://localhost:5000/auth/register";

        const payload = {
            email: extractedEmail,
            password: extractedPassword,
            ...(!isLogin && { username: extractedName || "" })
        };

        try {
            const response = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (response.ok) {
                setMessage(isLogin ? "Login Successful!" : "Registration Successful! Please login.");
                // Optional: Close modal automatically on success
                // if (isLogin) dispatch(closeLoginModal());
            } else {
                setMessage(data.message || "Authentication failed.");
            }
        } catch (error) {
            console.error("Network Error:", error);
            setMessage("Network error. Is the backend server running?");
        }
    };

    return (
        // 1. BACKDROP: Fixed overlay covering the whole screen with blur
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={() => dispatch(closeLoginModal())}
        >
            <div
                className="flex flex-col items-center bg-white rounded-2xl w-full max-w-md p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                <button 
                    onClick={() => dispatch(closeLoginModal())}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <X size={24} />
                </button>

                <p className="text-2xl sm:text-3xl font-bold p-2 sm:p-5 text-gray-800">
                    {isLogin ? "Sign In" : "Sign Up"}
                </p>

                {message && <p className="text-red-500 font-bold mb-4 text-sm text-center bg-red-50 p-2 rounded w-full">{message}</p>}

                <div className="w-full space-y-4">
                    {!isLogin && (
                        <input
                            ref={name}
                            type="text"
                            placeholder="Name"
                            className="w-full p-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                        />
                    )}

                    <input
                        ref={email}
                        type="text"
                        placeholder="Email"
                        className="w-full p-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    />

                    <input
                        ref={password}
                        type="password"
                        placeholder="Password"
                        className="w-full p-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    />

                    <button
                        className="w-full mt-6 p-3 rounded-lg bg-black text-white font-bold hover:bg-gray-800 transition-colors shadow-lg active:scale-[0.98]"
                        onClick={handleAuth}
                    >
                        {isLogin ? "Sign In" : "Sign Up"}
                    </button>
                </div>

                <p
                    className="cursor-pointer text-blue-600 hover:text-blue-800 hover:underline mt-6 text-sm font-medium"
                    onClick={toggleForm}
                >
                    {isLogin ? "New here? Create an account" : "Already have an account? Sign In"}
                </p>
            </div>
        </div>
    );
};

export default LoginForm;