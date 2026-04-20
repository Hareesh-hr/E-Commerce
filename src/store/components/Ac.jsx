import React from 'react'
import {acData} from '../data/ac'

function Ac() {
    const firstFiveItems=acData.slice(0,5);
  return (
     <>
     <div className='prod-title'>
        <h3>Ac</h3>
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

export default Ac
