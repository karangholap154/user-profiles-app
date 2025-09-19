import React from 'react';

const UserCard = ({ user }) => {
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;
  const address = `${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`;

  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="card h-100">
        <div className="card-body text-center">
          <img 
            src={avatarUrl} 
            alt={user.name} 
            className="rounded-circle mb-3"
            style={{ width: '120px', height: '120px', objectFit: 'cover' }}
          />
          <h5 className="card-title">{user.name}</h5>
          <p className="card-text text-muted">@{user.username}</p>
        </div>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            <i className="bi bi-envelope me-2"></i>
            {user.email}
          </li>
          <li className="list-group-item">
            <i className="bi bi-telephone me-2"></i>
            {user.phone}
          </li>
          <li className="list-group-item">
            <i className="bi bi-geo-alt me-2"></i>
            {address}
          </li>
          <li className="list-group-item">
            <i className="bi bi-globe me-2"></i>
            <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer">
              {user.website}
            </a>
          </li>
          <li className="list-group-item">
            <i className="bi bi-building me-2"></i>
            {user.company.name}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default UserCard;