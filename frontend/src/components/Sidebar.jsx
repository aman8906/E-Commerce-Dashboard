import {
LayoutDashboard,
ShoppingCart,
Package,
BarChart3,
Users,
Globe,
Settings,
X
} from "lucide-react"

import { NavLink } from "react-router-dom"

export default function Sidebar({ open, setOpen }){

const menu = [

{ name:"Dashboard", icon:LayoutDashboard, path:"/" },
{ name:"Orders", icon:ShoppingCart, path:"/orders" },
{ name:"Products", icon:Package, path:"/products" },
{ name:"Analytics", icon:BarChart3, path:"/analytics" },
{ name:"Customers", icon:Users, path:"/customers" },

{ name:"Markets", icon:Globe, path:"/market" },
{ name:"Settings", icon:Settings, path:"/setting" }

]

return(

<>

{/* Overlay */}

{open && (
<div
className="fixed inset-0 bg-black/30 z-40 lg:hidden"
onClick={()=>setOpen(false)}
></div>
)}

{/* Sidebar */}

<div
className={`
fixed lg:static top-0 left-0
h-screen w-64 bg-white border-r border-gray-200
z-50 px-5 py-6
transform transition-transform duration-300 ease-in-out
${open ? "translate-x-0" : "-translate-x-full"}
lg:translate-x-0
`}
>

{/* Logo */}

<div className="flex items-center justify-between mb-8">

<div className="flex items-center gap-3">

<div className="bg-blue-500 text-white w-9 h-9 flex items-center justify-center rounded-lg font-bold text-sm shadow">
S
</div>

<div>
<h1 className="font-semibold text-gray-800 text-lg">
Ecommerce
</h1>
<p className="text-xs text-gray-400">
Admin Panel
</p>
</div>

</div>

<button
onClick={()=>setOpen(false)}
className="lg:hidden"
>
<X size={20}/>
</button>

</div>


{/* Menu */}

<nav className="space-y-1">

{menu.map((item,i)=>{

const Icon = item.icon

return(

<NavLink
key={i}
to={item.path}
onClick={()=>setOpen(false)}
className={({isActive}) =>
`group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition relative

${isActive
? "bg-blue-50 text-blue-600 shadow-sm"
: "text-gray-600 hover:bg-gray-100"}`
}
>

{/* Active Indicator */}

{({isActive}) => (
<>
<span
className={`
absolute left-0 top-0 h-full w-1 rounded-r
${isActive ? "bg-blue-500" : "bg-transparent"}
`}
></span>

<Icon
size={18}
className={`
${isActive ? "text-blue-600" : "text-gray-500 group-hover:text-gray-700"}
`}
/>

{item.name}
</>
)}

</NavLink>

)

})}

</nav>

</div>

</>

)

}