import AddTodo from "./components/AddTodo"
import Todos from "./components/Todos"


function App() {



  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6">

          <AddTodo />

          <div className="my-6 h-[1px] bg-gray-200"></div>
          {/* Todo List */}
          <Todos />

        </div>
      </div>

    </>
  )
}

export default App
