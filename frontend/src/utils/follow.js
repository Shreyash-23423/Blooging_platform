// Simple client-side follow storage (per logged-in user)
export function _keyFor(userId){
  return `following_${userId || 'anon'}`
}

export function getFollowing(userId){
  try{
    const raw = localStorage.getItem(_keyFor(userId))
    return raw ? JSON.parse(raw) : []
  }catch(e){return []}
}

export function isFollowing(userId, targetId){
  if(!userId) return false
  if(!targetId) return false
  if(userId === targetId) return false
  const list = getFollowing(userId)
  return list.includes(targetId)
}

export function getFollowersList(targetId){
  if(!targetId) return []
  const followers = []
  for (let i = 0; i < localStorage.length; i++){
    const key = localStorage.key(i)
    if (!key || !key.startsWith('following_')) continue
    try{
      const arr = JSON.parse(localStorage.getItem(key) || '[]')
      if (Array.isArray(arr) && arr.includes(targetId)){
        const viewerId = key.replace('following_','')
        followers.push(viewerId)
      }
    }catch(e){ /* ignore parse errors */ }
  }
  return followers
}

export function getFollowersCount(targetId){
  return getFollowersList(targetId).length
}

export function follow(userId, targetId){
  if(!userId) return false
  if(!targetId) return false
  if(userId === targetId) return false
  const list = getFollowing(userId)
  if(!list.includes(targetId)) list.push(targetId)
  localStorage.setItem(_keyFor(userId), JSON.stringify(list))
  return true
}

export function unfollow(userId, targetId){
  if(!userId) return false
  if(!targetId) return false
  if(userId === targetId) return false
  let list = getFollowing(userId)
  list = list.filter(x=>x!==targetId)
  localStorage.setItem(_keyFor(userId), JSON.stringify(list))
  return true
}

export function toggleFollow(userId, targetId){
  if(!userId || !targetId) return false
  if(userId === targetId) return false
  if(isFollowing(userId, targetId)) return unfollow(userId, targetId)
  return follow(userId, targetId)
}
