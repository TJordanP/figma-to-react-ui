import './article.css';
import { cryptoCurrencyIcons } from './article1Icons';

function Article1(){
    return (
    <div style={{display: 'flex',background: '#1A1A1A',width:'fit-content'}}>
        <div style={{'padding':'2.5em',maxWidth:'680px'}}>
            <div style={{display: 'flex',columnGap: '2rem'}}>
                <div>
                    <label className='article1-label' style={{marginBottom:'1rem'}}>Choose a currency</label>
                    <div className='article1-inner-label' style={{display:'flex',justifyContent:'center',border:'solid #C5CCD6BF 1px',padding:'7px 6px',borderRadius:'4px'}}>
                        USD
                    </div>
                    {/*<select style={{background: '#091E42'}}>
                        <option className='.article1-option'>USD</option>
                        <option>EUR</option>
                        <option>INR</option>
                        <option>XAF</option>
                        <option>AUD</option>
                    </select>*/}
                </div>
                <div>
                    <label className='article1-label' style={{marginBottom:'1rem'}}>Choose cryptocurrency</label>
                    <div style={{display: 'flex','columnGap': '1rem'}}>
                        {
                        Object.entries(cryptoCurrencyIcons)
                        .map(([label,svgIcon],i) => 
                        <button key={i} style={{display: 'flex','columnGap':'0.5rem',borderRadius: '100px',border:'solid #E9F7FF 1px',padding:'7px 6px',background:'#1A1A1A'}}>
                            <div dangerouslySetInnerHTML={{__html:svgIcon}}/>
                            <label className='article1-inner-label'>{label}</label>
                        </button>)
                        }
                    </div>
                </div>
            </div>
            <hr style={{margin:'2.5rem 0'}}/>
            <div style={{display: 'flex',flexWrap:'wrap',columnGap:'3rem','rowGap':'2rem'}}>
                {[
                    'Investment',
                    'Buy Price',
                    'Sell Price',
                    'Investment Fee',
                    'Exit Fee',
                ].map((labelTitle,i) => 
                    <div key={i}>
                        <label className='article1-input-label' style={{marginLeft: '1rem'}}>{labelTitle}</label>
                        <input className='article1-inner-label' defaultValue={'$0'} style={{display:'flex',justifyContent:'center',border:'solid #C5CCD6BF 1px',padding:'7px 6px',borderRadius:'4px',background:'#1A1A1A'}}></input>
                    </div>
                )}
            </div>
        </div>

        <div style={{borderLeft: 'solid #EAEFEF 1px',display:'flex',flexDirection:'column',justifyContent: 'space-evenly',alignItems: 'center',padding: '0 2.5rem'}}>
            <h5 className='article1-h5'>Investment Outcome</h5>
            {
                [
                    ['Profit/Loss','$0.00 (0.00%)'],
                    ['Total Investment','$0.00'],
                    ['Total Take-Home','$0.00']
                ].map(
                    ([h6,span],i) => 
                    <div style={{display: 'flex',flexDirection:'column',alignItems:'center'}}>
                        <h6 className='article1-h6'>{h6}</h6>
                        <span className='article1-span' style={{color:i===0 ? '#00FF11': ''}}>{span}</span>
                    </div>
                )
            }
        </div>
    </div>
    )
}

export default Article1;