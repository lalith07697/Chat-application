import { Navigate, useNavigate } from 'react-router';
import Cookies from 'js-cookie';
const ProtectedRoute = ({ children }) => {
  const JWTTOKEN = Cookies.get('token');
  if (JWTTOKEN === undefined) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default ProtectedRoute;
