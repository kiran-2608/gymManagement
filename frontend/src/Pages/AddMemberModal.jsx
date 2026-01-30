import { useState } from "react";
import { motion } from "framer-motion";
import { useMemberStore } from "../store/memberStore";
import { useNavigate } from "react-router-dom";
import { User, Phone, Hash, Calendar, Banknote, X } from "lucide-react";
import toast from "react-hot-toast";

const AddMemberPage = () => {
    const [formData, setFormData] = useState({
        name: "",
        age: "",
        phone: "",
        plan: "1 Month",
        date: "",
        paidAmount: "",
        paymentMethod: "Cash",
    });

    const { addMember, isLoading } = useMemberStore();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const memberData = {
                ...formData,
                age: Number(formData.age),
                paidAmount: Number(formData.paidAmount)
            };
            const res = await addMember(memberData);
            if (res.success) {
                toast.success("Member Registered Successfully");
                navigate("/members");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6">
            {/* Custom CSS to force dropdown visibility */}
            <style>
                {`
                    select option {
                        background-color: #0f0f0f !important;
                        color: white !important;
                    }
                `}
            </style>

            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#0f0f0f] border border-white/10 p-8 rounded-[2.5rem] w-full max-w-md shadow-2xl relative"
            >
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold italic uppercase">Register <span className="text-violet-500">Member</span></h2>
                    <button onClick={() => navigate("/members")} className="p-2 text-gray-500 hover:text-white transition-colors">
                        <X size={20}/>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500/50" size={18} />
                        <input 
                            type="text" required placeholder="Full Name"
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-violet-500 font-bold text-white transition-all"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="relative">
                            <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500/50" size={18} />
                            <input 
                                type="number" required placeholder="Age"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-violet-500 font-bold text-white transition-all"
                                value={formData.age}
                                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                            />
                        </div>
                        <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500/50" size={18} />
                            <input 
                                type="text" required placeholder="Phone"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-violet-500 font-bold text-white transition-all"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="relative">
                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500/50" size={18} />
                            <select 
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-violet-500 font-bold text-white appearance-none transition-all"
                                value={formData.plan}
                                onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                            >
                                <option value="1 Month">1 Month</option>
                                <option value="3 Months">3 Months</option>
                                <option value="6 Months">6 Months</option>
                                <option value="1 Year">1 Year</option>
                            </select>
                        </div>
                        <div className="relative">
                            <input 
                                type="date" required
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-4 outline-none focus:border-violet-500 font-bold text-white transition-all"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="relative">
                            <Banknote className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500/50" size={18} />
                            <input 
                                type="number" required placeholder="Amount"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-violet-500 font-bold text-white transition-all"
                                value={formData.paidAmount}
                                onChange={(e) => setFormData({ ...formData, paidAmount: e.target.value })}
                            />
                        </div>
                        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
                            {["Cash", "Online"].map((method) => (
                                <button
                                    key={method}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, paymentMethod: method })}
                                    className={`flex-1 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${
                                        formData.paymentMethod === method ? "bg-violet-600 text-white" : "text-gray-500"
                                    }`}
                                >
                                    {method}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled={isLoading}
                        className="w-full py-4 bg-violet-600 hover:bg-violet-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-lg shadow-violet-600/20"
                    >
                        {isLoading ? "Processing..." : "Confirm Registration"}
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default AddMemberPage;