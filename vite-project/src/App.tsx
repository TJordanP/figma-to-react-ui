import './App.css'

import NavBar from './NavBar';
import Header from './Header';
import Footer from './Footer';

function App() {
  return (
    <div style={{display: 'flex'}}>
      <NavBar/>
      <div style={{flexGrow: 1,background:'#000411',display:'flex',flexDirection:'column'}}>
        <Header style={{borderBottom: 'solid #0D1018 1px'}}/>
        <main style={{flexGrow: 1}}>
          
        </main>
        <Footer/>
      </div>
    </div>
    
  )
}

export default App

