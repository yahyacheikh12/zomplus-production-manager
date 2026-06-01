import { supabase } from './supabase'

export const statsService = {
  async getDashboardStats() {
    const [
      { data: clients },
      { data: tasks },
      { data: users }
    ] = await Promise.all([
      supabase.from('clients').select('*'),
      supabase.from('tasks').select('*'),
      supabase.from('users').select('*')
    ])

    const completedTasks = tasks.filter(t => t.status === 'completed').length
    const pendingTasks = tasks.filter(t => t.status !== 'completed').length
    const overdueTasks = tasks.filter(t => {
      if (t.status === 'completed') return false
      return new Date(t.due_date) < new Date()
    }).length

    return {
      active_clients: clients.length,
      total_tasks: tasks.length,
      completed_tasks: completedTasks,
      pending_tasks: pendingTasks,
      overdue_tasks: overdueTasks,
      total_users: users.length
    }
  },

  async getMonthlyStats() {
    const currentDate = new Date()
    const currentMonth = currentDate.toISOString().substring(0, 7)

    const { data: tasks } = await supabase
      .from('tasks')
      .select('*, client:clients(*)')

    const monthlyTasks = tasks.filter(t => 
      t.created_at.substring(0, 7) === currentMonth
    )

    const completedByClient = {}
    monthlyTasks.forEach(task => {
      if (task.status === 'completed' && task.client) {
        completedByClient[task.client.name] = 
          (completedByClient[task.client.name] || 0) + 1
      }
    })

    return {
      total_this_month: monthlyTasks.length,
      completed_this_month: monthlyTasks.filter(t => t.status === 'completed').length,
      by_client: completedByClient
    }
  },

  async getDesignerPerformance() {
    const { data: users } = await supabase
      .from('users')
      .select('*')
      .eq('role', 'designer')

    const performance = await Promise.all(
      users.map(async (user) => {
        const { data: tasks } = await supabase
          .from('tasks')
          .select('*')
          .eq('assigned_to', user.id)

        const completed = tasks.filter(t => t.status === 'completed').length
        
        return {
          designer: user.full_name,
          designer_id: user.id,
          total_tasks: tasks.length,
          completed: completed,
          completion_rate: tasks.length > 0 ? 
            Math.round((completed / tasks.length) * 100) : 0
        }
      })
    )

    return performance
  }
}
