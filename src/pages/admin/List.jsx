import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UsersContext } from '../../context/UsersContext';

const List = () => {
  const { users, loading, deleteUser } = useContext(UsersContext);
  const navigate = useNavigate();

  const handleDelete = (id) => {
    deleteUser(id);
  };

  const handleEdit = (id) => {
    navigate(`/dashboard/user/edit/${id}`);
  };

  if (loading) return <div>Loading users...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h2 className="mb-4">Users</h2>

      <table className="table table-bordered table-hover align-middle">
        <thead className="table-light">
          <tr>
            <th style={{ width: '70px' }}>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Status</th>
            <th>Location</th>
            <th style={{ width: '160px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>
                {user.firstName} {user.lastName}
              </td>
              <td>{user.email}</td>
              <td>{user.phone || '-'}</td>
              <td>{user.age || '-'}</td>
              <td>{user.gender ? user.gender : '-'}</td>

              <td>{user.status || 'Active'}</td>

              <td>
                {user.address?.city || ''}{' '}
                {user.address?.city && user.address?.country ? ',' : ''}
                {user.address?.country || ''}
              </td>
              <td>
                <button
                  className="btn btn-sm btn-outline-primary me-2"
                  onClick={() => handleEdit(user.id)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => handleDelete(user.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default List;
