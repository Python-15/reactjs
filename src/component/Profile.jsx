import React from 'react'

function Profile({data ,setData}) {


    const handelChange=(e, items)=>{
       
        
        setData( previous=>({
          ...previous,
          [items]: e.target.value
        }
        ))
    }

  return (
    <div>
        <label >Name : </label>
        <input type="text" value={data.name} onChange={(e)=>handelChange(e,"name")} >
        </input>
        <br />
         <label >Email : </label>
        <input type="text" value={data.email} onChange={(e)=>handelChange(e,"email")}>
        </input>
        <br />
         <label >AGE : </label>
        <input type="number" value={data.age}onChange={(e)=>handelChange(e,"age")} >
        </input>
    </div>
  )
}

export default Profile