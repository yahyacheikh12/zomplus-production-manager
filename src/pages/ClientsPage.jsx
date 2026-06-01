import { useEffect, useState } from 'react'
import { clientService } from '../lib/clientService'
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiAlertCircle } from 'react-icons/fi'

export default function ClientsPage() {
  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    monthly_design_limit: 12,
    subscription_status: 'active'
  })

  useEffect(() => {
    fetchClients()
  }, [])

  const fetchClients = async () => {
    try {
      setLoading(true)
      const data = await clientService.getClients()
      setClients(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (e) => {
    const query = e.target.value
    setSearchQuery(query)
    
    if (!query) {
      fetchClients()
      return
    }

    try {
      const results = await clientService.searchClients(query)
      setClients(results)
    } catch (err) {
      setError(err.message)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingId) {
        await clientService.updateClient(editingId, formData)
      } else {
        await clientService.createClient(formData)
      }
      fetchClients()
      setShowForm(false)
      setEditingId(null)
      setFormData({ name: '', company: '', monthly_design_limit: 12, subscription_status: 'active' })
    } catch (err) {
      setError(err.message)
    }
  }

  const handleEdit = (client) => {
    setFormData({
      name: client.name,
      company: client.company,
      monthly_design_limit: client.monthly_design_limit,
      subscription_status: client.subscription_status
    })
    setEditingId(client.id)
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (confirm('هل تريد حقاً حذف هذا العميل؟')) {
      try {
        await clientService.deleteClient(id)
        fetchClients()
      } catch (err) {
        setError(err.message)
      }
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
          <p className="text-gray-600 dark:text-gray-400">جاري تحميل العملاء...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">إدارة العملاء</h1>
        <button
          onClick={() => {
            setShowForm(!showForm)
            setEditingId(null)
            setFormData({ name: '', company: '', monthly_design_limit: 12, subscription_status: 'active' })
          }}
          className="btn-primary flex items-center gap-2"
        >
          <FiPlus size={20} />
          عميل جديد
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
          <FiAlertCircle className="text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" size={20} />
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {/* Form */}
      {showForm && (
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            {editingId ? 'تعديل العميل' : 'عميل جديد'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="اسم العميل"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input-field"
                required
              />
              <input
                type="text"
                placeholder="اسم الشركة"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="input-field"
                required
              />
              <input
                type="number"
                placeholder="عدد التصاميم الشهرية"
                value={formData.monthly_design_limit}
                onChange={(e) => setFormData({ ...formData, monthly_design_limit: parseInt(e.target.value) })}
                className="input-field"
                min="1"
                required
              />
              <select
                value={formData.subscription_status}
                onChange={(e) => setFormData({ ...formData, subscription_status: e.target.value })}
                className="input-field"
              >
                <option value="active">نشط</option>
                <option value="inactive">غير نشط</option>
                <option value="paused">موقوف</option>
              </select>
            </div>
            <div className="flex gap-3 justify-end">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="btn-secondary"
              >
                إلغاء
              </button>
              <button
                type="submit"
                className="btn-primary"
              >
                {editingId ? 'تحديث' : 'إنشاء'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <FiSearch className="absolute right-3 top-3 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="البحث عن عميل..."
          value={searchQuery}
          onChange={handleSearch}
          className="input-field pl-4 w-full"
        />
      </div>

      {/* Clients Table */}
      <div className="card overflow-x-auto">
        {clients.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">لا توجد عملاء</p>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white">الاسم</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white">الشركة</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white">الحد الشهري</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white">المستخدم</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white">المتبقي</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white">الحالة</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {clients.map((client) => (
                <tr key={client.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-white font-medium">{client.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{client.company}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{client.monthly_design_limit} تصميم</td>
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{client.designs_used || 0} تصميم</td>
                  <td className="px-6 py-4 text-sm font-semibold text-blue-600 dark:text-blue-400">{client.remaining_designs || 0}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      client.subscription_status === 'active'
                        ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                        : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                    }`}>
                      {client.subscription_status === 'active' ? 'نشط' : 'غير نشط'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm flex gap-2">
                    <button
                      onClick={() => handleEdit(client)}
                      className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900 rounded transition-colors"
                    >
                      <FiEdit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(client.id)}
                      className="p-2 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900 rounded transition-colors"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
