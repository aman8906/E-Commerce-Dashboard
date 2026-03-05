import {
User,
Mail,
Phone,
MapPin,
Lock,
Camera
} from "lucide-react"

export default function Profile(){

return(

<div className="bg-[#f5f7fb] min-h-screen">

<h1 className="text-2xl font-semibold text-gray-700 mb-6">
Profile Settings
</h1>

<div className="grid lg:grid-cols-3 gap-6">

{/* LEFT PROFILE CARD */}

<div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">

<div className="flex flex-col items-center text-center">

<div className="relative">

<img
src="https://i.pravatar.cc/120"
className="w-24 h-24 rounded-full"
/>

<button className="absolute bottom-0 right-0 bg-blue-500 p-2 rounded-full text-white">
<Camera size={16}/>
</button>

</div>

<h2 className="mt-4 text-lg font-semibold">
Susan Duh
</h2>

<p className="text-sm text-gray-500">
Admin
</p>

</div>

<div className="mt-6 space-y-4 text-sm">

<div className="flex items-center gap-3 text-gray-600">
<Mail size={16}/> susan@email.com
</div>

<div className="flex items-center gap-3 text-gray-600">
<Phone size={16}/> +91 9876543210
</div>

<div className="flex items-center gap-3 text-gray-600">
<MapPin size={16}/> Mumbai, India
</div>

</div>

</div>


{/* RIGHT FORM */}

<div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">

<h3 className="font-semibold mb-6">
Edit Profile
</h3>

<div className="grid md:grid-cols-2 gap-5">

{/* Name */}

<div>
<label className="text-sm text-gray-500">
Full Name
</label>

<div className="flex items-center bg-gray-100 mt-1 px-3 py-2 rounded-lg">

<User size={16} className="text-gray-400"/>

<input
type="text"
defaultValue="Susan Duh"
className="bg-transparent outline-none ml-2 text-sm w-full"
/>

</div>
</div>


{/* Email */}

<div>
<label className="text-sm text-gray-500">
Email
</label>

<div className="flex items-center bg-gray-100 mt-1 px-3 py-2 rounded-lg">

<Mail size={16} className="text-gray-400"/>

<input
type="email"
defaultValue="susan@email.com"
className="bg-transparent outline-none ml-2 text-sm w-full"
/>

</div>
</div>


{/* Phone */}

<div>
<label className="text-sm text-gray-500">
Phone
</label>

<div className="flex items-center bg-gray-100 mt-1 px-3 py-2 rounded-lg">

<Phone size={16} className="text-gray-400"/>

<input
type="text"
defaultValue="+91 9876543210"
className="bg-transparent outline-none ml-2 text-sm w-full"
/>

</div>
</div>


{/* Location */}

<div>
<label className="text-sm text-gray-500">
Location
</label>

<div className="flex items-center bg-gray-100 mt-1 px-3 py-2 rounded-lg">

<MapPin size={16} className="text-gray-400"/>

<input
type="text"
defaultValue="Mumbai"
className="bg-transparent outline-none ml-2 text-sm w-full"
/>

</div>
</div>

</div>


{/* Password Section */}

<div className="mt-8">

<h3 className="font-semibold mb-4">
Change Password
</h3>

<div className="grid md:grid-cols-2 gap-5">

<div>
<label className="text-sm text-gray-500">
New Password
</label>

<div className="flex items-center bg-gray-100 mt-1 px-3 py-2 rounded-lg">

<Lock size={16} className="text-gray-400"/>

<input
type="password"
placeholder="Enter password"
className="bg-transparent outline-none ml-2 text-sm w-full"
/>

</div>
</div>

<div>
<label className="text-sm text-gray-500">
Confirm Password
</label>

<div className="flex items-center bg-gray-100 mt-1 px-3 py-2 rounded-lg">

<Lock size={16} className="text-gray-400"/>

<input
type="password"
placeholder="Confirm password"
className="bg-transparent outline-none ml-2 text-sm w-full"
/>

</div>
</div>

</div>

</div>


{/* Save Button */}

<div className="mt-8">

<button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg text-sm transition">
Save Changes
</button>

</div>

</div>

</div>

</div>

)
}