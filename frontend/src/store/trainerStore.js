import { create } from "zustand";
import axios from "axios";

// Create an axios instance to avoid repeating the base URL and credentials
const API = axios.create({
    baseURL: "http://localhost:5000/api/trainers",
    withCredentials: true, // Crucial for ProtectedRoutes to work
});

export const useTrainerStore = create((set) => ({
    trainers: [],
    loading: false,

    fetchTrainers: async () => {
        set({ loading: true });
        try {
            const res = await API.get("/");
            set({ trainers: res.data, loading: false });
        } catch (error) {
            set({ loading: false });
            console.error("Fetch error:", error);
        }
    },

    addTrainer: async (data) => {
        try {
            // Note: If your backend app.use is '/api/trainers', this hits '/api/trainers/add'
            const res = await API.post("/add", data);
            set((state) => ({ trainers: [res.data, ...state.trainers] }));
            return { success: true };
        } catch (error) {
            console.error("Add Trainer Error:", error.response?.data || error.message);
            return { success: false, error: error.response?.data?.message || "Server Error" };
        }
    },

    deleteTrainer: async (id) => {
        try {
            await API.delete(`/${id}`);
            set((state) => ({
                trainers: state.trainers.filter((t) => t._id !== id)
            }));
            return { success: true };
        } catch (error) {
            return { success: false };
        }
    },

    updateTrainer: async (id, data) => {
        try {
            const res = await API.put(`/${id}`, data);
            set((state) => ({
                trainers: state.trainers.map((t) => (t._id === id ? res.data : t))
            }));
            return { success: true };
        } catch (error) {
            return { success: false };
        }
    }
}));