import { supabase } from './supabase'

export const userService = {
  async getUsers() {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) throw error
    return data
  },

  async getUserById(id) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single()
    if (error) throw error
    return data
  },

  async updateUser(id, updates) {
    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    if (error) throw error
    return data
  },

  async getDesigners() {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('role', 'designer')
      .order('full_name', { ascending: true })
    if (error) throw error
    return data
  },

  async getDesignerStats(designerId) {
    const { data: tasks, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('assigned_to', designerId)

    if (error) throw error

    const completed = tasks.filter(t => t.status === 'completed').length
    const active = tasks.filter(t => t.status !== 'completed').length

    return {
      total_assigned: tasks.length,
      completed_tasks: completed,
      active_tasks: active,
      completion_rate: tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0
    }
  },

  async deleteUser(id) {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', id)
    if (error) throw error
  }
}
