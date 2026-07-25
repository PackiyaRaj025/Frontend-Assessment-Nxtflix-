import { Component } from "react";
import { Link } from "react-router-dom";
import Cookies from "js-cookie";
import { FaHome, FaBookmark, FaSignOutAlt } from "react-icons/fa";
import WatchLaterContext from "../../context/WatchLaterContext";
import Badge from "../Badge";
import { JWT_COOKIE_NAME } from "../../constants";
import "./index.css";


class Header extends Component {
  
  // using this.context, without needing hooks.
  static contextType = WatchLaterContext;

  handleLogout = () => {
    Cookies.remove(JWT_COOKIE_NAME);
    window.location.href = "/login";
  };

  render() {
    const { watchLater } = this.context;
    const watchLaterCount = watchLater.length;

    return (
      <header className="app-header">
        <Link to="/" className="app-header-logo">
          NXTFLIX
        </Link>

        <nav className="app-header-nav">
          <Link to="/" className="app-header-link">
            <FaHome />
            <span>Home</span>
          </Link>

          <Link to="/watch-later" className="app-header-link">
            <FaBookmark />
            <span>Watch Later</span>
            {watchLaterCount > 0 && (
              <Badge text={watchLaterCount} variant="count" />
            )}
          </Link>

          <button
            type="button"
            className="app-header-logout"
            onClick={this.handleLogout}
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </nav>
      </header>
    );
  }
}

export default Header;
