import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FaUserCircle } from 'react-icons/fa'; // Profile icon
import Spinner from './Spinner';

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem('token'); // Get the stored token

  useEffect(() => {
    if (token) {
      setLoading(true);

      fetch('http://localhost:3000/api/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.user) {
            setUser(data.user);
          }
        })
        .catch((err) => {
          console.error('Failed to fetch user data', err);
          localStorage.removeItem('token');
          setUser(null);
        })
        .finally(() => setLoading(false));
    }
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/'); // Redirect to homepage after logout
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white navbar-light shadow sticky-top p-0">
      <Link to="/" className="navbar-brand d-flex align-items-center px-4 px-lg-5">
        <h2 className="m-0 text-primary">
          <i className="fa fa-book me-3"></i>eLEARNING
        </h2>
      </Link>

      <button
        type="button"
        className="navbar-toggler me-4"
        data-bs-toggle="collapse"
        data-bs-target="#navbarCollapse"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarCollapse">
        <div className="navbar-nav ms-auto p-4 p-lg-0">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? 'nav-item nav-link active' : 'nav-item nav-link'
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? 'nav-item nav-link active' : 'nav-item nav-link'
            }
          >
            About
          </NavLink>

          <NavLink
            to="/browse-courses"
            className={({ isActive }) =>
              isActive ? 'nav-item nav-link active' : 'nav-item nav-link'
            }
          >
            Courses
          </NavLink>

          <div className="nav-item dropdown">
            <span
              className="nav-link dropdown-toggle"
              data-bs-toggle="dropdown"
              style={{ cursor: 'pointer' }}
            >
              Pages
            </span>
            <div className="dropdown-menu fade-down m-0">
              <NavLink to="/team" className="dropdown-item">
                Our Team
              </NavLink>
              <NavLink to="/testimonial" className="dropdown-item">
                Testimonial
              </NavLink>
              <NavLink to="/feedback" className="dropdown-item">
                Feedback
              </NavLink>
            </div>
          </div>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? 'nav-item nav-link active' : 'nav-item nav-link'
            }
          >
            Contact
          </NavLink>

          
            <NavLink
              to="/focus"
              className={({ isActive }) =>
                isActive ? 'nav-item nav-link active' : 'nav-item nav-link'
              }
            >
              Focus Mode
            </NavLink>
<NavLink
  to="/chat"
  className={({ isActive }) =>
    isActive ? 'nav-item nav-link active' : 'nav-item nav-link'
  }
>
  Open Chat
</NavLink>
<NavLink
  to="/notes"
  className={({ isActive }) =>
    isActive ? 'nav-item nav-link active' : 'nav-item nav-link'
  }
>
  Notes
</NavLink>
          
        </div>
      


        {loading && <Spinner />}

        {user ? (
          <>
            <NavLink to="/profile" className="nav-item nav-link">
              <FaUserCircle /> {user.name}
            </NavLink>
            <button
              className="btn btn-primary py-4 px-lg-5 d-none d-lg-block"
              onClick={handleLogout}
            >
              Log out
            </button>
          </>
        ) : (
          <>
            <button
              className="btn btn-outline-primary py-2 px-3 me-2 d-none d-lg-block"
              onClick={() => navigate('/login')}
            >
              Log in
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
