import React from 'react'
import Card from './Card';
import { useState } from 'react';

function Cards(props) {
  const courses=props.courses
  const category=props.category
  const[likedCourses,setLikedCourses]=useState([])
  function getCourses(){
    if(category==="All")
    {
      const allcourses=[];
      Object.values(courses).forEach(array=>{
        array.forEach(element => {
            allcourses.push(element)
        });
    })
    return allcourses
    }
    else
    {
        return courses[category]
    }
}
    
  return (
    <div  className="flex flex-wrap justify-center gap-4 mb-4 mt-4">
      {
      getCourses().map((course)=>{
          return <Card key={course.id} course={course}
          likedCourses={likedCourses} 
          setLikedCourses={setLikedCourses}/>
      })
      }
    </div>
  )
}

export default Cards