function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <a href="#" className="nav-logo">
          Maxwell Candra
        </a>

        <div className="nav-links">
          <a href="#about">About Me</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          {/* <a href="#experience">Experience</a>
          <a href="#education">Education</a> */}
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar