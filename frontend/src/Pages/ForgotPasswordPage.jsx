import { motion } from "framer-motion";
import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import Input from "../components/Input";
import { ArrowLeft, Loader, Mail, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);
    const { isLoading, forgotPassword } = useAuthStore();

    const handleSubmit = async (e) => {
        e.preventDefault();
        await forgotPassword(email);
        setIsSubmitted(true);
    };

    return (
        /* Parent Container: Centers the box and adds background effects */
        <div className='min-h-screen bg-[#050505] flex items-center justify-center relative overflow-hidden p-6'>
            
            {/* Background Aesthetic Glows */}
            <div className='absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none' />
            <div className='absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none' />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className='max-w-md w-full bg-neutral-900/40 backdrop-blur-2xl border border-white/5 rounded-[2rem] shadow-2xl overflow-hidden'
            >
                <div className='p-10'>
                    <div className='flex flex-col items-center mb-8 text-center'>
                        <div className='w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-4 border border-emerald-500/30'>
                            <Mail className='text-emerald-400 w-6 h-6' />
                        </div>
                        <h2 className='text-3xl font-bold text-white tracking-tight'>
                            Forgot Password
                        </h2>
                        {!isSubmitted && (
                            <p className='text-neutral-500 text-sm mt-2'>
                                No worries! Enter your email and we'll send you a recovery link.
                            </p>
                        )}
                    </div>

                    {!isSubmitted ? (
                        <form onSubmit={handleSubmit} className='space-y-6'>
                            <Input
                                icon={Mail}
                                type='email'
                                placeholder='Email Address'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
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
                                    <>
                                        <span>Send Link</span>
                                        <ChevronRight className="w-4 h-4" />
                                    </>
                                )}
                            </motion.button>
                        </form>
                    ) : (
                        <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className='text-center space-y-4'
                        >
                            <div className='bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-2xl'>
                                <p className='text-neutral-300 text-sm'>
                                    If an account exists for <span className="text-white font-semibold">{email}</span>, you will receive a reset link shortly.
                                </p>
                            </div>
                            <p className="text-xs text-neutral-500">Check your spam folder if you don't see it.</p>
                        </motion.div>
                    )}
                </div>

                <div className='px-10 py-6 bg-white/[0.02] border-t border-white/5 text-center'>
                    <Link to="/login" className='text-sm text-neutral-400 font-medium hover:text-white transition-colors flex items-center justify-center gap-2 group'>
                        <ArrowLeft className='h-4 w-4 group-hover:-translate-x-1 transition-transform' /> 
                        Back to Login
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default ForgotPasswordPage;