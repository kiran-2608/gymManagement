import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { X, User, Briefcase, Phone, IndianRupee } from "lucide-react";
import { useTrainerStore } from "../store/trainerStore";
import toast from "react-hot-toast";

const AddTrainerModal = ({ isOpen, onClose, editData = null }) => {
    const { addTrainer, updateTrainer } = useTrainerStore();
    
    const [form, setForm] = useState({ 
        name: "", 
        specialization: "", 
        phone: "", 
        shift: "Morning", 
        salary: "" 
    });

    useEffect(() => {
        if (editData) {
            setForm(editData);
        } else {
            setForm({ name: "", specialization: "", phone: "", shift: "Morning", salary: "" });
        }
    }, [editData, isOpen]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Final Validation & Formatting
        const submissionData = { 
            ...form, 
            salary: Number(form.salary) // Ensure Number type for Mongoose
        };

        const res = editData 
            ? await updateTrainer(editData._id, submissionData)
            : await addTrainer(submissionData);

        if (res.success) {
            toast.success(editData ? "Trainer updated!" : "Trainer registered!");
            onClose();
        } else {
            toast.error(res.error || "Submission failed");
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
            <motion.div 
                initial={{ scale: 0.9, opacity: 0 }} 
                animate={{ scale: 1, opacity: 1 }} 
                className="bg-[#0a0a0a] border border-white/10 w-full max-w-lg rounded-[2.5rem] p-8 relative shadow-2xl"
            >
                <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-white"><X size={20} /></button>
                <h2 className="text-2xl font-bold italic uppercase mb-8 tracking-tighter">
                    {editData ? "Edit" : "Register"} <span className="text-blue-500">Trainer</span>
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500" size={18} />
                        <input 
                            type="text" placeholder="Full Name" required 
                            value={form.name}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-blue-500 transition-all text-sm font-bold" 
                            onChange={(e) => setForm({...form, name: e.target.value})} 
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="relative">
                            <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500" size={18} />
                            <input 
                                type="text" placeholder="Specialization" required 
                                value={form.specialization}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-blue-500 text-sm font-bold" 
                                onChange={(e) => setForm({...form, specialization: e.target.value})} 
                            />
                        </div>
                        <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500" size={18} />
                            <input 
                                type="tel" placeholder="Phone" required 
                                value={form.phone}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-blue-500 text-sm font-bold" 
                                onChange={(e) => setForm({...form, phone: e.target.value})} 
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <select 
                            value={form.shift}
                            className="bg-white/5 border border-white/10 rounded-2xl py-4 px-4 outline-none focus:border-blue-500 text-sm font-bold text-gray-300" 
                            onChange={(e) => setForm({...form, shift: e.target.value})}
                        >
                            <option value="Morning">Morning</option>
                            <option value="Evening">Evening</option>
                            <option value="Full-Day">Full-Day</option>
                        </select>
                        <div className="relative">
                            <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500" size={18} />
                            <input 
                                type="number" placeholder="Salary" required 
                                value={form.salary}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-blue-500 text-sm font-bold" 
                                onChange={(e) => setForm({...form, salary: e.target.value})} 
                            />
                        </div>
                    </div>

                    <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 py-5 rounded-2xl font-black uppercase tracking-widest mt-4 transition-all shadow-lg shadow-blue-500/20 text-xs">
                        {editData ? "Update Trainer Details" : "Confirm Registration"}
                    </button>
                </form>
            </motion.div>
        </div>
    );
};
export default AddTrainerModal;