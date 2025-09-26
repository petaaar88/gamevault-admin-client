import './App.css'
import { createBrowserRouter,createRoutesFromElements, Navigate, Route, RouterProvider } from 'react-router-dom'
import GamesPage from './pages/GamesPage';
import MainLayout from './layouts/MainLayout';
import { GameProvider } from './context/GameContext';
import ImagesPage from './pages/ImagesPage';
import AddGamePage from './pages/AddGamePage';
import LoginPage from './pages/LoginPage';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path='/login' element={<LoginPage/>}/>
        <Route element={<ProtectedRoute><MainLayout/></ProtectedRoute>}>
          <Route path='/' element={<GamesPage/>}/>
          <Route path='/add-game' element={<AddGamePage/>}/>
          <Route path='/add-images/:id' element={<ImagesPage/>}/>
        </Route>
        <Route path='*' element={<Navigate to={"/"}/>}/>
      </Route>
    )
  );

  return (
    <AuthProvider>
      <GameProvider>
        <RouterProvider router={router}/>
      </GameProvider>
    </AuthProvider>
  )
}

export default App
