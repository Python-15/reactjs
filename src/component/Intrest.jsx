import React from 'react'

function Intrest({data,setData}) {
   const {intrest}=data;
   const handelChange=(e)=>{
      setData( previous=>({
          ...previous,
          intrest: e.target.checked?[...previous.intrest, e.target.name]: previous.intrest.filter((i)=>i!==
        e.target.name)
        }
        ))
   }

   console.log(intrest)
  
  return (
    <div> 

        <label>
            <input type="checkbox" name="coding" 
            checked={intrest.includes("coding")} onChange={handelChange} />
            Coding
        </label>
        <br></br>
        <label>
            <input type="checkbox" name="music"  checked={intrest.includes("music")}  onChange={handelChange} />  
            Music
        </label>
        <br/>
        <label>
            <input type="checkbox" name="javaScript"  checked={intrest.includes("javaScript")}  onChange={handelChange}  />  
            javaScript
        </label>
    
    </div>
  )
}

export default Intrest