import React from 'react';
import './Program.css'; // make sure to create this CSS file

export default function Program() {
  return (
    <div className='program-container'>
      <div className='program-content'>
        <h4>Our Program</h4>
        <h1>What We Offer</h1>
        <div className='program-photos'>
          <img src="https://greatstack.in/assets/gallery-4-LJEJ329C.png" alt="Program 1" />
          <img src="https://greatstack.in/assets/program-2-DRqwF0EM.png" alt="Program 2" />
          <img src="https://greatstack.in/assets/program-3-C0g4YULi.png" alt="Program 3" />
        </div>
      </div>
    </div>
  );
}
