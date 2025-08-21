import React, { useState } from 'react';

function TrafficLight() {
  const [color, setColor] = useState('red');

  const handleClick = () => {
    if (color === 'red') {
      setColor('yellow');
    } else if (color === 'yellow') {
      setColor('green');
    } else {
      setColor('red');
    }
  };

  return (
    <div className="traffic-light-container">
      <div className="light" style={{ backgroundColor: color === 'red' ? 'red' : 'gray' }}></div>
      <div className="light" style={{ backgroundColor: color === 'yellow' ? 'yellow' : 'gray' }}></div>
      <div className="light" style={{ backgroundColor: color === 'green' ? 'green' : 'gray' }}></div>
      <button onClick={handleClick}>
        Переключити
      </button>
    </div>
  );
}

export default TrafficLight;