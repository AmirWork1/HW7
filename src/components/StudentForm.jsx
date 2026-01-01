import React, { useContext, useRef } from 'react'
import{ AppContext} from '../context/AppContext'

export default function StudentForm() {
    const { addNewStudent, resetStudents } = useContext(AppContext)
    const nameRef = useRef()
    const scoreRef = useRef()

    const onSub = (e) => {
        e.preventDefault()
        const newStudent = {
            name: nameRef.current.value,
            score:Number( scoreRef.current.value),
            id: Date.now()
        }
        addNewStudent(newStudent)   
        console.log(newStudent)
    }   
  return (
    <div>
        <h2> Add new student</h2>
        <form onSubmit={onSub}  className='col-md-6'>
            <label>Name :</label>
            <input ref={nameRef} type="text" className='form-control' />
            <label>Score :</label>
            <input ref={scoreRef} type="number" className='form-control' />
            <div className='mt-3'>
              <button className='btn btn-info'>Add Student</button>
              <button onClick={resetStudents} type='button' className='btn btn-danger ms-2'>Reset</button>
            </div>

        </form>




    </div>
  )
}
