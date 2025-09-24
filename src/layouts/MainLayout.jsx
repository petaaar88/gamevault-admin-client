import Menu from '../components/Menu'
import { Outlet } from 'react-router-dom'

const MainLayout = () => {
  return (
    <>
    <Menu/>
    <div className="container mx-auto">
      <Outlet/>
    </div>
    </>
  )
}

export default MainLayout