
import { lazy, Suspense } from "react";
import { Routes, Route, Link } from "react-router";
import { useLocation } from "react-router";
const Counter = lazy(() => {
  return import("./ReactFundamentals/Counter")
})
function App() {

  const location = useLocation();

  return (

    <Suspense fallback={<h2>Loading...</h2>}>
      {location.pathname === "/" ? (
        
      <nav>
        <Link to="/counter">Counter Application</Link>
      </nav>) : (
        
    <Routes>
      
        <Route path="/counter" element={<Counter />} />

    </Routes>)}



    </Suspense>




  )
}

export default App
