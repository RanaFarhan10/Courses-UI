import Navbar from "./components/Navbar"
import Filter from "./components/Filter"
import Cards from "./components/Cards"
import { useState,useEffect } from "react";
import Spinner from "./components/Spinner";

function App() {
  const filterData = [
    {
      id: "1",
      title: "All",
    },
    {
      id: "2",
      title: "Development",
    },
    {
      id: "3",
      title: "Business",
    },
    {
      id: "4",
      title: "Design",
    },
    {
      id: "5",
      title: "Lifestyle",
    },
  ];

  const apiUrl = "https://codehelp-apis.vercel.app/api/get-top-courses";
  

  const[courses,setCourses]=useState([])
  const[loader,setLoader]=useState(false)
  const[category,setCategory]=useState(filterData[0].title)

  async function fetchData() 
  {
    setLoader(true)
    try{
      const dataApi=await fetch(apiUrl)
      const data1=await dataApi.json()
      setCourses(data1.data)
      
    }
    catch(error)
    {
         console.log("Something went wrong")
    }
    setLoader(false)
   
    
  }
  useEffect(()=>{
    fetchData();

  },[])
  
  return (
    <>
    <Navbar/>
    <Filter filterData={filterData}
      category={category}
      setCategory={setCategory}
    />
    {loader ? <Spinner/>:<Cards courses={courses} category={category}/>}
    </>
  )
}

export default App
