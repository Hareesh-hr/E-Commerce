import React from 'react'
import {mobileData} from '../data/mobiles'
const Mobile = () => {
                  const firstFiveItems=mobileData.slice(0,5);
  
  return (
   <>
    <div className='prod-title'>
        <h3>Mobiles</h3>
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

export default Mobile
