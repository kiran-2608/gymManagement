import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuthStore } from "../store/authStore";
import { Loader, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";

const EmailVerificationPage = () => {
    const [code, setCode] = useState(["", "", "", "", "", ""]);
    const inputRefs = useRef([]);
    const navigate = useNavigate();
    const { error, isLoading, verifyEmail } = useAuthStore();

    const handleChange = (index, value) => {
        const newCode = [...code];
        if (value.length > 1) {
            const pastedCode = value.slice(0, 6).split("");
            for (let i = 0; i < 6; i++) {
                newCode[i] = pastedCode[i] || "";
            }
            setCode(newCode);
            const lastFilledIndex = newCode.findLastIndex((digit) => digit !== "");
            const focusIndex = lastFilledIndex < 5 ? lastFilledIndex + 1 : 5;
            inputRefs.current[focusIndex].focus();
        } else {
            newCode[index] = value;
            setCode(newCode);
            if (value && index < 5) {
                inputRefs.current[index + 1].focus();
            }
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === "Backspace" && !code[index] && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };

    const handleSubmit = async (e) => {
        if (e) e.preventDefault();
        const verificationCode = code.join("");
        try {
            await verifyEmail(verificationCode);
            navigate("/");
            toast.success("Email verified successfully");
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        if (code.every((digit) => digit !== "")) {
            handleSubmit();
        }
    }, [code]);

    return (
        /* Parent Container: Centers the verification card and adds the glow theme */
        <div className='min-h-screen bg-[#050505] flex items-center justify-center relative overflow-hidden p-6'>
            
            {/* Background Aesthetic Glows */}
            <div className='absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none' />
            <div className='absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none' />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className='max-w-md w-full bg-neutral-900/40 backdrop-blur-2xl border border-white/5 rounded-[2rem] shadow-2xl overflow-hidden'
            >
                <div className='p-10'>
                    <div className='flex flex-col items-center mb-8'>
                        <div className='size-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-4 border border-emerald-500/30'>
                            <ShieldCheck className='text-emerald-400 size-7' />
                        </div>
                        <h2 className='text-3xl font-bold text-white tracking-tight'>
                            Verify Email
                        </h2>
                        <p className='text-neutral-500 text-sm mt-2 text-center'>
                            Enter the 6-digit code sent to your inbox.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className='space-y-6'>
                        <div className='flex justify-between gap-2'>
                            {code.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={(el) => (inputRefs.current[index] = el)}
                                    type='text'
                                    maxLength='1'
                                    value={digit}
                                    onChange={(e) => handleChange(index, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    className='size-12 text-center text-xl font-bold bg-white/5 text-white border border-white/10 rounded-xl focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all'
                                />
                            ))}
                        </div>

                        {error && (
                            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className='text-red-400 font-semibold text-xs bg-red-400/10 p-2 rounded-lg border border-red-400/20 text-center'>
                                {error}
                            </motion.p>
                        )}

                        <motion.button
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            className='w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-2xl flex items-center justify-center gap-2 transition-all shadow-[0_8px_30px_rgb(16,185,129,0.2)]'
                            type='submit'
                            disabled={isLoading || code.some((digit) => !digit)}
                        >
                            {isLoading ? (
                                <Loader className='size-6 animate-spin' />
                            ) : (
                                "Verify My Account"
                            )}
                        </motion.button>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default EmailVerificationPage;