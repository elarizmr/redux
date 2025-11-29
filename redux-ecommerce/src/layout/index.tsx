import Header from './Header'
import { Outlet } from 'react-router'
import Footer from './Footer'

const Layout = () => {
  return (
    <div>
        <Header/>
        <main>
            <Outlet/>
        </main>
        <Footer/>
    </div>
  )
}

export default Layout