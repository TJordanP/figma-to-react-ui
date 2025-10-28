import { navBarIcons, navbar1Icon, navbar1Arrow } from './navBarIcons';
import './navbar.css';
import './App.css';

function NavBar(){
  return (
    <nav style={{width:'250px',minHeight: '100vh',background:'#000411'}}>
      <NavBar1/>
      <NavBar2/>
    </nav>
  );
}

function NavBar1(){
  return (
    <div className='topcell' style={{position: 'relative',display:'flex',alignItems:'center',columnGap: '1rem',borderBottom: 'solid #0D1018 1px'}}>
      <div className='center' dangerouslySetInnerHTML={{__html:navbar1Icon}}/>
      <div className='navbar1-title'>GOLDX</div>
      <div className='center' dangerouslySetInnerHTML={{__html:navbar1Arrow}} style={{position: 'absolute',left:'calc(100% - 26.38px/2)'}}/>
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
        ].map(
          (t,i) => 
          <a href={`/${t}/#`} key={i} style={{textDecoration:'none',paddingTop:'1.732rem',display: 'flex','columnGap':'2rem','alignItems': 'center'}}>
            <div className='center' dangerouslySetInnerHTML={{__html: navBarIcons[i]}}/>
            <div className={'navbar-label '+(i===0?'navbar-label-selected':'navbar-label-unselected')}>{t}</div>
          </a>
        )
      }
    </div>
  );
}

export default NavBar;