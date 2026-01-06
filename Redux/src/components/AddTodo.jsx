import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todo/todoSlice'

function AddTodo() {


    const [input, setInput] = useState('')
    const dispatch = useDispatch()

    const addTodoHandler = (e) => {
        e.preventDefault()
        dispatch(addTodo(input))
        setInput('')
    }

    return (
        <>

            <div className=" flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-200">
                <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-xl">

                    <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
                        My Todo App
                    </h2>

                    <form onSubmit={addTodoHandler} className="flex gap-3">
                        <input
                            type="text"
                            placeholder="Enter a todo..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <button
                            type="submit"
                            className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
                        >
                            Add
                        </button>
                    </form>

                </div>
            </div>


        </>
    )
}

export default AddTodo