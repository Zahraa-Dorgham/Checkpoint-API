import React from 'react'
import UserCard from './UserCard'

function UserList({ users }) {
  return (
    <div className="user-list">
      {users.map(el => <UserCard key={el.id} user={el} />)}
    </div>
  )
}

export default UserList
