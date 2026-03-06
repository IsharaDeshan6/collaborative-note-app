export interface Note {
  id: string
  title: string
  content: string
  ownerId: string
  createdAt: string
  updatedAt: string
  deletedAt?: string | null
  collaborators: Collaborator[]
}

export interface Collaborator {
  id: string
  email: string
  name: string
  noteId: string
  createdAt: string
}

export interface CreateNoteDto {
  title: string
  content: string
}

export interface UpdateNoteDto {
  title?: string
  content?: string
}

export interface AddCollaboratorDto {
  email: string
}

export interface NotesResponse {
  notes: Note[]
  total: number
  page: number
  limit: number
}
