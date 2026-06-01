import { supabase } from './supabase'

export const taskService = {
  async getTasks(filters = {}) {
    let query = supabase
      .from('tasks')
      .select(`
        *,
        client:clients(*),
        designer:users(*),
        creator:users(*)
      `)

    if (filters.status) {
      query = query.eq('status', filters.status)
    }
    if (filters.designer_id) {
      query = query.eq('assigned_to', filters.designer_id)
    }
    if (filters.client_id) {
      query = query.eq('client_id', filters.client_id)
    }
    if (filters.priority) {
      query = query.eq('priority', filters.priority)
    }

    const { data, error } = await query.order('created_at', { ascending: false })
    if (error) throw error
    return data
  },

  async getTaskById(id) {
    const { data, error } = await supabase
      .from('tasks')
      .select(`
        *,
        client:clients(*),
        designer:users(*),
        creator:users(*)
      `)
      .eq('id', id)
      .single()
    if (error) throw error
    return data
  },

  async createTask(taskData) {
    const { data, error } = await supabase
      .from('tasks')
      .insert([taskData])
      .select(`
        *,
        client:clients(*),
        designer:users(*),
        creator:users(*)
      `)
      .single()
    if (error) throw error
    return data
  },

  async updateTask(id, updates) {
    const { data, error } = await supabase
      .from('tasks')
      .update(updates)
      .eq('id', id)
      .select(`
        *,
        client:clients(*),
        designer:users(*),
        creator:users(*)
      `)
      .single()
    if (error) throw error
    return data
  },

  async updateTaskStatus(id, status) {
    // If task is completed, update client's design count
    if (status === 'completed') {
      const task = await this.getTaskById(id)
      if (task?.client_id) {
        const client = await supabase
          .from('clients')
          .select('*')
          .eq('id', task.client_id)
          .single()
          .then(res => res.data)

        if (client) {
          const newDesignsUsed = (client.designs_used || 0) + 1
          const newRemaining = client.monthly_design_limit - newDesignsUsed

          await supabase
            .from('clients')
            .update({
              designs_used: newDesignsUsed,
              remaining_designs: newRemaining
            })
            .eq('id', task.client_id)
        }
      }
    }

    return this.updateTask(id, { status })
  },

  async deleteTask(id) {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id)
    if (error) throw error
  },

  async searchTasks(query) {
    const { data, error } = await supabase
      .from('tasks')
      .select(`
        *,
        client:clients(*),
        designer:users(*),
        creator:users(*)
      `)
      .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
    if (error) throw error
    return data
  },

  async getDesignerTasks(designerId) {
    const { data, error } = await supabase
      .from('tasks')
      .select(`
        *,
        client:clients(*),
        designer:users(*),
        creator:users(*)
      `)
      .eq('assigned_to', designerId)
      .order('created_at', { ascending: false })
    if (error) throw error
    return data
  }
}
