import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Footer from './Footer';
import Navigation from './Navigation';
import { categories } from '../data/projectData';

function MainContent() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState('next');
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const location = useLocation();
  const navigate = useNavigate();

  // Minimum swipe distance (in px)
  const minSwipeDistance = 50;

  useEffect(() => {
    const previousCategory = Number(sessionStorage.getItem('previousCategory'));
    const storedCategory = Number(sessionStorage.getItem('activeCategory'));
    const storedImageIndex = Number(sessionStorage.getItem('currentImageIndex'));
    

    if (storedCategory !== null) {
      setActiveCategory(storedCategory);
      if(previousCategory === storedCategory){
        setCurrentImageIndex(storedImageIndex || 0);
      } else{
        setCurrentImageIndex(0);
      }

    }
  }, []);
  
  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle navigation state from ProjectDetail
  useEffect(() => {
    const activeCategoryTemp = Number(location.state?.activeCategory ?? 1);
    console.log('activeCategoryTemp: ', activeCategoryTemp);
    if (activeCategoryTemp !== undefined) {
      let storedImageIndex = 0;
      setActiveCategory(activeCategoryTemp);
      let previousCategory = Number(sessionStorage.getItem('previousCategory'));
      if(previousCategory){
        previousCategory = previousCategory;
      }
      
      console.log('previousCategory: ', previousCategory);

      if(previousCategory === activeCategoryTemp){
        storedImageIndex = sessionStorage.getItem('currentImageIndex');
      }
      setCurrentImageIndex(storedImageIndex);
    }
  }, [location]);





  const handleCategoryClick = (index) => {
    setActiveCategory(index);
    setCurrentImageIndex(0);
  };

  const handleNextImage = (e) => {
    console.log("print next event:", e);

    if (e) e.stopPropagation();
    if (isTransitioning) return;
    
    setDirection('next');
    setIsTransitioning(true);
    
    const nextIndex = (Number(currentImageIndex) + 1) % categories[activeCategory]?.images?.length;
    setCurrentImageIndex(nextIndex);
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, 500);
  };

  const handlePrevImage = (e) => {
    if (e) e.stopPropagation();
    if (isTransitioning) return;
    
    setDirection('prev');
    setIsTransitioning(true);
    
    const prevIndex = currentImageIndex === 0 
      ? categories[activeCategory]?.images?.length - 1 
      : Number(currentImageIndex) - 1;
    setCurrentImageIndex(prevIndex);
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, 500);
  };

  const onTouchStart = (e) => {
    e.preventDefault();
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    e.preventDefault();
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = (e) => {
    e.preventDefault();
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && !isTransitioning) {
      handleNextImage();
    }
    if (isRightSwipe && !isTransitioning) {
      handlePrevImage();
    }
  };

  const handleNavigationClick = (path) => {
    navigate(path);
  };

  return (
    <>
      <Navigation />
      
      <main className="main-content">
        <section className="image-container">
          {categories[activeCategory]?.images?.length > 0 && (
            <>
              <div className="image-info">
                {categories[activeCategory].projects.length > 0 && (
                  <h2>{categories[activeCategory].projects[currentImageIndex]}</h2>
                )}
                <Link
                  to={`/project/${categories[activeCategory].name}/${categories[activeCategory].projects[currentImageIndex]}`}
                  className="view-project-btn"
                  onClick={() => {
                    sessionStorage.setItem('previousCategory', activeCategory);
                    sessionStorage.setItem('activeCategory', activeCategory);
                    sessionStorage.setItem('currentImageIndex', currentImageIndex);
                  }}
                >
                  View Project
                </Link>
              </div>

              <div 
                className="images-wrapper"
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
                style={{ touchAction: 'none' }}
              >
                {!isMobile && (
                  <>
                    <button 
                      className="prev-project-overlay"
                      onClick={handlePrevImage}
                      disabled={isTransitioning}
                    >
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>

                    <button 
                      className="next-project-overlay"
                      onClick={handleNextImage}
                      disabled={isTransitioning}
                    >
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 6L15 12L9 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </>
                )}

                {/* Previous image */}
                {currentImageIndex > 0 && (
                  <img
                    src={categories[activeCategory].images[currentImageIndex - 1]}
                    alt={categories[activeCategory].projects[currentImageIndex - 1]}
                    className="portfolio-image prev"
                  />
                )}

                {/* Active image */}
                <img
                  key={`${currentImageIndex}-${direction}`}
                  src={categories[activeCategory].images[currentImageIndex]}
                  alt={categories[activeCategory].projects[currentImageIndex]}
                  className={`portfolio-image active ${direction === 'next' ? 'slide-in-right' : 'slide-in-left'}`}
                />

                {/* Next image */}
                {currentImageIndex < categories[activeCategory]?.images?.length - 1 && (
                  <img
                    src={categories[activeCategory].images[currentImageIndex + 1]}
                    alt={categories[activeCategory].projects[currentImageIndex + 1]}
                    className="portfolio-image next"
                  />
                )}

                {/* Project Counter */}
                {categories[activeCategory]?.images?.length > 0 && (
                  <div className="image-counter">
                    {Number(currentImageIndex) + 1}/{categories[activeCategory]?.images?.length}
                  </div>
                )}
              </div>
            </>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

export default MainContent; 