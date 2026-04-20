import React, { useState } from 'react'
import { booksData } from '../data/books'
import Navbar from '../components/Navbar'
import Footer from '../components/footer'
import { Link } from 'react-router-dom'
function BooksPage() {
   const[selectedProduct,setSelectedProduct]=useState([]);

   function titleChange(title){

      if(selectedProduct.includes(title)){
         setSelectedProduct(selectedProduct.filter(item=>item !== title))
      }else{
         setSelectedProduct([...selectedProduct,title])
      }

   }

   const filteredProduct=selectedProduct.length==0?booksData:booksData.filter(prod=>selectedProduct.includes(prod.title))
   return (
      <>
         <Navbar />

         <div className="main-content">
            <div className='pro-filter'>
               {
                  booksData.map((books,index) => {
                     return (
                        <div key={index}>
                           <label>
                              <input type="checkbox"
                              checked={selectedProduct.includes(books.title)}
                              onChange={()=>titleChange(books.title)}
                              />
                              {books.title}
                           </label>
                        </div>
                     )
                  })
               }
            </div>
            <div className='check-products'>
               <div className='prod-title'>
                  <h3>Books</h3>
               </div>
               <div className='prodcontainer'>
                  {
                     filteredProduct.map((item, index) =>
                        <div key={index} className='imageBox'>
                           <Link to={`/books/${item.id}`}><img src={item.image} alt="image" /></Link>
                           <div className='prodPage-title'>
                              {item.product},{item.price}
                           </div>
                        </div>
                     )
                  }
               </div>
            </div>
         </div>
      </>
   )
}

export default BooksPage
