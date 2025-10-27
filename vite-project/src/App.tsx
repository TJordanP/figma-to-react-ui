import './App.css'

import NavBar from './NavBar';
import Header from './Header';

function App() {
  return (
    <div style={{display: 'flex'}}>
      <NavBar/>
      <Header style={{flexGrow: 1}}/>
    </div>
    
  )
}

export default App
