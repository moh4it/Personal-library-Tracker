import { BrowserRouter as Router, Routes, Route  , } from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import RegisterForm from './features/auth/RegisterForm'; 
import LoginForm from './features/auth/LoginForm';     
import AuthLayout  from './layouts/AuthLayout'

function App() {
  return (
    <AuthProvider>


<Routes>
  <Route path="/auth" element={<AuthLayout />}>
    <Route path="login" element={<LoginForm />} />
    <Route path="register" element={<RegisterForm />} />
  </Route>

  {/* Redirect old paths to the new ones */}
  <Route path="/login" element={<Navigate to="/auth/login" />} />
  <Route path="/register" element={<Navigate to="/auth/register" />} />
</Routes>
    
    </AuthProvider>
  );
}
export default App;