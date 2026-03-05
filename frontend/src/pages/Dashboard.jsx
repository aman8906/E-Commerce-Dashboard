import { motion } from "framer-motion"
import { stats } from "../data/dashboardData"
import SalesChart from "../components/SalesChart"
import OrdersTable from "../components/OrdersTable"

export default function Dashboard(){

return(

<div className="p-4 md:p-6 bg-[#f5f7fb] min-h-screen">

{/* HEADER */}

<motion.div
initial={{opacity:0,y:-20}}
animate={{opacity:1,y:0}}
className="mb-6"
>

<h1 className="text-xl md:text-2xl font-semibold text-gray-700">
Dashboard
</h1>

<p className="text-sm text-gray-500">
Overview of your ecommerce performance
</p>

</motion.div>


{/* STATS */}

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">

{stats.map((item,i)=>{

const Icon = item.icon

return(

<motion.div
key={i}
initial={{opacity:0,y:20}}
animate={{opacity:1,y:0}}
transition={{delay:i*0.1}}
whileHover={{scale:1.03}}
className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex justify-between items-start"
>

<div>

<p className="text-gray-500 text-sm">
{item.title}
</p>

<h2 className="text-xl md:text-2xl font-bold mt-2 text-gray-800">
{item.value}
</h2>

<span className="bg-green-100 text-green-600 text-xs px-2 py-1 rounded-md mt-2 inline-block font-medium">
{item.growth}
</span>

</div>

<div className="bg-gray-100 p-3 rounded-lg">

<Icon size={20} className="text-gray-600"/>

</div>

</motion.div>

)

})}

</div>


{/* CHART + ORDERS */}

<div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

{/* SALES CHART */}

<motion.div
initial={{opacity:0,y:30}}
animate={{opacity:1,y:0}}
transition={{delay:0.3}}
className="bg-white p-5 md:p-6 rounded-xl shadow-sm border border-gray-200"
>

<h3 className="text-sm font-semibold text-gray-700 mb-4">
Sales Overview
</h3>

<SalesChart/>

</motion.div>


{/* RECENT ORDERS */}

<motion.div
initial={{opacity:0,y:30}}
animate={{opacity:1,y:0}}
transition={{delay:0.4}}
className="bg-white p-5 md:p-6 rounded-xl shadow-sm border border-gray-200"
>

<h3 className="text-sm font-semibold text-gray-700 mb-4">
Recent Orders
</h3>

<OrdersTable/>

</motion.div>

</div>

</div>

)
}