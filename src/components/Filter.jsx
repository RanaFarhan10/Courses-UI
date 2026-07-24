import React from 'react'

function Filter(props) {
  const filterData=props.filterData
  const category=props.category
  const setCategory=props.setCategory

  function categoryHandler(title) 
  {
        setCategory(title)  
  }
  return (
    <div className='flex justify-center pt-5'>
      {
        filterData.map((data)=>(
           <button onClick={()=>categoryHandler(data.title)} key={data.id} className='text-lg px-2 py-1 rounded-md font-medium text-white bg-black border-2 border-white'>{data.title}</button>
        ))
      }
    </div>
  )
}

export default Filter