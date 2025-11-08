import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, DollarSign, Coffee, Pizza, Sandwich } from "lucide-react";
import { toast } from "sonner";

const COLORS = ["#FF8C00", "#FFB84D", "#FF6347", "#FFA500", "#FFD580"];

const CanteenAnalytics = () => {
  const [data, setData] = useState({
    dailyRevenue: [],
    monthlyOrders: [],
    topItems: [],
    summary: { revenue: 0, orders: 0, avgOrderValue: 0 },
  });

  useEffect(() => {
    // Mock analytics data
    const analytics = {
      dailyRevenue: [
        { day: "Mon", revenue: 2500 },
        { day: "Tue", revenue: 3200 },
        { day: "Wed", revenue: 4100 },
        { day: "Thu", revenue: 3700 },
        { day: "Fri", revenue: 4500 },
        { day: "Sat", revenue: 3000 },
      ],
      monthlyOrders: [
        { month: "Jan", orders: 820 },
        { month: "Feb", orders: 900 },
        { month: "Mar", orders: 1100 },
        { month: "Apr", orders: 1250 },
        { month: "May", orders: 1380 },
        { month: "Jun", orders: 1600 },
      ],
      topItems: [
        { name: "Pav Bhaji", value: 450 },
        { name: "Masala Dosa", value: 320 },
        { name: "Cold Coffee", value: 280 },
        { name: "Veg Thali", value: 220 },
        { name: "Samosa", value: 180 },
      ],
      summary: {
        revenue: 28500,
        orders: 1620,
        avgOrderValue: 17.5,
      },
    };
    setData(analytics);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white dark:from-gray-900 dark:to-gray-800 py-10 transition-colors">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-between items-center mb-10"
        >
          <h1 className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
            📊 Canteen Analytics
          </h1>
          <Button
            variant="outline"
            onClick={() => toast.info("Analytics data refreshed!")}
          >
            Refresh Data
          </Button>
        </motion.div>

        {/* Summary Cards */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 mb-10"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15 },
            },
          }}
        >
          {[
            {
              title: "Total Revenue",
              value: `₹${data.summary.revenue.toLocaleString()}`,
              icon: DollarSign,
              color: "text-green-500",
            },
            {
              title: "Total Orders",
              value: data.summary.orders,
              icon: TrendingUp,
              color: "text-orange-500",
            },
            {
              title: "Avg Order Value",
              value: `₹${data.summary.avgOrderValue}`,
              icon: Coffee,
              color: "text-yellow-500",
            },
          ].map((card, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <Card className="shadow-md hover:shadow-lg transition-all">
                <CardHeader className="flex flex-col items-center text-center">
                  <card.icon className={`h-6 w-6 mb-2 ${card.color}`} />
                  <CardTitle className="text-lg">{card.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-2xl font-bold">
                  {card.value}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Daily Revenue Chart */}
          <Card className="p-6 shadow-lg hover:shadow-xl transition-all">
            <CardHeader>
              <CardTitle>📅 Daily Revenue This Week</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data.dailyRevenue}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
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

          {/* Monthly Orders Chart */}
          <Card className="p-6 shadow-lg hover:shadow-xl transition-all">
            <CardHeader>
              <CardTitle>📆 Monthly Order Growth</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data.monthlyOrders}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar
                    dataKey="orders"
                    fill="#FF7A00"
                    radius={[10, 10, 0, 0]}
                    animationDuration={1200}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Top-Selling Items Chart */}
          <Card className="p-6 lg:col-span-2 shadow-lg hover:shadow-xl transition-all">
            <CardHeader>
              <CardTitle>🍔 Top-Selling Items</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={data.topItems}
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
                    isAnimationActive={true}
                  >
                    {data.topItems.map((_, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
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

export default CanteenAnalytics;
