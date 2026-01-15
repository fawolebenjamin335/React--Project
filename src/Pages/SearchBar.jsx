import React, { useEffect, useState } from 'react';
import Buttons from './button'

const UseEff = () => {
    const[use, setUse]=useState([])
    
    const [card, setCard]= useState("")
    useEffect(()=>{
    fetch("/src/data/Carddata.json")
    .then(res=>res.json())
    .then(data=>setUse(data))},[]);
    
    const filteredCards= use.filter(product=>
        product.name.toLowerCase().includes(card.toLowerCase())) 
        console.log(filteredCards);
        return (<div className=''>
        
        <input type="text"
        placeholder='Search for latest movies'
        value={card}
        onChange={e=>setCard(e.target.value)} />

        <div className='flex justify-center'>

        <h1 className='font-bold text-4xl'>Our 
        <span className='text-red-400'>Movie</span> Library</h1> 
        
        </div>
        
        
        <div className='mt-10 grid grid-cols-1
         sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 ml-[25%] sm:ml-0 px-10 md:px-0 lg:px-5'>
         
         {filteredCards.map(u=>(
            <div key={u.id} className=' bg-red-500/25 max-w-[250px] relative rounded-[20px] overflow-hidden px' >
            
            <div className='h-[190px] overflow-hidden'><img src={u.img} alt="" className='object-cover object-center w-full h-full hover:scale-105 cursor-pointer'/></div>
            
            <div className='bg-black/70 px-2 w-[px] rounded-lg flex items-center justify-center text-white absolute top-1 left-1'>{u.rating}</div>
            
            <div className='absolute top-1 right-1 bg-black/70 text-white px-2 rounded-lg'>{u.year}</div>
            
            <h1 className='font-bold mt-2 mb-3 text-2xl'>{u.name}</h1>
            
            <p className='mb-3 font-"Segoe UI Emoji"'>{u.body}</p>
            
            <Buttons name='Watch Trailer'/></div>))}</div>{filteredCards.length === 0 && <p>No cards founds</p> }
            </div>
            
      )}
      
      export default UseEff
        
       