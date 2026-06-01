import React, { useState } from 'react'
import api from '../api'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [error,setError]=useState('')
  const nav = useNavigate()

  const submit = async (e)=>{
    e.preventDefault()
    try {
      const res = await api.post('/auth/login',{ email, password })
      localStorage.setItem('token', res.data.token)
      // normalize user and notify app about auth change so header updates immediately
      const u = res.data.user
      const norm = { id: u.id || u._id, username: u.username, email: u.email }
      window.dispatchEvent(new CustomEvent('authChange', { detail: norm }))
      nav('/')
    } catch (err) {
      const msg = err?.response?.data?.message || 'Login failed'
      setError(msg)
    }
  }

  return (
    <form onSubmit={submit} className="form">
      <h2>Login</h2>
      {error && <div style={{color:'crimson'}}>{error}</div>}
      <input placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder='Password' type='password' value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="btn" type='submit'>Login</button>
    </form>
  )
}
