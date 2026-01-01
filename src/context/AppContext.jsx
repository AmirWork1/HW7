import React , { createContext, useLayoutEffect, useState }from 'react'   
import {sortBy} from "lodash"


export const AppContext = createContext({
    
    studentAr:[{name:"", score:"", id:""}],
    addNewStudent: (_newItem) => {},
    resetStudents: () => {},
    delStudent: (_id) => {}
 });


export default function AppContextProvider({children}) {
  const [studentAr, setStudentAr] = useState([
    {name:"jon",score:85,id:1},
    {name:"doe",score:92,id:2},
    
  ])
    
  useLayoutEffect(()=>{
        checkLocal();
    },[])

    const checkLocal = () => {
        if(localStorage.getItem("students")){
            const json_ar = JSON.parse(localStorage.getItem("students"));
            // setStudentAr(json_ar)
            setStudentAr(json_ar)
        }
    }
    const addNewStudent = (_newItem) => {
        let sot_ar = [_newItem, ...studentAr]
        sot_ar = sortBy(sot_ar,["score"])
    
    //   setStudentAr(sot_ar)
   
      setLocal(sot_ar)
    }

    const resetStudents = () => {
      if(window.confirm("Reset all students?")){
        // setStudentAr([])
        setLocal([])
      }
    }

    const delStudent = (_id) => {
      if(window.confirm("Del student?")){
      const filter_ar = studentAr.filter(item => item.id != _id);
    //   setStudentAr(filter_ar)
      setLocal(filter_ar)
      }
    }
    const setLocal = (_json) => {
    localStorage.setItem("students", JSON.stringify(_json))
    setStudentAr(_json)
}

const globalVal = {
    studentAr,addNewStudent,resetStudents,delStudent
}
  
  return (
    <AppContext.Provider value={globalVal}>
      {children}
    </AppContext.Provider>
  )
}
