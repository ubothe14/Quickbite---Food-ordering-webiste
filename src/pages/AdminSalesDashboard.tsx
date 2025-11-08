import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { DollarSign, TrendingUp, Star, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

const COLORS = ["#FF8C00", "#FFB84D", "#FF6347", "#FFA500", "#FFD580"];

const AdminSalesDashboard = () => {
  const [filter, setFilter] = useState("month");
  const [stats, setStats] = useState({
    revenue: 0,
    orders: 0,
    avgRating: 0,
    growth: 0,
  });
  const [charts, setCharts] = useState({
    revenueTrend: [],
    topItems: [],
  });

  useEffect(() => {
    // Mock data for different time filters
    const dataSets: any = {
      day: {
        stats: { revenue: 4800, orders: 120, avgRating: 4.5, growth: 3 },
        revenueTrend: [
          { hour: "9 AM", revenue: 300 },
          { hour: "11 AM", revenue: 800 },
          { hour: "1 PM", revenue: 1500 },
          { hour: "3 PM", revenue: 1200 },
          { hour: "5 PM", revenue: 1000 },
        ],
        topItems: [
          { name: "Samosa", value: 220 },
          { name: "Cold Coffee", value: 150 },
          { name: "Pav Bhaji", value: 130 },
          { name: "Dosa", value: 100 },
          { name: "Idli", value: 90 },
        ],
      },
      month: {
        stats: { revenue: 98000, orders: 2450, avgRating: 4.6, growth: 15 },
        revenueTrend: [
          { week: "Week 1", revenue: 19000 },
          { week: "Week 2", revenue: 24000 },
          { week: "Week 3", revenue: 26000 },
          { week: "Week 4", revenue: 29000 },
        ],
        topItems: [
          { name: "Masala Dosa", value: 480 },
          { name: "Cold Coffee", value: 360 },
          { name: "Pav Bhaji", value: 330 },
          { name: "Veg Thali", value: 280 },
          { name: "Poha", value: 210 },
        ],
      },
      year: {
        stats: { revenue: 1080000, orders: 28700, avgRating: 4.7, growth: 20 },
        revenueTrend: [
          { month: "Jan", revenue: 85000 },
          { month: "Feb", revenue: 92000 },
          { month: "Mar", revenue: 94000 },
          { month: "Apr", revenue: 102000 },
          { month: "May", revenue: 115000 },
          { month: "Jun", revenue: 118000 },
          { month: "Jul", revenue: 122000 },
          { month: "Aug", revenue: 98000 },
          { month: "Sep", revenue: 112000 },
          { month: "Oct", revenue: 125000 },
          { month: "Nov", revenue: 108000 },
          { month: "Dec", revenue: 95000 },
        ],
        topItems: [
          { name: "Pav Bhaji", value: 680 },
          { name: "Cold Coffee", value: 540 },
          { name: "Idli Sambar", value: 420 },
          { name: "Veg Thali", value: 360 },
          { name: "Biryani", value: 330 },
        ],
      },
    };

    setStats(dataSets[filter].stats);
    setCharts({
      revenueTrend: dataSets[filter].revenueTrend,
      topItems: dataSets[filter].topItems,
    });
  }, [filter]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white dark:from-gray-900 dark:to-gray-800 py-10">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-between items-center mb-10"
        >
          <h1 className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
            📈 Admin Sales Insights
          </h1>
          <div className="flex gap-3">
            {["day", "month", "year"].map((type) => (
              <Button
                key={type}
                variant={filter === type ? "default" : "outline"}
                onClick={() => {
                  setFilter(type);
                  toast.info(`Showing ${type}ly insights`);
                }}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Top KPIs */}
        <div className="grid md:grid-cols-4 gap-6 mb-10">
          {[
            { label: "Total Revenue", value: `₹${stats.revenue}`, icon: DollarSign, color: "text-green-500" },
            { label: "Orders", value: stats.orders, icon: ShoppingBag, color: "text-orange-500" },
            { label: "Avg Rating", value: `${stats.avgRating} ★`, icon: Star, color: "text-yellow-500" },
            { label: "Growth", value: `${stats.growth}%`, icon: TrendingUp, color: "text-blue-500" },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
            >
              <Card className="p-6 text-center shadow-md hover:shadow-lg transition-all">
                <CardHeader className="flex flex-col items-center text-center">
                  <item.icon className={`h-6 w-6 mb-2 ${item.color}`} />
                  <CardTitle>{item.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{item.value}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Revenue Chart */}
          <Card className="p-6 shadow-lg">
            <CardHeader>
              <CardTitle>💰 Revenue Trend ({filter})</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart
                  data={charts.revenueTrend}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey={filter === "day" ? "hour" : filter === "month" ? "week" : "month"} />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#FF8C00"
                    strokeWidth={3}
                    dot={{ r: 6 }}
                    activeDot={{ r: 8, fill: "#FF4500" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Top Selling Items */}
          <Card className="p-6 shadow-lg">
            <CardHeader>
              <CardTitle>🍔 Top Performing Dishes</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={charts.topItems}
                    cx="50%"
                    cy="50%"
                    outerRadius={110}
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                    fill="#8884d8"
                    dataKey="value"
                    animationBegin={0}
                    animationDuration={1500}
                  >
                    {charts.topItems.map((_, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminSalesDashboard;
