import React from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  ShoppingCart,
  BarChart3,
  Globe,
  Target,
  Megaphone,
  DollarSign,
  Users
} from "lucide-react";

export default function MarketPage() {

  const stats = [
    { title: "Total Campaigns", value: "28", icon: Megaphone },
    { title: "Active Users", value: "3,240", icon: Users },
    { title: "Revenue", value: "$12,480", icon: DollarSign },
    { title: "Growth", value: "+18%", icon: TrendingUp }
  ];

  const tools = [
    {
      title: "Market Analytics",
      desc: "Analyze market trends and customer behavior with real-time data insights.",
      icon: BarChart3
    },
    {
      title: "Global Reach",
      desc: "Expand your business internationally with targeted marketing tools.",
      icon: Globe
    },
    {
      title: "Audience Targeting",
      desc: "Identify and target the right audience with precision marketing.",
      icon: Target
    },
    {
      title: "E-Commerce Growth",
      desc: "Boost online sales with optimized marketing strategies.",
      icon: ShoppingCart
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* Page Title */}
      <motion.div
        initial={{opacity:0, y:-20}}
        animate={{opacity:1, y:0}}
        transition={{duration:0.5}}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-800">Market Dashboard</h1>
        <p className="text-gray-500 text-sm">
          Monitor trends, campaigns and market growth
        </p>
      </motion.div>

      {/* Stats Cards */}

      <div className="grid md:grid-cols-4 gap-6 mb-10">

        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              initial={{opacity:0, y:20}}
              animate={{opacity:1, y:0}}
              transition={{delay:index*0.1}}
              className="bg-white rounded-xl shadow-md p-6 flex items-center gap-4"
            >

              <div className="bg-blue-100 p-3 rounded-lg">
                <Icon className="text-blue-600" size={22}/>
              </div>

              <div>
                <p className="text-gray-500 text-sm">{item.title}</p>
                <h2 className="text-xl font-semibold text-gray-800">
                  {item.value}
                </h2>
              </div>

            </motion.div>
          );
        })}

      </div>

      {/* Market Tools */}

      <div className="mb-10">

        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Marketing Tools
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {tools.map((tool, index) => {
            const Icon = tool.icon;

            return (
              <motion.div
                key={index}
                whileHover={{ y:-6 }}
                initial={{opacity:0, y:30}}
                animate={{opacity:1, y:0}}
                transition={{delay:index*0.1}}
                className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition"
              >

                <div className="bg-blue-100 w-fit p-3 rounded-lg mb-4">
                  <Icon className="text-blue-600"/>
                </div>

                <h3 className="font-semibold text-gray-800 mb-2">
                  {tool.title}
                </h3>

                <p className="text-gray-500 text-sm">
                  {tool.desc}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>

      {/* Quick Actions */}

      <div>

        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Quick Actions
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <motion.div
            whileHover={{scale:1.04}}
            className="bg-white p-6 rounded-xl shadow-md"
          >
            <h3 className="font-semibold mb-2 text-gray-800">
              Start Campaign
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Launch a new marketing campaign instantly.
            </p>

            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Create Campaign
            </button>
          </motion.div>

          <motion.div
            whileHover={{scale:1.04}}
            className="bg-white p-6 rounded-xl shadow-md"
          >
            <h3 className="font-semibold mb-2 text-gray-800">
              Analyze Market
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Get insights into your market performance.
            </p>

            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
              View Analytics
            </button>
          </motion.div>

          <motion.div
            whileHover={{scale:1.04}}
            className="bg-white p-6 rounded-xl shadow-md"
          >
            <h3 className="font-semibold mb-2 text-gray-800">
              Target Audience
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Define audience segments for campaigns.
            </p>

            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition">
              Manage Audience
            </button>
          </motion.div>

        </div>

      </div>

    </div>
  );
}