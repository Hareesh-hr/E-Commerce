import React from 'react'
import {computerData} from '../data/computers'

function Computer() {
                    const firstFiveItems=computerData.slice(0,5);
    
  return (
   <>
   <div className='prod-title'>
        <h3>Computers</h3>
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

export default Computer
