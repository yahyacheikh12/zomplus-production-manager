import { useEffect, useState } from 'react'
import { taskService } from '../lib/taskService'
import { FiAlertCircle } from 'react-icons/fi'
import { statusUtils, priorityUtils, dateUtils } from '../utils/helpers'

export default function KanbanPage() {
  const [tasks, setTasks] = useState({ new: [], in_progress: [], review: [], completed: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [draggedTask, setDraggedTask] = useState(null)

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      setLoading(true)
      const data = await taskService.getTasks()
      
      const grouped = {
        new: data.filter(t => t.status === 'new'),
        in_progress: data.filter(t => t.status === 'in_progress'),
        review: data.filter(t => t.status === 'review'),
        completed: data.filter(t => t.status === 'completed')
      }
      
      setTasks(grouped)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDragStart = (e, task) => {
    setDraggedTask(task)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = async (e, newStatus) => {
    e.preventDefault()
    
    if (!draggedTask) return

    try {
      await taskService.updateTaskStatus(draggedTask.id, newStatus)
      fetchTasks()
    } catch (err) {
      setError(err.message)
    } finally {
      setDraggedTask(null)
    }
  }

  const TaskCard = ({ task }) => (
    <div
      draggable
      onDragStart={(e) => handleDragStart(e, task)}
      className="bg-white dark:bg-gray-700 rounded-lg shadow-md p-4 cursor-move hover:shadow-lg transition-all dark:border dark:border-gray-600"
    >
      <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-2">{task.title}</h3>
      <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">{task.description}</p>
      
      <div className="space-y-2 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-gray-500 dark:text-gray-400">العميل:</span>
          <span className="font-medium text-gray-900 dark:text-white">{task.client?.name}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-500 dark:text-gray-400">المصمم:</span>
          <span className="font-medium text-gray-900 dark:text-white">{task.designer?.full_name}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-500 dark:text-gray-400">الاستحقاق:</span>
          <span className="font-medium text-gray-900 dark:text-white">{dateUtils.formatDate(task.due_date)}</span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${priorityUtils.getPriorityColor(task.priority)}`}>
          {priorityUtils.getPriorityLabel(task.priority)}
        </span>
        {dateUtils.isOverdue(task.due_date) && task.status !== 'completed' && (
          <span className="text-xs bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 px-2 py-1 rounded">متأخر</span>
        )}
      </div>
    </div>
  )

  const Column = ({ status, title, count }) => (
    <div
      onDragOver={handleDragOver}
      onDrop={(e) => handleDrop(e, status)}
      className="flex-1 min-w-0"
    >
      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 h-full">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-gray-900 dark:text-white">{title}</h2>
          <span className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 text-xs font-semibold px-3 py-1 rounded-full">
            {count}
          </span>
        </div>

        <div className="space-y-3 max-h-[calc(100vh-300px)] overflow-y-auto">
          {tasks[status]?.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
          
          {(!tasks[status] || tasks[status].length === 0) && (
            <div className="text-center py-8 text-gray-400 dark:text-gray-500">
              <p className="text-sm">لا توجد مهام</p>
            </div>
          )}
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
          <p className="text-gray-600 dark:text-gray-400">جاري تحميل المهام...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">لوحة كانبان</h1>
        <p className="text-gray-600 dark:text-gray-400">اسحب وأفلت المهام بين الأعمدة</p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
          <FiAlertCircle className="text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" size={20} />
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {/* Kanban Board */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        <Column status="new" title="جديد" count={tasks.new?.length || 0} />
        <Column status="in_progress" title="قيد التنفيذ" count={tasks.in_progress?.length || 0} />
        <Column status="review" title="قيد المراجعة" count={tasks.review?.length || 0} />
        <Column status="completed" title="مكتمل" count={tasks.completed?.length || 0} />
      </div>

      {/* Legend */}
      <div className="card">
        <h3 className="font-bold text-gray-900 dark:text-white mb-4">مفتاح الألوان</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-red-600 rounded"></span>
            <span className="text-sm text-gray-600 dark:text-gray-400">عاجل</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-orange-600 rounded"></span>
            <span className="text-sm text-gray-600 dark:text-gray-400">عالي</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-yellow-600 rounded"></span>
            <span className="text-sm text-gray-600 dark:text-gray-400">متوسط</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-green-600 rounded"></span>
            <span className="text-sm text-gray-600 dark:text-gray-400">منخفض</span>
          </div>
        </div>
      </div>
    </div>
  )
}
