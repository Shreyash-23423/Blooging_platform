import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../api'
import { fetchMe } from '../utils/auth'
import FollowButton from '../components/FollowButton'
import { getFollowing, getFollowersCount } from '../utils/follow'

export default function Profile(){
  const { id } = useParams()
  const [posts, setPosts] = useState([])
  const [user, setUser] = useState(null)
  const [me, setMe] = useState(null)
  const [followersCount, setFollowersCount] = useState(0)
  const [followingList, setFollowingList] = useState([])

  useEffect(()=>{
    ;(async ()=>{
      const m = await fetchMe(); setMe(m)
      const res = await api.get('/posts', { params: { limit: 100 } })
      const authored = res.data.posts.filter(p => p.author && p.author._id === id)
      setPosts(authored)
      if (authored.length) setUser(authored[0].author)
      // compute follower/following counts via client-side storage
      setFollowersCount(getFollowersCount(id))
      setFollowingList(getFollowing(id))
    })()
  },[id])

  if(!user) return <div>Loading profile...</div>

  return (
    <div>
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <div style={{width:64,height:64,borderRadius:8,background:'#e6eef3',display:'flex',alignItems:'center',justifyContent:'center',fontSize:28}}>{user.username[0].toUpperCase()}</div>
          <div>
            <h2 style={{margin:0}}>{user.username}</h2>
            <div className="muted-small">{user.email}</div>
          </div>
          <div style={{marginLeft:16}}>
            <FollowButton viewerId={me?.id} targetId={user._id} />
          </div>
          <div style={{marginLeft:'auto'}} className="profile-counts">
            <div className="count-item">
              <div className="count-number">{followersCount}</div>
              <div className="count-label">Followers</div>
            </div>
            <div className="count-item">
              <div className="count-number">{followingList.length}</div>
              <div className="count-label">Following</div>
            </div>
          </div>
      </div>
      <hr />
      <h3>Posts by {user.username}</h3>
      <div style={{display:'grid',gap:12}}>
        {posts.map(p=> (
          <div key={p._id} className="post-card">
            <h3><Link to={`/posts/${p._id}`}>{p.title}</Link></h3>
            <div className="muted">{new Date(p.createdAt).toLocaleString()}</div>
            <div className="post-excerpt">{p.body && (p.body.length>160 ? p.body.slice(0,160)+'...' : p.body)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
