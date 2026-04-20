import React from 'react'
 import {speakerData} from '../data/speaker'

const Speaker= () => {
        const firstFiveItems=speakerData.slice(0,5);
    
  return (
   <>
   <div className='prod-title'>
        <h3>Speakers</h3>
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
export default Speaker

