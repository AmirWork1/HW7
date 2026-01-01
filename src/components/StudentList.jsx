import React from 'react'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import StudentItem from './StudentItem'

export default function StudentList() {
    const { studentAr } = useContext(AppContext)
  return (
    <div className='mt-4'>
        <h2>List of students you added:</h2>
        <div className="row">

            {studentAr.map(item => {
                return (
                    <StudentItem   key={item.id} item={item}  />  

                
                )
            }   )}  
        </div>
        





    </div>
  )
}
