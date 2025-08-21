import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div className="counter-container">
      <p>Ви натиснули {count} разів</p>
      <button onClick={handleClick}>
        Збільшити лічильник
      </button>
    </div>
  );
}

export default Counter;