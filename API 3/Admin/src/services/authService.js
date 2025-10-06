import apiClient from './apiClient'

const authService = {
  async signup(payload) {
    const { data } = await apiClient.post('/signup', payload)
    return data
  },

  async login(credentials) {
    const { data } = await apiClient.post('/login', credentials)
    localStorage.setItem('sessionId', data.sessionId)
    localStorage.setItem('user', JSON.stringify(data.user))
    return data
  },

  async logout() {
    await apiClient.post('/logout')
    localStorage.removeItem('sessionId')
    localStorage.removeItem('user')
  },

  async getSession() {
    const sessionId = localStorage.getItem('sessionId')
    const cachedUser = localStorage.getItem('user')

    if (!sessionId || !cachedUser) {
      throw new Error('Session missing')
    }

    const { data } = await apiClient.get('/session')
    localStorage.setItem('user', JSON.stringify(data.user))
    return data
  }
}

export default authService