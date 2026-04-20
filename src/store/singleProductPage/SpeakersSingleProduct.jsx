import React from 'react'
import {speakerData} from '../data/speaker'
import { useParams } from 'react-router-dom'
import Navbar from '../components/Navbar';

const SpeakersSingleProduct = () => {
  const {id}=useParams();
    const product=speakerData.find((item)=>item.id===parseInt(id));
  return (
   <>
   <Navbar/>
    <div className='single-product-page'>

      <div className='single-page-image'>
        <img src={product.image} alt="product-image" />
      </div>

        <div className='spage-details'>
            <div className="spage-title fw-bold text-secondary"><span className='spage-titles'>Name:</span>     {product.product}</div>
            <div className="spage-company fw-bold text-secondary"><span className='spage-titles'>Brand:</span>{product.brand}</div>
            <div className="spage-model fw-bold text-secondary"><span className='spage-titles'>Model:</span>     {product.model}</div>
            <div className="spage-price fw-bold text-secondary"><span className='spage-titles'>Price:</span>     {parseInt(product.price).toLocaleString("en-in",{style:"currency",currency:"INR"})}</div>
            <div className="spage-category fw-bold text-secondary"><span className='spage-titles'>Category:</span>{product.category}</div>
            <div className="spage-desc fw-bold text-secondary"><span className='spage-titles'>Description:</span> {product.description}</div>
            <button className='cart-btn'>Add To Cart</button>

      </div>
    </div>
   
   
   </>
  )
}

export default SpeakersSingleProduct
