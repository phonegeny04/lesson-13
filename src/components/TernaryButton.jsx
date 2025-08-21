import React, { useState } from 'react';

function TernaryButton() {
  const [isToggled, setIsToggled] = useState(false);

  const handleClick = () => {
    setIsToggled(!isToggled);
  };

  return (
    <div className="task-section ternary-button-container">
      <h3>Завдання: Тернарна кнопка</h3>
      <button onClick={handleClick}>
        {/* Використовуємо тернарний оператор */}
        {isToggled ? 'Кнопка увімкнена' : 'Кнопка вимкнена'}
      </button>
      <p>Поточний стан: <strong>{isToggled ? 'Увімкнено' : 'Вимкнено'}</strong></p>
    </div>
  );
}

export default TernaryButton;