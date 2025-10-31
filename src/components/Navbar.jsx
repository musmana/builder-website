import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const hideNav = ["/login", "/signup"].includes(location.pathname);
  if (hideNav) return null;

  return (
    <nav className="bg-primary text-white flex justify-between items-center px-10 py-4 shadow-glow">
      <div className="flex items-center gap-3">
        <img src="logo.png" alt="Logo" className="w-12 h-12 bg-white rounded-full p-1" />
      </div>

      <ul className="flex gap-12 text-lg font-semibold">
        <li><Link to="/" className="text-white">Home</Link></li>
        <li><Link to="/projects" className="text-white">Projects</Link></li>
        <li><Link to="/career" className="text-white">Career</Link></li>
        <li><Link to="/about" className="text-white">About Us</Link></li>
        <li><Link to="/contact" className="text-white">Contact Us</Link></li>
      </ul>

      <div className="font-semibold">
        <Link to="/login" className="mr-2 text-white">Login</Link>/
        <Link to="/signup" className="ml-2 text-white">Signup</Link>
      </div>
    </nav>
  );
}
