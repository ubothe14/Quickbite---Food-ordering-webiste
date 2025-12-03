import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const Profile = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    prn: "",
    rollNo: "",
    department: "",
    year: "",
    college: "",
    userType: "",
  });

  useEffect(() => {
    const activeUser = localStorage.getItem("activeUser");
    if (activeUser) {
      setUser(JSON.parse(activeUser));
    }
  }, []);

  const handleChange = (field: string, value: string) => {
    setUser((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    localStorage.setItem("activeUser", JSON.stringify(user));
    toast.success("✅ Profile updated successfully!");
  };

  return (
    <div
      className="
        min-h-screen flex justify-center items-center 
        bg-gradient-to-br from-orange-50 to-white 
        dark:from-[#1A1A1A] dark:to-[#0D0D0D] 
        text-foreground transition-colors duration-500 py-10 px-4
      "
    >
      <Card
        className="
          w-full max-w-md p-8 shadow-lg border-2 border-orange-100
          dark:border-neutral-800 dark:bg-card dark:text-foreground
          animate-fade-in
        "
      >
        <h1 className="text-3xl font-bold text-center text-orange-600 dark:text-orange-400 mb-6">
          My Profile
        </h1>

        <div className="space-y-4">
          {/* Basic Details */}
          <div>
            <Label className="dark:text-gray-300">Name</Label>
            <Input
              value={user.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="Enter your name"
              className="dark:bg-neutral-900 dark:text-white dark:border-gray-700"
            />
          </div>

          <div>
            <Label className="dark:text-gray-300">Email</Label>
            <Input
              type="email"
              value={user.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="your.email@college.edu"
              className="dark:bg-neutral-900 dark:text-white dark:border-gray-700"
            />
          </div>

          <div>
            <Label className="dark:text-gray-300">Phone Number</Label>
            <Input
              type="tel"
              value={user.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder="+91 9876543210"
              className="dark:bg-neutral-900 dark:text-white dark:border-gray-700"
            />
          </div>

          <div>
            <Label className="dark:text-gray-300">Password</Label>
            <Input
              type="password"
              value={user.password}
              onChange={(e) => handleChange("password", e.target.value)}
              placeholder="********"
              className="dark:bg-neutral-900 dark:text-white dark:border-gray-700"
            />
          </div>

          {/* Academic Details (for students only) */}
          {user.userType !== "staff" && (
            <>
              <div>
                <Label className="dark:text-gray-300">PRN Number</Label>
                <Input
                  value={user.prn}
                  onChange={(e) => handleChange("prn", e.target.value)}
                  placeholder="e.g., 1234567890"
                  className="dark:bg-neutral-900 dark:text-white dark:border-gray-700"
                />
              </div>

              <div>
                <Label className="dark:text-gray-300">Roll Number</Label>
                <Input
                  value={user.rollNo}
                  onChange={(e) => handleChange("rollNo", e.target.value)}
                  placeholder="e.g., 3101062"
                  className="dark:bg-neutral-900 dark:text-white dark:border-gray-700"
                />
              </div>

              <div>
                <Label className="dark:text-gray-300">Department</Label>
                <Input
                  value={user.department}
                  onChange={(e) => handleChange("department", e.target.value)}
                  placeholder="e.g., Computer Engineering"
                  className="dark:bg-neutral-900 dark:text-white dark:border-gray-700"
                />
              </div>

              <div>
                <Label className="dark:text-gray-300">Year of Study</Label>
                <Select
                  value={user.year}
                  onValueChange={(value) => handleChange("year", value)}
                >
                  <SelectTrigger className="dark:bg-neutral-900 dark:text-white dark:border-gray-700">
                    <SelectValue placeholder="Select year" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="FY">First Year (FY)</SelectItem>
                    <SelectItem value="SY">Second Year (SY)</SelectItem>
                    <SelectItem value="TY">Third Year (TY)</SelectItem>
                    <SelectItem value="BTech">Final Year (B.Tech)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="dark:text-gray-300">College Name</Label>
                <Input
                  value={user.college}
                  onChange={(e) => handleChange("college", e.target.value)}
                  placeholder="e.g., Vishwakarma Institute of Information Technology"
                  className="dark:bg-neutral-900 dark:text-white dark:border-gray-700"
                />
              </div>
            </>
          )}

          <Button
            className="
              w-full bg-gradient-to-r from-orange-500 to-red-500 
              text-white py-6 mt-4 hover:shadow-lg transition-all
              dark:from-orange-600 dark:to-red-600
            "
            onClick={handleSave}
          >
            Save Changes
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Profile;
