import { motion } from "framer-motion"
import { Eye, Edit, Trash2 } from "lucide-react"

import {
ResponsiveContainer,
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
LineChart,
Line,
CartesianGrid,
Cell
} from "recharts"

const COLORS = [
"#6366f1", // indigo
"#10b981", // emerald
"#f59e0b", // amber
"#ef4444", // red
"#06b6d4"  // cyan
]

export default function Products(){

const categoryData = [
{ name:"Electronics", sales:80 },
{ name:"Fashion", sales:65 },
{ name:"Home", sales:55 },
{ name:"Monetary", sales:40 },
{ name:"Others", sales:30 }
]

const salesData = [
{ day:"Mon", sales:20 },
{ day:"Tue", sales:35 },
{ day:"Wed", sales:25 },
{ day:"Thu", sales:40 },
{ day:"Fri", sales:30 },
{ day:"Sat", sales:50 },
{ day:"Sun", sales:45 }
]

const products = [
{
id:1,
name:"Gaming Laptop",
price:250,
units:120,
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400"
},
{
id:2,
name:"Smart Camera",
price:49,
units:70,
image:"https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=400"
},
{
id:3,
name:"Smart Watch",
price:28,
units:37,
image:"https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?w=400"
},
{
id:4,
name:"T-Shirt",
price:60,
units:14,
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
},
{
id:5,
name:"Backpack",
price:20,
units:13,
image:"https://images.unsplash.com/photo-1509762774605-f07235a08f1f?w=400"
},
{
id:6,
name:"Blue Shirt",
price:25,
units:10,
image:"https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400"
}
]

return(

<div className="p-6 bg-[#f5f7fb] min-h-screen">

{/* HEADER */}

<div className="flex justify-between items-center mb-6">

<h1 className="text-xl font-semibold text-gray-700">
Product Performance
</h1>

<select className="bg-white border rounded-lg px-3 py-1 text-sm">
<option>Last Month</option>
<option>Last Week</option>
<option>Last Year</option>
</select>

</div>

<div className="grid lg:grid-cols-3 gap-6">

{/* LEFT SECTION */}

<div className="lg:col-span-2 space-y-6">

{/* CATEGORY CHART */}

<div className="bg-white p-5 rounded-xl shadow-sm">

<h3 className="text-sm font-semibold mb-4 text-gray-700">
Top Categories by Sales
</h3>

<ResponsiveContainer width="100%" height={250}>

<BarChart
data={categoryData}
margin={{ top:10,right:20,left:-10,bottom:0 }}
>

<CartesianGrid
strokeDasharray="3 3"
vertical={false}
stroke="#e5e7eb"
/>

<XAxis
dataKey="name"
tick={{fontSize:12}}
stroke="#9ca3af"
/>

<YAxis
tick={{fontSize:12}}
stroke="#9ca3af"
/>

<Tooltip
cursor={{fill:"#f3f4f6"}}
contentStyle={{
borderRadius:"10px",
border:"none",
boxShadow:"0 4px 14px rgba(0,0,0,0.1)"
}}
/>

<Bar
dataKey="sales"
radius={[8,8,0,0]}
animationDuration={900}
>

{categoryData.map((entry,index)=>(
<Cell
key={`cell-${index}`}
fill={COLORS[index % COLORS.length]}
/>
))}

</Bar>

</BarChart>

</ResponsiveContainer>
</div>



{/* SALES TREND */}

<div className="bg-white p-5 rounded-xl shadow-sm">

<h3 className="text-sm font-semibold mb-4 text-gray-700">
7 Day Sales Trend
</h3>

<ResponsiveContainer width="100%" height={200}>

<LineChart data={salesData}>

<XAxis dataKey="day" stroke="#9ca3af"/>
<YAxis stroke="#9ca3af"/>

<Tooltip/>

<Line
type="monotone"
dataKey="sales"
stroke="#2563eb"
strokeWidth={3}
/>

</LineChart>

</ResponsiveContainer>

</div>


{/* PRODUCT GRID */}

<div className="grid md:grid-cols-2 gap-4">

{products.map((item)=>(

<motion.div
key={item.id}
whileHover={{scale:1.03}}
className="bg-white p-4 rounded-xl shadow-sm"
>

<div className="flex gap-3">

<img
src={item.image}
alt={item.name}
className="w-14 h-14 rounded-lg object-cover"
onError={(e)=>{e.target.src="https://via.placeholder.com/100"}}
/>

<div>

<h3 className="text-sm font-semibold">
{item.name}
</h3>

<p className="text-gray-500 text-sm">
${item.price}
</p>

</div>

</div>

<div className="mt-3 flex justify-between text-xs text-gray-500">

<span>{item.units} units sold</span>

<span>7 days</span>

</div>


{/* MINI GRAPH */}

<div className="mt-2 h-8">

<ResponsiveContainer width="100%" height="100%">

<LineChart data={salesData}>

<Line
type="monotone"
dataKey="sales"
stroke="#60a5fa"
strokeWidth={2}
/>

</LineChart>

</ResponsiveContainer>

</div>


{/* ACTIONS */}

<div className="flex justify-end gap-2 mt-3">

<button className="p-2 bg-blue-50 rounded text-blue-600">
<Eye size={16}/>
</button>

<button className="p-2 bg-green-50 rounded text-green-600">
<Edit size={16}/>
</button>

<button className="p-2 bg-red-50 rounded text-red-600">
<Trash2 size={16}/>
</button>

</div>

</motion.div>

))}

</div>

</div>


{/* RIGHT PANEL */}

<div className="space-y-6">

<div className="bg-white p-5 rounded-xl shadow-sm">

<h3 className="text-sm font-semibold text-gray-700 mb-3">
Low Stock Alerts
</h3>

<p className="text-3xl font-bold text-gray-800">
20
</p>

<p className="text-xs text-gray-500 mb-3">
Total Units
</p>

<button className="bg-gray-100 px-3 py-1 rounded text-sm">
Status
</button>

<button className="bg-blue-500 text-white px-3 py-1 rounded text-sm ml-2">
Action
</button>

</div>


<div className="bg-white p-5 rounded-xl shadow-sm">

<h3 className="text-sm font-semibold text-gray-700 mb-3">
Out of Stock Items
</h3>

<p className="text-3xl font-bold">
16
</p>

<button className="bg-gray-100 px-3 py-1 rounded text-sm mt-2">
View Items
</button>

</div>


<div className="bg-white p-5 rounded-xl shadow-sm">

<h3 className="text-sm font-semibold text-gray-700 mb-3">
Incoming Stock
</h3>

<p className="text-3xl font-bold">
204
</p>

<button className="bg-green-500 text-white px-3 py-1 rounded text-sm mt-2">
Incoming
</button>

</div>

</div>

</div>

</div>

)

}