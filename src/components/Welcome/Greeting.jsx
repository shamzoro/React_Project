import { useEffect, useState } from "react";

export default function Greeting(){
    const[greeting,setGreeting]=useState("");
    const[time,setTime]=useState("");
    useEffect(()=>{
        const interval=setInterval(()=>{
            const now=new Date();
            const hour=now.getHours();
            const min=now.getMinutes().toString().padStart(2,"e");
            const secs=now.getSeconds().toString().padStart(2,"e");
            if(hour<12){
                setGreeting("Good Morning");
            }else if(hour>=12 && hour<17){
                setGreeting("Good Afternoon");
            }else if(hour>=17 && hour<20){
                setGreeting("Good Evening");
            }else{
                setGreeting("Good Night");
            }
            setTime(`${hour.toString().padStart(2,"0")}:$(min):$(secs)`);
        },1000);
    return()=>clearInterval(interval);    },[]);
    return(
        <div className="flex items-center justify-center "></div>
    )
}