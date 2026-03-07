import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { noteService } from '@/services/noteService'
import type { Note } from '@/types/note'
import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'
import CollaboratorDialog from '@/components/CollaboratorDialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { toast } from 'sonner'
import { ArrowLeft, Save, Trash2, Users, Loader2 } from 'lucide-react'

export default function NoteEditor() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [note, setNote] = useState<Note | null>(null)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [showCollaborators, setShowCollaborators] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const fetchNote = useCallback(async () => {
    if (!id) return
    setIsLoading(true)
    try {
      const data = await noteService.getNoteById(id)
      console.log('Fetched note:', data)
      // Ensure collaborators array exists
      const noteData = {
        ...data,
        collaborators: data.collaborators || []
      }
      setNote(noteData)
      setTitle(noteData.title || '')
      setContent(noteData.content || '')
    } catch (error) {
      console.error('Error fetching note:', error)
      toast.error('Failed to fetch note')
      navigate('/')
    } finally {
      setIsLoading(false)
    }
  }, [id, navigate])

  useEffect(() => {
    if (id) {
      fetchNote()
    }
  }, [id, fetchNote])

  const handleSave = async () => {
    if (!id) return
    setIsSaving(true)
    try {
      const updated = await noteService.updateNote(id, { title, content })
      setNote(updated)
      toast.success('Note saved successfully')
    } catch {
      toast.error('Failed to save note')
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!id) return
    setIsDeleting(true)
    try {
      await noteService.deleteNote(id)
      toast.success('Note deleted successfully')
      navigate('/')
    } catch {
      toast.error('Failed to delete note')
    } finally {
      setIsDeleting(false)
      setShowDeleteDialog(false)
    }
  }

  const handleAddCollaborator = useCallback(
    async (email: string) => {
      if (!id) return
      const collaborator = await noteService.addCollaborator(id, { email })
      if (note) {
        setNote({ 
          ...note, 
          collaborators: [...(note.collaborators || []), collaborator] 
        })
      }
    },
    [id, note]
  )

  const handleRemoveCollaborator = useCallback(
    async (collaboratorId: string) => {
      if (!id) return
      await noteService.removeCollaborator(id, collaboratorId)
      if (note) {
        setNote({
          ...note,
          collaborators: (note.collaborators || []).filter((c) => c.id !== collaboratorId),
        })
      }
    },
    [id, note]
  )

  if (isLoading) {
    return (
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <div className="flex flex-1 flex-col overflow-hidden">
          <Navbar />
          <main className="flex-1 overflow-auto bg-background p-6">
            <div className="text-center">
              <p className="text-lg">Loading note...</p>
              <Skeleton className="mt-4 mb-4 h-10 w-full" />
              <Skeleton className="h-96 w-full" />
            </div>
          </main>
        </div>
      </div>
    )
  }

  if (!note) {
    return (
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <div className="flex flex-1 flex-col overflow-hidden">
          <Navbar />
          <main className="flex-1 overflow-auto bg-background p-6">
            <div className="text-center">
              <p className="text-lg text-red-500">Note not found</p>
              <Button onClick={() => navigate('/')} className="mt-4">
                Back to Dashboard
              </Button>
            </div>
          </main>
        </div>
      </div>
    )
  }

  console.log('Rendering note:', note)

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-auto bg-linear-to-br from-background via-background to-muted/30">
          <div className="container mx-auto max-w-5xl p-6 lg:p-8">
            {/* Header with action buttons */}
            <div className="mb-8 flex items-center justify-between">
              <Button 
                variant="ghost" 
                onClick={() => navigate('/')}
                className="group transition-all hover:scale-105 hover:bg-muted/50"
              >
                <ArrowLeft className="mr-2 size-4 transition-transform group-hover:-translate-x-1" />
                Back
              </Button>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowCollaborators(true)}
                  className="transition-all hover:scale-105 hover:shadow-md hover:border-primary/50"
                >
                  <Users className="mr-2 size-4" />
                  {note?.collaborators?.length || 0}
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => setShowDeleteDialog(true)}
                  className="transition-all hover:scale-105 hover:shadow-lg"
                >
                  <Trash2 className="mr-2 size-4" />
                  Delete
                </Button>
                <Button 
                  size="sm" 
                  onClick={handleSave} 
                  disabled={isSaving}
                  className="group bg-linear-to-r from-primary to-primary/90 shadow-md transition-all hover:scale-105 hover:shadow-xl"
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 size-4 transition-transform group-hover:scale-110" />
                      Save
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* Note editor */}
            <div className="space-y-6 rounded-2xl border bg-card/50 p-6 shadow-xl backdrop-blur-sm lg:p-8">
              <div>
                <label htmlFor="note-title" className="mb-2 block text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Title
                </label>
                <Input
                  id="note-title"
                  type="text"
                  placeholder="Enter note title here..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="border-2 border-border/50 bg-muted/20 px-4 py-6 text-3xl font-bold focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:border-primary/50 rounded-lg transition-all hover:border-primary/30 lg:text-4xl"
                />
              </div>
              <div className="h-px bg-linear-to-r from-transparent via-border to-transparent" />
              <div>
                <label htmlFor="note-content" className="mb-2 block text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Content
                </label>
                <Textarea
                  id="note-content"
                  placeholder="Start writing your note..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="min-h-[500px] resize-none rounded-lg border-0 bg-muted/30 p-6 font-mono text-base leading-relaxed focus-visible:ring-2 focus-visible:ring-primary/20"
                />
              </div>
            </div>
          </div>
        </main>
      </div>

      {note && (
        <CollaboratorDialog
          isOpen={showCollaborators}
          onClose={() => setShowCollaborators(false)}
          collaborators={note.collaborators || []}
          onAddCollaborator={handleAddCollaborator}
          onRemoveCollaborator={handleRemoveCollaborator}
        />
      )}

      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Note</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this note? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>
              {isDeleting ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                'Delete'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
