import { motion } from "framer-motion"
import {
DollarSign,
TrendingUp,
Users,
ShoppingCart
} from "lucide-react"

import {
ResponsiveContainer,
AreaChart,
Area,
BarChart,
Bar,
PieChart,
Pie,
Cell,
XAxis,
Tooltip
} from "recharts"

const revenueData = [
{ name:"Jan", value:4000 },
{ name:"Feb", value:5200 },
{ name:"Mar", value:6100 },
{ name:"Apr", value:7200 },
{ name:"May", value:6800 },
{ name:"Jun", value:8300 }
]

const salesData = [
{ name:"Mon", sales:240 },
{ name:"Tue", sales:320 },
{ name:"Wed", sales:280 },
{ name:"Thu", sales:390 },
{ name:"Fri", sales:480 },
{ name:"Sat", sales:520 },
{ name:"Sun", sales:410 }
]

const trafficData = [
{ name:"Google", value:45 },
{ name:"Social", value:25 },
{ name:"Direct", value:20 },
{ name:"Ads", value:10 }
]

const COLORS = ["#2563eb","#22c55e","#f59e0b","#ef4444"]

const products = [
{ name:"iPhone 15 Pro", sales:320, revenue:"$320k" },
{ name:"Macbook Air M3", sales:210, revenue:"$210k" },
{ name:"AirPods Pro", sales:180, revenue:"$95k" },
{ name:"Apple Watch", sales:150, revenue:"$70k" }
]

const activity = [
"New order placed by John",
"Payment received from Emma",
"New user registered",
"Product stock updated",
"Server backup completed"
]

export default function AnalyticsPage(){

return(

<div className="min-h-screen bg-[#f5f7fb] p-6">

{/* Header */}

<motion.div
initial={{opacity:0,y:-20}}
animate={{opacity:1,y:0}}
className="mb-8"
>

<h1 className="text-2xl font-bold text-gray-800">
Advanced Analytics
</h1>

<p className="text-sm text-gray-500">
Monitor business insights and performance
</p>

</motion.div>

{/* Stats Cards */}

<div className="grid md:grid-cols-4 gap-6 mb-8">

{[
{
title:"Revenue",
value:"$82,340",
icon:DollarSign,
color:"bg-blue-100 text-blue-600"
},
{
title:"Orders",
value:"1,240",
icon:ShoppingCart,
color:"bg-purple-100 text-purple-600"
},
{
title:"Customers",
value:"8,420",
icon:Users,
color:"bg-green-100 text-green-600"
},
{
title:"Growth",
value:"+23%",
icon:TrendingUp,
color:"bg-orange-100 text-orange-600"
}
].map((card,i)=>{

const Icon = card.icon

return(

<motion.div
key={i}
whileHover={{scale:1.04}}
className="bg-white p-6 rounded-xl shadow-sm"
>

<div className="flex justify-between items-center">

<div>

<p className="text-gray-500 text-sm">
{card.title}
</p>

<h2 className="text-xl font-bold">
{card.value}
</h2>

</div>

<div className={`p-3 rounded-lg ${card.color}`}>
<Icon/>
</div>

</div>

</motion.div>

)

})}

</div>


{/* Charts Section */}

<div className="grid lg:grid-cols-3 gap-6 mb-8">

{/* Revenue Area Chart */}

<motion.div
initial={{opacity:0,y:20}}
animate={{opacity:1,y:0}}
className="bg-white p-6 rounded-xl shadow-sm col-span-2"
>

<h2 className="font-semibold mb-4">
Revenue Overview
</h2>

<ResponsiveContainer width="100%" height={260}>

<AreaChart data={revenueData}>

<XAxis dataKey="name"/>

<Tooltip/>

<Area
type="monotone"
dataKey="value"
stroke="#2563eb"
fill="#93c5fd"
/>

</AreaChart>

</ResponsiveContainer>

</motion.div>


{/* Traffic Sources */}

<motion.div
initial={{opacity:0,y:20}}
animate={{opacity:1,y:0}}
className="bg-white p-6 rounded-xl shadow-sm"
>

<h2 className="font-semibold mb-4">
Traffic Sources
</h2>

<ResponsiveContainer width="100%" height={260}>

<PieChart>

<Pie
data={trafficData}
dataKey="value"
outerRadius={90}
>

{trafficData.map((entry,i)=>(
<Cell key={i} fill={COLORS[i]}/>
))}

</Pie>

<Tooltip/>

</PieChart>

</ResponsiveContainer>

</motion.div>

</div>


{/* Sales Chart + Products */}

<div className="grid lg:grid-cols-2 gap-6 mb-8">

{/* Sales Chart */}

<motion.div
initial={{opacity:0,y:20}}
animate={{opacity:1,y:0}}
className="bg-white p-6 rounded-xl shadow-sm"
>

<h2 className="font-semibold mb-4">
Weekly Sales
</h2>

<ResponsiveContainer width="100%" height={260}>

<BarChart data={salesData}>

<XAxis dataKey="name"/>

<Tooltip/>

<Bar
dataKey="sales"
fill="#6366f1"
radius={[6,6,0,0]}
/>

</BarChart>

</ResponsiveContainer>

</motion.div>


{/* Top Products */}

<motion.div
initial={{opacity:0,y:20}}
animate={{opacity:1,y:0}}
className="bg-white p-6 rounded-xl shadow-sm"
>

<h2 className="font-semibold mb-4">
Top Products
</h2>

<div className="space-y-3">

{products.map((p,i)=>(

<div
key={i}
className="flex justify-between items-center p-3 rounded-lg hover:bg-gray-100"
>

<div>

<p className="text-sm font-medium">
{p.name}
</p>

<span className="text-xs text-gray-400">
{p.sales} sales
</span>

</div>

<span className="text-sm font-semibold">
{p.revenue}
</span>

</div>

))}

</div>

</motion.div>

</div>


{/* Activity Feed */}

<motion.div
initial={{opacity:0,y:20}}
animate={{opacity:1,y:0}}
className="bg-white p-6 rounded-xl shadow-sm"
>

<h2 className="font-semibold mb-4">
Recent Activity
</h2>

<div className="space-y-3">

{activity.map((item,i)=>(

<div
key={i}
className="text-sm p-3 rounded-lg hover:bg-gray-100"
>
{item}
</div>

))}

</div>

</motion.div>

</div>

)
}