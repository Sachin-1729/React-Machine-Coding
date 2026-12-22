
import { lazy, Suspense } from "react";
import { Routes, Route, Link } from "react-router";
import { useLocation, useNavigate } from "react-router";
const Counter = lazy(() => {
  return import("./ReactFundamentals/Counter")
})
const Todo = lazy(() => {
  return import("./ReactFundamentals/TodoList/Todolist")
})

const TicTacToe = lazy(()=>{
  return import("./ReactFundamentals/TicTacToe/TicTacToe")
})

const User = lazy(()=>{
  return import("./ReactFundamentals/UserManagement/UserSearch")
})
function App() {

  const location = useLocation();
  const navigate = useNavigate();

  return (

    <Suspense fallback={<h2>Loading...</h2>}>
      {location.pathname === "/" ? (

        <nav style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          justifyContent: "center"
        }}>
          <Link to="/counter">Counter Application</Link>
          <Link to="/todo">To Do List Application</Link>
          <Link to="/tic-tac-toe">Tic Tac Toe</Link>
          <Link to="/users">Users Search</Link>
        </nav>) : (
        <>
          <button onClick={() => navigate("/")}>
            Back
          </button>
          <Routes>

            <Route path="/counter" element={<Counter />} />
            <Route path="/todo" element={<Todo />} />
            <Route path="/tic-tac-toe" element={<TicTacToe/>} />
            <Route path="/users" element={<User/>}/>

          </Routes>
        </>
      )}



    </Suspense>




  )
}

export default App
