import { Link } from "react-router-dom";

function Footer() {
  return (
    
      <footer>
    <div className="links">
    <Link to="/">Home</Link>
    <Link to="/about">About</Link>
    <Link to="/contact">Contact</Link>
  </div>

  <p>© 2026 SkillPath. All Rights Reserved.</p>
</footer>
    
  );
}

export default Footer;