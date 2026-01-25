import React from 'react'

function Setting({data ,setData}) {
    const {setting}=data
    
     const handelChange=(e)=>
       {
    setData(prev => ({
      ...prev,
      setting: e.target.name
    }));
  };
  return (
    <div>
        
        
        
        <label htmlFor="" >

            <input type="radio" name='dark' checked={setting=='dark'}  onChange={handelChange}/>
          Dark
        </label>
        <div>
            <label htmlFor="" >

            <input type="radio" name='light'  checked={setting=='light'}  onChange={handelChange}/>
          Light
        </label>
        </div>
        
        
    </div>
  )
}

export default Setting