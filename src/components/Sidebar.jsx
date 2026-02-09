import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  const getNavLinkClass = ({ isActive }) =>
    isActive ? 'active nav-link' : 'nav-link';

  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <button className="collapse-btn btn btn-light" onClick={toggleSidebar}>
          <i className={`bi ${collapsed ? 'bi-chevron-right' : 'bi-chevron-left'}`} />
        </button>
      </div>

      <nav>
        <ul className="list-unstyled">
          <li>
            <NavLink to="/dashboard" className={getNavLinkClass}>
              <i className="bi bi-house-door me-2" />
              {!collapsed && 'Home'}
            </NavLink>
          </li>

          <li>
            <NavLink to="/dashboard/user" className={getNavLinkClass}>
              <i className="bi bi-people me-2" />
              {!collapsed && 'User List'}
            </NavLink>
          </li>

          <li>
            <NavLink to="/dashboard/user/create" className={getNavLinkClass}>
              <i className="bi bi-person-plus me-2" />
              {!collapsed && 'Add User'}
            </NavLink>
          </li>

          <li>
            <NavLink to="/dashboard/reports" className={getNavLinkClass}>
              <i className="bi bi-bar-chart-line me-2" />
              {!collapsed && 'Reports'}
            </NavLink>
          </li>

          <li>
            <NavLink to="/dashboard/settings" className={getNavLinkClass}>
              <i className="bi bi-gear me-2" />
              {!collapsed && 'Settings'}
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
