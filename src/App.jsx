import React from 'react'
// import Navbar from './store/components/Navbar'
import './App.css'
import{Routes,Route} from 'react-router-dom'
import Mainpage from './store/pages/Mainpage'
import AcPage from './store/pages/AcPage'
import BooksPage from './store/pages/BooksPage'
import ComputerPage from './store/pages/ComputerPage'
import FridgePage from './store/pages/FridgePage'
import FurniturePage from './store/pages/FurniturePage'
import KitchenPage from './store/pages/KitchenPage'
import MenPage from './store/pages/MenPage'
import MobilePage from './store/pages/MobilePage'
import SpeakerPage from './store/pages/SpeakerPage'
import TvPage from './store/pages/TvPage'
import WomanPage from './store/pages/WomanPage'
import WatchPage from './store/pages/WatchPage'
import AcSingleProduct from './store/singleProductPage/AcSingleProduct'
import BooksSingleProduct from './store/singleProductPage/BooksSingleProduct'
import ComputerSingleProduct from './store/singleProductPage/ComputerSingleProduct'
import FridgeSingleProduct from './store/singleProductPage/FridgeSingleProduct'
import FurnitureSingleProduct from './store/singleProductPage/FurnitureSingleProduct'
import KitchenSingleProduct from './store/singleProductPage/KitchenSingleProduct'
import MenSingleProduct from './store/singleProductPage/MenSingleProduct'
import MobilesSingleProduct from './store/singleProductPage/MobilesSingleProduct'
import SpeakersSingleProduct from './store/singleProductPage/SpeakersSingleProduct'
import TvSingleProduct from './store/singleProductPage/TvSingleProduct'
import WatchesSingleProduct from './store/singleProductPage/WatchesSingleProduct'
import WomanSingleProduct from './store/singleProductPage/WomanSingleProduct'

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Mainpage/>}></Route>
        <Route path="/home" element={<Mainpage/>}></Route>
        <Route path='/ac' element={<AcPage/>}></Route>
        <Route path='/books' element={<BooksPage/>}></Route>
        <Route path='/computers' element={<ComputerPage/>}></Route>
        <Route path='/fridges' element={<FridgePage/>}></Route>
        <Route path='/furnitures' element={<FurniturePage/>}></Route>
        <Route path='/kitchen' element={<KitchenPage/>}></Route>
        <Route path='/mens' element={<MenPage/>}></Route>
        <Route path='/mobiles' element={<MobilePage/>}></Route>
        <Route path='/speakers' element={<SpeakerPage/>}></Route>
        <Route path='/tvs' element={<TvPage/>}></Route>
        <Route path='/womans' element={<WomanPage/>}></Route>
        <Route path='/watches' element={<WatchPage/>}></Route>
            <Route path="ac/:id" element={<AcSingleProduct/>}></Route>
            <Route path="books/:id" element={<BooksSingleProduct/>}></Route>
            <Route path="computers/:id" element={<ComputerSingleProduct/>}></Route>
            <Route path="fridges/:id" element={<FridgeSingleProduct/>}></Route>
            <Route path="furniture/:id" element={<FurnitureSingleProduct/>}></Route>
            <Route path="kitchen/:id" element={<KitchenSingleProduct/>}></Route>
            <Route path="mens/:id" element={<MenSingleProduct/>}></Route>
            <Route path="mobiles/:id" element={<MobilesSingleProduct/>}></Route>
            <Route path="speakers/:id" element={<SpeakersSingleProduct/>}></Route>
            <Route path="tvs/:id" element={<TvSingleProduct/>}></Route>
            <Route path="watches/:id" element={<WatchesSingleProduct/>}></Route>  
            <Route path="woman/:id" element={<WomanSingleProduct/>}></Route>















        





      </Routes>
    </div>
  )
}

export default App
