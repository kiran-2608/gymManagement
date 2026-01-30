import { useState } from "react";
import { motion } from "framer-motion";
import { useAuthStore } from "../store/authStore";
import { useNavigate, useParams } from "react-router-dom";
import Input from "../components/Input";
import { Lock, Loader, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";

const ResetPasswordPage = () => {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const { resetPassword, error, isLoading, message } = useAuthStore();

    const { token } = useParams();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }
        try {
            await resetPassword(token, password);

            toast.success("Password reset successfully, redirecting to login page...");
            setTimeout(() => {
                navigate("/login");
            }, 2000);
        } catch (error) {
            console.error(error);
            toast.error(error.message || "Error resetting password");
        }
    };

    return (
        /* Parent Container: Centers the card and adds atmospheric depth */
        <div className='min-h-screen bg-[#050505] flex items-center justify-center relative overflow-hidden p-6'>
            
            {/* Background Aesthetic Glows */}
            <div className='absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none' />
            <div className='absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none' />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className='max-w-md w-full bg-neutral-900/40 backdrop-blur-2xl border border-white/5 rounded-[2rem] shadow-2xl overflow-hidden'
            >
                <div className='p-10'>
                    <div className='flex flex-col items-center mb-8 text-center'>
                        <div className='w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-4 border border-emerald-500/30'>
                            <Lock className='text-emerald-400 w-6 h-6' />
                        </div>
                        <h2 className='text-3xl font-bold text-white tracking-tight'>
                            Reset Password
                        </h2>
                        <p className='text-neutral-500 text-sm mt-2'>
                            Create a strong new password for your account.
                        </p>
                    </div>

                    {error && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className='bg-red-500/10 border border-red-500/20 p-3 rounded-xl mb-4'>
                            <p className='text-red-400 text-xs text-center'>{error}</p>
                        </motion.div>
                    )}
                    {message && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className='bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl mb-4'>
                            <p className='text-emerald-400 text-xs text-center'>{message}</p>
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input
                            icon={Lock}
                            type='password'
                            placeholder='New Password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <Input
                            icon={Lock}
                            type='password'
                            placeholder='Confirm New Password'
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />

                        <motion.button
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            className='w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-2xl flex items-center justify-center gap-2 transition-all shadow-[0_8px_30px_rgb(16,185,129,0.2)]'
                            type='submit'
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <Loader className='size-6 animate-spin' />
                            ) : (
                                "Set New Password"
                            )}
                        </motion.button>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default ResetPasswordPage;