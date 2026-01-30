// import { useState } from "react";
// import { motion } from "framer-motion";
// import { Mail, Lock, Loader } from "lucide-react";
// import { Link } from "react-router-dom";
// import Input from "../components/Input";
// import { useAuthStore } from "../store/authStore";

// const LoginPage = () => {
// 	const [email, setEmail] = useState("");
// 	const [password, setPassword] = useState("");

// 	const { login, isLoading, error } = useAuthStore();

// 	const handleLogin = async (e) => {
// 		e.preventDefault();
// 		await login(email, password);
// 	};

// 	return (
// 		<motion.div
// 			initial={{ opacity: 0, y: 20 }}
// 			animate={{ opacity: 1, y: 0 }}
// 			transition={{ duration: 0.5 }}
// 			className='max-w-md w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden'
// 		>
// 			<div className='p-8'>
// 				<h2 className='text-3xl font-bold mb-6 text-center bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text'>
// 					Welcome Back
// 				</h2>

// 				<form onSubmit={handleLogin}>
// 					<Input
// 						icon={Mail}
// 						type='email'
// 						placeholder='Email Address'
// 						value={email}
// 						onChange={(e) => setEmail(e.target.value)}
// 					/>

// 					<Input
// 						icon={Lock}
// 						type='password'
// 						placeholder='Password'
// 						value={password}
// 						onChange={(e) => setPassword(e.target.value)}
// 					/>

// 					<div className='flex items-center mb-6'>
// 						<Link to='/forgot-password' className='text-sm text-green-400 hover:underline'>
// 							Forgot password?
// 						</Link>
// 					</div>
// 					{error && <p className='text-red-500 font-semibold mb-2'>{error}</p>}

// 					<motion.button
// 						whileHover={{ scale: 1.02 }}
// 						whileTap={{ scale: 0.98 }}
// 						className='w-full py-3 px-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200'
// 						type='submit'
// 						disabled={isLoading}
// 					>
// 						{isLoading ? <Loader className='w-6 h-6 animate-spin  mx-auto' /> : "Login"}
// 					</motion.button>
// 				</form>
// 			</div>
// 			<div className='px-8 py-4 bg-gray-900 bg-opacity-50 flex justify-center'>
// 				<p className='text-sm text-gray-400'>
// 					Don't have an account?{" "}
// 					<Link to='/signup' className='text-green-400 hover:underline'>
// 						Sign up
// 					</Link>
// 				</p>
// 			</div>
// 		</motion.div>
// 	);
// };
// export default LoginPage;

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, Loader, LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import Input from "../components/Input";
import { useAuthStore } from "../store/authStore";

const LoginPage = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login, isLoading, error } = useAuthStore();

    const handleLogin = async (e) => {
        e.preventDefault();
        await login(email, password);
    };

    return (
        /* Parent Container: Centers the login box */
        <div className='min-h-screen bg-[#020617] flex items-center justify-center relative overflow-hidden px-4'>
            
            {/* Background Decorative Elements */}
            <div className='absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-500/10 rounded-full blur-[120px] animate-pulse' />
            <div className='absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-[120px] animate-pulse delay-700' />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className='max-w-md w-full bg-slate-900/50 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden'
            >
                <div className='p-8 sm:p-10'>
                    <div className='text-center mb-10'>
                        <h2 className='text-4xl font-extrabold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent'>
                            Welcome Back
                        </h2>
                        <p className='text-slate-400 mt-2 text-sm'>Enter your credentials to continue</p>
                    </div>

                    <form onSubmit={handleLogin} className='space-y-6'>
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

                        <div className='flex justify-end'>
                            <Link to='/forgot-password' theme="dark" className='text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors'>
                                Forgot password?
                            </Link>
                        </div>

                        {error && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className='bg-red-500/10 border border-red-500/20 p-3 rounded-lg'>
                                <p className='text-red-400 text-xs text-center font-medium'>{error}</p>
                            </motion.div>
                        )}

                        <motion.button
                            whileHover={{ scale: 1.02, translateY: -2 }}
                            whileTap={{ scale: 0.98 }}
                            className='w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_25px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2 transition-all'
                            type='submit'
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <Loader className='w-6 h-6 animate-spin' />
                            ) : (
                                <>
                                    <span>Login</span>
                                    <LogIn className="w-5 h-5" />
                                </>
                            )}
                        </motion.button>
                    </form>
                </div>

                <div className='px-10 py-6 bg-white/[0.02] border-t border-white/5 text-center'>
                    <p className='text-sm text-slate-400'>
                        Don't have an account?{" "}
                        <Link to='/signup' className='text-emerald-400 font-bold hover:underline'>
                            Sign up
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default LoginPage;