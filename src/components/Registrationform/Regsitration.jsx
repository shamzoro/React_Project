import { useState } from 'react'
import './Registration.css'
export default function Registration(){ 
    const[name,setName]=useState("")
    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")
    const[submittedData,setsubmittedData]=useState({})
    function handleForm(){
        if(name.trim()){
            alert("fill the name")
            return
        }
        if(email.trim()){
            alert("fill the email")
            return
        }
        if(password.trim()){
            alert("fill the password")
            return
        }
        setsubmittedData({name,email,password});
        setName("");
        setEmail("");
        setPassword("");
    }
return(
    <div className='bg-amber-50'>
        <h1>Registration Form</h1>
        <div className='flex flex-col'>
        <label className='text-left'>name</label>
        <input type="text" placeholder="Enter your name"  onChange={(e)=>setName(e.target.value)}></input>
        </div>
        <div className='flex flex-col'>
        <label>email</label>
        <input type="text" placeholder="Enter your email" onChange={(e)=>setEmail(e.target.value)}></input>
        </div>
        <div className='flex flex-col'>
        <label>password</label> 
        <input type="text" placeholder="Enter your password" onChange={(e)=>setPassword(e.target.value)}></input>
        </div>
        <button className='w-full'>Submit</button>
        {submittedData && <div >
            <h3>Submitted Data</h3>
            <p>Name : {name}</p>
            <p>Email : {email}</p>
            <p>Password : {password}</p>
        </div>}
    </div>
)
}
