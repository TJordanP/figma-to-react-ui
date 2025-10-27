import React from 'react';
import './header.css';
import './App.css';

import { headerIcons } from './headerIcons';


function Header({style}:{style?: React.CSSProperties}){
    const defaultRootStyle:React.CSSProperties = {
        background:'#000411',
        height: 'fit-content',
        display: 'flex',
        justifyContent: 'space-between',
        paddingLeft: '2rem',
        paddingRight: '2rem',
    };
    return (
        <header style={Object.assign({},style || {},defaultRootStyle)}>
            <div className='header-h4'>GoldX Dashboard</div>
            <div style={{width: '50px',height: 'calc(43px + 3rem)'}}/>
            <div style={{display: 'flex',alignItems: 'center',columnGap: '1.5rem'}}>
            {
                headerIcons.map((html,i) => 
                    <div key={i} dangerouslySetInnerHTML={{__html:html}}/>
                )
            }
            </div>
        </header>
    );
}

export default Header;