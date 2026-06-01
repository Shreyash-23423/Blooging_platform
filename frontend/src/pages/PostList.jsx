import React, { useEffect, useState } from 'react'
import api from '../api'
import { Link } from 'react-router-dom'
import { fetchMe } from '../utils/auth'

export default function PostList() {
  const [posts, setPosts] = useState([])
  const [q, setQ] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [me, setMe] = useState(null)
  const [onlyFollowing, setOnlyFollowing] = useState(false)

  useEffect(()=>{
    ;(async ()=>{
      const m = await fetchMe()
      setMe(m)
    })()
  },[])

  const fetch = async () => {
    const res = await api.get('/posts', { params: { q, page, limit: 6 } })
    setPosts(res.data.posts)
    setTotalPages(res.data.totalPages)
    setTotal(res.data.total)
  }

  useEffect(() => { fetch() }, [q, page])

  return (
    <div>
      <div className="hero">
        <h1>Latest Posts</h1>
        <p>Explore recent posts from the community. {total ? `${total} total posts.` : ''}</p>
      </div>
      <div className="search-row">
        <input placeholder='Search posts by title or content' value={q} onChange={e=>setQ(e.target.value)} />
        <label style={{display:'flex',alignItems:'center',gap:8}}>
          <input type='checkbox' checked={onlyFollowing} onChange={e=>setOnlyFollowing(e.target.checked)} />
          <span className="muted">Following</span>
        </label>
      </div>
      <div className="posts-grid">
        {posts.filter(p => {
          if (!onlyFollowing) return true
          if (!me) return false
          return (p.author && p.author._id === me.id) || (me && JSON.parse(localStorage.getItem(`following_${me.id}`) || '[]').includes(p.author?._id))
        }).map(p => (
          <article key={p._id} className="post-card">
            <h3><Link to={`/posts/${p._id}`}>{p.title}</Link></h3>
            <div className="muted">by {p.author?.username} • {new Date(p.createdAt).toLocaleDateString()}</div>
            <div className="post-excerpt">{p.body && (p.body.length > 160 ? p.body.slice(0,160) + '...' : p.body)}</div>
            <Link to={`/posts/${p._id}`} className="read-more">Read more →</Link>
          </article>
        ))}
      </div>
      <div className="pagination">
        <button className="btn" disabled={page<=1} onClick={()=>setPage(p=>p-1)}>Prev</button>
        <span className="muted">{page} / {totalPages}</span>
        <button className="btn" disabled={page>=totalPages} onClick={()=>setPage(p=>p+1)}>Next</button>
      </div>
    </div>
  )
}
