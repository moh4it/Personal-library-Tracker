import { BrowserRouter as Router, Routes, Route  , } from 'react-router-dom';
import NotFound from './pages/NotFound'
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

 
  <Route path="/login" element={<Navigate to="/auth/login" />} />
  <Route path="/register" element={<Navigate to="/auth/register" />} />
  <Route path="*" element={<NotFound />} />
</Routes>
    
    </AuthProvider>
  );
}
export default App;