import React from 'react'
import {proData} from '../data/proData'

const ProData = () => {
        const firstFiveItems=proData.slice(0,5);
    
  return (
     <>
      <div className='prod-title'>
        <h3>ProData</h3>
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

export default ProData
