import React, { useEffect, useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import PostList from './pages/PostList'
import PostView from './pages/PostView'
import Login from './pages/Login'
import Register from './pages/Register'
import NewPost from './pages/NewPost'
import EditPost from './pages/EditPost'
import Profile from './pages/Profile'
import MyPosts from './pages/MyPosts'
import MyProfile from './pages/MyProfile'
import ProtectedRoute from './components/ProtectedRoute'
import { fetchMe, logout } from './utils/auth'

export default function App() {
  const [user, setUser] = useState(null)
  const [dark, setDark] = useState(localStorage.getItem('dark') === '1')

  useEffect(()=>{
    if (dark) document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
    localStorage.setItem('dark', dark ? '1' : '0')
  },[dark])

  useEffect(()=>{
    ;(async ()=>{
      const me = await fetchMe()
      setUser(me)
    })()

    const onAuth = (e) => setUser(e?.detail || null)
    window.addEventListener('authChange', onAuth)
    return () => window.removeEventListener('authChange', onAuth)
  },[])
  const [show, setShow] = useState(false)

  return (
    <div className="container">
      <nav className="nav-bar">
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <div>
            <div className="site-title"><Link to='/' style={{color:'inherit',textDecoration:'none'}}>MyBlog</Link></div>
            <div className="tagline">Write. Share. Discuss.</div>
          </div>
        </div>
        <div className="nav-right">
          {user ? (
            <>
              <Link to='/' className="icon-btn" aria-label="Home"> 
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 10.5L12 4l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10.5z" fill="currentColor"/></svg>
              </Link>
              <Link to='/posts/new' className="icon-btn" aria-label="New Post">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11 11V5h2v6h6v2h-6v6h-2v-6H5v-2h6z" fill="currentColor"/></svg>
              </Link>
              <div className="profile">
                <div className="avatar" onClick={(e)=>{ setShow(s=>!s) }} style={{cursor:'pointer'}}>{user.username ? user.username[0].toUpperCase() : 'U'}</div>
                {show && (
                  <div className="dropdown">
                    <div className="header">
                      <div style={{fontWeight:700}}>{user.username}</div>
                      <div className="muted-small">{user.email}</div>
                    </div>
                    <Link to='/profile' onClick={()=>setShow(false)}>My Profile</Link>
                    <Link to='/my-posts' onClick={()=>setShow(false)}>My Posts</Link>
                    <Link to='/posts/new' onClick={()=>setShow(false)}>New Post</Link>
                    <button onClick={()=>{ logout(); window.dispatchEvent(new CustomEvent('authChange', { detail: null })); }}>Logout</button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to='/' className="icon-btn" aria-label="Home"> 
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 10.5L12 4l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10.5z" fill="currentColor"/></svg>
              </Link>
              <Link to='/login'>Login</Link>
              <Link to='/register'>Register</Link>
            </>
          )}
          <button className="btn" onClick={()=>setDark(d=>!d)}>{dark ? 'Light' : 'Dark'}</button>
        </div>
      </nav>
      <Routes>
        <Route path='/' element={<PostList />} />
        <Route path='/posts/:id' element={<PostView />} />
        <Route path='/posts/new' element={<ProtectedRoute><NewPost /></ProtectedRoute>} />
        <Route path='/posts/:id/edit' element={<ProtectedRoute><EditPost /></ProtectedRoute>} />
        <Route path='/my-posts' element={<ProtectedRoute><MyPosts /></ProtectedRoute>} />
        <Route path='/profile' element={<ProtectedRoute><MyProfile /></ProtectedRoute>} />
        <Route path='/users/:id' element={<Profile />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
      </Routes>
    </div>
  )
}
