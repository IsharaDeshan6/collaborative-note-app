import { useAuth } from '@/hooks/useAuth'
import UserMenu from './UserMenu'
import SearchBar from './SearchBar'

interface NavbarProps {
  onSearch?: (query: string) => void
}

export default function Navbar({ onSearch }: NavbarProps) {
  const { user } = useAuth()

  return (
    <header className="flex h-16 items-center justify-between border-b bg-card/50 px-6 backdrop-blur-xl supports-backdrop-filter:bg-card/60">
      <div className="flex-1 max-w-xl">
        {onSearch && <SearchBar onSearch={onSearch} />}
      </div>
      <div className="flex items-center gap-4">
        {user && <UserMenu user={user} />}
      </div>
    </header>
  )
}
