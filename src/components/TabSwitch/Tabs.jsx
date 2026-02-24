import { useState } from "react";

export default function Tabs(){
    const [activeTab,setActionTab]=useState("home");
    return(
        <div className="min-h-screen flex items-center justify-center bg-amber-50">
        <div className="bg-white shadow-lg rounded-x1 p-6 w-96">
                {/*Tabs*/}
        <div className="flex justify-around mb-6">
                <button onClick={()=>setActionTab("home")}
                        className={`px-4 py-2 rounded-1g' ${
                            activeTab==="home"
                            ? "bg-blue-500 text-white"
                            : "bg-gray-200"
                        }`}>Home</button>
                <button onClick={()=> setActionTab("about")}
                            className={`px-4 py-2 rounded-lg' ${
                                activeTab==="about"
                            ?"bg-blue-500 text-white"
                            :"bg-green-200"
                            }`}>About</button>
                <button
                            onClick={()=>setActionTab("contact")}
                            className={`px-4 py-2 rounded-lg' ${
                                activeTab==="about"
                            ?"bg-blue-500 text-white"
                            :"bg-green-200"
                            }`}>Contact</button>
        </div>
        {/*Conditional Rendering*/}
        <div className="text-center text-lg">
            {activeTab === "home" && <p>Welcome to home page</p>}
            {activeTab === "about" && <p>This is about page</p>}
            {activeTab === "contact" && <p>Contact us : 1234567890</p>}
        </div>
        </div>
        </div>
    )
}