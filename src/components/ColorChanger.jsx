import React, { useState } from 'react';

function ColorChanger() {
  const [color, setColor] = useState('#ffffff'); // Початковий колір - білий

  const handleClick = () => {
    // Генеруємо випадковий колір
    const newColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
    setColor(newColor);
  };

  return (
    <div className="color-changer-container" style={{ backgroundColor: color }}>
      <p>Колір фону змінюється при натисканні.</p>
      <button onClick={handleClick}>
        Змінити колір
      </button>
    </div>
  );
}

export default ColorChanger;