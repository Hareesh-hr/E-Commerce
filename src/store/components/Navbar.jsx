import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
   <>
    <div className='navsection'>

        <div className="title">E-Commerce...</div>

        <div className="search input-group">
            <input type="text" className='form-control' placeholder='Search.....' />
            <span className='bi bi-search input-group-text'></span>
        </div>

        <div className='user'>
            <div className="userDetails">SignIn|SignUp</div>
            <div className="cart bi bi-cart-fill position-relative text-white fs-7"></div>
            {/* <badge className="position-absolute text-white rounded rounded-5 bg-danger" style={{top:"-5px",left:"15px"}}>11</badge> */}
        </div>

    </div>

    <div className='nav-submenu'>
      <ul>
        <Link to="/" className='nav-link'><li>All Products</li></Link>
        <Link  to="/ac" className='nav-link'><li>Ac</li></Link>
        <Link to="/books" className='nav-link'><li>Books</li></Link>
        <Link to="/computers" className='nav-link'> <li>Computers</li></Link>
       <Link to="/fridges" className='nav-link'><li>Fridge</li></Link>
       <Link to="/furnitures" className='nav-link'><li>Furniture</li></Link>
       <Link to="/kitchen" className='nav-link'> <li>Kitchen</li></Link>
       <Link to="/mens" className='nav-link'>  <li>MenFashion</li></Link>
       <Link to="/mobiles" className='nav-link'><li>Mobiles</li></Link>
       <Link to="/speakers" className='nav-link'><li>Speakers</li></Link>
       <Link to="/tvs" className='nav-link'> <li>Tv</li></Link>
       <Link to="/watches" className='nav-link'> <li>Watches</li></Link>
      <Link to="/womans" className='nav-link'> <li>WomenFashion</li></Link>
      
        {/* <li>ProData</li> */}
       
      </ul>
    </div>
   </>
  )
}

export default Navbar
