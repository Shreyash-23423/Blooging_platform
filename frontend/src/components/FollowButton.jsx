import React, { useState, useEffect } from 'react'
import { isFollowing, follow, unfollow } from '../utils/follow'

export default function FollowButton({ viewerId, targetId, small }){
  const [f, setF] = useState(false)
  useEffect(()=>{
    setF(isFollowing(viewerId, targetId))
  },[viewerId, targetId])

  // do not render follow button if viewer is the same as target
  if (!viewerId || !targetId || viewerId === targetId) return null

  const toggle = () => {
    if (f) { unfollow(viewerId, targetId); setF(false) }
    else { follow(viewerId, targetId); setF(true) }
    window.dispatchEvent(new CustomEvent('followChange', { detail: { viewerId, targetId } }))
  }

  return (
    <button onClick={toggle} className={small ? 'btn' : 'btn'} style={{padding: small ? '6px 8px' : undefined}}>
      {f ? 'Following' : 'Follow'}
    </button>
  )
}
