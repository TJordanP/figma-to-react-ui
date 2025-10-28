import { useEffect, useRef } from "react";
import * as d3 from "d3";

/*
// Function to set the seed for faker
function setFakerSeed(seed) {
    seedrandom(seed, { global: true });
    faker.seed(seed);
}

function getDeterministicDate(index, start, end) {
    const totalDays = (end - start) / (1000 * 60 * 60 * 24);
    const dayOffset = Math.floor((index * totalDays) / 20); // Spread dates evenly across 20 items
    const date = new Date(start);
    date.setDate(start.getDate() + dayOffset);
    return date.toLocaleDateString(); // Format date as a string
}

function generateFakeData(seed) {
    setFakerSeed(seed);
    const fakeData = [];
    const startDate = new Date('2023-04-30');
    const endDate = new Date('2023-10-30');

    for (let i = 0; i < 20; i++) {
        const date = getDeterministicDate(i, startDate, endDate);
        const amount = faker.datatype.number({ min: 5, max: 50 });
        fakeData.push({ date, amount });
    }

    return fakeData;
}*/

function Article2(){
    const d3Div = useRef<HTMLDivElement>(null);

    useEffect(() => {
        (async function d3ComponentLogic() {
            const w = 1005;
            const h = 385;
            const p = 50;
            
            d3
            .select(d3Div.current)
            .append('svg')
            .attr('width',w)
            .attr('height',h);

             const yScaler = d3
            .scaleLinear()
            .domain([5,50])
            .range([h-p,p]);

            const xScaler = d3
            .scaleUtc()
            .domain([new Date('30 Apr 2025'),new Date('30 Oct 2025')])
            .range([p,w-p]);

            
            d3.select(d3Div.current)
                .select('svg')
                .append('g')
                .attr('id','x-axis')
                .attr("transform", `translate(${0},${h-p})`)
                .attr('width', w)
                .call(d3.axisBottom(xScaler));
            
            
            
            d3.select(d3Div.current)
                .select('svg')
                .append('g')
                .attr('id','y-axis')
                .attr("transform", `translate(${w-p},${0})`)
                .call(d3.axisRight(yScaler));

        })();
    },[]);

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
                        .map((text,i) => 
                        <div key={i} style={{display: 'flex',alignItems: 'center',columnGap:'0.5rem'}}>
                            <div style={{width:'10px',height:'10px',borderRadius:'100%',background:'#FF971D'}}/>
                            <span className="article2-span">{text}</span>
                        </div>
                        )
                    }
                </div>
            </div>
        </div>
        <div style={{height: '3rem'}}/>
        <div id="d3chart" ref={d3Div}>
            
        </div>
    </div>
    );
}

export default Article2;