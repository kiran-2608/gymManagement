import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import { useMemberStore } from "../store/memberStore";
import { useTrainerStore } from "../store/trainerStore"; // Added Trainer Store
import { useNavigate } from "react-router-dom";
import { 
    UserPlus, Users, CreditCard, LogOut, X, 
    Calendar, Phone, Hash, User, Loader, Banknote, DollarSign,
    UsersRound, Dumbbell 
} from "lucide-react";
import toast from "react-hot-toast";

const DashboardPage = () => {
    const { user, logout } = useAuthStore();
    const { members, fetchMembers, addMember, isLoading } = useMemberStore();
    const { trainers, fetchTrainers } = useTrainerStore(); // Fetch trainers for stats
    const navigate = useNavigate(); 
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    const [formData, setFormData] = useState({ 
        name: "", 
        age: "", 
        phone: "", 
        plan: "1 Month", 
        date: "",
        paidAmount: "", 
        paymentMethod: "Cash" 
    });

    useEffect(() => {
        fetchMembers();
        fetchTrainers(); // Sync trainer count
    }, [fetchMembers, fetchTrainers]);

    const handleAddMember = async (e) => {
        e.preventDefault();
        const submissionData = { ...formData, paidAmount: Number(formData.paidAmount) };
        
        const res = await addMember(submissionData);
        if (res.success) {
            toast.success("Member registered successfully!");
            setIsModalOpen(false);
            setFormData({ name: "", age: "", phone: "", plan: "1 Month", date: "", paidAmount: "", paymentMethod: "Cash" });
        } else {
            toast.error("Failed to add member");
        }
    };

    // Dynamic Stats Logic
    const stats = [
        { title: "Total Members", value: members.length, color: "text-violet-400" },
        { 
            title: "Staff/Trainers", 
            value: trainers.length, 
            color: "text-blue-400" 
        }, 
        { 
            title: "New This Month", 
            value: members.filter(m => {
                const date = new Date(m.startDate);
                const now = new Date();
                return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
            }).length, 
            color: "text-emerald-400" 
        },
        { 
            title: "Revenue", 
            value: `₹${members.reduce((acc, curr) => acc + (Number(curr.paidAmount) || 0), 0).toLocaleString()}`, 
            color: "text-amber-400" 
        },
    ];

    return (
        <div className="min-h-screen bg-[#050505] text-white px-6 py-8 relative overflow-x-hidden">
            {/* Background Glow */}
            <div className='absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none'>
                <div className='absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-violet-500/10 rounded-full blur-[120px]' />
                <div className='absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]' />
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto relative z-10">
                
                {/* HEADER */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
                    <div>
                        <h1 className="text-4xl font-extrabold tracking-tight italic uppercase">
                            SAM&apos;S <span className="text-violet-400">GYM</span>
                        </h1>
                        <p className="text-gray-400 mt-1 uppercase text-xs font-black tracking-widest">
                            Admin: <span className="text-white">{user?.name}</span>
                        </p>
                    </div>
                    <button onClick={logout} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition-all font-black text-xs uppercase tracking-widest">
                        <LogOut size={18} /> Logout
                    </button>
                </div>

                {/* STATS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
                    {stats.map((item, i) => (
                        <StatCard key={item.title} item={item} index={i} />
                    ))}
                </div>

                {/* ACTION CARDS GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    <ActionCard 
                        icon={<UserPlus size={24} />} 
                        title="Add Member" 
                        desc="Register new member & payment" 
                        color="bg-violet-500/10 text-violet-400"
                        hoverColor="group-hover:bg-violet-500"
                        onClick={() => setIsModalOpen(true)}
                    />
                    <ActionCard 
                        icon={<Users size={24} />} 
                        title="View Members" 
                        desc="Manage status and renewals" 
                        color="bg-emerald-500/10 text-emerald-400"
                        hoverColor="group-hover:bg-emerald-500"
                        onClick={() => navigate("/view-members")} 
                    />
                    <ActionCard 
                        icon={<UsersRound size={24} />} 
                        title="Trainers" 
                        desc="Manage staff & specializations" 
                        color="bg-blue-500/10 text-blue-400"
                        hoverColor="group-hover:bg-blue-500"
                        onClick={() => navigate("/trainers")} 
                    />
                    <ActionCard 
                        icon={<CreditCard size={24} />} 
                        title="Payments" 
                        desc="Review collection history" 
                        color="bg-amber-500/10 text-amber-400"
                        hoverColor="group-hover:bg-amber-500"
                        onClick={() => navigate("/payments")} 
                    />
                </div>
            </motion.div>

            {/* REGISTRATION MODAL */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/90 backdrop-blur-md">
                        <motion.div 
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-[#0a0a0a] border border-white/10 p-8 rounded-[2.5rem] w-full max-w-md shadow-2xl relative"
                        >
                            <style>{`select option { background: #0a0a0a; color: white; }`}</style>

                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-2xl font-bold tracking-tight italic uppercase">Register <span className="text-violet-500">Member</span></h2>
                                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white/5 rounded-full text-gray-400 hover:text-white transition-all">
                                    <X size={20}/>
                                </button>
                            </div>

                            <form onSubmit={handleAddMember} className="space-y-4">
                                <ModalInput icon={<User size={18}/>} placeholder="Full Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                                
                                <div className="grid grid-cols-2 gap-4">
                                    <ModalInput icon={<Hash size={18}/>} placeholder="Age" type="number" value={formData.age} onChange={(e) => setFormData({...formData, age: e.target.value})} required />
                                    <ModalInput icon={<Phone size={18}/>} placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} required />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="relative">
                                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-400" size={18} />
                                        <select 
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-violet-500 transition-all appearance-none text-sm font-bold"
                                            value={formData.plan}
                                            onChange={(e) => setFormData({...formData, plan: e.target.value})}
                                        >
                                            <option value="1 Month">1 Month</option>
                                            <option value="3 Months">3 Months</option>
                                            <option value="6 Months">6 Months</option>
                                            <option value="1 Year">1 Year</option>
                                        </select>
                                    </div>
                                    <ModalInput icon={<Calendar size={18}/>} type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} required />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <ModalInput 
                                        icon={<DollarSign size={18}/>} 
                                        placeholder="Amount Paid" 
                                        type="number" 
                                        value={formData.paidAmount} 
                                        onChange={(e) => setFormData({...formData, paidAmount: e.target.value})} 
                                        required 
                                    />
                                    <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
                                        {["Cash", "Online"].map((m) => (
                                            <button
                                                key={m}
                                                type="button"
                                                onClick={() => setFormData({...formData, paymentMethod: m})}
                                                className={`flex-1 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${formData.paymentMethod === m ? 'bg-violet-600 text-white' : 'text-gray-500'}`}
                                            >
                                                {m}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                
                                <button 
                                    type="submit" 
                                    disabled={isLoading}
                                    className="w-full py-4 mt-2 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 rounded-2xl font-black text-xs uppercase tracking-widest text-white transition-all shadow-xl shadow-violet-600/20 flex items-center justify-center gap-2"
                                >
                                    {isLoading ? <Loader className="animate-spin" size={20}/> : "Confirm Registration"}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

const StatCard = ({ item, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="rounded-3xl p-7 border border-white/5 bg-white/5 backdrop-blur-sm"
    >
        <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em]">{item.title}</p>
        <p className={`mt-3 text-4xl font-bold italic tracking-tighter ${item.color || "text-violet-400"}`}>{item.value}</p>
    </motion.div>
);

const ActionCard = ({ icon, title, desc, onClick, color, hoverColor }) => (
    <motion.div
        whileHover={{ scale: 1.02, y: -5, backgroundColor: "rgba(255,255,255,0.04)" }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className="cursor-pointer rounded-[2.5rem] p-8 border border-white/5 bg-white/5 transition-all group shadow-lg flex flex-col items-center text-center lg:items-start lg:text-left"
    >
        <div className={`mb-6 w-14 h-14 flex items-center justify-center rounded-2xl transition-all duration-300 ${color} ${hoverColor} group-hover:text-white`}>
            {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-100 uppercase italic tracking-tight">{title}</h3>
        <p className="text-gray-500 text-xs mt-2 leading-relaxed font-medium">{desc}</p>
    </motion.div>
);

const ModalInput = ({ icon, ...props }) => (
    <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-400">{icon}</div>
        <input 
            {...props}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-violet-500 transition text-sm font-bold placeholder:text-gray-600"
        />
    </div>
);

export default DashboardPage;