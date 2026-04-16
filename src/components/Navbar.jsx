import '../assets/styles/navbar.css'


function Navbar() {
  return (
    <nav>
      <div className="logo">
        <h3>OluwaTomi</h3>
      </div>

      <ul className="nav-links">
          <li><a href="">About</a></li>
          <li><a href="">Projects</a></li>
          <li><a href="">CV</a></li>
          <li><a href="">Contact</a></li>
      </ul>
    </nav>
  );
}

          export default Navbar;