
import { createContext, useState } from 'react'
import './App.css'
import Parent from './Component/Parent';
export const Namecontext=createContext();
export const AddressContext=createContext();
export const DataContext=createContext();
function App() {
  const[data,setdata]=useState(22);
  const[name,setname]=useState("ayushi soni");
  const[add,setadd]=useState("saharanpur");
 
  return (
    <>
     <Namecontext.Provider value={name}>
      <AddressContext.Provider value={add}>
        <DataContext.Provider value={data}>
          <Parent/>
        </DataContext.Provider>

      </AddressContext.Provider>

      
     </Namecontext.Provider>
    </>
  )
}

export default App
