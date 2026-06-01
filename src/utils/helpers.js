import { formatDistanceToNow, format } from 'date-fns'
import { ar } from 'date-fns/locale'

export const dateUtils = {
  formatDate: (date) => format(new Date(date), 'dd/MM/yyyy', { locale: ar }),
  
  formatDateTime: (date) => format(new Date(date), 'dd/MM/yyyy HH:mm', { locale: ar }),
  
  formatRelative: (date) => formatDistanceToNow(new Date(date), { 
    addSuffix: true, 
    locale: ar 
  }),

  formatMonth: (date) => format(new Date(date), 'MMMM yyyy', { locale: ar }),

  isOverdue: (dueDate) => {
    const due = new Date(dueDate)
    return due < new Date()
  },

  getDaysUntilDue: (dueDate) => {
    const due = new Date(dueDate)
    const now = new Date()
    const diff = due - now
    return Math.ceil(diff / (1000 * 60 * 60 * 24))
  }
}

export const roleUtils = {
  isAdmin: (role) => role === 'admin',
  isManager: (role) => role === 'manager',
  isDesigner: (role) => role === 'designer',

  canCreateTask: (role) => ['admin', 'manager'].includes(role),
  canAssignTask: (role) => ['admin', 'manager'].includes(role),
  canEditAllTasks: (role) => ['admin', 'manager'].includes(role),
  canDeleteClient: (role) => role === 'admin',
  canViewStats: (role) => ['admin', 'manager'].includes(role),
  canManageUsers: (role) => role === 'admin'
}

export const priorityUtils = {
  getPriorityColor: (priority) => {
    switch (priority) {
      case 'urgent':
        return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-200'
      case 'high':
        return 'text-orange-600 bg-orange-100 dark:bg-orange-900 dark:text-orange-200'
      case 'medium':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-200'
      case 'low':
        return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-200'
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900 dark:text-gray-200'
    }
  },

  getPriorityLabel: (priority) => {
    const labels = {
      low: 'منخفض',
      medium: 'متوسط',
      high: 'عالي',
      urgent: 'عاجل'
    }
    return labels[priority] || priority
  }
}

export const statusUtils = {
  getStatusColor: (status) => {
    switch (status) {
      case 'new':
        return 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
      case 'in_progress':
        return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
      case 'review':
        return 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200'
      case 'completed':
        return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
      default:
        return 'bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200'
    }
  },

  getStatusLabel: (status) => {
    const labels = {
      new: 'جديد',
      in_progress: 'قيد التنفيذ',
      review: 'قيد المراجعة',
      completed: 'مكتمل'
    }
    return labels[status] || status
  }
}
