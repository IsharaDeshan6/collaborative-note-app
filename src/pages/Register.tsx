import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { FileText } from 'lucide-react'

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await register(name, email, password)
      toast.success('Account created successfully!')
      navigate('/')
    } catch {
      toast.error('Failed to register')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-svh items-center justify-center bg-linear-to-br from-background via-muted/20 to-background p-4">
      <Card className="group relative w-full max-w-md overflow-hidden shadow-2xl transition-all duration-300 hover:shadow-3xl">
        <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-primary/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <CardHeader className="relative space-y-1 text-center">
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-primary/80 shadow-lg shadow-primary/20">
            <FileText className="size-8 text-primary-foreground" />
          </div>
          <CardTitle className="bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-3xl font-bold text-transparent">
            Create an account
          </CardTitle>
          <CardDescription className="text-base">Enter your details to get started</CardDescription>
        </CardHeader>
        <CardContent className="relative">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-semibold">
                Name
              </label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
                className="transition-all focus:ring-2 focus:ring-primary/20 focus:scale-[1.01]"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-semibold">
                Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className="transition-all focus:ring-2 focus:ring-primary/20 focus:scale-[1.01]"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-semibold">
                Password
              </label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="new-password"
                minLength={6}
                className="transition-all focus:ring-2 focus:ring-primary/20 focus:scale-[1.01]"
              />
            </div>
            <Button 
              type="submit" 
              className="w-full bg-linear-to-r from-primary to-primary/90 shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl" 
              disabled={isLoading}
            >
              {isLoading ? 'Creating account...' : 'Create account'}
            </Button>
          </form>
          <div className="mt-6 text-center text-sm">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-primary transition-all hover:underline hover:scale-105 inline-block">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
