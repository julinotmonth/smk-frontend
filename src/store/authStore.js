import { create } from 'zustand'

const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('smk_user') || 'null'),
  token: localStorage.getItem('smk_token') || null,

  // ⭐ isAuthenticated dihitung dari token yang ada
  get isAuthenticated() {
    return !!localStorage.getItem('smk_token')
  },

  login: (userData, token) => {
    localStorage.setItem('smk_user', JSON.stringify(userData))
    localStorage.setItem('smk_token', token)
    set({ user: userData, token })
  },

  logout: () => {
    localStorage.removeItem('smk_user')
    localStorage.removeItem('smk_token')
    set({ user: null, token: null })
  },
}))

export default useAuthStore