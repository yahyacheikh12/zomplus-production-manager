import { FiHome, FiUsers, FiCheckSquare, FiTrendingUp, FiSettings, FiMenu, FiX } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { useState } from 'react'
import { roleUtils } from '../utils/helpers'

export default function Sidebar({ currentPath }) {
  const { userProfile } = useAuthStore()
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    {
      icon: FiHome,
      label: 'لوحة التحكم',
      path: '/dashboard',
      roles: ['admin', 'manager', 'designer']
    },
    {
      icon: FiUsers,
      label: 'العملاء',
      path: '/clients',
      roles: ['admin', 'manager']
    },
    {
      icon: FiCheckSquare,
      label: 'المهام',
      path: '/tasks',
      roles: ['admin', 'manager', 'designer']
    },
    {
      icon: FiCheckSquare,
      label: 'الكانبان',
      path: '/kanban',
      roles: ['admin', 'manager', 'designer']
    },
    {
      icon: FiTrendingUp,
      label: 'الإحصائيات',
      path: '/statistics',
      roles: ['admin', 'manager']
    },
    {
      icon: FiUsers,
      label: 'إدارة المستخدمين',
      path: '/users',
      roles: ['admin']
    },
    {
      icon: FiSettings,
      label: 'الإعدادات',
      path: '/settings',
      roles: ['admin', 'manager', 'designer']
    }
  ]

  const visibleItems = navItems.filter(item => 
    item.roles.includes(userProfile?.role)
  )

  const NavLink = ({ item }) => (
    <Link
      to={item.path}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
        currentPath === item.path
          ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-200'
          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
      }`}
      onClick={() => setIsOpen(false)}
    >
      <item.icon size={20} />
      <span className="font-medium">{item.label}</span>
    </Link>
  )

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 left-6 z-50 md:hidden p-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors"
      >
        {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-20 h-[calc(100vh-80px)] w-64 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 overflow-y-auto transition-transform duration-300 md:translate-x-0 z-40 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <nav className="p-4 space-y-2">
          {visibleItems.map((item) => (
            <NavLink key={item.path} item={item} />
          ))}
        </nav>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
