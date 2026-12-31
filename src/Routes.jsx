
import { lazy, Suspense } from "react";
import { Routes, Route, Link, UNSAFE_LocationContext } from "react-router";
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

const ShowMore = lazy(()=>{
  return import("./ReactFundamentals/ShowMore/ShowMore")
})
const Tabs = lazy(()=>{
  return import("./ReactFundamentals/Tabs/Tabs")
})

const Accordion = lazy(()=>{
  return import("./ReactFundamentals/Accordion/Accordion")
})
const Modal = lazy(()=>{
  return import("./ReactFundamentals/Modal/Modal")
})

const Rating = lazy(()=>{
  return import("./ReactFundamentals/Rating/Rating")
})

const Progress = lazy(()=>{
  return import("./ReactFundamentals/Progress/Progress")
})

const ShoppingCart = lazy(()=>{
  return import("./ReactFundamentals/ShoppingCart/ShoppingCart");
})
const MultistepForm = lazy(()=>{
  return import("./ReactIntermediate/MultiStepForm/Form")
})

const Comment = lazy(()=>{
  return import("./ReactIntermediate/CommentReply/Comment")
})

const FileExplorer  = lazy(()=>{
  return import("./ReactIntermediate/FileExplorer/FileExplorer")
})

const Pagination = lazy(()=>{
  return import("./ReactIntermediate/Pagination/Pagination")
})
const DropDown = lazy(()=>{
  return import("./ReactIntermediate/Dropdown/Parent")
})
function Router() {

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
          <Link to="showmoreless">Show More and Less</Link>
          <Link to="/tab">Tabs</Link>
          <Link to="/accordion">Accordion</Link>
          <Link to="/modal">Modal</Link>
          <Link to="/rating">Rating</Link>
          <Link to="/progress">Progress</Link>
          <Link to="/shopping">Shopping Cart with add, remove and quantity updates</Link>
          <Link to="/form">Multi Step Form</Link>
          <Link to="/comment">Comment & Replies</Link>
          <Link to="file">File Explorer</Link>
          <Link to ="/pagination">Pagination</Link>
          <Link to="/dropdown">DropDown</Link>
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
            <Route path="/showmoreless" element={<ShowMore/>}/>
            <Route path="/tab" element={<Tabs/>}/>
            <Route path="/accordion" element={<Accordion/>}/>
            <Route path="/modal" element={<Modal/>}/>
            <Route path="/rating" element={<Rating/>}/>
            <Route path="/progress" element={<Progress/>}/>
            <Route path="/shopping" element={<ShoppingCart/>}/>
            <Route path="/form" element={<MultistepForm/>}/>
            <Route path="/comment" element={<Comment/>}/>
            <Route path="/file" element={<FileExplorer/>}/>
            <Route path="/pagination" element={<Pagination/>}/>
            <Route path="dropdown" element={<DropDown/>}/>

          </Routes>
        </>
      )}



    </Suspense>




  )
}

export default Router
