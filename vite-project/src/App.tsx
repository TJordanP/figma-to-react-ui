import './App.css'

import NavBar from './NavBar';
import Header from './Header';
import Footer from './Footer';
import Aside from './Aside';

function App() {
  return (
    <div style={{display: 'flex',marginLeft: '1rem'}}>
      <NavBar/>
      <div style={{flexGrow: 1,background:'#000411',display:'flex',flexDirection:'column'}}>
        <Header style={{borderBottom: 'solid #0D1018 1px'}}/>
        <main style={{flexGrow: 1}}>
          <Aside/>
        </main>
        <Footer/>
      </div>
    </div>
    
  )
}

export default App

