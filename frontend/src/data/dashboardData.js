import { DollarSign, ShoppingCart, Users, CreditCard } from "lucide-react"


 
export const stats = [

{
title: "Revenue",
value: "$1,274.00",
growth: "+30%",
icon: DollarSign
},

{
title: "Total Orders",
value: "136",
growth: "+50%",
icon: ShoppingCart
},

{
title: "Active Users",
value: "407",
growth: "+63%",
icon: Users
},

{
title: "Avg Order Value",
value: "$100.99",
growth: "+30%",
icon: CreditCard
}

]

export const salesData = [
  { month: "Jan", sales: 40 },
  { month: "Feb", sales: 90 },
  { month: "Mar", sales: 140 },
  { month: "Apr", sales: 120 },
  { month: "May", sales: 210 },
  { month: "Jun", sales: 170 },
  { month: "Jul", sales: 280 }
]

export const orders = [
  { id: "EW#40000503", date: "10/23", price: "$25.99", status: "Delivered" },
  { id: "EW#30400103", date: "10/23", price: "$17.00", status: "Pending" },
  { id: "EW#20100634", date: "10/23", price: "$36.97", status: "Delivered" },
  { id: "EW#20353406", date: "10/23", price: "$28.00", status: "Delivered" }
]