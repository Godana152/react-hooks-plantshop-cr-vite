import React, { useEffect } from "react";
import PlantCard from "./PlantCard";

function PlantList({plants,plantImage,plantName,plantPrice,plantId}) {
  const[plants,setPlants] = useState("")
  {/* function to add plant */}
  function addPlant(newPlant){
    setPlants((prevPlants)=>[...prevPlants,newPlant])
    
  }


  useEffect(()=>
    fetch("http://localhost:6001/plants")
  .then((r)=>{
    if(!r.ok){
      throw new Error("failed to fetch the plants")
    }
    return r.json();
  })
  .then((plants)=>setPlants(plants))
     ,[])
  return (
    <ul className="cards">
      {/* render PlantCards components in here */}
      {plants.map((plant)=> {<PlantCard 
      plantId={plant.id}
      plantName={plant.name}
      plantImage={plant.image}
      plantPrice={plant.price}/>})}
     
      </ul>
  );
}

export default PlantList;
