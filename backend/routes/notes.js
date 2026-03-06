import express from 'express';
import { body } from 'express-validator';
import {
  getNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
} from '../controllers/noteController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import collaboratorRoutes from './collaborators.js';

const router = express.Router();

// Validation rules
const createNoteValidation = [
  body('title').optional().trim(),
  body('content').optional().trim(),
];

const updateNoteValidation = [
  body('title').optional().trim(),
  body('content').optional().trim(),
];

// Mount collaborator routes
router.use('/:noteId/collaborators', protect, collaboratorRoutes);

// Routes
router.get('/', protect, getNotes);
router.post('/', protect, createNoteValidation, validate, createNote);
router.get('/:id', protect, getNoteById);
router.put('/:id', protect, updateNoteValidation, validate, updateNote);
router.delete('/:id', protect, deleteNote);

export default router;
