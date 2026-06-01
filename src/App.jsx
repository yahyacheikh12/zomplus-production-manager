import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'
import { useThemeStore } from './store/themeStore'

// Components
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import ProtectedRoute from './components/ProtectedRoute'
import NotificationPanel from './components/NotificationPanel'

// Pages
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardPage from './pages/DashboardPage'
import ClientsPage from './pages/ClientsPage'
import TasksPage from './pages/TasksPage'
import KanbanPage from './pages/KanbanPage'
import StatisticsPage from './pages/StatisticsPage'
import UsersPage from './pages/UsersPage'
import SettingsPage from './pages/SettingsPage'

export default function App() {
  const { getCurrentUser, loading } = useAuthStore()
  const { isDark } = useThemeStore()
  const [showNotifications, setShowNotifications] = useState(false)
  const [currentPath, setCurrentPath] = useState('/dashboard')

  useEffect(() => {
    getCurrentUser()
  }, [getCurrentUser])

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

  if (loading && typeof window !== 'undefined') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white dark:bg-gray-900">
        <div className="text-center">
          <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900 mb-4">
            <div className="animate-spin">
              <svg className="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400">جاري التحميل...</p>
        </div>
      </div>
    )
  }

  return (
    <Router>
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Routes */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
                <Sidebar currentPath={currentPath} />
                <div className="flex-1 flex flex-col overflow-hidden mr-64 md:mr-0">
                  <Header onNotificationClick={() => setShowNotifications(!showNotifications)} />
                  <main className="flex-1 overflow-y-auto pt-4 px-4 sm:px-6 lg:px-8 pb-8">
                    <Routes>
                      <Route path="/" element={<Navigate to="/dashboard" replace />} />
                      <Route path="/dashboard" element={<DashboardPage setCurrentPath={() => setCurrentPath('/dashboard')} />} />
                      <Route path="/clients" element={<ProtectedRoute requiredRoles={['admin', 'manager']}><ClientsPage setCurrentPath={() => setCurrentPath('/clients')} /></ProtectedRoute>} />
                      <Route path="/tasks" element={<TasksPage setCurrentPath={() => setCurrentPath('/tasks')} />} />
                      <Route path="/kanban" element={<KanbanPage setCurrentPath={() => setCurrentPath('/kanban')} />} />
                      <Route path="/statistics" element={<ProtectedRoute requiredRoles={['admin', 'manager']}><StatisticsPage setCurrentPath={() => setCurrentPath('/statistics')} /></ProtectedRoute>} />
                      <Route path="/users" element={<ProtectedRoute requiredRoles={['admin']}><UsersPage setCurrentPath={() => setCurrentPath('/users')} /></ProtectedRoute>} />
                      <Route path="/settings" element={<SettingsPage setCurrentPath={() => setCurrentPath('/settings')} />} />
                    </Routes>
                  </main>
                </div>
                <NotificationPanel isOpen={showNotifications} onClose={() => setShowNotifications(false)} />
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  )
}
