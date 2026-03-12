import {useCallback, useState } from 'react'
import './App.css';
import StateList from './Components/StateList';


function App() {
  const [value, setValue] = useState('');
  
  const handleClick = useCallback(() => {
    setValue('new value Two');
},[]);
return(
  <div className="css-class">
    <h1>{value}</h1>
    <button onClick={handleClick}>Click</button>
    <StateList />
  </div>
);
}

export default App
