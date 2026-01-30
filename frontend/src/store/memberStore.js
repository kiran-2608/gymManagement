import { create } from "zustand";
import axios from "axios";

const API_URL = "http://localhost:5000/api/members";
axios.defaults.withCredentials = true;

export const useMemberStore = create((set) => ({
    members: [],
    isLoading: false,
    error: null,

    fetchMembers: async () => {
        set({ isLoading: true, error: null });
        try {
            const response = await axios.get(`${API_URL}/`);
            set({ members: response.data.members, isLoading: false });
        } catch (error) {
            set({ error: error.response?.data?.message || "Error fetching members", isLoading: false });
        }
    },

    addMember: async (memberData) => {
        set({ isLoading: true, error: null });
        try {
            const response = await axios.post(`${API_URL}/add`, memberData);
            set((state) => ({
                members: [response.data.member, ...state.members],
                isLoading: false,
            }));
            return { success: true };
        } catch (error) {
            set({ error: error.response?.data?.message || "Error adding member", isLoading: false });
            return { success: false };
        }
    },

    updateMember: async (id, updatedData) => {
        set({ isLoading: true });
        try {
            // Path matches router.put("/update/:id")
            const response = await axios.put(`${API_URL}/update/${id}`, updatedData);
            set((state) => ({
                members: state.members.map((m) => (m._id === id ? response.data.member : m)),
                isLoading: false,
            }));
            return { success: true };
        } catch (error) {
            set({ error: "Update failed", isLoading: false });
            return { success: false };
        }
    },

   deleteMember: async (id) => {
    set({ isLoading: true });
    try {
        // Change this URL to match your backend exactly
        await axios.delete(`http://localhost:5000/api/members/${id}`); 
        
        // This part updates the UI by filtering out the deleted member
        set((state) => ({
            members: state.members.filter((member) => member._id !== id),
            isLoading: false,
        }));
        return { success: true };
    } catch (error) {
        set({ error: error.response?.data?.message || "Error deleting member", isLoading: false });
        return { success: false };
    }
},

// Add this inside your useMemberStore
bulkDeleteMembers: async (ids) => {
    set({ isLoading: true });
    try {
        // Sending an array of IDs to the backend
        await axios.post(`http://localhost:5000/api/members/bulk-delete`, { ids });
        
        set((state) => ({
            members: state.members.filter((m) => !ids.includes(m._id)),
            isLoading: false,
        }));
        return { success: true };
    } catch (error) {
        set({ isLoading: false });
        return { success: false };
    }
},

}));