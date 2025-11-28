import React, { useState } from 'react'

const App = () => {
  const [title, settitle] = useState('')
  const [details, setdetails] = useState('')

  const [task, settask] = useState([])

  const submitHandler = (e)=>{
    e.preventDefault()
    const copytask = [...task]
    copytask.push({title, details})
    settask(copytask)

    settitle('')
  }

   
  return (
   <div className="min-h-screen bg-black text-white p-6 flex flex-col lg:flex-row gap-6">

      {/* Left Section */}
      <div className="lg:w-1/2 w-full">
        <h1 className="text-4xl font-bold mb-6">Add Notes</h1>

        <form onSubmit={submitHandler} className="space-y-4">

          <input
            type="text"
            name="heading"
            placeholder="Enter Notes Heading"
            className="w-full p-4 bg-black border border-white rounded-xl text-lg focus:outline-none"
            value={title}
            onChange={(e)=>{
              settitle(e.target.value)
            }}
          />

          <textarea
            name="details"
            placeholder="Write Details"
            className="w-full p-4 bg-black border border-white rounded-xl h-40 text-lg focus:outline-none"
            value={details}
            onChange={(e)=>{
              setdetails(e.target.value)
            }}
          ></textarea>

          <button
            type="submit"
            className="w-full bg-white text-black font-semibold py-3 rounded-xl text-lg hover:bg-gray-200"
          >
            Add Note
          </button>

        </form>
      </div>

      {/* Divider */}
      <div className="hidden lg:block w-px bg-white"></div>

      {/* Right Section */}
      <div className="lg:w-1/2 w-full">
        <h1 className="text-4xl font-bold mb-6">Recent Notes</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          {task.map(function(elem, index){
            return <div className="bg-white rounded-xl p-5 h-48 shadow-xl">
            <h1 className='text-black leading-tight text-[20px] font-bold '>Title : {elem.title}</h1>
            <p className='text-black'>Desc : {elem.details}</p>
          </div>
          })}

        </div>
      </div>
    </div>
  )
}

export default App