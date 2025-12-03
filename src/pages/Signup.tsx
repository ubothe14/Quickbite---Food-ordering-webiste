import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    studentId: "",
    collegeName: "",
    userType: "student", // "student" or "staff"
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const existing = users.find((u) => u.email === formData.email);
    if (existing) {
      toast.error("⚠️ Account with this email already exists!");
      return;
    }

    // ✅ Ensure consistent key name "userType" (not role)
    const newUser = {
      ...formData,
      userType: formData.userType.toLowerCase(), // normalize
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    toast.success("🎉 Account created successfully!");

    // ✅ Also set active user (so Navbar sees it immediately)
    localStorage.setItem("activeUser", JSON.stringify(newUser));

    // ✅ Redirect based on user type
    if (formData.userType === "staff") {
      navigate("/canteen-dashboard");
    } else {
      navigate("/menu");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 bg-gradient-to-br from-orange-50 to-white dark:from-gray-900 dark:to-gray-800 transition-colors">
      <Card className="w-full max-w-md p-8 shadow-lg border-2 border-orange-100 dark:border-gray-700 dark:bg-gray-900 dark:text-white">
        <div className="text-center mb-8">
          <div className="h-16 w-16 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
            QB
          </div>
          <h1 className="text-3xl font-bold mb-2">Join QuickBite</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Create your account to start ordering
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* User Type */}
          <div className="space-y-2">
            <Label>I am a</Label>
            <RadioGroup
              value={formData.userType}
              onValueChange={(value) => handleChange("userType", value)}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="student" id="student" />
                <Label
                  htmlFor="student"
                  className="cursor-pointer text-gray-800 dark:text-gray-300"
                >
                  Student
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="staff" id="staff" />
                <Label
                  htmlFor="staff"
                  className="cursor-pointer text-gray-800 dark:text-gray-300"
                >
                  Canteen Staff
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              required
              className="dark:bg-gray-800 dark:text-white"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@college.edu"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              required
              className="dark:bg-gray-800 dark:text-white"
            />
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+91 1234567890"
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              required
              className="dark:bg-gray-800 dark:text-white"
            />
          </div>

          {/* Student-only fields */}
          {formData.userType === "student" && (
            <>
              <div className="space-y-2">
                <Label htmlFor="studentId">Student ID</Label>
                <Input
                  id="studentId"
                  placeholder="STU2024001"
                  value={formData.studentId}
                  onChange={(e) => handleChange("studentId", e.target.value)}
                  required
                  className="dark:bg-gray-800 dark:text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="collegeName">College Name</Label>
                <Input
                  id="collegeName"
                  placeholder="Your College Name"
                  value={formData.collegeName}
                  onChange={(e) => handleChange("collegeName", e.target.value)}
                  required
                  className="dark:bg-gray-800 dark:text-white"
                />
              </div>
            </>
          )}

          {/* Password */}
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Create a strong password"
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
              required
              className="dark:bg-gray-800 dark:text-white"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-lg transition-all text-lg py-6"
          >
            Create Account
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-orange-600 dark:text-orange-400 hover:underline font-medium"
            >
              Sign in
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
};

export default Signup;
