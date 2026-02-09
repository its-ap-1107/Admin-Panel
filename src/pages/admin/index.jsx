import { Route, Routes } from 'react-router-dom';
import Dashboard from './Dashboard';
import MainLayout from '../../components/MainLayout';
import List from './List';
import Create from './Create';
import Edit from './Edit';
import Reports from './Reports';
import Settings from './Settings';

const AdminRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="user" element={<List />} />
        <Route path="user/create" element={<Create />} />
        <Route path="user/edit/:id" element={<Edit />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
};

export default AdminRoutes;