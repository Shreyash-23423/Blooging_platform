import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../api'
import { fetchMe } from '../utils/auth'

export default function PostView(){
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [content, setContent] = useState('')
  const [user, setUser] = useState(null)

  const load = async ()=>{
    const res = await api.get(`/posts/${id}`)
    setPost(res.data)
    const c = await api.get(`/posts/${id}/comments`)
    setComments(c.data)
  }

  useEffect(()=>{ load() }, [id])
  useEffect(()=>{
    ;(async ()=>{
      const me = await fetchMe()
      setUser(me)
    })()
  },[])

  const submitComment = async ()=>{
    if(!content) return
    await api.post(`/posts/${id}/comments`, { content })
    setContent('')
    load()
  }

  if(!post) return <div>Loading...</div>

  return (
    <div>
      <h2>{post.title}</h2>
      <div style={{display:'flex',alignItems:'center',gap:8}}>
        <div style={{width:44,height:44,borderRadius:8,background:'#e6eef3',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700}}>
          {post.author?.username?.[0]?.toUpperCase()}
        </div>
        <div>
          <div style={{fontSize:18,fontWeight:700}}><a href={`/users/${post.author?._id}`} style={{color:'inherit',textDecoration:'none'}}>{post.author?.username}</a></div>
          <div className="muted">{new Date(post.createdAt).toLocaleString()}</div>
        </div>
      </div>
      <div className="post-body">
        <p>{post.body}</p>
      </div>
      {post.author && user?.id === post.author._id ? (
        <div style={{marginTop:8}}>
          <Link to={`/posts/${post._id}/edit`} style={{marginRight:8}}>Edit</Link>
        </div>
      ) : null}
      <hr />
      <h3>Comments</h3>
      <div className="comments">
        {comments.map(c=> (
          <div key={c._id} className="comment">
            <div className="meta muted">{c.author?.username} • {new Date(c.createdAt).toLocaleString()}</div>
            <div>{c.content}</div>
          </div>
        ))}
      </div>
      <div style={{marginTop:12}}>
        <div className="form">
          <textarea value={content} onChange={e=>setContent(e.target.value)} rows={3} />
          <button className="btn" onClick={submitComment}>Add Comment (auth required)</button>
        </div>
      </div>
    </div>
  )
}
