import React, { useState,useEffect } from "react";
import NewPlantForm from "./NewPlantForm";
import PlantList from "./PlantList";
import Search from "./Search";

function PlantPage() {
    const[plants,setPlants] = useState([])
    const[search,setSearch] = useState("")
 
  useEffect(()=>{ 
      fetch("http://localhost:6001/plants")
      .then((r)=>{
    if(!r.ok){
      throw new Error("failed to fetch the plants")
    }
    return r.json();
  })
  .then((plants)=>setPlants(plants))}

     ,[])

  
      {/* function to add plant */}
  function addPlant(newPlant){
    setPlants((prevPlants)=>[...prevPlants,newPlant])
    
  }

const plantToDisplay = plants.filter((plant)=>{
  return (plant.name.toLowerCase().includes(search.toLowerCase()))
  
})

  return (
    <main>
      <NewPlantForm addPlant={addPlant} />
      <Search search={search} onSearchChange={setSearch}/>
      <PlantList plants={plantToDisplay} />
    </main>
  );
}

export default PlantPage;
