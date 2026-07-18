import { NavLink } from 'react-router-dom';

const Sidebar = () => (
  <aside className="w-64 bg-slate-800 text-white p-6 space-y-4">
    <NavLink to="/dashboard" className="block py-2">Dashboard</NavLink>
    <NavLink to="/library" className="block py-2">My Library</NavLink>
    <NavLink to="/tasks" className="block py-2">My Tasks</NavLink>
  </aside>
);
export default Sidebar;