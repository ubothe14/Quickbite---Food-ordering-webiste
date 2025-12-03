import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Fetch registered users
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    // ✅ Find matching user
    const user = users.find(
      (u) => u.email.trim() === email.trim() && u.password === password
    );

    if (user) {
      // ✅ Normalize key for Navbar compatibility
      const normalizedUser = {
        ...user,
        userType: user.userType?.toLowerCase() || "student",
      };

      // ✅ Save active user
      localStorage.setItem("activeUser", JSON.stringify(normalizedUser));

      toast.success(`🎉 Welcome back, ${normalizedUser.name || "User"}!`);

      // ✅ Redirect based on role
      if (normalizedUser.userType === "staff") {
        navigate("/canteen-dashboard"); // Canteen Staff Dashboard
      } else if (normalizedUser.userType === "admin") {
        navigate("/admin/dashboard"); // (optional future admin route)
      } else {
        navigate("/menu"); // Normal student
      }
    } else {
      toast.error("❌ Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 bg-gradient-to-br from-orange-50 to-white dark:from-gray-900 dark:to-gray-800 transition-colors">
      <Card className="w-full max-w-md p-8 shadow-lg border-2 border-orange-100 dark:border-gray-700 dark:bg-gray-900 dark:text-white">
        <div className="text-center mb-8">
          <div className="h-16 w-16 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
            QB
          </div>
          <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Sign in to your QuickBite account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@college.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="dark:bg-gray-800 dark:text-white"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="dark:bg-gray-800 dark:text-white"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-lg transition-all text-lg py-6"
          >
            Sign In
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Don&apos;t have an account?{" "}
            <Link
              to="/signup"
              className="text-orange-600 dark:text-orange-400 hover:underline font-medium"
            >
              Sign up
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
};

export default Login;
