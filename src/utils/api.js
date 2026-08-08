// ── Centralized API Service ──
// All backend calls go through here

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

function getToken() {
  return localStorage.getItem('smk_token')
}

async function request(method, path, body = null) {
  const headers = { 'Content-Type': 'application/json' }
  const token = getToken()
  if (token) headers['Authorization'] = `Bearer ${token}`

  const options = { method, headers }
  if (body) options.body = JSON.stringify(body)

  const res = await fetch(`${BASE_URL}${path}`, options)

  if (res.status === 401) {
    // Token expired — clear auth
    localStorage.removeItem('smk_token')
    localStorage.removeItem('smk_user')
    window.location.href = '/login'
    return
  }

  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Terjadi kesalahan')
  return data
}

// ── Auth ──
export const authApi = {
  login: (role, identifier, password) =>
    request('POST', '/auth/login', { role, identifier, password }),
  me: () => request('GET', '/auth/me'),
  changePassword: (oldPassword, newPassword) =>
    request('PUT', '/auth/change-password', { oldPassword, newPassword }),
}

// ── Dashboard ──
export const dashboardApi = {
  admin: () => request('GET', '/dashboard/admin'),
  guru: () => request('GET', '/dashboard/guru'),
}

// ── Jurusan ──
export const jurusanApi = {
  getAll: () => request('GET', '/jurusan'),
  create: (data) => request('POST', '/jurusan', data),
  update: (id, data) => request('PUT', `/jurusan/${id}`, data),
  delete: (id) => request('DELETE', `/jurusan/${id}`),
}

// ── Kelas ──
export const kelasApi = {
  getAll: () => request('GET', '/kelas'),
  create: (data) => request('POST', '/kelas', data),
  update: (id, data) => request('PUT', `/kelas/${id}`, data),
  delete: (id) => request('DELETE', `/kelas/${id}`),
}

// ── Siswa ──
export const siswaApi = {
  getAll: (params = {}) => {
    const q = new URLSearchParams(params).toString()
    return request('GET', `/siswa?${q}`)
  },
  getById: (id) => request('GET', `/siswa/${id}`),
  create: (data) => request('POST', '/siswa', data),
  update: (id, data) => request('PUT', `/siswa/${id}`, data),
  delete: (id) => request('DELETE', `/siswa/${id}`),
  deleteBulk: (ids) => request('DELETE', '/siswa', { ids }),
}

// ── Guru ──
export const guruApi = {
  getAll: (params = {}) => {
    const q = new URLSearchParams(params).toString()
    return request('GET', `/guru?${q}`)
  },
  getById: (id) => request('GET', `/guru/${id}`),
  create: (data) => request('POST', '/guru', data),
  update: (id, data) => request('PUT', `/guru/${id}`, data),
  updateProfil: (id, data) => request('PUT', `/guru/${id}/profil`, data),
  delete: (id) => request('DELETE', `/guru/${id}`),
}

// ── Jadwal ──
export const jadwalApi = {
  getAll: () => request('GET', '/jadwal'),
  create: (data) => request('POST', '/jadwal', data),
  update: (id, data) => request('PUT', `/jadwal/${id}`, data),
  delete: (id) => request('DELETE', `/jadwal/${id}`),
}

// ── Absensi ──
export const absensiApi = {
  save: (data) => request('POST', '/absensi', data),
  getRekap: (params = {}) => {
    const q = new URLSearchParams(params).toString()
    return request('GET', `/absensi/rekap?${q}`)
  },
  getDetail: (sesiId) => request('GET', `/absensi/rekap/${sesiId}/detail`),
  getSummary: (params = {}) => {
    const q = new URLSearchParams(params).toString()
    return request('GET', `/absensi/summary?${q}`)
  },
}
