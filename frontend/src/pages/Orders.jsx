import { motion } from "framer-motion"
import { useState } from "react"
import {
Search,
Filter,
Eye,
Edit,
Trash2,
Package,
Truck,
CheckCircle,
Clock
} from "lucide-react"

import {
ResponsiveContainer,
LineChart,
Line,
XAxis,
YAxis,
Tooltip
} from "recharts"

export default function Orders(){

const [filterActive,setFilterActive] = useState(false)

const stats = [
{
title:"Total Orders",
value:"1,284",
icon:Package,
color:"bg-blue-100 text-blue-600"
},
{
title:"Pending",
value:"84",
icon:Clock,
color:"bg-yellow-100 text-yellow-600"
},
{
title:"Shipped",
value:"642",
icon:Truck,
color:"bg-purple-100 text-purple-600"
},
{
title:"Delivered",
value:"558",
icon:CheckCircle,
color:"bg-green-100 text-green-600"
}
]

const chartData = [
{day:"Mon",orders:40},
{day:"Tue",orders:65},
{day:"Wed",orders:55},
{day:"Thu",orders:80},
{day:"Fri",orders:60},
{day:"Sat",orders:95},
{day:"Sun",orders:75}
]

const orders = [
{
id:"ORD-10231",
customer:"John Doe",
avatar:"https://randomuser.me/api/portraits/men/32.jpg",
product:"Gaming Laptop",
amount:"$1200",
date:"12 Mar 2026",
status:"Delivered"
},
{
id:"ORD-10232",
customer:"Sarah Smith",
avatar:"https://randomuser.me/api/portraits/women/44.jpg",
product:"Smart Watch",
amount:"$280",
date:"11 Mar 2026",
status:"Pending"
},
{
id:"ORD-10233",
customer:"Michael Lee",
avatar:"https://randomuser.me/api/portraits/men/12.jpg",
product:"Camera",
amount:"$640",
date:"10 Mar 2026",
status:"Shipped"
},
{
id:"ORD-10234",
customer:"Emily Brown",
avatar:"https://randomuser.me/api/portraits/women/68.jpg",
product:"Backpack",
amount:"$75",
date:"9 Mar 2026",
status:"Delivered"
}
]

const statusColor = (status)=>{
if(status==="Delivered") return "bg-green-100 text-green-600"
if(status==="Pending") return "bg-yellow-100 text-yellow-600"
if(status==="Shipped") return "bg-blue-100 text-blue-600"
}

return(

<div className="p-3 sm:p-4 md:p-6 bg-[#f5f7fb] min-h-screen w-full">

{/* HEADER */}

<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

<div>

<h1 className="text-lg md:text-xl font-semibold text-gray-700">
Orders Dashboard
</h1>

<p className="text-xs text-gray-500">
Manage and track all ecommerce orders
</p>

</div>

<div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">

<div className="flex items-center bg-white px-3 py-2 rounded-lg shadow-sm border border-gray-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-200 transition w-full sm:w-auto">

<Search size={16} className="text-gray-400"/>

<input
type="text"
placeholder="Search orders..."
className="ml-2 outline-none text-sm w-full"
/>

</div>

<button
onClick={()=>setFilterActive(!filterActive)}
className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg shadow-sm text-sm transition ${
filterActive
? "bg-blue-600 text-white"
: "bg-white hover:bg-gray-100 text-gray-700"
}`}
>

<Filter size={16}/>
Filter

</button>

</div>

</div>


{/* STATS */}

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

{stats.map((item,i)=>{

const Icon = item.icon

return(

<motion.div
key={i}
whileHover={{scale:1.04}}
className="bg-white p-4 md:p-5 rounded-xl shadow-sm flex justify-between items-center"
>

<div>

<p className="text-xs md:text-sm text-gray-500">
{item.title}
</p>

<h2 className="text-lg md:text-xl font-bold">
{item.value}
</h2>

</div>

<div className={`p-2 md:p-3 rounded-lg ${item.color}`}>
<Icon size={18}/>
</div>

</motion.div>

)

})}

</div>


{/* CHART */}

<div className="bg-white p-4 md:p-5 rounded-xl shadow-sm mb-6">

<h3 className="text-sm font-semibold text-gray-700 mb-4">
Weekly Orders
</h3>

<div className="w-full overflow-x-auto">

<div className="min-w-[480px] sm:min-w-full">

<ResponsiveContainer width="100%" height={220}>

<LineChart data={chartData}>

<XAxis dataKey="day"/>

<YAxis/>

<Tooltip/>

<Line
type="monotone"
dataKey="orders"
stroke="#3b82f6"
strokeWidth={3}
/>

</LineChart>

</ResponsiveContainer>

</div>

</div>

</div>


{/* ORDERS TABLE */}

<div className="bg-white rounded-xl shadow-sm overflow-x-auto">

<table className="w-full text-sm min-w-[720px]">

<thead className="bg-gray-50 text-gray-500">

<tr>

<th className="p-4 text-left">Order</th>
<th className="p-4 text-left">Customer</th>
<th className="p-4 text-left">Product</th>
<th className="p-4 text-left">Amount</th>
<th className="p-4 text-left">Date</th>
<th className="p-4 text-left">Status</th>
<th className="p-4 text-left">Actions</th>

</tr>

</thead>

<tbody>

{orders.map((order)=>(

<tr key={order.id} className="border-t hover:bg-gray-50">

<td className="p-4 font-medium">
{order.id}
</td>

<td className="p-4 flex items-center gap-2">

<img
src={order.avatar}
className="w-8 h-8 rounded-full"
/>

{order.customer}

</td>

<td className="p-4">
{order.product}
</td>

<td className="p-4 font-semibold">
{order.amount}
</td>

<td className="p-4 text-gray-500">
{order.date}
</td>

<td className="p-4">

<span className={`px-2 py-1 text-xs rounded-md ${statusColor(order.status)}`}>
{order.status}
</span>

</td>

<td className="p-4">

<div className="flex gap-2">

<button className="p-2 bg-blue-50 text-blue-600 rounded">
<Eye size={16}/>
</button>

<button className="p-2 bg-green-50 text-green-600 rounded">
<Edit size={16}/>
</button>

<button className="p-2 bg-red-50 text-red-600 rounded">
<Trash2 size={16}/>
</button>

</div>

</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

)
}