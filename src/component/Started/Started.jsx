import React from 'react';
import './Started.css';

export default function Started() {
  return (
    <div className="counselor-container">
      <header className="counselor-header">
        <h1>Welcome to Your Education Guidance</h1>
        <p>Get personalized advice to shape your educational journey and career path.</p>
      </header>

      <div className="counselor-cards">
        <div className="counselor-card">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaPTJQwygeo26F3eivs7Zq9s1FNdUjcIQ8XJ7UXMgASLFq5oMqRBjy0Z95DDvHp7U-Dps&usqp=CAU=" alt="Counselor 1"/>
          <h3>Academic Planning</h3>
          <p>Get expert advice on choosing the right courses and programs for your future.</p>
        </div>

        <div className="counselor-card">
          <img src="https://media.istockphoto.com/id/2162089656/photo/attractive-asian-businesswoman-smiling-while-holding-notebook-in-office.jpg?s=612x612&w=0&k=20&c=mHU5zSNCY_WN_djxgpRl3NzgpnsGt13080VHUdfwMq4=" alt="Counselor 2"/>
          <h3>Career Guidance</h3>
          <p>Plan your career path with professionals who know the industry trends.</p>
        </div>

        <div className="counselor-card">
          <img src="https://img.freepik.com/free-photo/woman-having-video-call-laptop_23-2148854866.jpg?semt=ais_hybrid&w=740&q=80" alt="Counselor 3"/>
          <h3>Scholarship Advice</h3>
          <p>Learn about scholarship options and how to apply effectively.</p>
        </div>
      </div>
    </div>
  );
}
