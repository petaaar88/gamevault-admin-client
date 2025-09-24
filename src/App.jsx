import './App.css'
import { createBrowserRouter,createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'

function App() {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path='/' element={<p>Igre</p>}/>
        <Route path='/add-image/:id' element={<p>Slike</p>}/>
        <Route path='/add-game' element={<p>Dodaj igru</p>}/>
      </Route>
    )
  );

  return (
   <RouterProvider router={router}/>
  )
}

export default App
