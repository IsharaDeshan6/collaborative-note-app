import { useNavigate } from 'react-router-dom'
import type { Note } from '@/types/note'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { FileText, Users } from 'lucide-react'
import { formatDistanceToNow } from '@/lib/date-utils'

interface NoteCardProps {
  note: Note
}

export default function NoteCard({ note }: NoteCardProps) {
  const navigate = useNavigate()

  const stripHtml = (html: string) => {
    const tmp = document.createElement('div')
    tmp.innerHTML = html
    return tmp.textContent || tmp.innerText || ''
  }

  const getPreview = (content: string) => {
    const text = stripHtml(content)
    return text.length > 150 ? text.slice(0, 150) + '...' : text
  }

  return (
    <Card
      className="group relative cursor-pointer overflow-hidden rounded-xl border bg-card/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/10"
      onClick={() => navigate(`/notes/${note.id}`)}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-primary/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      
      <CardHeader className="relative">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-primary/10 p-1.5 transition-colors group-hover:bg-primary/20">
              <FileText className="size-4 text-primary" />
            </div>
            <CardTitle className="line-clamp-1 text-base font-semibold transition-colors group-hover:text-primary">
              {note.title || 'Untitled'}
            </CardTitle>
          </div>
          {note.collaborators.length > 0 && (
            <Badge 
              variant="secondary" 
              className="shrink-0 bg-linear-to-r from-primary/10 to-primary/20 transition-all group-hover:scale-110 group-hover:shadow-sm"
            >
              <Users className="mr-1 size-3" />
              {note.collaborators.length}
            </Badge>
          )}
        </div>
        <CardDescription className="line-clamp-3 text-sm leading-relaxed">
          {getPreview(note.content) || 'No content'}
        </CardDescription>
      </CardHeader>
      <CardContent className="relative">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground/70">
            Updated {formatDistanceToNow(note.updatedAt)}
          </p>
          <div className="size-5 rounded-full border-2 border-primary/20 bg-primary/10 transition-all group-hover:scale-110 group-hover:border-primary/40" />
        </div>
      </CardContent>
    </Card>
  )
}
