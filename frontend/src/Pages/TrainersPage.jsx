import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
    ArrowLeft, UserPlus, Dumbbell, Phone, 
    Trash2, Edit3, Search, AlertCircle 
} from "lucide-react";
import { useTrainerStore } from "../store/trainerStore";
import AddTrainerModal from "../components/AddTrainerModal";

const TrainersPage = () => {
    const navigate = useNavigate();
    const { trainers, fetchTrainers, deleteTrainer } = useTrainerStore();
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedTrainerForEdit, setSelectedTrainerForEdit] = useState(null);

    useEffect(() => {
        fetchTrainers();
    }, [fetchTrainers]);

    const filteredTrainers = trainers.filter(t => 
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.specialization.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleEdit = (trainer) => {
        setSelectedTrainerForEdit(trainer);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to remove this trainer?")) {
            await deleteTrainer(id);
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedTrainerForEdit(null);
    };

    return (
        <div className="min-h-screen bg-[#050505] text-white px-6 py-8 relative overflow-hidden">
            <div className='absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none' />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* --- HEADER --- */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div className="flex items-center gap-5">
                        <button onClick={() => navigate("/dashboard")} className="p-3 bg-white/5 border border-white/10 rounded-2xl hover:bg-blue-600 transition-all group">
                            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <div>
                            <h1 className="text-4xl font-bold italic uppercase tracking-tighter">Gym <span className="text-blue-500">Trainers</span></h1>
                            <p className="text-xs text-gray-500 font-black uppercase tracking-[0.2em] mt-1">{trainers.length} Staff Members</p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <div className="relative w-full sm:w-64">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                            <input 
                                type="text" placeholder="Search trainers..." 
                                value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 outline-none focus:border-blue-500/50 text-sm"
                            />
                        </div>
                        <button onClick={() => setIsModalOpen(true)} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 px-8 py-3.5 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-lg shadow-blue-600/20">
                            <UserPlus size={18} /> Add Trainer
                        </button>
                    </div>
                </div>

                {/* --- TRAINERS GRID --- */}
                <AnimatePresence mode="popLayout">
                    {filteredTrainers.length > 0 ? (
                        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredTrainers.map((t) => (
                                <motion.div 
                                    key={t._id} layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    whileHover={{ y: -8 }}
                                    className="group relative bg-neutral-900/40 border border-white/5 p-8 rounded-[2.5rem] backdrop-blur-xl shadow-2xl hover:border-blue-500/30 transition-all"
                                >
                                    {/* FIX: Improved Action Menu & Badge to avoid overlapping */}
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="p-5 bg-blue-500/10 rounded-3xl text-blue-500 shadow-inner">
                                            <Dumbbell size={28} />
                                        </div>

                                        <div className="flex flex-col items-end gap-3">
                                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                                                <button onClick={() => handleEdit(t)} className="p-2 bg-white/10 hover:bg-blue-500/20 text-blue-400 rounded-xl transition-colors border border-white/10">
                                                    <Edit3 size={16} />
                                                </button>
                                                <button onClick={() => handleDelete(t._id)} className="p-2 bg-white/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-colors border border-white/10">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                            <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-[9px] font-black uppercase tracking-tighter text-blue-400">
                                                {t.shift} Shift
                                            </span>
                                        </div>
                                    </div>

                                    <h3 className="text-2xl font-bold mb-1 tracking-tight">{t.name}</h3>
                                    <p className="text-blue-400/80 text-sm mb-6 font-semibold uppercase tracking-wider">{t.specialization}</p>
                                    
                                    <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                                        <div className="flex items-center gap-3 text-gray-500">
                                            <Phone size={14} />
                                            <span className="text-xs font-medium">{t.phone}</span>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] text-gray-600 font-bold uppercase">Salary</p>
                                            <p className="text-sm font-bold text-emerald-400">₹{t.salary?.toLocaleString()}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-32 bg-white/5 border border-dashed border-white/10 rounded-[3rem]">
                            <AlertCircle size={48} className="text-gray-700 mb-4" />
                            <p className="text-gray-500 uppercase font-black tracking-widest text-sm">No Trainers Found</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <AddTrainerModal isOpen={isModalOpen} onClose={handleCloseModal} editData={selectedTrainerForEdit} />
        </div>
    );
};

export default TrainersPage;