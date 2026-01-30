import mongoose from 'mongoose';

const trainerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    specialization: { type: String, required: true },
    phone: { type: String, required: true },
    shift: { type: String, enum: ['Morning', 'Evening', 'Full-Day'], default: 'Morning' },
    salary: { type: Number, required: true },
    joinedDate: { type: Date, default: Date.now }
});

const Trainer = mongoose.model('Trainer', trainerSchema);
export default Trainer;