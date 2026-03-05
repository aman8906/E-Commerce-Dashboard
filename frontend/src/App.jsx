import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useState } from "react"
import Sidebar from "./components/Sidebar"
import Navbar from "./components/Navbar"
import Dashboard from "./pages/Dashboard"
import Settings from "./pages/Settings"
import Profile from "./pages/Profile"
import MarketPage from "./pages/Market"

import CustomersPage from "./pages/Customer"
import AnalyticsPage from "./pages/Analytics"
import Products from "./pages/Products"
import Orders from "./pages/Orders"

export default function App(){

const [sidebarOpen,setSidebarOpen] = useState(false)

return(

<BrowserRouter>

<div className="flex bg-[#f5f7fb] min-h-screen">

{/* Sidebar */}
<Sidebar open={sidebarOpen} setOpen={setSidebarOpen}/>

<div className="flex-1 flex flex-col">

{/* Navbar */}
<Navbar toggleSidebar={()=>setSidebarOpen(!sidebarOpen)}/>

<div className="p-6">

<Routes>
<Route path="/" element={<Dashboard/>}/>
<Route path="/analytics" element={<AnalyticsPage />}/>
<Route path="/customers" element={<CustomersPage />}/>
<Route path="/market" element={<MarketPage />}/>
<Route path="/orders" element={<Orders />}/>
<Route path="/products" element={<Products />}/>

<Route path="/profile" element={<Profile />}/>
<Route path="/setting" element={<Settings />}/>
</Routes>

</div>

</div>

</div>

</BrowserRouter>

)
}