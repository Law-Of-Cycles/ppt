import React from 'react';
import './About.css';

const About: React.FC = () => {
  return (
    <div className="about">
      <h1>About Us</h1>
      <p>This is the about page where you can learn more about our application.</p>
      <div className="content">
        <h2>Our Mission</h2>
        <p>We strive to create high-quality web applications using modern technologies and best practices.</p>
        
        <h2>Technologies Used</h2>
        <ul>
          <li>React 18</li>
          <li>TypeScript</li>
          <li>Vite</li>
          <li>React Router DOM</li>
          <li>Axios</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
