// src/HomePage.jsx
import { useState, useEffect } from "react";

function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(true);

  // Na mount-u: ako je mali ekran, meni krene zatvoren
  useEffect(() => {
    if (window.innerWidth <= 768) {
      setIsMenuOpen(false);
    }
  }, []);

  const handleCollapsedClick = () => {
    if (!isMenuOpen) {
      setIsMenuOpen(true);
    }
  };

  return (
    <div className="home-page">
      <div className="home-wrapper">
        {/* LEVA KOLONA – MENU */}
        <aside
          className={isMenuOpen ? "nav-column open" : "nav-column collapsed"}
          onClick={handleCollapsedClick}
        >
          <div className="nav-top-row">
            {isMenuOpen && (
              <button
                className="nav-toggle-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMenuOpen(false);
                }}
              >
                ×
              </button>
            )}
          </div>

          {isMenuOpen && (
            <>
              <div className="nav-menu">
                <nav className="nav-links">
                  <a href="#" className="nav-link active">
                    <span className="nav-link-line" />
                    <span className="nav-link-text">Home</span>
                  </a>
                  <a href="#" className="nav-link">
                    <span className="nav-link-line" />
                    <span className="nav-link-text">All Products</span>
                  </a>
                  <a href="#" className="nav-link">
                    <span className="nav-link-line" />
                    <span className="nav-link-text">Creation</span>
                  </a>
                  <a href="#" className="nav-link">
                    <span className="nav-link-line" />
                    <span className="nav-link-text">Constructor</span>
                  </a>
                  <a href="#" className="nav-link">
                    <span className="nav-link-line" />
                    <span className="nav-link-text">Special Offer</span>
                  </a>
                  <a href="#" className="nav-link">
                    <span className="nav-link-line" />
                    <span className="nav-link-text">Help &amp; FAQ</span>
                  </a>
                  <a href="#" className="nav-link favorite">
                    <span className="nav-link-line" />
                    <span className="favorite-dot">♥</span>
                    <span className="nav-link-text">Favorites</span>
                  </a>
                </nav>

                <div className="nav-secondary">
                  <p className="nav-secondary-title">Creative User</p>
                  <a href="#" className="nav-link secondary">
                    <span className="nav-link-text">Voting</span>
                  </a>
                  <a href="#" className="nav-link secondary">
                    <span className="nav-link-text">Monthly Design</span>
                  </a>
                </div>
              </div>
            </>
          )}

          {!isMenuOpen && <div className="collapsed-label">MENU</div>}
        </aside>

        {/* SREDINA – HERO DEO */}
        <main className="hero-column">
          <header className="hero-header">
            {/* Mobile MENU dugme */}
            <button
              className="mobile-menu-btn"
              onClick={() => setIsMenuOpen(true)}
            >
              MENU
            </button>

            <div className="hero-logo">
              <span>Clothes</span>
              <span>Designer</span>
            </div>
          </header>

          <section className="hero-content">
            <div className="hero-label-row">
              <span className="hero-label-line" />
              <span className="hero-label-text">New</span>
            </div>

            <h1 className="hero-title">
              Urban
              <br />
              Collection
            </h1>

            <p className="hero-description">
              Collection of youth elongated T-shirts with cuffs on the sleeves.
              Style that will give you confidence in a big city.
            </p>

            <button className="hero-cta">
              <span>See collection</span>
              <span className="hero-cta-arrow">→</span>
            </button>
          </section>
        </main>

        {/* DESNA KOLONA – GORE 2, DOLE 3 */}
        <aside className="right-column">
          <div className="right-top-group">
            <div className="right-tile right-tile-cart">
              <div className="cart-icon">🛍️</div>
              <div className="cart-info">
                <span className="cart-label">Cart</span>
                <span className="cart-items">3 items</span>
              </div>
              <div className="cart-price">$150.55</div>
            </div>

            <div className="right-tile right-tile-voting">
              <div className="voting-icon">☆</div>
              <div className="voting-texts">
                <span className="voting-label">Creative User</span>
                <span className="voting-main">Voting</span>
              </div>
            </div>
          </div>

          <div className="right-bottom-group">
            <div className="right-tile right-tile-category right-tile-gold">
              <div className="right-card-content">
                <span className="right-card-label">New</span>
                <span className="right-card-title">Urban Collections</span>
              </div>
            </div>

            <div className="right-tile right-tile-category right-tile-teal">
              <div className="right-card-content">
                <span className="right-card-label">Creative User</span>
                <span className="right-card-title">April Design</span>
              </div>
            </div>

            <div className="right-tile right-tile-category right-tile-dark">
              <div className="right-card-content">
                <span className="right-card-label">All Products</span>
                <span className="right-card-title">Black Style</span>
              </div>
            </div>
          </div>
        </aside>

        {/* SLIKA MAJICE – kao “u pozadini” na velikom ekranu */}
        <div className="hero-shirt-wrapper">
          <img
            src="/img/img-1.jpg"
            alt="Urban Collection T-shirt"
            className="hero-shirt-image"
          />
        </div>
      </div>
    </div>
  );
}

export default HomePage;
