import React from 'react'
import Navbar from '../Ui/Navbar'
import Header from '../Ui/Header'
import Footer from '../Ui/Footer' 
import RecentAdd from '../Ui/RecentlyAdd'
import Category from '../Ui/Category'

const Home = () => {

      return (
    <div className='bg-[#6699a572] w-full relative'>
       <div className="pt-5 ">
        <Navbar />
       </div>
       <div className="">
        <Header /> 
       </div>
       <div className="">
        <Category />
       </div>
       <div className="">
          <RecentAdd />
       </div>
       <div className='pt-8'>
        <Footer />
       </div>
    </div>
  )
}

export default Home