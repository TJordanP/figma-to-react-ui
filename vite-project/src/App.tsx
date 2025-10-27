import './App.css'

import { navBarIcons, navbar1Icon, navbar1Arrow } from './navBarIcons';


function NavBar(){
  return (
    <div style={{width:'400px',minHeight: '100vh',background:'#000411',paddingLeft: '1rem'}}>
      <NavBar1/>
      <NavBar2/>
    </div>
  );
}

function NavBar1(){
  return (
    <div style={{position: 'relative',display:'flex',alignItems:'center',columnGap: '1rem',marginBottom:'1rem',paddingTop:'1.5rem',paddingBottom:'1.5rem'}}>
      <div dangerouslySetInnerHTML={{__html:navbar1Icon}}/>
      <div className='navbar1-title'>GOLDX</div>
      <div dangerouslySetInnerHTML={{__html:navbar1Arrow}} style={{position: 'absolute',left:'calc(100% - 26.38px/2)'}}/>
    </div>
  );
}

function NavBar2(){
  return (
    <div>
      {
        [
          'GoldX Dashboard',
          'Buy GoldX',
          'My Balance',
          'Staking',
          'Referral',
          'Transactions',
          'Help',
          'Logout'
        ].map((t,i) => 
        <div style={{marginTop:'1.732rem',display: 'flex','columnGap':'2rem'}}>
          <div dangerouslySetInnerHTML={{__html: navBarIcons[i]}}/>
          <div className={'navbar-label '+(i===0?'navbar-label-selected':'navbar-label-unselected')}>{t}</div>
        </div>)
      }
    </div>
  );
}

function App() {
  return (
    <NavBar/>
  )
}

export default App
