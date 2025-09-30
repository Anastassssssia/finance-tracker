import React, {useContext} from 'react'
import { UserContext } from '../../contex/UserContext';
import Navbar from './Navbar';
import SideMenu from './SideMenu';

const DashboardLayout = ({children, activeMenu}) => {
    const {user} = useContext(UserContext);
  return (
    <div className="dashboard-layout">
        <Navbar activeMenu={activeMenu}/>

        {user && (
            <div className="main">
                <div className="sidebar">
                    <SideMenu activeMenu={activeMenu}/>
                </div>

                <div className="container">{children}</div>
            </div>
        )}
    </div>
  )
}

export default DashboardLayout