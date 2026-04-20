import React from "react";
import { womanData } from "../data/woman";

const Woman=()=>{
    const firstFiveItems=womanData.slice(0,5);
    return(
       <>
        <div className='prod-title'>
        <h3>Women's Fashion</h3>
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
export default Woman