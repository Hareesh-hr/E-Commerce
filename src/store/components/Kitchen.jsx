import React from 'react'
import {kitchenData} from '../data/kitchen'

function Kitchen() {
    const firstFiveItems=kitchenData.slice(0,5);
  return (
    <>
    <div className='prod-title'>
        <h3>Kitchen</h3>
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

export default Kitchen
