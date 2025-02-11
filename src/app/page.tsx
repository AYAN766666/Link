"use client"
 

import { useRouter } from "next/navigation"                         

export default function Home() {   
  const route = useRouter (); 
  const full = (name : any)=>{
    route.push(name)
  }
    return(
  <div>
      
      <button onClick={ () =>full ('/login') } >Click me</button>
           
    </div>
    )  
}
