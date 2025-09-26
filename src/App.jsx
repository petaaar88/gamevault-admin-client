import './App.css'
import { createBrowserRouter,createRoutesFromElements, Navigate, Route, RouterProvider } from 'react-router-dom'
import GamesPage from './pages/GamesPage';
import MainLayout from './layouts/MainLayout';
import AddGamePage from './pages/AddGamePage';
import LoginPage from './pages/LoginPage';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from "./components/ProtectedRoute";
import GameDetailsPage from './pages/GameDetailsPage';

function App() {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path='/login' element={<LoginPage/>}/>
        <Route element={<ProtectedRoute><MainLayout/></ProtectedRoute>}>
          <Route path='/' element={<GamesPage/>}/>
          <Route path='/add-game' element={<AddGamePage/>}/>
          <Route path='/game-details/:id' element={<GameDetailsPage/>}/>
        </Route>
        <Route path='*' element={<Navigate to={"/"}/>}/>
      </Route>
    )
  );

  return (
    <AuthProvider>
        <RouterProvider router={router}/>
    </AuthProvider>
  )
}

export default App
