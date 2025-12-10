import React from 'react';
import '../styles/AlgorithmSelector.css';

const AlgorithmSelector = ({ selectedAlgorithm, onAlgorithmChange }) => {
  return (
    <div className="algorithm-selector">
      <h3>Recommendation Algorithm</h3>
      <div className="algorithm-options">
        <label className="option">
          <input
            type="radio"
            name="algorithm"
            value="collaborative"
            checked={selectedAlgorithm === 'collaborative'}
            onChange={(e) => onAlgorithmChange(e.target.value)}
          />
          <span>
            <strong>Collaborative Filtering</strong>
            <small>Based on similar users' preferences</small>
          </span>
        </label>

        <label className="option">
          <input
            type="radio"
            name="algorithm"
            value="contentBased"
            checked={selectedAlgorithm === 'contentBased'}
            onChange={(e) => onAlgorithmChange(e.target.value)}
          />
          <span>
            <strong>Content-Based Filtering</strong>
            <small>Based on movie genres and attributes</small>
          </span>
        </label>
      </div>
    </div>
  );
};

export default AlgorithmSelector;
