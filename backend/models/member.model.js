import mongoose from "mongoose";

const memberSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    phone: { type: String, required: true },

    plan: {
        type: String,
        enum: ["1 Month", "3 Months", "6 Months", "1 Year"],
        required: true
    },

    startDate: { type: Date, required: true },

    paidAmount: {
        type: Number,
        required: true,
        min: 0
    },

    paymentMethod: {
        type: String,
        enum: ["Cash", "Online"],
        required: true
    },

    lastNotified: {
        type: Date,
        default: null
    },

    isDeactivated: {
        type: Boolean,
        default: false
    },

    addedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

export const Member = mongoose.model("Member", memberSchema);
