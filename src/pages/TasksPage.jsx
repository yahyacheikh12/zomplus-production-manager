import { useEffect, useState } from 'react'
import { taskService } from '../lib/taskService'
import { clientService } from '../lib/clientService'
import { userService } from '../lib/userService'
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiAlertCircle, FiFilter } from 'react-icons/fi'
import { statusUtils, priorityUtils, dateUtils } from '../utils/helpers'

export default function TasksPage() {
  const [tasks, setTasks] = useState([])
  const [clients, setClients] = useState([])
  const [designers, setDesigners] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState({ status: '', designer_id: '', client_id: '' })
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    client_id: '',
    assigned_to: '',
    priority: 'medium',
    due_date: '',
    status: 'new'
  })

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [filters])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [tasksData, clientsData, designersData] = await Promise.all([
        taskService.getTasks(),
        clientService.getClients(),
        userService.getDesigners()
      ])
      setTasks(tasksData)
      setClients(clientsData)
      setDesigners(designersData)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const applyFilters = async () => {
    try {
      const result = await taskService.getTasks(filters)
      setTasks(result)
    } catch (err) {
      setError(err.message)
    }
  }

  const handleSearch = async (e) => {
    const query = e.target.value
    setSearchQuery(query)
    
    if (!query) {
      applyFilters()
      return
    }

    try {
      const results = await taskService.searchTasks(query)
      setTasks(results)
    } catch (err) {
      setError(err.message)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingId) {
        await taskService.updateTask(editingId, formData)
      } else {
        await taskService.createTask(formData)
      }
      fetchData()
      setShowForm(false)
      setEditingId(null)
      resetForm()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await taskService.updateTaskStatus(taskId, newStatus)
      fetchData()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleEdit = (task) => {
    setFormData({
      title: task.title,
      description: task.description,
      client_id: task.client_id,
      assigned_to: task.assigned_to,
      priority: task.priority,
      due_date: task.due_date?.split('T')[0],
      status: task.status
    })
    setEditingId(task.id)
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (confirm('هل تريد حقاً حذف هذه المهمة؟')) {
      try {
        await taskService.deleteTask(id)
        fetchData()
      } catch (err) {
        setError(err.message)
      }
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      client_id: '',
      assigned_to: '',
      priority: 'medium',
      due_date: '',
      status: 'new'
    })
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
          <p className="text-gray-600 dark:text-gray-400">جاري تحميل المهام...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">إدارة المهام</h1>
        <button
          onClick={() => {
            setShowForm(!showForm)
            setEditingId(null)
            resetForm()
          }}
          className="btn-primary flex items-center gap-2"
        >
          <FiPlus size={20} />
          مهمة جديدة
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
            {editingId ? 'تعديل المهمة' : 'مهمة جديدة'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="عنوان المهمة"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="input-field"
                required
              />
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                className="input-field"
              >
                <option value="low">منخفض</option>
                <option value="medium">متوسط</option>
                <option value="high">عالي</option>
                <option value="urgent">عاجل</option>
              </select>
              <select
                value={formData.client_id}
                onChange={(e) => setFormData({ ...formData, client_id: e.target.value })}
                className="input-field"
                required
              >
                <option value="">اختر عميل</option>
                {clients.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
              <select
                value={formData.assigned_to}
                onChange={(e) => setFormData({ ...formData, assigned_to: e.target.value })}
                className="input-field"
                required
              >
                <option value="">اختر مصمم</option>
                {designers.map(d => (
                  <option key={d.id} value={d.id}>{d.full_name}</option>
                ))}
              </select>
              <input
                type="date"
                value={formData.due_date}
                onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                className="input-field"
                required
              />
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="input-field"
              >
                <option value="new">جديد</option>
                <option value="in_progress">قيد التنفيذ</option>
                <option value="review">قيد المراجعة</option>
                <option value="completed">مكتمل</option>
              </select>
            </div>
            <textarea
              placeholder="وصف المهمة"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input-field h-24"
            />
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

      {/* Search & Filters */}
      <div className="space-y-4">
        <div className="relative">
          <FiSearch className="absolute right-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="البحث عن مهمة..."
            value={searchQuery}
            onChange={handleSearch}
            className="input-field pl-4 w-full"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="input-field"
          >
            <option value="">جميع الحالات</option>
            <option value="new">جديد</option>
            <option value="in_progress">قيد التنفيذ</option>
            <option value="review">قيد المراجعة</option>
            <option value="completed">مكتمل</option>
          </select>
          <select
            value={filters.designer_id}
            onChange={(e) => setFilters({ ...filters, designer_id: e.target.value })}
            className="input-field"
          >
            <option value="">جميع المصممين</option>
            {designers.map(d => (
              <option key={d.id} value={d.id}>{d.full_name}</option>
            ))}
          </select>
          <select
            value={filters.client_id}
            onChange={(e) => setFilters({ ...filters, client_id: e.target.value })}
            className="input-field"
          >
            <option value="">جميع العملاء</option>
            {clients.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Tasks List */}
      <div className="space-y-4">
        {tasks.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">لا توجد مهام</p>
          </div>
        ) : (
          tasks.map((task) => (
            <div key={task.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{task.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{task.description}</p>
                </div>
                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => handleEdit(task)}
                    className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900 rounded transition-colors"
                  >
                    <FiEdit2 size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(task.id)}
                    className="p-2 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900 rounded transition-colors"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">العميل</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{task.client?.name}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">المصمم</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{task.designer?.full_name}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">تاريخ الاستحقاق</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{dateUtils.formatDate(task.due_date)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">الأولوية</p>
                  <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${priorityUtils.getPriorityColor(task.priority)}`}>
                    {priorityUtils.getPriorityLabel(task.priority)}
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <select
                  value={task.status}
                  onChange={(e) => handleStatusChange(task.id, e.target.value)}
                  className={`px-3 py-2 rounded text-sm font-semibold cursor-pointer ${statusUtils.getStatusColor(task.status)}`}
                >
                  <option value="new">جديد</option>
                  <option value="in_progress">قيد التنفيذ</option>
                  <option value="review">قيد المراجعة</option>
                  <option value="completed">مكتمل</option>
                </select>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
