import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { cn } from '../common/cn'

const NAV_ITEMS = [
  { to: '/',        label: 'Home',       icon: '🏠', exact: true },
  { to: '/learn',   label: 'Learn',      icon: '📚', exact: false },
  { to: '/drills',  label: 'Drills',     icon: '🎯', exact: false },
  { to: '/table',   label: 'Open Table', icon: '🃏', exact: false },
  { to: '/progress',label: 'Progress',   icon: '📈', exact: false },
]

export default function AppShell() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>

      {/* Bottom tab bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 safe-bottom z-50">
        <div className="max-w-2xl mx-auto flex">
          {NAV_ITEMS.map(item => {
            const isActive = item.exact
              ? location.pathname === item.to
              : location.pathname.startsWith(item.to) && item.to !== '/'

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={cn(
                  'flex-1 flex flex-col items-center py-3 gap-0.5 transition-colors min-w-0',
                  isActive ? 'text-yellow-400' : 'text-gray-500 hover:text-gray-300'
                )}
              >
                <span className="text-xl leading-none">{item.icon}</span>
                <span className="text-[9px] font-medium leading-tight text-center">{item.label}</span>
              </NavLink>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
