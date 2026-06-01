import React, { useState } from 'react'
import api from '../api'
import { useNavigate } from 'react-router-dom'

export default function NewPost(){
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    const res = await api.post('/posts', { title, body })
    nav(`/posts/${res.data._id}`)
  }

  return (
    <form onSubmit={submit} className="form">
      <h2>New Post</h2>
      <input placeholder='Title' value={title} onChange={e=>setTitle(e.target.value)} />
      <textarea placeholder='Body' rows={8} value={body} onChange={e=>setBody(e.target.value)} />
      <button className="btn" type='submit'>Create</button>
    </form>
  )
}
