import api from '../api'

export async function fetchMe() {
  try {
    const res = await api.get('/auth/me')
    const d = res.data
    // normalize to { id, username, email }
    return { id: d._id || d.id, username: d.username, email: d.email }
  } catch (err) {
    return null
  }
}

export function getToken(){
  return localStorage.getItem('token')
}

export function isLoggedIn(){
  return !!getToken()
}

export function logout(){
  localStorage.removeItem('token')
  window.location.reload()
}
