import api from './api'
import type {
  Note,
  NotesResponse,
  CreateNoteDto,
  UpdateNoteDto,
  AddCollaboratorDto,
  Collaborator
} from '@/types/note'

export const noteService = {
  async getNotes(page: number = 1, limit: number = 10, search?: string): Promise<NotesResponse> {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    })
    if (search) {
      params.append('search', search)
    }
    const response = await api.get<NotesResponse>(`/notes?${params.toString()}`)
    return response.data
  },

  async getNoteById(id: string): Promise<Note> {
    const response = await api.get<Note>(`/notes/${id}`)
    return response.data
  },

  async createNote(data: CreateNoteDto): Promise<Note> {
    const response = await api.post<Note>('/notes', data)
    return response.data
  },

  async updateNote(id: string, data: UpdateNoteDto): Promise<Note> {
    const response = await api.put<Note>(`/notes/${id}`, data)
    return response.data
  },

  async deleteNote(id: string): Promise<void> {
    await api.delete(`/notes/${id}`)
  },

  async addCollaborator(noteId: string, data: AddCollaboratorDto): Promise<Collaborator> {
    const response = await api.post<Collaborator>(`/notes/${noteId}/collaborators`, data)
    return response.data
  },

  async removeCollaborator(noteId: string, collaboratorId: string): Promise<void> {
    await api.delete(`/notes/${noteId}/collaborators/${collaboratorId}`)
  },
}
