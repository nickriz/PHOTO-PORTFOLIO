import React from 'react';
import { useParams } from 'react-router-dom';
import { categories } from '../data/projectData';
import { useState, useEffect } from 'react';
import Footer from './Footer';
import Navigation from './Navigation';
import './ProjectDetail.css';

// Manually map images for each project (add more as needed)
const projectImages = {
  RAMUS: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg', 'g.jpg'
  ],
  COFFEE_ATTITUDE: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg', 'g.jpg', 'h.jpg', 'i.jpg', 'j.jpg'
  ],
  ESTATE_RAPTIS: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg', 'g.jpg', 'h.jpg'
  ],
  C_COCKTAIL_BAR: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  ELADION: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg', 'g.jpg'
  ],
  IDISTON: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg', 'g.jpg'
  ],
  GIAGIAMAS: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg', 'h.jpg'
  ],
  SALINA: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  BARIO_NUEVO: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  BLOOM: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  BONJOUR: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  CUPPA: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  DIFFERENTE: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  FEET: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  FLATWHITE: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  MPRIKI: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  PCUP: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  SEA_SUN: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  VILLAGIO: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  YOLO: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  THEALOS: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  ACHINOS: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  THEA: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg'
  ],
  PSISTAGRAM: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  'LE CACAOYER': [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  CHAVON: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  EVIVA: [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'
  ],
  'AMELIORATE JEWELS': [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg', 'g.jpg'
  ],
  'SYKATO': [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg', 'g.jpg'
  ],
  'Chasing Wind': [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg'
  ],
  'PANOS BARMAXIS CHEF': [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg'
  ],
  '101JELLYFISH': [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg', 'g.jpg', 'h.jpg', 'i.jpg', 'j.jpg'
  ],
  'MARGARITA PAGOUNI': [
    'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg'
  ],
  'Athens Unposed' : [
        'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg', 'g.jpg', 'h.jpg', 'i.jpg'
  ],
  'Smoke & Steel' : [
         'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg', 
  ],
  'WocUP' : [
     'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg'
  ],
  'CA PEOPLE' : [
     'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg'
  ],
  'NADIA BRAVOU': [
      'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg'
  ],
  'COACH SPYROS': [
      'cover.jpg', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg'
  ]
   
  // Add more projects here as needed
};

// Map display category names to actual folder names
const categoryFolders = {
  'Coffee & Drinks': 'COFFEE DRINKS',
  'Branding': 'BRANDING',
  'Eating': 'EATING',
  'People & Stories': 'PEOPLE & STORIES',
  // Add more as needed
};

const projectFolders = {
  'RAMUS': 'RAMUS',
  'COFFEE ATTITUDE': 'COFFEE_ATTITUDE',
  'ESTATE RAPTIS': 'ESTATE_RAPTIS',
  'C COCKTAIL BAR': 'C_COCKTAIL_BAR',
  'ELADION': 'ELADION',
  'IDISTON': 'IDISTON',
  'GIAGIAMAS': 'GIAGIAMAS',
  'BARIO NUEVO': 'BARIO_NUEVO',
  'SEA & SUN': 'SEA_SUN',
  'THEALOS': 'THEALOS',
  'ACHINOS': 'ACHINOS',
  'THEA': 'THEA',
  'PSISTAGRAM': 'PSISTAGRAM',
  'LE CACAOYER': 'LE CACAOYER',
  'CHAVON': 'CHAVON',
  'EVIVA': 'EVIVA',
  'AMELIORATE JEWELS': 'AMELIORATE JEWELS',
  'SYKATO': 'SYKATO',
  'Chasing Wind': 'CHASING WIND',
  'PANOS BARMAXIS CHEF': 'PANOS BARMAXIS CHEF',
  'MARGARITA PAGOUNI': "MARGARITA PAGOUNI",
  '101JELLYFISH': '101JELLYFISH',
  'Athens Unposed': 'Athens Unposed',
  'Smoke & Steel': 'Smoke & Steel',
  'WocUp': 'WocUp',
  'CA PEOPLE': 'CA PEOPLE',
  'NADIA BRAVOU': 'NADIA BRAVOU',
  'COACH SPYROS': 'COACH SPYROS'

  
  // ...add all other projects here as needed
};

const getProjectBrief = (projectName) => {
  switch (projectName) {
    case 'COFFEE ATTITUDE':
      return 'For this project, the photographer blends studio precision with the warmth of natural daylight to create a dynamic visual identity for the brand. Captured in January 2023 at Kaplanidis Studio, the shoot serves both advertising and e-shop needs. The images reflect the rich textures and inviting ambiance of coffee culture, presenting the products in an authentic yet polished manner that bridges commercial appeal with lifestyle aesthetics.';
    case 'ESTATE RAPTIS':
      return 'In this project for Estate Raptis, the photographer captures the essence of a vineyard rooted in the landscape of Nemea, Korinthia. Shot in December 2024 using both flash and natural daylight, the series is crafted specifically for social media, blending vivid lighting with the authenticity of the estate\'s surroundings. The result is a vibrant, engaging visual narrative that highlights the estate\'s character and atmosphere while enhancing its digital presence with refined, story-driven imagery.';
    case 'GIAGIAMAS':
      return 'This advertising campaign for GIAGIAMAS combines studio and natural daylight photography to create a compelling brand story. Shot in April 2021 at the studio, the images blend controlled lighting with natural warmth, resulting in a series that balances commercial appeal with artistic integrity.';
    case 'ELADION':
      return 'This advertising project for Eladion Taxiarches showcases a blend of studio and natural light photography. Shot in March 2023 at the studio, the images create a sophisticated visual narrative that captures the brand\'s essence through carefully crafted lighting and composition.';
    case 'IDISTON':
      return 'A social media focused project for Idiston, captured in July 2023 at Galazio Store. Using natural daylight, the photographer creates authentic, engaging imagery that brings the brand\'s story to life through a fresh and contemporary perspective.';
    case 'C COCKTAIL BAR':
      return 'A social media project for Christina Cocktail Bar, captured in June 2023 at Ag. Theodoroi, Corinthia. Using natural daylight, the photographer creates vibrant imagery that showcases the bar\'s atmosphere and signature cocktails, bringing its unique character to life through authentic visuals.';
    case 'SALINA':
      return 'This social media project for Salina Wine Bistrot combines studio and natural light photography to capture the essence of the venue. Shot in June 2023 at Vrachati, Corinthia, the images blend controlled lighting with the natural ambiance of the space, creating a sophisticated visual narrative that highlights the bistrot\'s character and atmosphere.';
    case 'BARIO NUEVO':
      return 'A social media project for Bario Nuevo, captured in December 2022 at Kiato, Corinthia. The photographer creates authentic imagery that captures the essence of the venue, highlighting its unique atmosphere and character through a fresh perspective.';
    case 'BLOOM':
      return 'This social media project for Bloom Cafe showcases the venue\'s character through natural daylight shadows. Shot in October 2023 at Loutraki, Corinthia, the images capture the cafe\'s inviting atmosphere and aesthetic, creating an engaging visual narrative that reflects its contemporary style.';
    case 'BONJOUR':
      return 'This social media project for Bonjour Coffee Shop combines studio and warm light photography to create a sophisticated visual narrative. Shot in July 2024 in Corinth, the images blend controlled lighting with the natural ambiance of the space, highlighting the cafe\'s unique character and atmosphere.';
    case 'CUPPA':
      return 'A social media project for Cuppa Coffee House, captured in March 2025 at Kato Diminio, Corinth. Using natural light, the photographer creates engaging imagery that showcases the venue\'s cozy style and inviting atmosphere.';
    case 'DIFFERENTE':
      return 'This social media project for Differente combines studio and natural light photography to capture the essence of the venue and the details of its products. Shot in April 2021 at Vochaiko, Corinth, the images create a sophisticated visual narrative that highlights the cafe\'s unique atmosphere.';
    case 'FEET':
      return 'A social media project for Feet Cafe, captured in November 2024 at Vrachati, Corinth. Using a blend of studio and natural light, the photographer creates authentic imagery that expresses the venue\'s character and coffee.';
    case 'FLATWHITE':
      return 'Shot in November 2024 at Assos, Corinth, this social media project for Flatwhite Coffee Art to captures the people of the venue. The images create a sophisticated visual narrative that highlights the cafe\'s artistic approach to coffee.';
    case 'MPRIKI':
      return 'A social media project for Mpriki The Coffee Spot, captured between 2021-2023 at Vrachati, Corinthia. The photographer creates authentic imagery that showcases the venue\'s character, people and coffee culture.';
    case 'PCUP':
      return 'This social media project for PCup brings natural light right in the camera\'s lens as the main subject. Shot in January 2024 at Xylokastro, Corinthia, the images create a sophisticated visual narrative that highlights the cafe\'s local style.';
    case 'SEA & SUN':
      return 'A social media project for Sea & Sun, captured in September 2023 at Ag. Theodoroi. Using natural daylight, the photographer captures the essence of the venue and its coastal atmosphere.';
    case 'VILLAGIO':
      return 'This social media project for Villagio Cafe Mini Market uses natural light to capture its products and inviting atmosphere. Shot in December 2023 at Vochaiko, Corinthia, the images create a sophisticated visual narrative that highlights the cafe\'s friendly style.';
    case 'YOLO':
      return 'A social media project for Yolo Cafe Bar, captured in June 2023 at Ag. Theodoroi, Corinthia. Using a blend of studio and natural light, the photographer creates authentic imagery that captures the venue\'s vibrant atmosphere and character.';
    case 'THEALOS':
      return 'This social media project for Thealos Restaurant uses natural light to capture the Greek authenticity of the venue. Shot in July 2023 at Assos, Corinthia, the images highlight the restaurant\'s coastal atmosphere and culinary offerings.';
    case 'ACHINOS':
      return 'A social media project for Achinos Restaurant, captured in August 2023 at Lechaio, Corinthia. Using natural daylight, the photographer creates authentic imagery that showcases the venue\'s seaside character and fresh seafood dishes.';
    case 'THEA':
      return 'This social media project for Thea Restaurant captures the essence of the venue. Shot in September 2023 at Assos, Corinthia, the images create a sophisticated visual narrative that promotes the restaurant\'s elegant atmosphere and culinary artistry.';
    case 'PSISTAGRAM':
      return 'A social media project for Psistagram, captured in October 2023 at Vrachati, Corinthia. The photographer creates authentic imagery that showcases its modern grilling concept.';
    case 'LE CACAOYER':
      return 'This social media project for Le Cacaoyer combines studio and natural light photography to capture the essence of the venue. Shot in November 2023 at Corinth, Corinthia, the images create a sophisticated visual narrative that highlights the restaurant\'s French-inspired cuisine and elegant atmosphere.';
    case 'CHAVON':
      return 'This social media project for Chavon Restaurant captures the rich style of the venue. Shot in December 2023 at Vrachati, Corinthia, the images create a sophisticated visual narrative highlighting its Mediterranean cuisine and warm atmosphere.';
    case 'EVIVA':
      return 'A social media project for Eviva Restaurant, captured in January 2024 at Vochaiko, Corinthia. With natural daylight, the photographer creates authentic imagery that showcases its authentic Greek cuisine and grilling experience.';
    case 'AMELIORATE JEWELS':
      return 'This social media project for Ameliorate Jewels captures the brand\'s style. Shot in February 2024 at the Yiannos Studio, the images create a sophisticated narrative that highlights the jewelry\'s intricate details and elegant craftsmanship.';
    case 'SYKATO':
      return 'A social media project for Sykato, shot in June 2021 at the Yiannos Studio. Captured with natural daylight in clean backgrounds, the photographer creates authentic imagery that showcases the brand\'s contemporary jewelry designs and artistic vision.';
    case 'PANOS BARMAXIS CHEF':
      return 'A social media project for Panos Barmaxis Chef, captured in December 2021 in the chef\'s restaurant kitchen. The photographer creates authentic imagery that showcases the chef\'s culinary artistry and signature dishes.';
    case 'RAMUS':
      return 'This studio photography project showcases Ramus Extra Virgin Olive Oil through a series of high-quality, visually compelling images designed for advertising purposes. Shot in March 2025 at the Studio, the work captures the product with a clean and refined aesthetic, emphasizing its premium character and artisanal essence.';
    case 'Chasing Wind':
      return 'This outdoor photography uses daylight to capture the windsurfing experience. The natural environment and the activity performed by professionals create unique memories that highlight the difficulty of the sport in this unique landscape in Vrachati, Corinthia.';
    
    case 'MARGARITA PAGOUNI':
      return 'This business portrait series for Margarita Pagouni, a graphic designer, combines studio and natural light to craft a clean and professional narrative. Shot in March 2025 at her office, the session captures both structured workspace moments and relaxed portraits, offering a well-rounded depiction of her creative identity. The imagery supports her online presence with a balance of clarity, warmth, and visual coherence tailored for her website.';
    
    case '101JELLYFISH':
      return 'This studio project featuring Atart & Pplek uses dramatic flash lighting to craft a bold visual identity for the duo’s #101Jellyfish party production. Captured in April 2023 at Kaplanidis Studio, the shoot embraces high-contrast lighting and graphic compositions that echo the energy and underground aesthetic of their event series. The result is a striking, stylized portrait series that visually amplifies their creative direction and performance persona.';
    
    case 'Athens Unposed':
      return 'This Instagram-focused project featuring Ilianna and Marios blends flash and natural light to deliver an expressive and streetwise aesthetic. Shot in April 2023 in Pangrati, Athens, the series moves fluidly between urban textures and soft sunset tones—balancing edgy, spontaneous moments with stylized portraiture. The resulting images offer a visual dialogue that feels both raw and curated, crafted to resonate with the energy and identity of the digital generation.';

    case 'Smoke & Steel':
      return 'This personal project for Giannis Malboro Bike captures the spirit of freedom and individuality through a mix of natural light and night photography. Shot in January 2021 in Lechaio, Corinthia, the images were created to support the promotion and sale of the motorcycle. The series merges golden-hour warmth with moody nocturnal tones, delivering a raw, cinematic atmosphere that highlights both the machine’s design and the rider’s presence.';
    
    case 'COACH SPYROS':
      return 'This social media project featuring Spyros captures the intensity and rhythm of competitive table tennis through the subtle nuances of indoor lighting. Shot in March 2025 at SEF in Piraeus, the series blends candid moments with focused coaching interactions to deliver a visual story rooted in discipline and passion. The result is a raw yet composed narrative that highlights the human presence behind the sport, shaped with a documentary-style aesthetic.';  
    
    case 'WocUP':
      return 'This business portrait series for WOCUP blends studio precision with ambient natural light to present a clean and contemporary professional image. Captured in April 2025 at their own premises, the session was crafted to enhance the company’s website with approachable yet polished visuals. The portraits strike a balance between formal and candid, offering a clear visual identity that reflects the team\'s confidence and ethos.';
    
    case 'CA PEOPLE':
      return 'For this project, the photographer blends the simplicity of daylight with a natural, candid approach to capture the spirit of the Coffee Attitude team. Shot in February 2023 at the company’s offices, the series serves as a business portrait session that highlights personality, cohesion, and brand identity. The images reflect authenticity and warmth, aligning the company’s human side with its professional vision.';

    case 'NADIA BRAVOU':
      return 'This business portrait project for gynecologist Konstantina Bravou was captured in February 2025 at her office using a blend of natural and studio lighting. The images were created to enhance her professional website with a warm and approachable yet confident presence. From reception to consultation, the visuals highlight the human-centered care of her practice, offering a polished narrative that balances trust, clarity, and professionalism.';
    
    default:
      return '';
  }
};

const ProjectDetail = () => {
  const { category, projectName } = useParams();
  const [projectInfo, setProjectInfo] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  // Decode the project name from URL
  const decodedProjectName = decodeURIComponent(projectName);
  console.log("decodedProjectName: ", decodedProjectName);

  // Use mapped folder name for project
  const folderProjectName = projectFolders[decodedProjectName] || decodedProjectName;
  console.log("folderProjectName: ", folderProjectName);

  const categoryFolder = categoryFolders[category] || category;
  console.log("categoryFolder: ", categoryFolder);

  const basePath = `/images/${categoryFolder}/${folderProjectName}/web/`;
  console.log("basePath: ", basePath);

  const imageList = projectImages[folderProjectName] || projectImages[decodedProjectName] || [];
  console.log("imageList: ", imageList);


  // Read project info from INFO.txt
  useEffect(() => {
    const fetchProjectInfo = async () => {
      try {
        const response = await fetch(`${basePath}INFO.txt`);
        if (response.ok) {
          const text = await response.text();
          const info = {};
          
          // Parse INFO.txt content
          text.split('\n').forEach(line => {
            const [key, value] = line.split(':').map(s => s.trim());
            if (key && value) {
              info[key] = value;
            }
          });
          
          setProjectInfo(info);
        }
      } catch (error) {
        console.error('Error loading project info:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjectInfo();
  }, [basePath]);

let leftCol = [];
let rightCol = [];

if (imageList.length > 0) {
  const coverIdx = imageList.findIndex(img => img.toLowerCase() === 'cover.jpg');
  const reordered = [...imageList];

  if (coverIdx !== -1) {
    reordered.splice(coverIdx, 1); // remove cover.jpg
    reordered.unshift('cover.jpg'); // put it at the beginning only once
  }
  // Split: left gets one more than right if odd number
  const splitIndex = Math.ceil(reordered.length / 2);
  leftCol = reordered.slice(0, splitIndex).map(img => basePath + img);
  rightCol = reordered.slice(splitIndex).map(img => basePath + img);
  
  // console.log("Reordered length: ", reordered.length);
  // console.log("Images: ", reordered);

}

  // Distribute images for columns
  // let leftCol = [];
  // let rightCol = [];
  // if (imageList.length > 0) {
  //   // If cover.jpg exists, put it first in leftCol
  //   const coverIdx = imageList.findIndex(img => img.toLowerCase() === 'cover.jpg');
  //   if (coverIdx !== -1) {
  //     leftCol.push(basePath + imageList[coverIdx]);
  //     const rest = imageList.slice(0, coverIdx).concat(imageList.slice(coverIdx + 1));
  //     rest.forEach((img, i) => {
  //       if (i % 2 === 0) {
  //         leftCol.push(basePath + img);
  //       } else {
  //         rightCol.push(basePath + img);
  //       }
  //     });
  //     if (
  //       leftCol.length > 1 &&
  //       decodedProjectName.replace(/\s+/g, '').toUpperCase() !== 'GIAGIAMAS'
  //     ) {
  //       const lastLeft = leftCol.pop();
  //       rightCol.unshift(lastLeft);
  //     }
  //   } else {
  //     imageList.forEach((img, i) => {
  //       if (i % 2 === 0) {
  //         leftCol.push(basePath + img);
  //       } else {
  //         rightCol.push(basePath + img);
  //       }
  //     });
  //     if (
  //       leftCol.length > 1 &&
  //       decodedProjectName.replace(/\s+/g, '').toUpperCase() !== 'GIAGIAMAS'
  //     ) {
  //       const lastLeft = leftCol.pop();
  //       rightCol.unshift(lastLeft);
  //     }
  //   }
  //   // Remove the last photo from leftCol for YOLO
  //   if (decodedProjectName.replace(/\s+/g, '').toUpperCase() === 'YOLO' && leftCol.length > 0) {
  //     leftCol.pop();
  //     // Insert c.jpg after b.jpg in rightCol
  //     const cImgPath = basePath + 'c.jpg';
  //     const bImgIndex = rightCol.findIndex(img => img.endsWith('b.jpg'));
  //     if (bImgIndex !== -1) {
  //       rightCol.splice(bImgIndex + 1, 0, cImgPath);
  //     } else {
  //       rightCol.push(cImgPath);
  //     }
  //   }
  // }

  // Debug: log columns before rendering
  console.log('Rendering leftCol:', leftCol);
  console.log('Rendering rightCol:', rightCol);

  return (
    <div className="project-detail">
      <Navigation />
      <main className="project-content">
        <h1 className="project-title">{projectInfo.NAME || decodedProjectName}</h1>
        <h2 className="project-category">{category}</h2>
        <div className="project-brief">
          {getProjectBrief(decodedProjectName)}
        </div>
        <div className="project-photo-columns">
          <div className="photo-col">
            {leftCol.map((src) => (
              <img key={src} src={src} alt={decodedProjectName} onError={e => { e.target.style.display = 'none'; }} />
            ))}
            
          </div>
          <div className="photo-col right-col">
            {rightCol.map(src => (
              <img key={src} src={src} alt={decodedProjectName} onError={e => { e.target.style.display = 'none'; }} />
            ))}

          {!isLoading && Object.keys(projectInfo).length > 0 && (
            <div style={{marginTop: 'auto'}}>
              <div className="project-info-table">
                {Object.entries(projectInfo).map(([key, value]) => (
                  <React.Fragment key={key}>
                    <div className="info-label">{key}</div>
                    <div className="info-value">{value}</div>
                  </React.Fragment>
                ))}
              </div>
            </div>
           )}
        </div>

         
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProjectDetail; 