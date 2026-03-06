import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Loader2 } from 'lucide-react'

interface CreateNoteDialogProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (title: string, content: string) => Promise<void>
}

export default function CreateNoteDialog({ isOpen, onClose, onSubmit }: CreateNoteDialogProps) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    
    if (!title.trim()) {
      return
    }

    setIsLoading(true)
    try {
      await onSubmit(title.trim(), content.trim())
      // Reset form
      setTitle('')
      setContent('')
      onClose()
    } catch (error) {
      console.error('Error creating note:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleClose = () => {
    setTitle('')
    setContent('')
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[550px] overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-primary/5 pointer-events-none" />
        <form onSubmit={handleSubmit} className="relative">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Create New Note</DialogTitle>
            <DialogDescription className="text-base">
              Add a title and optional description for your note. You can edit the full content after creating it.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-5 py-6">
            <div className="grid gap-3">
              <Label htmlFor="title" className="font-semibold">
                Title <span className="text-destructive">*</span>
              </Label>
              <Input
                id="title"
                placeholder="Enter note title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                autoFocus
                required
                className="transition-all focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="content" className="font-semibold">Description (Optional)</Label>
              <Textarea
                id="content"
                placeholder="Add a brief description or initial content..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={5}
                className="resize-none transition-all focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button 
              type="button" 
              variant="outline" 
              onClick={handleClose} 
              disabled={isLoading}
              className="transition-all hover:scale-105"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={!title.trim() || isLoading}
              className="bg-linear-to-r from-primary to-primary/90 shadow-md transition-all hover:scale-105 hover:shadow-lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Creating...
                </>
              ) : (
                'Create Note'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
