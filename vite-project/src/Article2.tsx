

function Article2(){
    return (
    <div style={{background: '#1A1A1A',padding: '2rem'}}>
        <div style={{display: 'flex',columnGap: '2rem'}}>
            <div style={{display:'flex',justifyContent:'space-evenly',flexDirection:'column',padding:'0 2rem',height:'150px',borderRadius: '4.8px',background:'black'}}>
                <h3 className="article2-h3">GoldX Price Graph</h3>
                <span className="article2-span">On Y-xies Prices</span>
                <span className="article2-span">On X-xies Dates</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-evenly',flexDirection:'column',padding:'0 2rem',height:'144px',borderRadius: '4.8px',background:'black'}}>
                <h4 className="article1-h4">Recently Price Increments</h4>
                <div style={{display: 'grid',gridTemplateColumns: 'auto auto auto',columnGap:'5rem'}}>
                    {
                        ['LSK $512.43','LTC $000.00','BTC $2.240.20','LSK $512.43','LTC $000.00','BTC $2.240.20']
                        .map(text => 
                        <div style={{display: 'flex',alignItems: 'center',columnGap:'0.5rem'}}>
                            <div style={{width:'10px',height:'10px',borderRadius:'100%',background:'#FF971D'}}/>
                            <span className="article2-span">{text}</span>
                        </div>
                        )
                    }
                </div>
            </div>
        </div>
        <div style={{height: '3rem'}}/>
    </div>
    );
}

export default Article2;