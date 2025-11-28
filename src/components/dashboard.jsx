import React, { useState } from 'react'
import axios from 'axios'

import { useEffect } from 'react'
const dashboard = () => {
    const [data,setData] = useState([])
    const url="http://fakestoreapi.com/products"

useEffect(()=>{
    const fetchData = async ()=>{
        try{
            const response = await axios.get(ur1)
            console.log(response)

        }catch (error) 
        {
            console.error(error)
        }
    }
    fetchData()

},[] )



  return (
    <div className='bg-amber-500 shadow-amber-200 text-center text-3xl p-10 text-blue-100'>
    products
      
    </div>
  )
}

export default dashboard
