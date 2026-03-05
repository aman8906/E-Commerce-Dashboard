import {
User,
Lock,
Bell,
Globe,
Palette,
Save
} from "lucide-react"

export default function Settings(){

return(

<div className="min-h-screen bg-[#f5f7fb]">

<h1 className="text-2xl font-semibold text-gray-800 mb-6">
Settings
</h1>

<div className="grid lg:grid-cols-2 gap-6">

{/* Profile Settings */}

<div className="bg-white rounded-xl shadow-sm p-6">

<div className="flex items-center gap-2 mb-5">

<User size={18} className="text-blue-500"/>

<h2 className="font-semibold text-gray-700">
Profile Settings
</h2>

</div>

<div className="space-y-4">

<div>
<label className="text-sm text-gray-600">Full Name</label>
<input
type="text"
defaultValue="Susan Duh"
className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500"
/>
</div>

<div>
<label className="text-sm text-gray-600">Email</label>
<input
type="email"
defaultValue="susan@email.com"
className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500"
/>
</div>

<div>
<label className="text-sm text-gray-600">Phone</label>
<input
type="text"
placeholder="+1 234 567 890"
className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500"
/>
</div>

<button className="mt-3 flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600 transition">
<Save size={16}/>
Save Changes
</button>

</div>

</div>


{/* Password */}

<div className="bg-white rounded-xl shadow-sm p-6">

<div className="flex items-center gap-2 mb-5">

<Lock size={18} className="text-blue-500"/>

<h2 className="font-semibold text-gray-700">
Password
</h2>

</div>

<div className="space-y-4">

<div>
<label className="text-sm text-gray-600">Current Password</label>
<input
type="password"
className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500"
/>
</div>

<div>
<label className="text-sm text-gray-600">New Password</label>
<input
type="password"
className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500"
/>
</div>

<div>
<label className="text-sm text-gray-600">Confirm Password</label>
<input
type="password"
className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500"
/>
</div>

<button className="mt-3 flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600 transition">
<Save size={16}/>
Update Password
</button>

</div>

</div>


{/* Notifications */}

<div className="bg-white rounded-xl shadow-sm p-6">

<div className="flex items-center gap-2 mb-5">

<Bell size={18} className="text-blue-500"/>

<h2 className="font-semibold text-gray-700">
Notifications
</h2>

</div>

<div className="space-y-3">

<label className="flex items-center justify-between text-sm text-gray-600">
Email Notifications
<input type="checkbox" defaultChecked className="accent-blue-500"/>
</label>

<label className="flex items-center justify-between text-sm text-gray-600">
Order Updates
<input type="checkbox" defaultChecked className="accent-blue-500"/>
</label>

<label className="flex items-center justify-between text-sm text-gray-600">
Product Updates
<input type="checkbox" className="accent-blue-500"/>
</label>

</div>

</div>


{/* Preferences */}

<div className="bg-white rounded-xl shadow-sm p-6">

<div className="flex items-center gap-2 mb-5">

<Globe size={18} className="text-blue-500"/>

<h2 className="font-semibold text-gray-700">
Preferences
</h2>

</div>

<div className="space-y-4">

<div>
<label className="text-sm text-gray-600">Language</label>

<select className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500">
<option>English</option>
<option>Hindi</option>
<option>Spanish</option>
</select>

</div>

<div>
<label className="text-sm text-gray-600">Theme</label>

<select className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500">
<option>Light</option>
<option>Dark</option>
</select>

</div>

</div>

</div>

</div>

</div>

)

}