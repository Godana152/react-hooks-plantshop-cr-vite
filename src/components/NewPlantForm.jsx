import React from "react";
import { E } from "vitest/dist/chunks/reporters.6vxQttCV.js";
import {useState} from "react"


function NewPlantForm() {
{/* function for handling submit to add new plant */}
const[name,setName]=useState("")
const[price,setPrice]= useState("")
const[image,setImage]= useState("")

function handleChange(e){
  const{name,price,image} = e.target
  
}

  function handleSubmit(e){
    e.preventDefault()
      const newPlant ={
    name,
    imageURL,
    price: parseFloat(price)

  }

    fetch("http://localhost:6001/plants",{
            method:"POST",
      headers:{
        "Content-Type": "application/json" 
      },
      body:JSON.stringify(newPlant)
    })
    .then((r)=>{
      if(!r.ok){
        throw new Error("failed to add new item")
      }
      return r.json();
    })
    .then((newPlant)=>addPlant(newPlant))
  }

  return (
    <div className="new-plant-form">
      <h2>New Plant</h2>
      <form  onSubmit={handleSubmit}>
        <input type="text"
         name="name"
         placeholder="Plant name"
         value={name} 
         onChange ={e.target.value}/>
        <input type="text"
         name="image" 
         placeholder="Image URL" 
         value={image}
         onchange={handleChange}
         />
        <input type="number"
         name="price"
          step="0.01"
           placeholder="Price" 
           value={price}
           onchange={handleChange}/>
        <button type="submit">Add Plant</button>
      </form>
    </div>
  );
}

export default NewPlantForm;
