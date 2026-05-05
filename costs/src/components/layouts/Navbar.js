import { useState } from "react"; 
import { Link } from "react-router-dom";
import Container from "./Container";
import styles from "./Navbar.module.css";
import logo from "../../img/costs_logo.png";
import {FaTimes, FaBars } from "react-icons/fa";


function Navbar() {
  
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className={styles.navbar}>
      <Container customClass="navbar_container"> 
        <Link to="/">
          <img src={logo} alt="costs" className={styles.logo} />
        </Link>

        <div className={styles.hamburger} onClick={toggleMenu}>
          <FaBars />
        </div>
      
        <ul className={`${styles.list} ${menuOpen ? styles.open : ""}`}>
          <li className={styles.close_menu} onClick={toggleMenu}>
            <FaTimes />
          </li>
          <li className={styles.item}>
            <Link to="/" onClick={toggleMenu}>Home</Link>
          </li>
          <li className={styles.item}>
            <Link to="/projects" onClick={toggleMenu}>Projetos</Link>
          </li>
          <li className={styles.item}>
            <Link to="/company" onClick={toggleMenu}>Empresa</Link>
          </li>
          <li className={styles.item}>
            <Link to="/contact" onClick={toggleMenu}>Contato</Link>
          </li>
        </ul>
      </Container>
    </nav>
  );
}

export default Navbar;
