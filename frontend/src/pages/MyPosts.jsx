import React, { useEffect, useState } from 'react'
import api from '../api'
import { Link } from 'react-router-dom'
import { fetchMe } from '../utils/auth'

export default function MyPosts(){
  const [posts, setPosts] = useState([])
  const [me, setMe] = useState(null)

  useEffect(()=>{
    ;(async ()=>{
      const user = await fetchMe()
      setMe(user)
      const res = await api.get('/posts', { params: { limit: 50 } })
      const my = res.data.posts.filter(p => p.author && p.author._id === user?.id)
      setPosts(my)
    })()
  }, [])

  if(!me) return <div>Loading...</div>

  return (
    <div>
      <h2>My Posts</h2>
      {posts.length === 0 && <div className="muted">No posts yet. <Link to='/posts/new'>Create one</Link>.</div>}
      <div style={{display:'grid',gap:12,marginTop:12}}>
        {posts.map(p => (
          <div key={p._id} className="post-card">
            <h3><Link to={`/posts/${p._id}`}>{p.title}</Link></h3>
            <div className="muted">{new Date(p.createdAt).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
