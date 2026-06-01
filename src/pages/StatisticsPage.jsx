import { useEffect, useState } from 'react'
import { statsService } from '../lib/statsService'
import { FiAlertCircle } from 'react-icons/fi'

export default function StatisticsPage() {
  const [designerStats, setDesignerStats] = useState([])
  const [monthlyStats, setMonthlyStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      setLoading(true)
      const [performance, monthly] = await Promise.all([
        statsService.getDesignerPerformance(),
        statsService.getMonthlyStats()
      ])
      setDesignerStats(performance)
      setMonthlyStats(monthly)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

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
          <p className="text-gray-600 dark:text-gray-400">جاري تحميل الإحصائيات...</p>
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
      {/* Header */}
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">الإحصائيات</h1>

      {/* Monthly Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">المهام هذا الشهر</p>
          <p className="text-4xl font-bold text-gray-900 dark:text-white mt-2">
            {monthlyStats?.total_this_month || 0}
          </p>
        </div>
        <div className="card">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">المكتملة</p>
          <p className="text-4xl font-bold text-green-600 dark:text-green-400 mt-2">
            {monthlyStats?.completed_this_month || 0}
          </p>
        </div>
        <div className="card">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">معدل الإكمال</p>
          <p className="text-4xl font-bold text-blue-600 dark:text-blue-400 mt-2">
            {monthlyStats?.total_this_month > 0
              ? Math.round((monthlyStats.completed_this_month / monthlyStats.total_this_month) * 100)
              : 0}%
          </p>
        </div>
      </div>

      {/* Designer Performance */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">أداء المصممين</h2>
        {designerStats.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">لا توجد بيانات</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white">المصمم</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white">إجمالي المهام</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white">المكتملة</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white">معدل الإكمال</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {designerStats.map((stat) => (
                  <tr key={stat.designer_id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">{stat.designer}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{stat.total_tasks}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{stat.completed}</td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-600 dark:bg-blue-400 transition-all"
                            style={{ width: `${stat.completion_rate}%` }}
                          />
                        </div>
                        <span className="font-semibold text-gray-900 dark:text-white min-w-fit">
                          {stat.completion_rate}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Clients by Production */}
      {monthlyStats?.by_client && Object.keys(monthlyStats.by_client).length > 0 && (
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">الإنتاج حسب العميل</h2>
          <div className="space-y-4">
            {Object.entries(monthlyStats.by_client).map(([clientName, count]) => (
              <div key={clientName}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900 dark:text-white">{clientName}</span>
                  <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{count} تصميم</span>
                </div>
                <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all"
                    style={{ width: `${Math.min((count / 20) * 100, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
