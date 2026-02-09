import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from './AuthProvider';

export const UsersContext = createContext();

export const UsersProvider = ({ children }) => {
  const { authCredentials } = useContext(AuthContext);

  const [users, setUsers] = useState(() => {
    const stored = localStorage.getItem('users');
    return stored ? JSON.parse(stored) : [];
  });

  const [loading, setLoading] = useState(false);

  // 🔑 Fetch users ON LOGIN
  useEffect(() => {
    if (!authCredentials) {
      // logout → clear users
      setUsers([]);
      localStorage.removeItem('users');
      return;
    }

    // already have users → don’t refetch
    if (users.length > 0) return;

    const fetchUsers = async () => {
      setLoading(true);
      try {
        const res = await axios.get('https://dummyjson.com/users');

        // Normalise and enrich incoming users so the rest of the app
        // can rely on a richer, admin‑oriented shape.
        const normalisedUsers = res.data.users.map((user) => ({
          ...user,
          age: user.age || null,
          gender: user.gender || null,
          status: user.status || 'Active',
          address: {
            ...(user.address || {}),
            country: user.address?.country || user.country || 'Unknown',
            city: user.address?.city || user.city || '',
          },
        }));

        setUsers(normalisedUsers);
        localStorage.setItem('users', JSON.stringify(normalisedUsers));
      } catch (err) {
        console.error('Failed to fetch users', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [authCredentials, users.length]);

  // 🔄 Sync users to localStorage
  useEffect(() => {
    if (users.length > 0) {
      localStorage.setItem('users', JSON.stringify(users));
    }
  }, [users]);

  // CRUD operations
  const addUser = (user) => {
    // Ensure newly created users follow the same shape & defaults
    const enrichedUser = {
      ...user,
      age: user.age || null,
      gender: user.gender || null,
      status: user.status || 'Active',
      address: {
        ...(user.address || {}),
        country: user.address?.country || user.country || 'Unknown',
        city: user.address?.city || user.city || '',
      },
    };

    setUsers((prev) => [...prev, enrichedUser]);
  };

  const updateUser = (updatedUser) => {
    // Keep the persisted user shape consistent when editing
    const enrichedUser = {
      ...updatedUser,
      age: updatedUser.age || null,
      gender: updatedUser.gender || null,
      status: updatedUser.status || 'Active',
      address: {
        ...(updatedUser.address || {}),
        country: updatedUser.address?.country || updatedUser.country || 'Unknown',
        city: updatedUser.address?.city || updatedUser.city || '',
      },
    };

    setUsers((prev) =>
      prev.map((u) => (u.id === enrichedUser.id ? enrichedUser : u))
    );
  };

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <UsersContext.Provider
      value={{
        users,
        loading,
        addUser,
        updateUser,
        deleteUser,
      }}
    >
      {children}
    </UsersContext.Provider>
  );
};
