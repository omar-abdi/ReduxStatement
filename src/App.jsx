import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { inCreament , decerement , Rest } from './Redux/api/Userslice'
function App() {
  
  const count = useSelector((state)=>state.counter.value)
  const dispatch = useDispatch()
  const handleIncrement = ()=>{
    dispatch(inCreament())

  }
  const handleDcrement = ()=>{
    dispatch(decerement())

  }
  return (
    <div>
      <h1>Redux Counter Loading...</h1>
      <h1>{count}</h1>
      <button onClick={handleIncrement}>0</button>
      <button onClick={handleDcrement}>-</button>
    </div>
  )
}

export default App
