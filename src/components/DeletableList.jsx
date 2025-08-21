import React, { useState } from 'react';

function DeletableList() {
  const [items, setItems] = useState(['Яблуко', 'Банан', 'Виноград', 'Апельсин']);

  const handleDelete = (indexToDelete) => {
    // Створюємо нову копію масиву без елемента, який потрібно видалити
    const newItems = items.filter((item, index) => index !== indexToDelete);
    setItems(newItems);
  };

  return (
    <div className="task-section deletable-list-container">
      <h3>Додаткове завдання: Список з елементами, що видаляються</h3>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => handleDelete(index)}>Видалити</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DeletableList;