import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useMemberStore } from "../store/memberStore";
import { 
    ArrowLeft, Search, ShieldCheck, ShieldAlert, 
    RefreshCw, X, Calendar, Power, PowerOff,
    Trash2, ChevronLeft, ChevronRight, AlertTriangle, Send, UserPen, UserPlus, Banknote, Phone, User
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const MembersPage = () => {
    const { members, fetchMembers, updateMember, deleteMember, bulkDeleteMembers, isLoading } = useMemberStore();
    
    // UI & MODAL STATES
    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("All");
    const [isRenewModalOpen, setIsRenewModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [deleteType, setDeleteType] = useState("single"); 
    const [selectedMember, setSelectedMember] = useState(null);
    
    // FORM STATES
    const [renewData, setRenewData] = useState({ 
        plan: "1 Month", 
        date: new Date().toISOString().split('T')[0], 
        paidAmount: "", 
        paymentMethod: "Cash" 
    });
    const [editData, setEditData] = useState({ name: "", phone: "", age: "", plan: "" });

    // SELECTION & PAGINATION
    const [selectedIds, setSelectedIds] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    const navigate = useNavigate();

    useEffect(() => { fetchMembers(); }, [fetchMembers]);
    
    useEffect(() => { 
        setCurrentPage(1); 
        setSelectedIds([]); 
    }, [searchTerm, filterStatus]);

    // --- HELPERS ---
    const getExpiryDate = (startDate, plan) => {
        if (!startDate) return new Date(); 
        const date = new Date(startDate);
        const monthsToAdd = parseInt(plan);
        if (plan.includes("Year")) {
            date.setFullYear(date.getFullYear() + 1);
        } else {
            date.setMonth(date.getMonth() + monthsToAdd);
        }
        return date;
    };

    const getMemberStatusInfo = (expiryDate, isDeactivated) => {
        if (isDeactivated) return { label: "Suspended", color: "bg-orange-500/10 text-orange-400 border-orange-500/20", icon: <PowerOff size={12}/> };
        const today = new Date();
        const diffDays = Math.ceil((new Date(expiryDate) - today) / (1000 * 60 * 60 * 24));
        
        if (diffDays <= 0) return { label: "Expired", color: "bg-red-500/10 text-red-400 border-red-500/20", icon: <ShieldAlert size={12}/> };
        if (diffDays <= 5) return { label: "Due Soon", color: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20", icon: <Calendar size={12}/> };
        return { label: "Active", color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20", icon: <ShieldCheck size={12}/> };
    };

    // --- HANDLERS ---
    const handleEditClick = (member) => {
        setSelectedMember(member);
        setEditData({ name: member.name, phone: member.phone, age: member.age, plan: member.plan });
        setIsEditModalOpen(true);
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        const res = await updateMember(selectedMember._id, editData);
        if (res.success) {
            toast.success("Profile Updated");
            setIsEditModalOpen(false);
        }
    };

    const executeDeletion = async () => {
        let res = deleteType === "single" ? await deleteMember(selectedMember._id) : await bulkDeleteMembers(selectedIds);
        if (res.success) {
            toast.success("Action Successful");
            setSelectedIds([]);
            setIsDeleteModalOpen(false);
        }
    };

    const handleToggleDeactivate = async (member) => {
        const res = await updateMember(member._id, { isDeactivated: !member.isDeactivated });
        if (res.success) toast.success(member.isDeactivated ? "Member Reactivated" : "Member Suspended");
    };

    const handleRenewSubmit = async (e) => {
        e.preventDefault();
        const res = await updateMember(selectedMember._id, { 
            startDate: new Date(renewData.date), 
            plan: renewData.plan, 
            paidAmount: Number(renewData.paidAmount),
            paymentMethod: renewData.paymentMethod,
            isDeactivated: false 
        });
        if (res.success) {
            toast.success("Membership Renewed!");
            setIsRenewModalOpen(false);
            setRenewData({ plan: "1 Month", date: new Date().toISOString().split('T')[0], paidAmount: "", paymentMethod: "Cash" });
        }
    };

    const sendWhatsAppReminder = async (member) => {
        const gymName = "SAM'S GYM";
        const expiry = getExpiryDate(member.startDate, member.plan);
        const expiryStr = expiry.toLocaleDateString('en-GB');
        const message = `*OFFICIAL MEMBERSHIP STATUS*\n\nDear *${member.name}*,\n\nYour *${member.plan}* plan at *${gymName}* is due for renewal on *${expiryStr}*. \n\nPlease visit the reception to continue your fitness journey!\n\nBest Regards,\n*${gymName} Team*`;
        
        await updateMember(member._id, { lastNotified: new Date().toISOString() });
        window.open(`https://wa.me/${member.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`, '_blank');
    };

    // --- FILTER & PAGINATION ---
    const filteredMembers = members.filter((m) => {
        const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || m.phone.includes(searchTerm);
        const status = getMemberStatusInfo(getExpiryDate(m.startDate, m.plan), m.isDeactivated);
        
        if (filterStatus === "All") return matchesSearch;
        if (filterStatus === "Expired") return matchesSearch && (status.label === "Expired" || status.label === "Due Soon") && !m.isDeactivated;
        return matchesSearch && status.label === filterStatus;
    });

    const totalPages = Math.ceil(filteredMembers.length / itemsPerPage);
    const currentMembers = filteredMembers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <div className="min-h-screen bg-[#050505] text-white px-4 md:px-6 py-8 relative selection:bg-violet-500/30">
            <style>{`select option { background-color: #0f0f0f !important; color: white !important; }`}</style>
            
            <div className='absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none' />

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto relative z-10">
                
                {/* HEADER */}
                <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-10">
                    <div className="flex items-center gap-5">
                        <button onClick={() => navigate("/dashboard")} className="p-3 bg-white/5 border border-white/10 rounded-2xl hover:bg-violet-600 transition-all group">
                            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <h1 className="text-3xl font-bold italic uppercase tracking-tighter">Client <span className="text-violet-500">Database</span></h1>
                    </div>
                    
                    <div className="flex flex-col md:flex-row gap-4 w-full lg:w-auto items-center">
                        <button onClick={() => navigate("/add-member")} className="w-full md:w-auto px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white rounded-2xl font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-lg shadow-violet-600/20"><UserPlus size={16} /> Add Member</button>
                        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10 overflow-x-auto max-w-full">
                            {["All", "Active", "Expired", "Suspended"].map((status) => (
                                <button key={status} onClick={() => setFilterStatus(status)} className={`px-4 py-2 rounded-xl text-[10px] whitespace-nowrap font-black uppercase transition-all ${filterStatus === status ? 'bg-violet-600 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}`}>{status}</button>
                            ))}
                        </div>
                        <div className="relative w-full md:w-auto">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500" size={18} />
                            <input type="text" placeholder="Search name or phone..." className="w-full md:w-72 bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 outline-none focus:border-violet-500 text-sm transition-all" onChange={(e) => setSearchTerm(e.target.value)} />
                        </div>
                    </div>
                </div>

                {/* TABLE CONTAINER */}
                <div className="bg-neutral-900/40 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl relative">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left min-w-[800px]">
                            <thead className="bg-white/[0.02] text-gray-500 text-[10px] uppercase tracking-[0.2em] font-black">
                                <tr>
                                    <th className="px-6 py-6 w-10">
                                        <input type="checkbox" className="accent-violet-500 w-4 h-4 rounded" checked={currentMembers.length > 0 && selectedIds.length === currentMembers.length} onChange={() => toggleSelectAll(currentMembers)} />
                                    </th>
                                    <th className="px-4 py-6">Member Details</th>
                                    <th className="px-8 py-6 text-center">Status</th>
                                    <th className="px-8 py-6">Plan & Payment</th>
                                    <th className="px-8 py-6 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {currentMembers.length > 0 ? currentMembers.map((m) => {
                                    const expiry = getExpiryDate(m.startDate, m.plan);
                                    const status = getMemberStatusInfo(expiry, m.isDeactivated);
                                    const isSelected = selectedIds.includes(m._id);
                                    
                                    return (
                                        <tr key={m._id} className={`hover:bg-white/[0.02] transition-colors ${isSelected ? 'bg-violet-600/10' : ''}`}>
                                            <td className="px-6 py-6">
                                                <input type="checkbox" className="accent-violet-500 w-4 h-4 rounded" checked={isSelected} onChange={() => setSelectedIds(prev => isSelected ? prev.filter(id => id !== m._id) : [...prev, m._id])} />
                                            </td>
                                            <td className="px-4 py-6">
                                                <p className="font-bold text-lg leading-tight">{m.name}</p>
                                                <p className="text-xs text-gray-500 mt-1 flex items-center gap-2"><Phone size={10} className="text-violet-500"/> {m.phone} • {m.age}y</p>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex justify-center">
                                                    <span className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[10px] font-black uppercase border ${status.color}`}>{status.icon} {status.label}</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-4">
                                                    <div>
                                                        <p className="text-violet-400 font-bold text-sm">{m.plan}</p>
                                                        <p className="text-[10px] text-gray-500 font-bold uppercase mt-0.5">Exp: {expiry.toLocaleDateString('en-GB')}</p>
                                                    </div>
                                                    <div className="h-8 w-px bg-white/10" />
                                                    <div>
                                                        <p className="text-emerald-400 font-bold text-sm">₹{m.paidAmount || 0}</p>
                                                        <p className="text-[10px] text-gray-400 uppercase mt-0.5">{m.paymentMethod || 'Cash'}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 text-right space-x-2 whitespace-nowrap">
                                                {(status.label === "Due Soon" || status.label === "Expired") && (
                                                    <button onClick={() => sendWhatsAppReminder(m)} className="p-2.5 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white rounded-xl transition-all" title="Send WhatsApp"><Send size={18}/></button>
                                                )}
                                                <button onClick={() => handleToggleDeactivate(m)} title={m.isDeactivated ? "Activate" : "Suspend"} className={`p-2.5 rounded-xl transition-all ${m.isDeactivated ? 'bg-emerald-500/10 text-emerald-400' : 'bg-orange-500/10 text-orange-400'}`}>
                                                    {m.isDeactivated ? <Power size={18}/> : <PowerOff size={18}/>}
                                                </button>
                                                <button onClick={() => handleEditClick(m)} className="p-2.5 bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white rounded-xl transition-all" title="Edit Profile"><UserPen size={18}/></button>
                                                <button onClick={() => { setSelectedMember(m); setIsRenewModalOpen(true); }} className="p-2.5 bg-violet-600/10 text-violet-400 hover:bg-violet-600 hover:text-white rounded-xl transition-all" title="Renew Plan"><RefreshCw size={18}/></button>
                                                <button onClick={() => { setSelectedMember(m); setDeleteType("single"); setIsDeleteModalOpen(true); }} className="p-2.5 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-xl transition-all" title="Delete"><Trash2 size={18}/></button>
                                            </td>
                                        </tr>
                                    );
                                }) : (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-20 text-center text-gray-500 italic uppercase text-xs tracking-widest font-bold">No members found matching your criteria</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* PAGINATION */}
                {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-6 mt-10">
                        <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} className="p-3 bg-white/5 border border-white/10 rounded-2xl disabled:opacity-20 hover:bg-violet-600 transition-all"><ChevronLeft size={20}/></button>
                        <span className="text-xs font-black uppercase tracking-widest text-gray-500">Page <span className="text-white font-bold">{currentPage}</span> of {totalPages}</span>
                        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} className="p-3 bg-white/5 border border-white/10 rounded-2xl disabled:opacity-20 hover:bg-violet-600 transition-all"><ChevronRight size={20}/></button>
                    </div>
                )}
            </motion.div>

            {/* BULK ACTIONS FLOATING BAR */}
            <AnimatePresence>
                {selectedIds.length > 0 && (
                    <motion.div initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }} className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[50] bg-violet-600 px-6 py-4 rounded-3xl shadow-2xl flex items-center gap-6 border border-white/20">
                        <span className="text-xs font-black uppercase tracking-widest">{selectedIds.length} Selected</span>
                        <div className="w-px h-6 bg-white/20" />
                        <button onClick={() => { setDeleteType("bulk"); setIsDeleteModalOpen(true); }} className="flex items-center gap-2 text-xs font-black uppercase hover:opacity-80 transition-opacity"><Trash2 size={16}/> Bulk Delete</button>
                        <button onClick={() => setSelectedIds([])} className="p-1 hover:bg-white/10 rounded-lg"><X size={16}/></button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* RENEW MODAL */}
            <AnimatePresence>
                {isRenewModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
                        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-[#0f0f0f] border border-white/10 p-8 rounded-[2.5rem] w-full max-w-md shadow-2xl relative">
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-2xl font-bold italic uppercase">Renew <span className="text-violet-500">{selectedMember?.name}</span></h2>
                                <button onClick={() => setIsRenewModalOpen(false)} className="p-2 text-gray-500 hover:text-white transition-colors"><X size={20}/></button>
                            </div>
                            <form onSubmit={handleRenewSubmit} className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Plan</label>
                                        <select className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-4 outline-none focus:border-violet-500 font-bold" value={renewData.plan} onChange={(e) => setRenewData({...renewData, plan: e.target.value})}>
                                            {["1 Month", "3 Months", "6 Months", "1 Year"].map(p => <option key={p} value={p}>{p}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Start Date</label>
                                        <input type="date" required className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-4 outline-none focus:border-violet-500 font-bold" value={renewData.date} onChange={(e) => setRenewData({...renewData, date: e.target.value})} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Paid Amount</label>
                                        <div className="relative">
                                            <Banknote className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                                            <input type="number" required placeholder="0.00" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-violet-500 font-bold" value={renewData.paidAmount} onChange={(e) => setRenewData({...renewData, paidAmount: e.target.value})} />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Method</label>
                                        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10 h-[58px]">
                                            {["Cash", "Online"].map((method) => (
                                                <button key={method} type="button" onClick={() => setRenewData({...renewData, paymentMethod: method})} className={`flex-1 rounded-xl text-[10px] font-black uppercase transition-all ${renewData.paymentMethod === method ? 'bg-violet-600 text-white' : 'text-gray-500'}`}>{method}</button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <button type="submit" disabled={isLoading} className="w-full py-4 bg-violet-600 hover:bg-violet-500 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-lg shadow-violet-600/20">
                                    {isLoading ? "Processing..." : "Confirm Renewal"}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* EDIT MODAL */}
            <AnimatePresence>
                {isEditModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
                        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-[#0f0f0f] border border-white/10 p-8 rounded-[2.5rem] w-full max-w-md shadow-2xl relative">
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-2xl font-bold italic uppercase">Edit <span className="text-violet-500">Profile</span></h2>
                                <button onClick={() => setIsEditModalOpen(false)} className="p-2 text-gray-500 hover:text-white transition-colors"><X size={20}/></button>
                            </div>
                            <form onSubmit={handleEditSubmit} className="space-y-5">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                                        <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-violet-500 font-bold" value={editData.name} onChange={(e) => setEditData({...editData, name: e.target.value})} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Phone</label>
                                        <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-4 outline-none focus:border-violet-500 font-bold" value={editData.phone} onChange={(e) => setEditData({...editData, phone: e.target.value})} />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Age</label>
                                        <input type="number" required className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-4 outline-none focus:border-violet-500 font-bold" value={editData.age} onChange={(e) => setEditData({...editData, age: e.target.value})} />
                                    </div>
                                </div>
                                <button type="submit" disabled={isLoading} className="w-full py-4 bg-blue-600 hover:bg-blue-500 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-lg">
                                    {isLoading ? "Saving..." : "Update Details"}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* DELETE MODAL */}
            <AnimatePresence>
                {isDeleteModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md">
                        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-[#0f0f0f] border border-red-500/20 p-8 rounded-[2.5rem] w-full max-w-sm text-center shadow-2xl">
                            <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6"><AlertTriangle size={40} className="text-red-500" /></div>
                            <h2 className="text-2xl font-bold uppercase italic mb-2 tracking-tighter">Are you sure?</h2>
                            <p className="text-gray-400 text-sm mb-8 leading-relaxed">This action cannot be undone. Data for {deleteType === "single" ? "this member" : "selected members"} will be permanently removed.</p>
                            <div className="flex gap-4">
                                <button onClick={() => setIsDeleteModalOpen(false)} className="flex-1 py-4 bg-white/5 rounded-2xl font-black text-[10px] uppercase">Cancel</button>
                                <button onClick={executeDeletion} className="flex-1 py-4 bg-red-600 hover:bg-red-500 rounded-2xl font-black text-[10px] uppercase">Confirm Delete</button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MembersPage;