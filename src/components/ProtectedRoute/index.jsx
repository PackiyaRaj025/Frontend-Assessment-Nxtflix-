import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";
import { JWT_COOKIE_NAME } from "../../constants";

// If the jwt_token cookie exists, the page is shown.
// If not, the user is redirected to the Login page.

const ProtectedRoute = (props) => {
  const jwtToken = Cookies.get(JWT_COOKIE_NAME);

  if (!jwtToken) {
    return <Navigate to="/login" replace />;
  }

  return props.children;
};

export default ProtectedRoute;
