import Note from '../models/Note.js';
import User from '../models/User.js';
import Collaborator from '../models/Collaborator.js';

// @desc    Add collaborator to a note
// @route   POST /api/notes/:noteId/collaborators
// @access  Private
export const addCollaborator = async (req, res, next) => {
  try {
    const { email } = req.body;
    const { noteId } = req.params;

    // Find the note
    const note = await Note.findOne({
      _id: noteId,
      deletedAt: null,
    });

    if (!note) {
      return res.status(404).json({
        message: 'Note not found',
      });
    }

    // Only owner can add collaborators
    if (note.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Only note owner can add collaborators',
      });
    }

    // Find user by email
    const userToAdd = await User.findOne({ email });

    if (!userToAdd) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    // Check if user is the owner
    if (userToAdd._id.toString() === note.owner.toString()) {
      return res.status(400).json({
        message: 'Cannot add owner as collaborator',
      });
    }

    // Check if already a collaborator
    const existingCollaborator = await Collaborator.findOne({
      note: noteId,
      user: userToAdd._id,
    });

    if (existingCollaborator) {
      return res.status(400).json({
        message: 'User is already a collaborator',
      });
    }

    // Create collaborator
    const collaborator = await Collaborator.create({
      note: noteId,
      user: userToAdd._id,
    });

    // Populate user data
    await collaborator.populate('user', 'name email');

    res.status(201).json({
      id: collaborator._id,
      email: collaborator.user.email,
      name: collaborator.user.name,
      noteId: noteId,
      createdAt: collaborator.createdAt,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove collaborator from a note
// @route   DELETE /api/notes/:noteId/collaborators/:collaboratorId
// @access  Private
export const removeCollaborator = async (req, res, next) => {
  try {
    const { noteId, collaboratorId } = req.params;

    // Find the note
    const note = await Note.findOne({
      _id: noteId,
      deletedAt: null,
    });

    if (!note) {
      return res.status(404).json({
        message: 'Note not found',
      });
    }

    // Only owner can remove collaborators
    if (note.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Only note owner can remove collaborators',
      });
    }

    // Find and delete collaborator
    const collaborator = await Collaborator.findOne({
      _id: collaboratorId,
      note: noteId,
    });

    if (!collaborator) {
      return res.status(404).json({
        message: 'Collaborator not found',
      });
    }

    await collaborator.deleteOne();

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
