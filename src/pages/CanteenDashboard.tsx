import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ShoppingBag,
  TrendingUp,
  Users,
  Star,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { toast } from "sonner";

const COLORS = ["#FF8C00", "#FFB84D", "#FF6347", "#FFA500", "#FFD580"];

const CanteenDashboard = () => {
  const [stats, setStats] = useState({
    todayOrders: 0,
    monthOrders: 0,
    totalRevenue: 0,
    avgRating: 0,
    activeUsers: 0,
  });

  const [charts, setCharts] = useState({
    dailyOrders: [],
    categorySales: [],
  });

  // Simulated fetch data
  useEffect(() => {
    setTimeout(() => {
      setStats({
        todayOrders: 48,
        monthOrders: 1230,
        totalRevenue: 86540,
        avgRating: 4.6,
        activeUsers: 340,
      });

      setCharts({
        dailyOrders: [
          { day: "Mon", orders: 35 },
          { day: "Tue", orders: 50 },
          { day: "Wed", orders: 65 },
          { day: "Thu", orders: 55 },
          { day: "Fri", orders: 70 },
          { day: "Sat", orders: 40 },
        ],
        categorySales: [
          { name: "Meals", value: 480 },
          { name: "Snacks", value: 360 },
          { name: "Beverages", value: 290 },
          { name: "Sweets", value: 180 },
          { name: "South Indian", value: 150 },
        ],
      });
    }, 800);
  }, []);

  const handleRefresh = () => {
    toast.success("Dashboard data refreshed!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white dark:from-gray-900 dark:to-gray-800 text-foreground py-10 transition-colors duration-500">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="flex items-center justify-between mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
            🍱 Canteen Staff Dashboard
          </h1>
          <Button variant="outline" onClick={handleRefresh}>
            Refresh Data
          </Button>
        </motion.div>

        {/* Top KPIs */}
        <motion.div
          className="grid md:grid-cols-5 gap-6 mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.15 }}
        >
          {[
            { title: "Orders Today", icon: ShoppingBag, color: "text-orange-500", value: stats.todayOrders },
            { title: "Monthly Orders", icon: TrendingUp, color: "text-green-500", value: stats.monthOrders },
            { title: "Active Users", icon: Users, color: "text-blue-500", value: stats.activeUsers },
            { title: "Avg Rating", icon: Star, color: "text-yellow-500", value: `${stats.avgRating} ★` },
            { title: "Revenue", icon: TrendingUp, color: "text-purple-500", value: `₹${stats.totalRevenue}` },
          ].map((card, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <Card className="p-6 text-center shadow-md hover:shadow-lg transition-shadow border border-orange-100 dark:border-gray-700 dark:bg-gray-900">
                <CardHeader>
                  <CardTitle className="flex flex-col items-center">
                    <card.icon className={`h-6 w-6 ${card.color} mb-2`} />
                    {card.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">{card.value}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Daily Orders Chart */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Card className="p-6 shadow-md hover:shadow-lg border border-orange-100 dark:border-gray-700 dark:bg-gray-900">
              <CardHeader>
                <CardTitle>📅 Daily Orders This Week</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={charts.dailyOrders}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip
                      cursor={{ fill: "rgba(255, 140, 0, 0.1)" }}
                      contentStyle={{
                        backgroundColor: "#fff",
                        borderRadius: "8px",
                        border: "1px solid #ddd",
                      }}
                    />
                    <Bar
                      dataKey="orders"
                      fill="#FF8C00"
                      radius={[8, 8, 0, 0]}
                      animationDuration={1000}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Category Sales Chart */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            <Card className="p-6 shadow-md hover:shadow-lg border border-orange-100 dark:border-gray-700 dark:bg-gray-900">
              <CardHeader>
                <CardTitle>🍛 Category-wise Sales</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={charts.categorySales}
                      cx="50%"
                      cy="50%"
                      outerRadius={110}
                      labelLine={false}
                      label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                      }
                      fill="#FF8C00"
                      dataKey="value"
                      animationDuration={1200}
                    >
                      {charts.categorySales.map((_, index) => (
                        <Cell key={index} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#fff",
                        borderRadius: "8px",
                        border: "1px solid #ddd",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CanteenDashboard;
