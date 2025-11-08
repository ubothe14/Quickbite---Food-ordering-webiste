import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const Profile = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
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
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-orange-50 to-white py-10 px-4">
      <Card className="w-full max-w-md p-8 shadow-lg border-2 border-orange-100">
        <h1 className="text-3xl font-bold text-center text-orange-600 mb-6">
          My Profile
        </h1>

        <div className="space-y-4">
          <div>
            <Label>Name</Label>
            <Input
              value={user.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="Enter your name"
            />
          </div>

          <div>
            <Label>Email</Label>
            <Input
              type="email"
              value={user.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="your.email@college.edu"
            />
          </div>

          <div>
            <Label>Phone Number</Label>
            <Input
              type="tel"
              value={user.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder="+91 9876543210"
            />
          </div>

          <div>
            <Label>Password</Label>
            <Input
              type="password"
              value={user.password}
              onChange={(e) => handleChange("password", e.target.value)}
              placeholder="********"
            />
          </div>

          <Button
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-6 mt-4"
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
