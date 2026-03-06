import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      trim: true,
      default: 'Untitled',
    },
    content: {
      type: String,
      default: '',
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
noteSchema.index({ owner: 1, deletedAt: 1 });
noteSchema.index({ title: 'text', content: 'text' });

// Virtual for collaborators
noteSchema.virtual('collaborators', {
  ref: 'Collaborator',
  localField: '_id',
  foreignField: 'note',
});

// Ensure virtuals are included in JSON
noteSchema.set('toJSON', { virtuals: true });
noteSchema.set('toObject', { virtuals: true });

const Note = mongoose.model('Note', noteSchema);

export default Note;
