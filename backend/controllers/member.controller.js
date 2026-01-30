import { Member } from "../models/member.model.js";

export const addMember = async (req, res) => {
    try {
        const {
            name,
            age,
            phone,
            plan,
            date,
            paidAmount,
            paymentMethod
        } = req.body;

        if (
            !name ||
            !age ||
            !phone ||
            !plan ||
            !date ||
            paidAmount === undefined ||
            !paymentMethod
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const member = await Member.create({
            name,
            age: Number(age),
            phone,
            plan,
            startDate: new Date(date),
            paidAmount: Number(paidAmount),
            paymentMethod,
            addedBy: req.userId
        });

        res.status(201).json({
            success: true,
            member
        });

    } catch (error) {
        console.error("Add Member Error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

export const getMembers = async (req, res) => {
    try {
        const members = await Member
            .find({ addedBy: req.userId })
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, members });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error" });
    }
};

export const updateMember = async (req, res) => {
    try {
        const member = await Member.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!member) {
            return res.status(404).json({ success: false, message: "Member not found" });
        }

        res.status(200).json({ success: true, member });
    } catch (error) {
        console.error("Update Error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

export const deleteMember = async (req, res) => {
    try {
        const member = await Member.findByIdAndDelete(req.params.id);

        if (!member) {
            return res.status(404).json({ success: false, message: "Member not found" });
        }

        res.status(200).json({ success: true });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error" });
    }
};

export const bulkDeleteMembers = async (req, res) => {
    try {
        const { ids } = req.body;

        if (!Array.isArray(ids)) {
            return res.status(400).json({ success: false, message: "Invalid IDs" });
        }

        await Member.deleteMany({ _id: { $in: ids } });
        res.status(200).json({ success: true });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error" });
    }
};
