import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { noteService } from '@/services/noteService'
import type { Note } from '@/types/note'
import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'
import NotesGrid from '@/components/NotesGrid'
import CreateNoteDialog from '@/components/CreateNoteDialog'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { toast } from 'sonner'
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Dashboard() {
  const navigate = useNavigate()
  const [notes, setNotes] = useState<Note[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const limit = 12

  const fetchNotes = useCallback(async () => {
    setIsLoading(true)
    try {
      const response = await noteService.getNotes(page, limit, search)
      setNotes(response.notes)
      setTotal(response.total)
    } catch {
      toast.error('Failed to fetch notes')
    } finally {
      setIsLoading(false)
    }
  }, [page, search, limit])

  useEffect(() => {
    fetchNotes()
  }, [fetchNotes])

  const handleSearch = (query: string) => {
    setSearch(query)
    setPage(1)
  }

  const handleCreateNote = async (title: string, content: string) => {
    try {
      const newNote = await noteService.createNote({
        title: title || 'Untitled',
        content: content || '',
      })
      toast.success('Note created successfully')
      navigate(`/notes/${newNote.id}`)
    } catch {
      toast.error('Failed to create note')
    }
  }

  const totalPages = Math.ceil(total / limit)

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Navbar onSearch={handleSearch} />
        <main className="flex-1 overflow-auto bg-linear-to-br from-background via-background to-muted/30">
          <div className="container mx-auto p-6 lg:p-8">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <h1 className="bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-4xl font-bold tracking-tight text-transparent">
                  Notes
                </h1>
                <p className="text-sm text-muted-foreground">
                  {total} {total === 1 ? 'note' : 'notes'} total
                </p>
              </div>
              <Button 
                onClick={() => setShowCreateDialog(true)}
                className="group relative overflow-hidden bg-linear-to-r from-primary to-primary/90 shadow-lg transition-all hover:scale-105 hover:shadow-xl"
              >
                <Plus className="mr-2 size-4 transition-transform group-hover:rotate-90" />
                New Note
              </Button>
            </div>

            {isLoading ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="group space-y-3 rounded-xl border bg-card/50 p-6 backdrop-blur-sm transition-all hover:shadow-lg">
                    <Skeleton className="h-6 w-3/4 rounded-full" />
                    <Skeleton className="h-4 w-full rounded-full" />
                    <Skeleton className="h-4 w-2/3 rounded-full" />
                  </div>
                ))}
              </div>
            ) : (
              <>
                <NotesGrid notes={notes} />
                {totalPages > 1 && (
                  <div className="mt-8 flex items-center justify-center gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="transition-all hover:scale-105 hover:shadow-md"
                    >
                      <ChevronLeft className="size-4" />
                      Previous
                    </Button>
                    <span className="rounded-lg bg-muted/50 px-4 py-2 text-sm font-medium text-muted-foreground backdrop-blur-sm">
                      Page {page} of {totalPages}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                      className="transition-all hover:scale-105 hover:shadow-md"
                    >
                      Next
                      <ChevronRight className="size-4" />
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </main>
      </div>

      <CreateNoteDialog
        isOpen={showCreateDialog}
        onClose={() => setShowCreateDialog(false)}
        onSubmit={handleCreateNote}
      />
    </div>
  )
}
