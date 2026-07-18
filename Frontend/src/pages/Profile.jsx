import { useAuth } from '../hooks/useAuth';

const Profile = () => {
  const { user } = useAuth();
  return (
    <div>
      <h1 className="text-2xl font-bold">Profile</h1>
      <p>Email: {user?.email}</p>
      <p>Role: {user?.role}</p>
    </div>
  );
};
export default Profile;