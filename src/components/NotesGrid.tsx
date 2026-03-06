import type { Note } from '@/types/note'
import NoteCard from './NoteCard'
import { FileText } from 'lucide-react'

interface NotesGridProps {
  notes: Note[]
}

export default function NotesGrid({ notes }: NotesGridProps) {
  if (notes.length === 0) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">
        <div className="text-center space-y-4">
          <div className="mx-auto w-fit rounded-full bg-muted/50 p-6 backdrop-blur-sm">
            <FileText className="size-12 text-muted-foreground/50" />
          </div>
          <div className="space-y-2">
            <p className="text-xl font-semibold text-foreground">No notes found</p>
            <p className="text-sm text-muted-foreground">Create your first note to get started</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} />
      ))}
    </div>
  )
}
