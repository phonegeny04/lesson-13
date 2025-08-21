import React, { useState } from 'react';

function LikeButton() {
  // Створюємо стан 'isLiked' з початковим значенням false
  const [isLiked, setIsLiked] = useState(false);

  const handleClick = () => {
    // Оновлюємо стан на протилежний
    setIsLiked(!isLiked);
  };

  return (
    
    <button onClick={handleClick}>
      {/* Використовуємо тернарний оператор */}
      {isLiked ? 'Вже сподобалось!' : 'Подобається'}
    </button>
  );
}

// Експортуємо компонент для використання в інших файлах
export default LikeButton;