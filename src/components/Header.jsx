function Header({
    currentPage,
    setCurrentPage,
    applicationCount
  }) {
  
    return (
  
      <header className="header">
  
        <button
          type="button"
          className="logo"
          onClick={() =>
            setCurrentPage("home")
          }
        >
  
          <span className="logo-icon">
            IT
          </span>
  
  
          <span className="logo-text">
  
            <strong>
              InternTrack
            </strong>
  
            <small>
              Staj fırsatlarını keşfet
            </small>
  
          </span>
  
        </button>
  
  
        <nav className="navigation">
  
          <button
            type="button"
            className={
              `nav-button ${
                currentPage === "dashboard"
                  ? "active-nav"
                  : ""
              }`
            }
            onClick={() =>
              setCurrentPage("dashboard")
            }
          >
  
            <span className="nav-icon">
              📊
            </span>
  
            <span>
              Dashboard
            </span>
  
          </button>
  
  
          <button
            type="button"
            className={
              `nav-button ${
                currentPage === "profile"
                  ? "active-nav"
                  : ""
              }`
            }
            onClick={() =>
              setCurrentPage("profile")
            }
          >
  
            <span className="nav-icon">
              👤
            </span>
  
            <span>
              Profil
            </span>
  
          </button>
  
  
          <button
            type="button"
            className={
              `nav-button ${
                currentPage === "applications"
                  ? "active-nav"
                  : ""
              }`
            }
            onClick={() =>
              setCurrentPage("applications")
            }
          >
  
            <span className="nav-icon">
              📄
            </span>
  
            <span>
              Başvurular
            </span>
  
  
            <span className="nav-count">
              {applicationCount}
            </span>
  
          </button>
  
        </nav>
  
      </header>
  
    );
  }
  
  
  export default Header;