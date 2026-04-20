import React from 'react'
 import {watchData} from '../data/watch'

const Watch= () => {
        const firstFiveItems=watchData.slice(0,5);
    
  return (
    <>

     <div className='prod-title'>
        <h3>Watches</h3>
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
export default Watch

