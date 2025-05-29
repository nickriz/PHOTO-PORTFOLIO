import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { projects } from '../data/projectData';
import './ProjectDetail.css';

function ProjectDetail() {
  const { category, id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [currentProject, setCurrentProject] = useState(null);
  const [nextProject, setNextProject] = useState(null);
  const [prevProject, setPrevProject] = useState(null);

  useEffect(() => {
    // Find the current project
    const project = projects.find(p => p.id === parseInt(id));
    if (project) {
      setCurrentProject(project);
      
      // Find all projects in the same category
      const categoryProjects = projects.filter(p => p.category.toLowerCase() === category.toLowerCase());
      const currentIndex = categoryProjects.findIndex(p => p.id === project.id);
      
      // Set next and previous projects
      const nextIndex = (currentIndex + 1) % categoryProjects.length;
      const prevIndex = (currentIndex - 1 + categoryProjects.length) % categoryProjects.length;
      
      setNextProject(categoryProjects[nextIndex]);
      setPrevProject(categoryProjects[prevIndex]);
    }
  }, [id, category]);

  const handleNext = () => {
    if (nextProject) {
      navigate(`/project/${nextProject.category.toLowerCase()}/${nextProject.id}`);
    }
  };

  const handlePrev = () => {
    if (prevProject) {
      navigate(`/project/${prevProject.category.toLowerCase()}/${prevProject.id}`);
    }
  };

  // Add keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.key === 'ArrowLeft') {
        handlePrev();
      } else if (event.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [nextProject, prevProject]);

  if (!currentProject) {
    return <div>Loading...</div>;
  }

  return (
    <div className="project-detail">
      <Navigation />
      <main className="project-content">
        <div className="project-navigation">
          <button 
            className="nav-arrow prev" 
            onClick={handlePrev}
            aria-label="Previous project"
          >
            ←
          </button>
          <button 
            className="nav-arrow next" 
            onClick={handleNext}
            aria-label="Next project"
          >
            →
          </button>
        </div>
        <div className="project-images">
          {currentProject.images.map((image, index) => (
            <img 
              key={index} 
              src={image} 
              alt={`${currentProject.title} - Image ${index + 1}`} 
              className="project-image"
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default ProjectDetail; 