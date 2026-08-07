import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { 
  getLeads, 
  createLead, 
  updateLeadStatus, 
  deleteLead,
  addLeadNote 
} from '../controllers/leadController.js';

const router = express.Router();

router.get('/', authMiddleware, getLeads);
router.post('/', authMiddleware, createLead);
router.patch('/:id/status', authMiddleware, updateLeadStatus);
router.post('/:id/notes', authMiddleware, addLeadNote);
router.delete('/:id', authMiddleware, deleteLead);

export default router;