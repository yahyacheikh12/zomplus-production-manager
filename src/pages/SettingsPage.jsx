import { useAuthStore } from '../store/authStore'
import { useThemeStore } from '../store/themeStore'
import { FiSun, FiMoon, FiLogOut, FiAlertCircle } from 'react-icons/fi'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SettingsPage() {
  const { userProfile, signOut } = useAuthStore()
  const { isDark, toggleTheme } = useThemeStore()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSignOut = async () => {
    setLoading(true)
    try {
      await signOut()
      navigate('/login')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Header */}
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">الإعدادات</h1>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
          <FiAlertCircle className="text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" size={20} />
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {/* Profile Information */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">معلومات الملف الشخصي</h2>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">الاسم الكامل</p>
            <p className="font-semibold text-gray-900 dark:text-white">{userProfile?.full_name}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">البريد الإلكتروني</p>
            <p className="font-semibold text-gray-900 dark:text-white">{userProfile?.email}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">الدور</p>
            <p className="font-semibold text-gray-900 dark:text-white">
              {userProfile?.role === 'admin' && 'مسؤول النظام'}
              {userProfile?.role === 'manager' && 'مدير الإنتاج'}
              {userProfile?.role === 'designer' && 'مصمم جرافيك'}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">تاريخ الانضمام</p>
            <p className="font-semibold text-gray-900 dark:text-white">
              {new Date(userProfile?.created_at).toLocaleDateString('ar-SA')}
            </p>
          </div>
        </div>
      </div>

      {/* Theme Settings */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">إعدادات المظهر</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="flex items-center gap-3">
              {isDark ? <FiMoon size={20} /> : <FiSun size={20} />}
              <div>
                <p className="font-medium text-gray-900 dark:text-white">الوضع الليلي</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {isDark ? 'الوضع الليلي مفعّل' : 'الوضع الفاتح مفعّل'}
                </p>
              </div>
            </div>
            <button
              onClick={toggleTheme}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                isDark ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  isDark ? 'translate-x-1' : '-translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Language Settings */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">إعدادات اللغة</h2>
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <p className="font-medium text-blue-900 dark:text-blue-200">العربية (RTL)</p>
            <p className="text-sm text-blue-700 dark:text-blue-300">اللغة الحالية</p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            تم تصميم التطبيق بالكامل باللغة العربية مع دعم واجهة اليمين إلى اليسار (RTL).
          </p>
        </div>
      </div>

      {/* Notifications Settings */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">إعدادات الإخطارات</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div>
              <p className="font-medium text-gray-900 dark:text-white">إخطارات المهام الجديدة</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">تنبيهات عند تعيين مهام جديدة</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div>
              <p className="font-medium text-gray-900 dark:text-white">إخطارات المهام المتأخرة</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">تنبيهات عند استحقاق المهام</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div>
              <p className="font-medium text-gray-900 dark:text-white">إخطارات انتهاء الرصيد</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">تنبيهات عند الوصول لحد الاشتراك الشهري</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">حول التطبيق</h2>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">الاسم</p>
            <p className="font-semibold text-gray-900 dark:text-white">ZomPlus Production Manager</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">الإصدار</p>
            <p className="font-semibold text-gray-900 dark:text-white">1.0.0</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">الوصف</p>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              نظام شامل لإدارة الإنتاج والمهام والعملاء للمؤسسات متخصصة في التصميم الجرافيكي والإعلام الرقمي.
            </p>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="card border border-red-200 dark:border-red-800">
        <h2 className="text-xl font-bold text-red-600 dark:text-red-400 mb-6">منطقة الخطر</h2>
        <button
          onClick={handleSignOut}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-semibold rounded-lg transition-colors"
        >
          <FiLogOut size={20} />
          {loading ? 'جاري تسجيل الخروج...' : 'تسجيل الخروج'}
        </button>
      </div>
    </div>
  )
}
