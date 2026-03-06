import express from 'express';
import { body } from 'express-validator';
import {
  addCollaborator,
  removeCollaborator,
} from '../controllers/collaboratorController.js';
import { validate } from '../middleware/validate.js';

const router = express.Router({ mergeParams: true });

// Validation rules
const addCollaboratorValidation = [
  body('email').isEmail().withMessage('Please provide a valid email'),
];

// Routes
router.post('/', addCollaboratorValidation, validate, addCollaborator);
router.delete('/:collaboratorId', removeCollaborator);

export default router;
