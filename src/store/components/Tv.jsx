import React from 'react'
 import {tvData} from '../data/tv'

const Tv= () => {
        const firstFiveItems=tvData.slice(0,5);
    
  return (
   <>
    <div className='prod-title'>
        <h3>TV's</h3>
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
export default Tv

