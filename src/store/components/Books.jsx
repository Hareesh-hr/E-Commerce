import React from 'react'
import {booksData} from '../data/books'

const Books = () => {
                const firstFiveItems=booksData.slice(0,5);
    
  return (
    <>

    <div className='prod-title'>
        <h3>Books</h3>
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

export default Books
