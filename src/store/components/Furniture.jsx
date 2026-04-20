import React from 'react'
import {furnitureData} from '../data/furniture'

function Furniture() {
            const firstFiveItems=furnitureData.slice(0,5);
    
  return (
    <>
     <div className='prod-title'>
        <h3>Furniture</h3>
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

export default Furniture
