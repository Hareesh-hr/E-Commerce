import React from 'react'
import {menData} from '../data/men'

const Men = () => {
        const firstFiveItems=menData.slice(0,5);
    
  return (
    
    <>
    <div className='prod-title'>
        <h3>Men's Fashion</h3>
    </div>  
     <div className='prodcontainer'>
            {
                firstFiveItems.map((item,index)=>
                 <div key={index} className='imageBox'>
                <img src={item.image} alt="image" />
            </div>
            )
            }
        </div>
    </>
  )
}

export default Men
