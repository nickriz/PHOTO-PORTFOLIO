import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { categories } from '../data/projectData';
import './Navigation.css';

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isNavHidden, setIsNavHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeCategory, setActiveCategory] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      // Close mobile menu when switching to desktop
      if (window.innerWidth > 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down & past threshold
        setIsNavHidden(true);
        // Close mobile menu on scroll down
        if (isMobileMenuOpen) {
          setIsMobileMenuOpen(false);
        }
      } else {
        // Scrolling up
        setIsNavHidden(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, isMobileMenuOpen]);

  // Update active category based on location
  useEffect(() => {
    if (location.state?.activeCategory !== undefined) {
      sessionStorage.setItem('activeCategory', location.state.activeCategory); // <-- Add this
      setActiveCategory(location.state.activeCategory);
    }
  }, [location]);

useEffect(() => {
  if (location.state?.activeCategory === undefined) {
    const storedCategory = sessionStorage.getItem('activeCategory');
    if (storedCategory !== null) {
      setActiveCategory(Number(storedCategory));
    }
  }
}, [location]);
  
  useEffect(() => {
    const storedCategory = sessionStorage.getItem('activeCategory');
    if(storedCategory){
      setActiveCategory(storedCategory);
    }
  }, [])

  const handleCategoryClick = (index) => {
  sessionStorage.setItem('previousCategory', activeCategory);
  sessionStorage.setItem('activeCategory', index); // <- Persist it
  setActiveCategory(index);
  navigate('/', { state: { activeCategory: index } });
  setIsMobileMenuOpen(false);
};

  const handleContactClick = () => {
    navigate('/contact');
    setIsMobileMenuOpen(false);
  };

  const handleAboutClick = () => {
    navigate('/about');
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header className={`top-bar ${isNavHidden ? 'hidden' : ''}`}>
        {!isMobile ? (
          <>
            <div className="desktop-brand">YIANNOS MAROULAKIS</div>
            <nav className="nav-categories">
              {categories.slice(0, 4).map((cat, index) => (
                <button
                  key={cat.name}
                  className={`category-btn ${index === activeCategory ? 'active' : ''}`}
                  onClick={() => {
                    if (cat.name === 'Contact') handleContactClick();
                    else if (cat.name === 'About') handleAboutClick();
                    else handleCategoryClick(index);
                  }}
                >
                  {cat.name}
                </button>
              ))}
            </nav>
            <nav className="nav-secondary">
              {categories.slice(4).map((cat, index) => (
                <button
                  key={cat.name}
                  className={`category-btn ${index + 4 === activeCategory ? 'active' : ''}`}
                  onClick={() => {
                    if (cat.name === 'Contact') handleContactClick();
                    else if (cat.name === 'About') handleAboutClick();
                    else handleCategoryClick(index + 4);
                  }}
                >
                  {cat.name}
                </button>
              ))}
            </nav>
          </>
        ) : (
        <div className="mobile-header">
          <div className="mobile-brand">YIANNOS MAROULAKIS</div>
          <div className="nav-wrapper">
            <div className="nav-fade-left" />
            <nav className="nav-categories">
                {categories.map((cat, index) => (
                  <button
                    id={`mobile-cat-${index}`}
                    key={cat.name}
                    className={`category-btn ${index === activeCategory ? 'active' : ''}`}
                    onClick={() => {
                      document
                        .getElementById(`mobile-cat-${index}`)
                        ?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });

                      if (cat.name === 'Contact') handleContactClick();
                      else if (cat.name === 'About') handleAboutClick();
                      else handleCategoryClick(index);
                    }}
                  >
                    {cat.name}
                  </button>
                ))}
              </nav>
            <div className="nav-fade-right" />
          </div>
        </div>
        )}
      </header>
      {/* {isMobile && isMobileMenuOpen && (
        <div className="mobile-menu open">
          {categories.map((cat, index) => (
            <button
              key={cat.name}
              className={`category-btn ${index === activeCategory ? 'active' : ''}`}
              onClick={() => {
                if (cat.name === 'Contact') handleContactClick();
                else if (cat.name === 'About') handleAboutClick();
                else handleCategoryClick(index);
              }}
            >
              {cat.name}
            </button>
          ))}
        </div>
      )} */}
    </>
  );
};

export default Navigation; 