import './App.css'

import NavBar from './NavBar';
import Header from './Header';
import Footer from './Footer';
import Aside from './Aside';
import Article1 from './Article1';
import Article2 from './Article2';

function App() {
  return (
    <div style={{display: 'flex',marginLeft: '1rem'}}>
      <NavBar/>
      <div style={{flexGrow: 1,background:'#000411',display:'flex',flexDirection:'column'}}>
        <Header style={{borderBottom: 'solid #0D1018 1px'}}/>
        <main style={{flexGrow: 1, display: 'flex',marginTop: '1rem'}}>
          <div className='articles' style={{flexGrow: '1'}}>
            {/*<Article1/>*/}
            <div style={{height:'3rem'}}/>
            <Article2/>
          </div>
          {/*<Aside style={{minWidth: '500px',paddingRight:'2rem'}}/>*/}
        </main>
        <Footer/>
      </div>
    </div>
    
  )
}

export default App

