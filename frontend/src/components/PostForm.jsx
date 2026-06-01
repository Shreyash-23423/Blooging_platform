import React, { useState } from 'react'
import api from '../api'

export default function PostForm({ onCreated }){
  const [title,setTitle]=useState('')
  const [body,setBody]=useState('')

  const submit = async (e)=>{
    e.preventDefault()
    await api.post('/posts',{ title, body })
    setTitle('')
    setBody('')
    onCreated?.()
  }

  return (
    <form onSubmit={submit} style={{display:'grid',gap:8}}>
      <input placeholder='Title' value={title} onChange={e=>setTitle(e.target.value)} />
      <textarea placeholder='Body' value={body} onChange={e=>setBody(e.target.value)} rows={6} />
      <button type='submit'>Create Post (auth required)</button>
    </form>
  )
}
