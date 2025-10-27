import { section1Background, copyButton } from "./asideIcons";
import './aside.css';
import React from "react";

function Aside({style}:{style?:React.CSSProperties}){
    const rootComponentStyles:React.CSSProperties = {};
    return (
        <div style={Object.assign({},rootComponentStyles,style)}>
            <div style={{background:`url(${section1Background})`,borderRadius: '10px',padding: '1rem',display: 'flex',flexDirection: 'column',justifyContent: 'space-between',rowGap:'4rem'}}>
                <div style={{display: 'flex',justifyContent: 'space-between',alignItems:'center'}}>
                    <div>
                        <div className="aside-secondary-label">Main Wallet</div>
                        <div className="aside-primary-label">$48.200,00</div>
                    </div>
                    <div>
                        <svg width="35" height="22" viewBox="0 0 35 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.9373 22C16.9778 22 21.8746 17.0751 21.8746 11C21.8746 4.92487 16.9778 0 10.9373 0C4.8968 0 0 4.92487 0 11C0 17.0751 4.8968 22 10.9373 22Z" fill="#FFBF00"/>
                            <path d="M24.0627 22C30.1032 22 35 17.0751 35 11C35 4.92487 30.1032 0 24.0627 0C18.0222 0 13.1254 4.92487 13.1254 11C13.1254 17.0751 18.0222 22 24.0627 22Z" fill="#FFBF00"/>
                        </svg>
                    </div>
                </div>
                

                <div style={{display: 'flex',justifyContent: 'space-between'}}>
                    <div className="aside-secondary-label">6219 8610 2888 8075</div>
                    <div className="aside-primary-label" style={{fontSize: '12px',fontWeight: '500'}}>View More</div>
                </div>
                
            </div>
            
            <div style={{height: '3rem'}}/>

            <div style={{background: '#111111',borderRadius: '4.8px',padding: '1.5rem'}}>
                <div>
                    <div className="aside-orange-label" style={{marginBottom:'0.5rem'}}>Refer & Earn Big!</div>
                    <div className="aside-primary-label" style={{fontSize: '16px',fontWeight: '500'}}>Share the love, unlock exclusive rewards</div>
                </div>
                <div style={{height: '3rem'}}/>
                <div style={{display:'flex',flexDirection: 'row',alignItems: 'center',columnGap: '0.5rem'}}>
                    <span className="aside-orange-label">75$</span>
                    <span className="aside-secondary-label" style={{fontSize:'16px',color:'#B3B3C0',fontWeight: '400'}}>You've earned in credits!</span>
                </div>
                <div style={{height: '1rem'}}/>
                <div className="aside-secondary-label" style={{fontSize:'16px',color:'#B3B3C0',fontWeight: '400'}}>Unlock $100 bonus with 2 more referals!</div>

                <div className="aside-primary-label" style={{fontSize:'13px',fontWeight: '400',justifyContent:'end'}}>5/10</div>
                <div style={{position: 'relative'}}>
                    <div style={{position: 'absolute',top:'4.5px',width:'100%',border: 'solid 1px white'}}></div>
                    <div style={{position: 'absolute',width:'60%',border: 'solid 6px #FFBF00',borderRadius: '1rem'}}></div>
                </div>
                <div style={{height: '3rem'}}/>
                <div className="aside-primary-label" style={{fontSize: '16px',fontWeight: '500'}}>Your Personal Referral Link:</div>
                <div style={{height: '1rem'}}/>
                <div style={{display: 'flex',columnGap: '1rem'}}>
                    <input className="aside-primary-label" defaultValue={'https://your.referal.link.com'} style={{flex:'1',background: '#111111',fontSize: '16px',fontWeight: '400',fontFamily:'Roboto',padding:'0.5rem 1.5rem',borderRadius: '110px'}}/>
                    <button style={{width: '47px',height:'47px',borderRadius: '110px',background: '#111111'}} dangerouslySetInnerHTML={{__html:copyButton}}/>
                </div>
            </div>
        </div>
    );
}

export default Aside;
