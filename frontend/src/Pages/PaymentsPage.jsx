// import { motion, AnimatePresence } from "framer-motion";
// import { useState, useMemo } from "react";
// import { useMemberStore } from "../store/memberStore";
// import { 
//     ArrowLeft, IndianRupee, CreditCard, Banknote, 
//     Calendar, ChevronLeft, ChevronRight, TrendingUp, Filter
// } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { 
//     PieChart, Pie, Cell, ResponsiveContainer, Tooltip, 
//     Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid 
// } from "recharts";

// const PaymentsPage = () => {
//     const { members } = useMemberStore();
//     const navigate = useNavigate();

//     // --- FILTER STATE ---
//     const now = new Date();
//     const [selectedMonth, setSelectedMonth] = useState(now.getMonth());
//     const [selectedYear, setSelectedYear] = useState(now.getFullYear());

//     // --- PAGINATION STATE ---
//     const [currentPage, setCurrentPage] = useState(1);
//     const itemsPerPage = 5;

//     // --- MONTHS ARRAY ---
//     const months = [
//         "January", "February", "March", "April", "May", "June",
//         "July", "August", "September", "October", "November", "December"
//     ];

//     // --- FILTERED DATA LOGIC ---
//     const filteredMembers = useMemo(() => {
//         return members.filter(m => {
//             const d = new Date(m.startDate);
//             return d.getMonth() === selectedMonth && d.getFullYear() === selectedYear;
//         });
//     }, [members, selectedMonth, selectedYear]);

//     // 1. Totals based on Filter
//     const totalRevenue = filteredMembers.reduce((sum, m) => sum + (Number(m.paidAmount) || 0), 0);
//     const cashTotal = filteredMembers.filter(m => m.paymentMethod === "Cash").reduce((sum, m) => sum + (Number(m.paidAmount) || 0), 0);
//     const onlineTotal = filteredMembers.filter(m => m.paymentMethod === "Online").reduce((sum, m) => sum + (Number(m.paidAmount) || 0), 0);

//     const methodData = [
//         { name: "Cash", value: cashTotal, color: "#8b5cf6" },
//         { name: "Online", value: onlineTotal, color: "#10b981" },
//     ];

//     // 2. Yearly Overview (Comparison)
//     const yearlyTotal = members
//         .filter(m => new Date(m.startDate).getFullYear() === selectedYear)
//         .reduce((sum, m) => sum + (Number(m.paidAmount) || 0), 0);

//     const incomeStats = [
//         { name: months[selectedMonth], value: totalRevenue, color: "#3b82f6" },
//         { name: `Total ${selectedYear}`, value: yearlyTotal, color: "#f59e0b" }
//     ];

//     // --- PAGINATION LOGIC ---
//     const paymentHistory = [...filteredMembers]
//         .filter(m => m.paidAmount > 0)
//         .sort((a, b) => new Date(b.startDate) - new Date(a.startDate));

//     const totalPages = Math.ceil(paymentHistory.length / itemsPerPage) || 1;
//     const currentTransactions = paymentHistory.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

//     return (
//         <div className="min-h-screen bg-[#050505] text-white px-6 py-8 relative">
//             <div className='absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none' />

//             <div className="max-w-7xl mx-auto relative z-10">
//                 {/* HEADER & FILTER */}
//                 <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
//                     <div className="flex items-center gap-5">
//                         <button onClick={() => navigate("/dashboard")} className="p-3 bg-white/5 border border-white/10 rounded-2xl hover:bg-violet-600 transition-all">
//                             <ArrowLeft size={20} />
//                         </button>
//                         <h1 className="text-3xl font-bold italic uppercase tracking-tighter">
//                             Revenue <span className="text-violet-500">Analytics</span>
//                         </h1>
//                     </div>

//                     <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-2 rounded-2xl">
//                         <Filter size={16} className="ml-2 text-violet-400" />
//                         <select 
//                             value={selectedMonth}
//                             onChange={(e) => {setSelectedMonth(parseInt(e.target.value)); setCurrentPage(1);}}
//                             className="bg-transparent outline-none text-xs font-black uppercase tracking-widest cursor-pointer pr-4"
//                         >
//                             {months.map((m, i) => <option key={m} value={i} className="bg-neutral-900">{m}</option>)}
//                         </select>
//                         <div className="h-4 w-[1px] bg-white/10" />
//                         <select 
//                             value={selectedYear}
//                             onChange={(e) => {setSelectedYear(parseInt(e.target.value)); setCurrentPage(1);}}
//                             className="bg-transparent outline-none text-xs font-black uppercase tracking-widest cursor-pointer"
//                         >
//                             <option value={2024} className="bg-neutral-900">2024</option>
//                             <option value={2025} className="bg-neutral-900">2025</option>
//                             <option value={2026} className="bg-neutral-900">2026</option>
//                         </select>
//                     </div>
//                 </div>

//                 {/* FINANCIAL SUMMARY */}
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
//                     <SummaryCard title={`Income (${months[selectedMonth]})`} value={`₹${totalRevenue.toLocaleString()}`} icon={<IndianRupee size={24}/>} color="text-violet-400" bg="bg-violet-500/10" />
//                     <SummaryCard title="Monthly Cash" value={`₹${cashTotal.toLocaleString()}`} icon={<Banknote size={24}/>} color="text-emerald-400" bg="bg-emerald-500/10" />
//                     <SummaryCard title="Monthly Online" value={`₹${onlineTotal.toLocaleString()}`} icon={<CreditCard size={24}/>} color="text-blue-400" bg="bg-blue-500/10" />
//                 </div>

//                 {/* CHARTS */}
//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
//                     <ChartContainer title="Payment Method Split">
//                         <ResponsiveContainer width="100%" height={220}>
//                             <PieChart>
//                                 <Pie data={methodData} innerRadius={60} outerRadius={80} paddingAngle={8} dataKey="value" animationDuration={1000}>
//                                     {methodData.map((entry, index) => <Cell key={index} fill={entry.color} />)}
//                                 </Pie>
//                                 <Tooltip 
//                                     formatter={(value) => `₹${value.toLocaleString()}`}
//                                     contentStyle={{ backgroundColor: '#171717', border: '1px solid #ffffff10', borderRadius: '12px' }} 
//                                     itemStyle={{ color: '#ffffff', fontWeight: 'bold' }} 
//                                 />
//                                 <Legend wrapperStyle={{ color: '#fff', fontSize: '12px' }} />
//                             </PieChart>
//                         </ResponsiveContainer>
//                     </ChartContainer>

//                     <ChartContainer title="Monthly vs Yearly">
//                         <ResponsiveContainer width="100%" height={220}>
//                             <BarChart data={incomeStats}>
//                                 <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
//                                 <XAxis dataKey="name" stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
//                                 <YAxis stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
//                                 <Tooltip 
//                                     cursor={{fill: '#ffffff05'}} 
//                                     formatter={(value) => `₹${value.toLocaleString()}`}
//                                     contentStyle={{ backgroundColor: '#171717', border: '1px solid #ffffff10', borderRadius: '12px' }} 
//                                     itemStyle={{ color: '#ffffff', fontWeight: 'bold' }}
//                                 />
//                                 <Bar dataKey="value" radius={[10, 10, 0, 0]} barSize={40}>
//                                     {incomeStats.map((entry, index) => <Cell key={index} fill={entry.color} />)}
//                                 </Bar>
//                             </BarChart>
//                         </ResponsiveContainer>
//                     </ChartContainer>
//                 </div>

//                 {/* TRANSACTIONS TABLE */}
//                 <div className="bg-neutral-900/40 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl">
//                     <div className="px-8 py-6 border-b border-white/5 flex justify-between items-center">
//                         <h2 className="text-lg font-bold italic uppercase">Transactions for <span className="text-violet-500">{months[selectedMonth]}</span></h2>
//                         <div className="flex items-center gap-2 text-gray-500">
//                             <TrendingUp size={16} />
//                             <span className="text-[10px] font-black uppercase">{paymentHistory.length} Payments</span>
//                         </div>
//                     </div>
                    
//                     <div className="overflow-x-auto min-h-[400px]">
//                         <table className="w-full text-left">
//                             <thead className="bg-white/[0.02] text-gray-500 text-[10px] uppercase tracking-[0.2em] font-black">
//                                 <tr>
//                                     <th className="px-8 py-5">Member</th>
//                                     <th className="px-8 py-5">Date</th>
//                                     <th className="px-8 py-5">Method</th>
//                                     <th className="px-8 py-5 text-right">Amount</th>
//                                 </tr>
//                             </thead>
//                             <tbody className="divide-y divide-white/5">
//                                 <AnimatePresence mode="wait">
//                                     {currentTransactions.length > 0 ? (
//                                         currentTransactions.map((payment, idx) => (
//                                             <motion.tr 
//                                                 initial={{ opacity: 0, x: -10 }}
//                                                 animate={{ opacity: 1, x: 0 }}
//                                                 exit={{ opacity: 0, x: 10 }}
//                                                 transition={{ delay: idx * 0.05 }}
//                                                 key={payment._id} 
//                                                 className="hover:bg-white/[0.02] transition-colors"
//                                             >
//                                                 <td className="px-8 py-5">
//                                                     <p className="font-bold">{payment.name}</p>
//                                                     <p className="text-[10px] text-gray-500 uppercase">{payment.plan}</p>
//                                                 </td>
//                                                 <td className="px-8 py-5 text-sm text-gray-400">
//                                                     {new Date(payment.startDate).toLocaleDateString('en-GB')}
//                                                 </td>
//                                                 <td className="px-8 py-5">
//                                                     <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase border ${
//                                                         payment.paymentMethod === "Online" ? "text-blue-400 border-blue-500/20 bg-blue-500/5" : "text-emerald-400 border-emerald-500/20 bg-emerald-500/5"
//                                                     }`}>
//                                                         {payment.paymentMethod || "Cash"}
//                                                     </span>
//                                                 </td>
//                                                 <td className="px-8 py-5 text-right font-bold text-lg">₹{payment.paidAmount}</td>
//                                             </motion.tr>
//                                         ))
//                                     ) : (
//                                         <tr>
//                                             <td colSpan="4" className="px-8 py-20 text-center text-gray-500 uppercase text-xs font-black tracking-widest">
//                                                 No transactions found for this month
//                                             </td>
//                                         </tr>
//                                     )}
//                                 </AnimatePresence>
//                             </tbody>
//                         </table>
//                     </div>

//                     {/* PAGINATION */}
//                     <div className="px-8 py-5 bg-white/[0.02] border-t border-white/5 flex justify-between items-center">
//                         <p className="text-[10px] font-black text-gray-500 uppercase">
//                             Page <span className="text-white">{currentPage}</span> of {totalPages}
//                         </p>
//                         <div className="flex gap-2">
//                             <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} className="p-2 bg-white/5 border border-white/10 rounded-xl hover:bg-violet-600 disabled:opacity-20 transition-all">
//                                 <ChevronLeft size={18} />
//                             </button>
//                             <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} className="p-2 bg-white/5 border border-white/10 rounded-xl hover:bg-violet-600 disabled:opacity-20 transition-all">
//                                 <ChevronRight size={18} />
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// // Sub-components
// const SummaryCard = ({ title, value, icon, color, bg }) => (
//     <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem] flex items-center gap-5 backdrop-blur-sm">
//         <div className={`p-4 ${bg} ${color} rounded-2xl shadow-lg`}>{icon}</div>
//         <div>
//             <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{title}</p>
//             <p className={`text-2xl font-bold italic ${color}`}>{value}</p>
//         </div>
//     </div>
// );

// const ChartContainer = ({ title, children }) => (
//     <div className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] flex flex-col items-center">
//         <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-6">{title}</h3>
//         {children}
//     </div>
// );

// export default PaymentsPage;

import { useState, useMemo } from "react";
import { useMemberStore } from "../store/memberStore";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
    PieChart, Pie, Cell, ResponsiveContainer,
    Tooltip, Legend, BarChart, Bar,
    XAxis, YAxis, CartesianGrid, LineChart, Line
} from "recharts";

const PaymentsPage = () => {
    const { members } = useMemberStore();
    const navigate = useNavigate();

    const now = new Date();
    const [selectedMonth, setSelectedMonth] = useState("all");
    const [selectedYear, setSelectedYear] = useState(now.getFullYear());
    const [filterType, setFilterType] = useState("month"); 
    const [currentPage, setCurrentPage] = useState(1);

    const itemsPerPage = 5;

    const months = [
        "January","February","March","April","May","June",
        "July","August","September","October","November","December"
    ];

    // ✅ Auto generate available years from DB
    const availableYears = useMemo(() => {
        const years = members.map(m =>
            new Date(m.startDate).getFullYear()
        );
        return [...new Set(years)].sort((a,b)=>b-a);
    }, [members]);

    // ✅ Filtered Members Logic
    const filteredMembers = useMemo(() => {
        if (filterType === "last30") {
            const last30 = new Date();
            last30.setDate(last30.getDate() - 30);
            return members.filter(m =>
                new Date(m.startDate) >= last30
            );
        }

        return members.filter(m => {
            const d = new Date(m.startDate);

            if (selectedMonth === "all") {
                return d.getFullYear() === selectedYear;
            }

            return (
                d.getMonth() === Number(selectedMonth) &&
                d.getFullYear() === selectedYear
            );
        });
    }, [members, selectedMonth, selectedYear, filterType]);

    // ✅ Totals
    const totalRevenue = filteredMembers.reduce(
        (sum, m) => sum + (Number(m.paidAmount) || 0),
        0
    );

    const cashTotal = filteredMembers
        .filter(m => m.paymentMethod === "Cash")
        .reduce((sum, m) => sum + Number(m.paidAmount), 0);

    const onlineTotal = filteredMembers
        .filter(m => m.paymentMethod === "Online")
        .reduce((sum, m) => sum + Number(m.paidAmount), 0);

    const methodData = [
        { name: "Cash", value: cashTotal, color: "#8b5cf6" },
        { name: "Online", value: onlineTotal, color: "#10b981" },
    ];

    // ✅ Last 12 Months Graph Data
    const last12MonthsData = useMemo(() => {
        const data = [];
        for (let i = 11; i >= 0; i--) {
            const date = new Date();
            date.setMonth(date.getMonth() - i);
            const month = date.getMonth();
            const year = date.getFullYear();

            const total = members
                .filter(m => {
                    const d = new Date(m.startDate);
                    return d.getMonth() === month &&
                           d.getFullYear() === year;
                })
                .reduce((sum, m) => sum + Number(m.paidAmount), 0);

            data.push({
                name: `${months[month]} ${year}`,
                value: total
            });
        }
        return data;
    }, [members]);

    // Pagination
    const totalPages = Math.ceil(filteredMembers.length / itemsPerPage) || 1;
    const currentTransactions = filteredMembers.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div className="min-h-screen bg-[#050505] text-white px-6 py-8">
            <div className="max-w-7xl mx-auto">

                {/* HEADER */}
                <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-5">
                        <button
                            onClick={() => navigate("/dashboard")}
                            className="p-3 bg-white/5 border border-white/10 rounded-2xl"
                        >
                            <ArrowLeft size={20}/>
                        </button>
                        <h1 className="text-3xl font-bold uppercase">
                            Revenue Analytics
                        </h1>
                    </div>
                </div>

                {/* FILTERS */}
                <div className="flex gap-4 mb-8 flex-wrap">

                    <select
                        value={filterType}
                        onChange={(e)=>{
                            setFilterType(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="bg-neutral-900 border border-white/10 px-4 py-2 rounded-xl"
                    >
                        <option value="month">Monthly</option>
                        <option value="last30">Last 30 Days</option>
                    </select>

                    {filterType === "month" && (
                        <>
                            <select
                                value={selectedMonth}
                                onChange={(e)=>{
                                    setSelectedMonth(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="bg-neutral-900 border border-white/10 px-4 py-2 rounded-xl"
                            >
                                <option value="all">All Months</option>
                                {months.map((m,i)=>(
                                    <option key={i} value={i}>{m}</option>
                                ))}
                            </select>

                            <select
                                value={selectedYear}
                                onChange={(e)=>{
                                    setSelectedYear(Number(e.target.value));
                                    setCurrentPage(1);
                                }}
                                className="bg-neutral-900 border border-white/10 px-4 py-2 rounded-xl"
                            >
                                {availableYears.map(year=>(
                                    <option key={year} value={year}>{year}</option>
                                ))}
                            </select>
                        </>
                    )}
                </div>

                {/* TOTAL CARD */}
                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl mb-10">
                    <h2 className="text-sm text-gray-400 mb-2">Total Revenue</h2>
                    <p className="text-3xl font-bold text-emerald-400">
                        ₹{totalRevenue.toLocaleString()}
                    </p>
                </div>

                {/* PIE CHART */}
                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl mb-10">
                    <h3 className="text-sm text-gray-400 mb-4">Payment Split</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie
                                data={methodData}
                                innerRadius={70}
                                outerRadius={90}
                                dataKey="value"
                            >
                                {methodData.map((entry, index) => (
                                    <Cell key={index} fill={entry.color}/>
                                ))}
                            </Pie>
                            <Tooltip formatter={(v)=>`₹${v.toLocaleString()}`}/>
                            <Legend/>
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* LAST 12 MONTHS GRAPH */}
                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl mb-10">
                    <h3 className="text-sm text-gray-400 mb-4">
                        Last 12 Months Revenue
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={last12MonthsData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10"/>
                            <XAxis dataKey="name" stroke="#aaa"/>
                            <YAxis stroke="#aaa"/>
                            <Tooltip formatter={(v)=>`₹${v.toLocaleString()}`}/>
                            <Line type="monotone" dataKey="value" stroke="#8b5cf6"/>
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* TABLE */}
                <div className="bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-white/5 text-xs uppercase">
                            <tr>
                                <th className="p-4">Member</th>
                                <th>Date</th>
                                <th>Method</th>
                                <th className="text-right p-4">Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentTransactions.map((m)=>(
                                <tr key={m._id} className="border-t border-white/5">
                                    <td className="p-4">{m.name}</td>
                                    <td>{new Date(m.startDate).toLocaleDateString("en-GB")}</td>
                                    <td>{m.paymentMethod}</td>
                                    <td className="text-right p-4 font-bold">
                                        ₹{m.paidAmount}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    );
};

export default PaymentsPage;

