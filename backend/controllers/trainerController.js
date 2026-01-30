import Trainer from '../models/Trainer.js';

export const addTrainer = async (req, res) => {
    try {
        const trainer = new Trainer(req.body);
        await trainer.save();
        res.status(201).json(trainer);
    } catch (error) {
        res.status(400).json({ message: "Failed to add trainer", error: error.message });
    }
};

export const getAllTrainers = async (req, res) => {
    try {
        const trainers = await Trainer.find().sort({ joinedDate: -1 });
        res.status(200).json(trainers);
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

export const updateTrainer = async (req, res) => {
    try {
        const updatedTrainer = await Trainer.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true }
        );
        res.status(200).json(updatedTrainer);
    } catch (error) {
        res.status(400).json({ message: "Update failed", error: error.message });
    }
};

export const deleteTrainer = async (req, res) => {
    try {
        await Trainer.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Trainer deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Deletion failed", error: error.message });
    }
};