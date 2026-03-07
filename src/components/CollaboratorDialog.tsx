import { useState, useEffect } from 'react'
import type { FormEvent } from 'react'
import type { Collaborator } from '@/types/note'
import type { User } from '@/types/user'
import { authService } from '@/services/authService'
import { useAuth } from '@/hooks/useAuth'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { toast } from 'sonner'
import { Mail, Trash2, Search } from 'lucide-react'

interface CollaboratorDialogProps {
  isOpen: boolean
  onClose: () => void
  collaborators: Collaborator[]
  onAddCollaborator: (email: string) => Promise<void>
  onRemoveCollaborator: (collaboratorId: string) => Promise<void>
}

export default function CollaboratorDialog({
  isOpen,
  onClose,
  collaborators,
  onAddCollaborator,
  onRemoveCollaborator,
}: CollaboratorDialogProps) {
  const { user: currentUser } = useAuth()
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [allUsers, setAllUsers] = useState<User[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showUserList, setShowUserList] = useState(false)

  useEffect(() => {
    if (isOpen) {
      fetchUsers()
    }
  }, [isOpen])

  const fetchUsers = async () => {
    try {
      const users = await authService.getAllUsers()
      setAllUsers(users)
    } catch (error) {
      console.error('Failed to fetch users:', error)
    }
  }

  const filteredUsers = allUsers.filter((user) => {
    const search = searchTerm.toLowerCase()
    const isAlreadyCollaborator = collaborators.some((c) => c.email === user.email)
    const isCurrentUser = currentUser && user.email === currentUser.email
    return (
      !isAlreadyCollaborator &&
      !isCurrentUser &&
      (user.name.toLowerCase().includes(search) || user.email.toLowerCase().includes(search))
    )
  })

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return

    setIsLoading(true)
    try {
      await onAddCollaborator(email)
      setEmail('')
      setSearchTerm('')
      setShowUserList(false)
      toast.success('Collaborator added successfully')
    } catch (error: unknown) {
      const errorMessage = (error as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Failed to add collaborator'
      toast.error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSelectUser = async (selectedEmail: string) => {
    setEmail(selectedEmail)
    setSearchTerm('')
    setShowUserList(false)
    setIsLoading(true)
    try {
      await onAddCollaborator(selectedEmail)
      setEmail('')
      toast.success('Collaborator added successfully')
    } catch (error: unknown) {
      const errorMessage = (error as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Failed to add collaborator'
      toast.error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRemove = async (collaboratorId: string) => {
    try {
      await onRemoveCollaborator(collaboratorId)
      toast.success('Collaborator removed')
    } catch {
      toast.error('Failed to remove collaborator')
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Manage Collaborators</DialogTitle>
          <DialogDescription>
            Search and select a user to add as collaborator
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Search users */}
          <div className="relative">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search users by name or email..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  setShowUserList(e.target.value.length > 0)
                }}
                onFocus={() => searchTerm && setShowUserList(true)}
                className="pl-10"
              />
            </div>
            
            {/* User dropdown list */}
            {showUserList && filteredUsers.length > 0 && (
              <div className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-lg border bg-popover p-1 shadow-lg">
                {filteredUsers.slice(0, 5).map((user) => (
                  <button
                    key={user.id}
                    type="button"
                    onClick={() => handleSelectUser(user.email)}
                    disabled={isLoading}
                    className="flex w-full items-center gap-3 rounded-md p-2 text-left transition-colors hover:bg-accent disabled:opacity-50"
                  >
                    <Avatar className="size-8">
                      <AvatarFallback className="text-xs">
                        {getInitials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 overflow-hidden">
                      <p className="truncate text-sm font-medium">{user.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
            
            {showUserList && searchTerm && filteredUsers.length === 0 && (
              <div className="absolute z-50 mt-1 w-full rounded-lg border bg-popover p-3 shadow-lg">
                <p className="text-sm text-muted-foreground">No users found</p>
              </div>
            )}
          </div>
          
          {/* Or type email manually */}
          <div className="relative flex items-center">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or enter email manually
              </span>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="email"
                placeholder="user@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button type="submit" disabled={isLoading || !email.trim()}>
              {isLoading ? 'Adding...' : 'Add'}
            </Button>
          </form>
        </div>
        
        <div className="space-y-2">
          <p className="text-sm font-medium">Current Collaborators</p>
          {collaborators.length === 0 ? (
            <p className="text-sm text-muted-foreground">No collaborators yet</p>
          ) : (
            <div className="space-y-2">
              {collaborators.map((collaborator) => (
                <div
                  key={collaborator.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="size-8">
                      <AvatarFallback className="text-xs">
                        {getInitials(collaborator.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{collaborator.name}</p>
                      <p className="text-xs text-muted-foreground">{collaborator.email}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => handleRemove(collaborator.id)}
                  >
                    <Trash2 className="size-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
