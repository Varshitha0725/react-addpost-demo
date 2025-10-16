import React from 'react'; 
import AddPost from './components/AddPost'; 
import './App.css'; 
 
function App() { 
  return ( 
    <div className="App"> 
      <header className="App-header"> 
        <h1>React AddPost Demo</h1> 
        <p>Axios POST Request Example</p> 
      </header> 
      <main> 
        <AddPost /> 
      </main> 
    </div> 
  ); 
} 
 
export default App; 
