import DataTable from '../components/DataTable'
import { Button } from '../components/ui/button'
import React, { useEffect, useState } from 'react'

const Task = () => {
  const [tasks, setTasks] = useState([])

  const fetchTasks = async () => {
    try {
      let token = localStorage.getItem('token')
      const response = await fetch('http://localhost:5000/api/tasks', {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await response.json()
      setTasks(data) // save tasks in state
    } catch (error) {
      console.error('Error fetching tasks:', error)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  return (
    <>
      <div className='flex justify-between items-center mb-4'>
        <h1 className='text-2xl font-semibold'>All Tasks</h1>
        <Button>+ ADD TASK</Button>
      </div>
      <DataTable tasks={tasks} /> {/* pass tasks as props */}
    </>
  )
}

export default Task
