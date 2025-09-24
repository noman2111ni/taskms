import React from 'react'
import Header from '../components/Header'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/SideBar'

const Layout = () => {
    return (
        <>
            <div>
                <div className="flex h-screen">
                    <Sidebar />

                    <div className="flex-1 flex flex-col">
                        <Header />
                        <main className="p-6 flex-1 overflow-auto">
                            <Outlet /> {/* Dynamic route content */}
                        </main>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Layout