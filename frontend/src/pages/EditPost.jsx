import React, { useEffect, useState } from 'react'
import api from '../api'
import { useNavigate, useParams } from 'react-router-dom'

export default function EditPost(){
  const { id } = useParams()
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const nav = useNavigate()

  useEffect(()=>{
    const load = async ()=>{
      const res = await api.get(`/posts/${id}`)
      setTitle(res.data.title)
      setBody(res.data.body)
    }
    load()
  },[id])

  const submit = async (e) => {
    e.preventDefault()
    await api.put(`/posts/${id}`, { title, body })
    nav(`/posts/${id}`)
  }

  return (
    <form onSubmit={submit} className="form">
      <h2>Edit Post</h2>
      <input placeholder='Title' value={title} onChange={e=>setTitle(e.target.value)} />
      <textarea placeholder='Body' rows={8} value={body} onChange={e=>setBody(e.target.value)} />
      <button className="btn" type='submit'>Save</button>
    </form>
  )
}
