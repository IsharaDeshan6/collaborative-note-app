import mongoose from 'mongoose';

const collaboratorSchema = new mongoose.Schema(
  {
    note: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Note',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index to prevent duplicate collaborators
collaboratorSchema.index({ note: 1, user: 1 }, { unique: true });

// Add virtual fields to match frontend expectations
collaboratorSchema.virtual('email').get(function () {
  return this.user?.email;
});

collaboratorSchema.virtual('name').get(function () {
  return this.user?.name;
});

collaboratorSchema.virtual('noteId').get(function () {
  return this.note;
});

// Ensure virtuals are included in JSON
collaboratorSchema.set('toJSON', { virtuals: true });
collaboratorSchema.set('toObject', { virtuals: true });

const Collaborator = mongoose.model('Collaborator', collaboratorSchema);

export default Collaborator;
