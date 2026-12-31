import React from 'react';
import { NavLink } from 'react-router-dom';
import { Package, User, Folder } from 'lucide-react';
import './Profile.css';

const sections = [
  { title: 'MY ORDERS', icon: Package, items: [] },
  { title: 'ACCOUNT SETTINGS', icon: User, items: [] },
  {
    title: 'MY STUFF',
    icon: Folder,
    items: [
      { label: 'My Wishlist', to: '/wish-list' },
      { label: 'My Cart', to: '/addtocart' },
    ],
  },
];

function Profile({ name = 'User' }) {
  return (
    <aside className="prof">
      <div className="prof-user">
        <div className="prof-avatar">{name.charAt(0).toUpperCase()}</div>
        <div>
          <small>Hello,</small>
          <strong>{name}</strong>
        </div>
      </div>

      <nav className="prof-menu">
        {sections.map(({ title, icon: Icon, items }) => (
          <div className="prof-section" key={title}>
            <h3>
              <Icon size={20} />
              {title}
            </h3>

            {items.map(({ label, to }) => (
              <NavLink key={to} to={to} className="prof-link">
                {label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
}

export default Profile;