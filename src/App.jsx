import React from 'react';
import './App.css';

import Counter from './components/Counter';
import ColorChanger from './components/ColorChanger';
import TrafficLight from './components/TrafficLight';
// Домашнє завдання
import TernaryButton from './components/TernaryButton';
import DeletableList from './components/DeletableList';
function App() {
  return (
    <>
      <div className="task-section">
        <h2>Завдання 1: Лічильник кліків</h2>
        <Counter />
      </div>

      <div className="task-section">
        <h2>Завдання 2: Зміна фону</h2>
        <ColorChanger />
      </div>

      <div className="task-section">
        <h2>Завдання 3: Світлофор</h2>
        <TrafficLight />
      </div>


       <div className="task-section">
        <h2>Домашнє завдання</h2>
        <TernaryButton />
        <DeletableList />
      </div>
    </>
  );
}

export default App;