import React from 'react'
import {fridgeData} from '../data/fridge'

function Fridge() {
        const firstFiveItems=fridgeData.slice(0,5);
    
  return (
     <>

      <div className='prod-title'>
        <h3>Fridges</h3>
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

export default Fridge
