import express from 'express';
// Ensure you add the .js extension to your controller import
import { 
    addTrainer, 
    getAllTrainers, 
    updateTrainer, 
    deleteTrainer 
} from '../controllers/trainerController.js'; 

const router = express.Router();

router.post('/add', addTrainer);
router.get('/', getAllTrainers);
router.put('/:id', updateTrainer);
router.delete('/:id', deleteTrainer);

export default router;