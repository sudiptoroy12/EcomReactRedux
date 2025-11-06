import React from 'react'
import HomeItems from '../components/HomeItems'
import { useSelector } from 'react-redux'


const Home = () => {
     const items = useSelector((data) => data.items)
    
  return (
    <div className='flex items-center max-w-6xl mx-auto' >
    <div className='  grid grid-cols-auto  w-full gap-12 px-4 py-8 cursor-pointer'>
      {items.map((item)=>{
        return(
          <HomeItems key={item.id} item={item}/>
        )
      })}
       
       
       </div>
   </div>
  )
}

export default Home
