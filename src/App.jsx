import { useState } from 'react'
import Profile from './component/Profile'
import Intrest from './component/Intrest'
import Setting from './component/Setting'
import './App.css'

function App() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [data ,setData]=useState({
    name:'',
    age:'',
    email:'',
    intrest:[
      'coding',
      "music"
    ],
    setting:"dark"

  })
 const tabConfig=[{
   tab:'Profile',
   component:Profile
 },
  {
   tab:'Intrese',
   component:Intrest
 },
   {
   tab:'setting',
   component:Setting
 }
]

// console.log(data)
 
const ActiveComponent=tabConfig[activeIdx].component
  return (
    <div>
    <div className='conraier'>
      {tabConfig.map((t,idx)=><div key={idx} className='tab-headers' onClick={()=>setActiveIdx(idx)}>{t.tab}</div>        
      )}
      
    </div>
    <div className='active-component'>
      <ActiveComponent data={data} setData={setData}/>
    </div>
    <div>
     { activeIdx==tabConfig.length-1&&<button>Submit</button>}
    </div>
    </div>
  )
}

export default App
