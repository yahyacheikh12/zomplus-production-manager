import { useEffect, useState } from 'react'
import { FiUsers, FiCheckSquare, FiClock, FiAlertCircle, FiTrendingUp } from 'react-icons/fi'
import { statsService } from '../lib/statsService'

export default function DashboardPage() {
  const [stats, setStats] = useState(null)
  const [monthlyStats, setMonthlyStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true)
        const [dashboardStats, monthlyData] = await Promise.all([
          statsService.getDashboardStats(),
          statsService.getMonthlyStats()
        ])
        setStats(dashboardStats)
        setMonthlyStats(monthlyData)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className="card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">{label}</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon size={24} className="text-white" />
        </div>
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900 mb-4">
            <div className="animate-spin">
              <svg className="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400">جاري تحميل البيانات...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-red-100 dark:bg-red-900 mb-4">
          <FiAlertCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
        </div>
        <p className="text-red-600 dark:text-red-400">{error}</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="card bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <h1 className="text-3xl font-bold mb-2">مرحباً بك في ZomPlus</h1>
        <p className="text-blue-100">نظام شامل لإدارة الإنتاج والمهام والعملاء</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={FiUsers}
          label="العملاء النشطين"
          value={stats?.active_clients || 0}
          color="bg-blue-600"
        />
        <StatCard
          icon={FiCheckSquare}
          label="إجمالي المهام"
          value={stats?.total_tasks || 0}
          color="bg-purple-600"
        />
        <StatCard
          icon={FiTrendingUp}
          label="المهام المكتملة"
          value={stats?.completed_tasks || 0}
          color="bg-green-600"
        />
        <StatCard
          icon={FiAlertCircle}
          label="المهام المتأخرة"
          value={stats?.overdue_tasks || 0}
          color="bg-red-600"
        />
      </div>

      {/* Monthly Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* This Month */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">إحصائيات هذا الشهر</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <span className="text-gray-600 dark:text-gray-300">إجمالي المهام</span>
              <span className="font-bold text-gray-900 dark:text-white">
                {monthlyStats?.total_this_month || 0}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <span className="text-gray-600 dark:text-gray-300">المهام المكتملة</span>
              <span className="font-bold text-green-600 dark:text-green-400">
                {monthlyStats?.completed_this_month || 0}
              </span>
            </div>
            {monthlyStats?.total_this_month > 0 && (
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-gray-600 dark:text-gray-300">معدل الإكمال</span>
                <span className="font-bold text-blue-600 dark:text-blue-400">
                  {Math.round((monthlyStats.completed_this_month / monthlyStats.total_this_month) * 100)}%
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">إجراءات سريعة</h2>
          <div className="space-y-3">
            <a href="/tasks" className="block p-3 bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/40 rounded-lg border border-blue-200 dark:border-blue-800 transition-colors">
              <p className="font-medium text-blue-900 dark:text-blue-200">عرض جميع المهام</p>
              <p className="text-sm text-blue-700 dark:text-blue-300">إدارة المهام والمشاريع</p>
            </a>
            <a href="/clients" className="block p-3 bg-purple-50 dark:bg-purple-900/20 hover:bg-purple-100 dark:hover:bg-purple-900/40 rounded-lg border border-purple-200 dark:border-purple-800 transition-colors">
              <p className="font-medium text-purple-900 dark:text-purple-200">إدارة العملاء</p>
              <p className="text-sm text-purple-700 dark:text-purple-300">عرض العملاء والاشتراكات</p>
            </a>
            <a href="/kanban" className="block p-3 bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/40 rounded-lg border border-green-200 dark:border-green-800 transition-colors">
              <p className="font-medium text-green-900 dark:text-green-200">لوحة كانبان</p>
              <p className="text-sm text-green-700 dark:text-green-300">إدارة سير العمل بسهولة</p>
            </a>
          </div>
        </div>
      </div>

      {/* Status Overview */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">نظرة عامة على الحالات</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {stats?.total_tasks - stats?.completed_tasks - stats?.pending_tasks || 0}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">جديد</p>
          </div>
          <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
            <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
              {stats?.pending_tasks || 0}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">قيد التنفيذ</p>
          </div>
          <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">0</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">قيد المراجعة</p>
          </div>
          <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">
              {stats?.completed_tasks || 0}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">مكتمل</p>
          </div>
        </div>
      </div>
    </div>
  )
}
