import { motion } from "framer-motion";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Loader, Lock, Mail, User, UserPlus } from "lucide-react";
import Input from "../components/Input";
import PasswordStrengthMeter from "../components/PasswordStrengthMeter";
import { useAuthStore } from "../store/authStore";

const SignUpPage = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const { signup, error, isLoading } = useAuthStore();

    const handleSignUp = async (e) => {
        e.preventDefault();
        try {
            await signup(email, password, name);
            navigate("/verify-email");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        /* Parent Container: Centers the card and adds atmospheric glows */
        <div className='min-h-screen bg-[#050505] flex items-center justify-center relative overflow-hidden p-6'>
            
            {/* Background Aesthetic: Floating Gradient Orbs */}
            <div className='absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none' />
            <div className='absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none' />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className='max-w-md w-full bg-neutral-900/40 backdrop-blur-2xl border border-white/5 rounded-[2rem] shadow-2xl overflow-hidden'
            >
                <div className='p-8 sm:p-10'>
                    <div className='flex flex-col items-center mb-8'>
                        <div className='size-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-4 border border-emerald-500/30'>
                            <UserPlus className='text-emerald-400 size-7' />
                        </div>
                        <h2 className='text-3xl font-bold text-white tracking-tight'>
                            Create Account
                        </h2>
                        <p className='text-neutral-500 text-sm mt-1 text-center'>Join us today and get started</p>
                    </div>

                    <form onSubmit={handleSignUp} className='space-y-4'>
                        <Input
                            icon={User}
                            type='text'
                            placeholder='Full Name'
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <Input
                            icon={Mail}
                            type='email'
                            placeholder='Email Address'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <Input
                            icon={Lock}
                            type='password'
                            placeholder='Password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        {error && (
                            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className='text-red-400 font-semibold text-xs mt-2 bg-red-400/10 p-2 rounded-lg border border-red-400/20 text-center'>
                                {error}
                            </motion.p>
                        )}

                        {/* Custom Component for Password Strength */}
                        <div className="py-2">
                             <PasswordStrengthMeter password={password} />
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            className='mt-2 w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-2xl flex items-center justify-center gap-2 transition-all shadow-[0_8px_30px_rgb(16,185,129,0.2)]'
                            type='submit'
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <Loader className='animate-spin' size={24} />
                            ) : (
                                "Create My Account"
                            )}
                        </motion.button>
                    </form>
                </div>

                <div className='px-10 py-6 bg-white/[0.02] border-t border-white/5 text-center'>
                    <p className='text-sm text-neutral-400 font-medium'>
                        Already have an account?{" "}
                        <Link to={"/login"} className='text-white hover:text-emerald-400 transition-colors font-bold'>
                            Login
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default SignUpPage;