import React, { useState } from "react";
import { motion } from "framer-motion";

import {
Users,
UserPlus,
Search,
Mail,
Phone,
MapPin,
Eye,
Edit,
Trash2
} from "lucide-react";

export default function CustomersPage(){

const [search,setSearch] = useState("")

const customers = [

{
name:"John Carter",
email:"john@example.com",
phone:"+1 234 567 890",
location:"New York",
status:"Active",
avatar:"https://i.pravatar.cc/40?img=1"
},

{
name:"Emma Watson",
email:"emma@example.com",
phone:"+1 111 222 333",
location:"London",
status:"Active",
avatar:"https://i.pravatar.cc/40?img=2"
},

{
name:"Michael Lee",
email:"michael@example.com",
phone:"+1 444 555 666",
location:"Singapore",
status:"Pending",
avatar:"https://i.pravatar.cc/40?img=3"
},

{
name:"Sophia Brown",
email:"sophia@example.com",
phone:"+1 888 777 666",
location:"Toronto",
status:"Active",
avatar:"https://i.pravatar.cc/40?img=4"
}

]

const filtered = customers.filter((c)=>
c.name.toLowerCase().includes(search.toLowerCase())
)

return(

<div className="min-h-screen bg-[#f5f7fb] p-4 md:p-6">

{/* HEADER */}

<div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">

<div>

<h1 className="text-xl font-semibold text-gray-700">
Customers
</h1>

<p className="text-sm text-gray-500">
Manage your customer relationships
</p>

</div>

<button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">

<UserPlus size={16}/>
Add Customer

</button>

</div>

{/* STATS */}

<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">

<div className="bg-white p-5 rounded-xl shadow-sm flex items-center gap-4">

<div className="bg-blue-100 p-3 rounded-lg">
<Users className="text-blue-600"/>
</div>

<div>
<p className="text-sm text-gray-500">Total Customers</p>
<h2 className="text-xl font-bold">2,450</h2>
</div>

</div>

<div className="bg-white p-5 rounded-xl shadow-sm flex items-center gap-4">

<div className="bg-green-100 p-3 rounded-lg">
<UserPlus className="text-green-600"/>
</div>

<div>
<p className="text-sm text-gray-500">New Customers</p>
<h2 className="text-xl font-bold">120</h2>
</div>

</div>

<div className="bg-white p-5 rounded-xl shadow-sm flex items-center gap-4">

<div className="bg-purple-100 p-3 rounded-lg">
<Mail className="text-purple-600"/>
</div>

<div>
<p className="text-sm text-gray-500">Subscribers</p>
<h2 className="text-xl font-bold">1,980</h2>
</div>

</div>

</div>

{/* SEARCH */}

<div className="bg-white p-3 rounded-xl shadow-sm mb-6 flex items-center gap-3">

<Search size={18} className="text-gray-400"/>

<input
type="text"
placeholder="Search customers..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
className="outline-none w-full text-sm"
/>

</div>


{/* DESKTOP TABLE */}

<div className="hidden md:block bg-white rounded-xl shadow-sm overflow-hidden">

<table className="w-full text-sm">

<thead className="bg-gray-50 text-gray-500 text-left">

<tr>

<th className="p-4">Customer</th>
<th>Email</th>
<th>Phone</th>
<th>Location</th>
<th>Status</th>
<th>Actions</th>

</tr>

</thead>

<tbody>

{filtered.map((customer,i)=>(

<tr
key={i}
className="border-t hover:bg-gray-50"
>

<td className="p-4">

<div className="flex items-center gap-3">

<img
src={customer.avatar}
className="w-9 h-9 rounded-full"
/>

<span className="font-medium text-gray-700">
{customer.name}
</span>

</div>

</td>

<td>{customer.email}</td>
<td>{customer.phone}</td>
<td>{customer.location}</td>

<td>

<span className={`px-3 py-1 rounded-full text-xs

${customer.status==="Active"
? "bg-green-100 text-green-600"
: "bg-yellow-100 text-yellow-600"}

`}>

{customer.status}

</span>

</td>

<td>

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


{/* MOBILE CARDS */}

<div className="md:hidden space-y-4">

{filtered.map((customer,i)=>(

<div key={i} className="bg-white p-4 rounded-xl shadow-sm">

<div className="flex items-center gap-3 mb-3">

<img
src={customer.avatar}
className="w-10 h-10 rounded-full"
/>

<div>

<p className="font-medium text-gray-700">
{customer.name}
</p>

<p className="text-xs text-gray-500">
{customer.email}
</p>

</div>

</div>

<div className="text-sm text-gray-600 space-y-1">

<p className="flex items-center gap-2">
<Phone size={14}/> {customer.phone}
</p>

<p className="flex items-center gap-2">
<MapPin size={14}/> {customer.location}
</p>

</div>

<div className="flex justify-between items-center mt-3">

<span className={`px-3 py-1 rounded-full text-xs

${customer.status==="Active"
? "bg-green-100 text-green-600"
: "bg-yellow-100 text-yellow-600"}

`}>

{customer.status}

</span>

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

</div>

</div>

))}

</div>

</div>

)

}