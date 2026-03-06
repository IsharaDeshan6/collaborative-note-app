import { Link, useLocation } from 'react-router-dom'
import { FileText, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Sidebar() {
  const location = useLocation()

  const links = [
    { href: '/', label: 'All Notes', icon: FileText },
  ]

  return (
    <aside className="flex h-full w-64 flex-col border-r bg-linear-to-b from-card via-card to-muted/20 backdrop-blur-xl">
      <div className="flex h-16 items-center border-b border-border/50 px-6">
        <Link to="/" className="group flex items-center gap-2 font-semibold transition-all hover:scale-105">
          <div className="flex size-8 items-center justify-center rounded-lg bg-linear-to-br from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/20 transition-all group-hover:shadow-xl group-hover:shadow-primary/30">
            <FileText className="size-4" />
          </div>
          <span className="bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-lg text-transparent">NoteApp</span>
        </Link>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {links.map((link) => {
          const Icon = link.icon
          const isActive = location.pathname === link.href
          return (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-linear-to-r from-primary/15 to-primary/10 text-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground hover:scale-[1.02]'
              )}
            >
              <Icon className={cn(
                "size-4 transition-transform",
                isActive && "text-primary",
                !isActive && "group-hover:scale-110"
              )} />
              {link.label}
              {isActive && (
                <div className="ml-auto h-2 w-2 rounded-full bg-primary animate-pulse" />
              )}
            </Link>
          )
        })}
      </nav>
      <div className="border-t border-border/50 p-4">
        <Link
          to="/settings"
          className="group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-secondary/50 hover:text-foreground hover:scale-[1.02]"
        >
          <Settings className="size-4 transition-transform group-hover:rotate-90 group-hover:scale-110" />
          Settings
        </Link>
      </div>
    </aside>
  )
}
