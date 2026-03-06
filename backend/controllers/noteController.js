import Note from '../models/Note.js';
import Collaborator from '../models/Collaborator.js';

// @desc    Get all notes for authenticated user
// @route   GET /api/notes
// @access  Private
export const getNotes = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Build query
    const query = {
      deletedAt: null,
      $or: [
        { owner: req.user._id },
        // Include notes where user is a collaborator
        {
          _id: {
            $in: await Collaborator.find({ user: req.user._id }).distinct('note'),
          },
        },
      ],
    };

    // Add search if provided
    if (search) {
      query.$and = [
        { $text: { $search: search } },
      ];
    }

    // Get notes with collaborators populated
    const notes = await Note.find(query)
      .populate({
        path: 'collaborators',
        populate: {
          path: 'user',
          select: 'name email',
        },
      })
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // Get total count
    const total = await Note.countDocuments(query);

    // Transform notes to match frontend expectations
    const transformedNotes = notes.map((note) => ({
      id: note._id,
      title: note.title,
      content: note.content,
      ownerId: note.owner,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt,
      deletedAt: note.deletedAt,
      collaborators: note.collaborators.map((collab) => ({
        id: collab._id,
        email: collab.user.email,
        name: collab.user.name,
        noteId: note._id,
        createdAt: collab.createdAt,
      })),
    }));

    res.status(200).json({
      notes: transformedNotes,
      total,
      page: parseInt(page),
      limit: parseInt(limit),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single note by ID
// @route   GET /api/notes/:id
// @access  Private
export const getNoteById = async (req, res, next) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      deletedAt: null,
    }).populate({
      path: 'collaborators',
      populate: {
        path: 'user',
        select: 'name email',
      },
    });

    if (!note) {
      return res.status(404).json({
        message: 'Note not found',
      });
    }

    // Check if user is owner or collaborator
    const isOwner = note.owner.toString() === req.user._id.toString();
    const isCollaborator = note.collaborators.some(
      (collab) => collab.user._id.toString() === req.user._id.toString()
    );

    if (!isOwner && !isCollaborator) {
      return res.status(403).json({
        message: 'Not authorized to access this note',
      });
    }

    // Transform note to match frontend expectations
    const transformedNote = {
      id: note._id,
      title: note.title,
      content: note.content,
      ownerId: note.owner,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt,
      deletedAt: note.deletedAt,
      collaborators: note.collaborators.map((collab) => ({
        id: collab._id,
        email: collab.user.email,
        name: collab.user.name,
        noteId: note._id,
        createdAt: collab.createdAt,
      })),
    };

    res.status(200).json(transformedNote);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new note
// @route   POST /api/notes
// @access  Private
export const createNote = async (req, res, next) => {
  try {
    const { title, content } = req.body;

    const note = await Note.create({
      title: title || 'Untitled',
      content: content || '',
      owner: req.user._id,
    });

    const transformedNote = {
      id: note._id,
      title: note.title,
      content: note.content,
      ownerId: note.owner,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt,
      deletedAt: note.deletedAt,
      collaborators: [],
    };

    res.status(201).json(transformedNote);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a note
// @route   PUT /api/notes/:id
// @access  Private
export const updateNote = async (req, res, next) => {
  try {
    const { title, content } = req.body;

    const note = await Note.findOne({
      _id: req.params.id,
      deletedAt: null,
    }).populate({
      path: 'collaborators',
      populate: {
        path: 'user',
        select: 'name email',
      },
    });

    if (!note) {
      return res.status(404).json({
        message: 'Note not found',
      });
    }

    // Check if user is owner or collaborator
    const isOwner = note.owner.toString() === req.user._id.toString();
    const isCollaborator = note.collaborators.some(
      (collab) => collab.user._id.toString() === req.user._id.toString()
    );

    if (!isOwner && !isCollaborator) {
      return res.status(403).json({
        message: 'Not authorized to update this note',
      });
    }

    // Update fields
    if (title !== undefined) note.title = title;
    if (content !== undefined) note.content = content;

    await note.save();

    const transformedNote = {
      id: note._id,
      title: note.title,
      content: note.content,
      ownerId: note.owner,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt,
      deletedAt: note.deletedAt,
      collaborators: note.collaborators.map((collab) => ({
        id: collab._id,
        email: collab.user.email,
        name: collab.user.name,
        noteId: note._id,
        createdAt: collab.createdAt,
      })),
    };

    res.status(200).json(transformedNote);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a note (soft delete)
// @route   DELETE /api/notes/:id
// @access  Private
export const deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      deletedAt: null,
    });

    if (!note) {
      return res.status(404).json({
        message: 'Note not found',
      });
    }

    // Only owner can delete
    if (note.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Not authorized to delete this note',
      });
    }

    // Soft delete
    note.deletedAt = new Date();
    await note.save();

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
