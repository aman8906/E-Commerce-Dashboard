import {
Search,
Bell,
ChevronDown,
LogOut,
User,
Settings,
Menu
} from "lucide-react"

import { Link, useLocation } from "react-router-dom"
import { useState, useRef, useEffect } from "react"

export default function Navbar({toggleSidebar}){

const location = useLocation()

const [notifOpen,setNotifOpen] = useState(false)
const [profileOpen,setProfileOpen] = useState(false)

const notifRef = useRef()
const profileRef = useRef()

const notifications = [
{ id:1, text:"New order received", time:"2 min ago" },
{ id:2, text:"New customer registered", time:"10 min ago" },
{ id:3, text:"Server backup completed", time:"1 hr ago" }
]

useEffect(()=>{

function handleClick(e){

if(notifRef.current && !notifRef.current.contains(e.target)){
setNotifOpen(false)
}

if(profileRef.current && !profileRef.current.contains(e.target)){
setProfileOpen(false)
}

}

document.addEventListener("mousedown",handleClick)
return ()=> document.removeEventListener("mousedown",handleClick)

},[])

const getPageTitle = () => {
switch(location.pathname){
case "/dashboard": return "Dashboard"
case "/products": return "Products"
case "/orders": return "Orders"
case "/customers": return "Customers"
case "/analytics": return "Analytics"
case "/pricing": return "Pricing"
case "/profile": return "Profile"
case "/setting": return "Settings"
default: return "Dashboard"
}
}

return(

<div className="bg-white border-b border-gray-200 px-4 md:px-6 h-16 flex items-center justify-between">

{/* LEFT */}

<div className="flex items-center gap-3">

<button
onClick={toggleSidebar}
className="md:hidden"
>
<Menu size={22}/>
</button>

<h2 className="text-lg font-semibold text-gray-700">
{getPageTitle()}
</h2>

</div>


{/* CENTER SEARCH */}

<div className="hidden md:flex flex-1 justify-center">

<div className="flex items-center bg-gray-100 px-3 py-2 rounded-lg w-[420px] focus-within:bg-white focus-within:shadow-sm transition">

<Search size={16} className="text-gray-500"/>

<input
type="text"
placeholder="Search..."
className="bg-transparent outline-none ml-2 text-sm w-full"
/>

</div>

</div>


{/* RIGHT */}

<div className="flex items-center gap-5">


{/* Notification */}

<div className="relative" ref={notifRef}>

<button
onClick={()=>setNotifOpen(!notifOpen)}
className="relative"
>

<Bell size={20} className="text-gray-600"/>

<span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] px-1.5 rounded-full">
3
</span>

</button>


{notifOpen && (

<div className="absolute right-0 mt-4 w-72 bg-white rounded-xl shadow-lg p-4 border border-gray-100">

<div className="flex justify-between items-center mb-3">

<h4 className="font-semibold text-sm text-gray-700">
Notifications
</h4>

<button className="text-xs text-blue-500">
Mark all read
</button>

</div>

<div className="space-y-2">

{notifications.map((item)=>(
<div
key={item.id}
className="p-3 rounded-lg hover:bg-gray-100 cursor-pointer transition"
>

<p className="text-sm text-gray-700">
{item.text}
</p>

<span className="text-xs text-gray-400">
{item.time}
</span>

</div>
))}

</div>

</div>

)}

</div>


{/* PROFILE */}

<div className="relative" ref={profileRef}>

<button
onClick={()=>setProfileOpen(!profileOpen)}
className="flex items-center gap-2"
>

<img
src="https://i.pravatar.cc/40"
className="w-8 h-8 rounded-full"
/>

<span className="hidden md:block text-sm text-gray-600">
Susan Duh
</span>

<ChevronDown size={16} className="text-gray-500"/>

</button>


{profileOpen && (

<div className="absolute right-0 mt-4 w-48 bg-white rounded-xl shadow-lg p-2 border border-gray-100">

<Link to="/profile">
<button className="flex items-center gap-2 w-full p-2 rounded-lg hover:bg-gray-100 text-sm">
<User size={16}/> Profile
</button>
</Link>

<Link to="/setting">
<button className="flex items-center gap-2 w-full p-2 rounded-lg hover:bg-gray-100 text-sm">
<Settings size={16}/> Settings
</button>
</Link>

<button className="flex items-center gap-2 w-full p-2 rounded-lg hover:bg-gray-100 text-sm text-red-500">
<LogOut size={16}/> Logout
</button>

</div>

)}

</div>

</div>

</div>

)

}