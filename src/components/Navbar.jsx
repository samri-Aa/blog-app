
import { NavLink } from 'react-router'

function Navbar() {
    return (
        <nav className="navbar">
            <h2>MyBlog</h2>

            <div className="nav-links">
                <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
                    Home
                </NavLink>

                <NavLink to="/new" className={({ isActive }) => isActive ? 'active' : ''}>
                    New Post
                </NavLink>

                <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>
                    About
                </NavLink>
            </div>
        </nav>
    )
}

export default Navbar
