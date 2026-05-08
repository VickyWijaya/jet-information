import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>JetCompare</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/compare">Compare</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}