import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './Counter';
import Batsman from './Batsman'

function App() {

  function handleClick(){
      alert("are you okey")
  }
  const handleClick3=(num)=>{
     const number= 4+num;
     alert(number)
  }
  return (
    <>
      <h3>vite + react</h3>
      <Counter></Counter>
      <Batsman></Batsman>

      <button onClick={()=>handleClick3(35)}>click me </button> 
      <button onClick={()=>handleClick3(35)}>click me </button> 
      <button onClick={()=>handleClick3(35)}>click me </button> 
    </>
  )
 }

export default App
