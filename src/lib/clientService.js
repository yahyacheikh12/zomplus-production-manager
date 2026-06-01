import { supabase } from './supabase'

export const clientService = {
  async getClients() {
    const { data, error } = await supabase
      .from('clients')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) throw error
    return data
  },

  async getClientById(id) {
    const { data, error } = await supabase
      .from('clients')
      .select('*')
      .eq('id', id)
      .single()
    if (error) throw error
    return data
  },

  async createClient(clientData) {
    const { data, error } = await supabase
      .from('clients')
      .insert([{
        ...clientData,
        designs_used: 0,
        remaining_designs: clientData.monthly_design_limit
      }])
      .select()
      .single()
    if (error) throw error
    return data
  },

  async updateClient(id, updates) {
    const { data, error } = await supabase
      .from('clients')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    if (error) throw error
    return data
  },

  async deleteClient(id) {
    const { error } = await supabase
      .from('clients')
      .delete()
      .eq('id', id)
    if (error) throw error
  },

  async searchClients(query) {
    const { data, error } = await supabase
      .from('clients')
      .select('*')
      .or(`name.ilike.%${query}%,company.ilike.%${query}%`)
    if (error) throw error
    return data
  }
}
