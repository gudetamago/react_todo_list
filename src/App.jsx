import { useState } from 'react'  // Importing on what you need to use from React
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

import TodoItem from './components/TodoItem';

function App() {

  const [todos, setTodos] = useState([
    "Do thing",
    "Do more thing",
    "Do thing again",
  ]);

  return (
    // Using React.Fragment instead of div, so you don't get unnecessary divs in the DOM
    // .map() is a method that loops through an array and returns a new array
      
    <>  
      <h1>My Todo List</h1>
      {todos.map( (todo, index) => (
        <TodoItem key={index} text={todo} />
      ))}

    </> // You can also use empty tags <></> as shorthand (but can't add props to it like key, className, etc.
  )
};

export default App
