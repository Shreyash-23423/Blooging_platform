import React, { useEffect, useState } from 'react'
import api from '../api'
import { fetchMe } from '../utils/auth'
import { getFollowing, getFollowersList } from '../utils/follow'
import { Link } from 'react-router-dom'

export default function MyProfile(){
  const [me, setMe] = useState(null)
  const [posts, setPosts] = useState([])
  const [following, setFollowing] = useState([])
  const [followers, setFollowers] = useState([])

  useEffect(()=>{
    ;(async ()=>{
      const m = await fetchMe()
      setMe(m)
      if (!m) return
      const res = await api.get('/posts', { params: { limit: 100 } })
      const my = res.data.posts.filter(p => p.author && p.author._id === m.id)
      setPosts(my)
      setFollowing(getFollowing(m.id))
      setFollowers(getFollowersList(m.id))
    })()
  },[])

  if(!me) return <div>Loading profile...</div>

  return (
    <div>
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <div style={{width:72,height:72,borderRadius:12,background:'#e6eef3',display:'flex',alignItems:'center',justifyContent:'center',fontSize:32}}>{me.username?.[0]?.toUpperCase()}</div>
        <div>
          <h2 style={{margin:0}}>{me.username}</h2>
          <div className="muted-small">{me.email}</div>
        </div>
        <div className="counts" style={{marginLeft:'auto'}}>
          <div className="muted-small">Followers: {followers.length}</div>
          <div className="muted-small">Following: {following.length}</div>
        </div>
      </div>
      <hr />
      <h3>Your posts</h3>
      <div style={{display:'grid',gap:12}}>
        {posts.map(p=> (
          <div key={p._id} className="post-card">
            <h3><Link to={`/posts/${p._id}`}>{p.title}</Link></h3>
            <div className="muted">{new Date(p.createdAt).toLocaleString()}</div>
          </div>
        ))}
        {posts.length===0 && <div className="muted">No posts yet. <Link to='/posts/new'>Create one</Link>.</div>}
      </div>
      
    </div>
  )
}
