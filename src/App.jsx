
import './App.css'

import Ava from './components/Ava/Ava'
import Sel from './components/Sel/Sel' 
import Nav from './components/Nav/Nav'
import { Suspense, useState } from 'react'

const fetchData = async () => {
 
    const response = await fetch('/player.json');
    return response.json();
}

const playersPromise = fetchData();

function App() {

  const [toggol,setToggol] = useState(true)
  const [ab,setAb] = useState(60000000000)
  const [parPla,setParPla] = useState([])  
 

  return (
    <>
     
      <Nav ab={ab}></Nav>


      <div className='max-w-[1200px] mx-auto my-5 flex justify-between'>
        <h1 className='text-2xl font-bold'>Available Players</h1>

        <div className='font-bold'>
          <button onClick={()=>setToggol(true)} className={`'p-3 border-1 border-amber-150 rounded-l-xl ${toggol===true?"bg-amber-400":""}`}>Available</button>
          
          <button onClick={()=>setToggol(false)} className={`'p-3 border-1 border-amber-150 rounded-r-xl ${toggol===false?"bg-amber-400":""}`}>Selected  <span>(0)</span></button>
          </div>
        
      </div>


     {
      toggol === true ? <Suspense fallback={<div className='max-w-[1200px] mx-auto'><span className="loading loading-ball loading-xs"></span>
      <span className="loading loading-ball loading-xl"></span><span className="loading loading-ball loading-xl"></span></div>}>

        <Ava parPla={parPla} setParPla={setParPla} ab={ab} setAb={setAb} playersPromise={playersPromise}></Ava>
      </Suspense> : <Sel></Sel>
     }
      



      
      



      
    </>
  )
}

export default App;