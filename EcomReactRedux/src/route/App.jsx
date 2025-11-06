import { Outlet } from "react-router-dom"
import Footer from "../components/Footer"

import Navbar from "../components/navbar/Navbar"
import ItemsFetch from "../components/ItemsFetch"
import { useSelector } from "react-redux"
import Spinner from "../components/Spinner"




function App() {
  const fetchStatus =  useSelector((data)=>data.fetchStatus)

  return (
    <>
  <Navbar/>
  <ItemsFetch/>
  {fetchStatus.currentlyFetching ? <Spinner/> :<Outlet/> }
    
    <Footer/>
    

  </>
  )
}

export default App
