import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4 px-8 flex justify-between items-center">
      <h1 className="text-blue-600 text-2xl font-bold">F.K.B.F</h1>

      <ul className="flex gap-6 text-gray-700 font-medium">
        <li>
          <Link to="/" className="hover:text-blue-600">
            Accueil
          </Link>
        </li>
        <li>
          <Link to="/about" className="hover:text-blue-600">
            À propos
          </Link>
        </li>
        <li>
          <Link to="/projects" className="hover:text-blue-600">
            Projets
          </Link>
        </li>
        <li>
          <Link to="/contact" className="hover:text-blue-600">
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
