import React, { useEffect, useState } from 'react'
import { Background } from './components/background/background.jsx';
import { Navbar } from './components/nav-bar/navbar.jsx';
import { Hero } from './components/hero/hero.jsx';

export default function App1() {
    let heroData=[
        {text1:'Dive into',text2:'what you love'},
        {text1:'Indugle',text2:'your passions'},
        {text1:'Give in to',text2:'your passion'}

    ]
    const[heroCount,setHeroCount]=useState(2);
    const[playstatus,setPlaystatus]=useState(false);
    
   useEffect(()=>{
    setInterval(()=>{
        setHeroCount((count)=>{return count===2?0:count+1})
    },3000)
   },[])
    
  return (
    <div>
        <Background playstatus={playstatus} heroCount={heroCount}/>
        <Navbar />
        <Hero 
        setPlaystatus={setPlaystatus}
        heroData={heroData[heroCount]}
        heroCount={heroCount}
        setHeroCount={setHeroCount}
        playstatus={playstatus}
        />
        
    </div>
  )
}
