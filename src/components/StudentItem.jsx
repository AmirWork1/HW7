import React from 'react'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

export default function StudentItem({item}) {
    const {delStudent} = useContext(AppContext)
  return (
     <div className='col-md-7 border mb-2 p-2 shadow-sm'> 

                       <button onClick={()=>{
                        delStudent(item.id)}} className='btn btn-danger float-end'>X</button>
                       
                        <h4> {item.name} - {item.score}</h4>
                    </div>
  )
}
