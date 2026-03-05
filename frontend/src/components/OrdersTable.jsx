import { orders } from "../data/dashboardData"

export default function OrdersTable(){

return(

<div className="bg-white p-6 rounded-xl shadow">

<h2 className="font-semibold mb-4">Recent Orders</h2>

<table className="w-full text-left">

<thead>
<tr className="text-gray-500 text-sm">
<th>ID</th>
<th>Customer</th>
<th>Total</th>
<th>Status</th>
</tr>
</thead>

<tbody>

{orders.map((o)=>(
<tr key={o.id} className="border-t">

<td className="py-3">{o.id}</td>
<td>{o.customer}</td>
<td>{o.total}</td>

<td>
<span className={`px-3 py-1 text-xs rounded
${o.status==="Delivered" ? "bg-green-100 text-green-600"
: o.status==="Pending" ? "bg-yellow-100 text-yellow-600"
: "bg-blue-100 text-blue-600"}`}>
{o.status}
</span>
</td>

</tr>
))}

</tbody>

</table>

</div>

)
}