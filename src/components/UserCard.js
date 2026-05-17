import React from 'react'

function UserCard({ user }) {
  return (
    <div className="user-card">
      <div className="user-header">
        <div className="user-avatar">{user.name.charAt(0)}</div>
        <div className="user-info">
          <h3 className="user-name">{user.name}</h3>
          <p className="user-username">@{user.username}</p>
        </div>
      </div>
      <div className="user-details">
        <div className="detail-item">
          <span className="detail-label">Email:</span>
          <a href={`mailto:${user.email}`}>{user.email}</a>
        </div>
        <div className="detail-item">
          <span className="detail-label">Phone:</span>
          <a href={`tel:${user.phone}`}>{user.phone}</a>
        </div>
        <div className="detail-item">
          <span className="detail-label">Website:</span>
          <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer">{user.website}</a>
        </div>
        <div className="detail-item">
          <span className="detail-label">Company:</span>
          <span>{user.company.name}</span>
        </div>
      </div>
      <div className="user-address">
        <span className="detail-label">Address:</span>
        <p>{user.address.street}, {user.address.suite}</p>
        <p>{user.address.city}, {user.address.zipcode}</p>
      </div>
    </div>
  )
}

export default UserCard
