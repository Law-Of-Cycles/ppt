import React from 'react';
import './Home.css';

const Home: React.FC = () => {
  return (
    <div className="home">
      <h1>Welcome to My App</h1>
      <p>This is the home page of our React application built with Vite and TypeScript.</p>
      <div className="features">
        <h2>Features</h2>
        <ul>
          <li>⚡ Fast development with Vite</li>
          <li>🔷 Type-safe with TypeScript</li>
          <li>🚦 Routing with React Router</li>
          <li>🌐 API integration with Axios</li>
        </ul>
      </div>
    </div>
  );
};

export default Home;
