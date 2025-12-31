import { Link } from 'react-router-dom';
import './Navbar.css';
const Navbar = () => {
  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/class-comp">Class Components</Link></li>
        <li><Link to="/use-effect">Effect</Link></li>
        <li><Link to="/use-effect-api">EffectWithAPI</Link></li>
        <li><Link to="/use-state">State</Link></li> 
         <li><Link to="/use-ref">Ref</Link></li> 
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/Login">Login</Link></li>
      </ul>
    </nav>
  );
};
export default Navbar;