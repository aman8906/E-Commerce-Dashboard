import {
LineChart,
Line,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer,
CartesianGrid,
Area,
AreaChart
} from "recharts"

import { salesData } from "../data/dashboardData"

export default function SalesChart(){

return(

<div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">

{/* Header */}

<div className="flex items-center justify-between mb-4">

<h2 className="font-semibold text-gray-700">
Sales Overview
</h2>

<select className="text-sm border rounded-md px-2 py-1 text-gray-500">
<option>All Days</option>
<option>Week</option>
<option>Month</option>
</select>

</div>

{/* Chart */}

<ResponsiveContainer width="100%" height={260}>

<AreaChart data={salesData}>

<CartesianGrid strokeDasharray="3 3" vertical={false} />

<XAxis
dataKey="month"
axisLine={false}
tickLine={false}
className="text-xs"
/>

<YAxis
axisLine={false}
tickLine={false}
className="text-xs"
/>

<Tooltip/>

<defs>

<linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
<stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
<stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
</linearGradient>

</defs>

<Area
type="monotone"
dataKey="sales"
stroke="#2563eb"
strokeWidth={3}
fill="url(#colorSales)"
dot={{ r:4 }}
/>

</AreaChart>

</ResponsiveContainer>

</div>

)
}