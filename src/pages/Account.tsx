import { useState } from "react";
import { Link } from "react-router-dom";
import {
  User,
  Package,
  Heart,
  MapPin,
  Settings,
  LogOut,
  ChevronRight,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";

const Account = () => {
  const [profile, setProfile] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    phone: "+254 700 123 456",
  });

  const orders = [
    {
      id: "RM12345678",
      date: "2024-02-15",
      status: "Delivered",
      total: 89.97,
      items: 3,
    },
    {
      id: "RM12345677",
      date: "2024-02-10",
      status: "In Transit",
      total: 45.99,
      items: 2,
    },
    {
      id: "RM12345676",
      date: "2024-01-28",
      status: "Delivered",
      total: 124.5,
      items: 5,
    },
  ];

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Profile updated",
      description: "Your profile has been updated successfully.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8">
        <h1 className="font-heading text-3xl font-bold text-foreground">
          My Account
        </h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-4">
          {/* Sidebar */}
          <aside className="space-y-2">
            <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <User className="h-6 w-6" />
              </div>
              <div>
                <p className="font-medium text-foreground">
                  {profile.firstName} {profile.lastName}
                </p>
                <p className="text-sm text-muted-foreground">{profile.email}</p>
              </div>
            </div>

            <nav className="space-y-1">
              <Link
                to="/account"
                className="flex items-center gap-3 rounded-lg bg-primary/10 px-4 py-3 text-primary"
              >
                <User className="h-5 w-5" />
                Profile
                <ChevronRight className="ml-auto h-4 w-4" />
              </Link>
              <Link
                to="/account/orders"
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-foreground hover:bg-muted"
              >
                <Package className="h-5 w-5" />
                Orders
              </Link>
              <Link
                to="/account/wishlist"
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-foreground hover:bg-muted"
              >
                <Heart className="h-5 w-5" />
                Wishlist
              </Link>
              <Link
                to="/account/addresses"
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-foreground hover:bg-muted"
              >
                <MapPin className="h-5 w-5" />
                Addresses
              </Link>
              <Link
                to="/account/settings"
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-foreground hover:bg-muted"
              >
                <Settings className="h-5 w-5" />
                Settings
              </Link>
              <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-destructive hover:bg-destructive/10">
                <LogOut className="h-5 w-5" />
                Logout
              </button>
            </nav>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="profile" className="w-full">
              <TabsList className="w-full justify-start">
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="orders">Orders</TabsTrigger>
                <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
              </TabsList>

              <TabsContent value="profile" className="mt-6">
                <div className="rounded-xl border border-border bg-card p-6">
                  <h2 className="font-heading text-lg font-semibold text-foreground">
                    Personal Information
                  </h2>
                  <form onSubmit={handleProfileUpdate} className="mt-6 space-y-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={profile.firstName}
                          onChange={(e) =>
                            setProfile({ ...profile, firstName: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={profile.lastName}
                          onChange={(e) =>
                            setProfile({ ...profile, lastName: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={profile.email}
                          onChange={(e) =>
                            setProfile({ ...profile, email: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          value={profile.phone}
                          onChange={(e) =>
                            setProfile({ ...profile, phone: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <Button type="submit">Save Changes</Button>
                  </form>
                </div>
              </TabsContent>

              <TabsContent value="orders" className="mt-6">
                <div className="rounded-xl border border-border bg-card">
                  <div className="border-b border-border p-4">
                    <h2 className="font-heading text-lg font-semibold text-foreground">
                      Order History
                    </h2>
                  </div>
                  <div className="divide-y divide-border">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center justify-between p-4"
                      >
                        <div>
                          <p className="font-medium text-foreground">
                            #{order.id}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(order.date).toLocaleDateString()} •{" "}
                            {order.items} items
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-foreground">
                            ${order.total.toFixed(2)}
                          </p>
                          <span
                            className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                              order.status === "Delivered"
                                ? "bg-primary/10 text-primary"
                                : "bg-accent/10 text-accent"
                            }`}
                          >
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="wishlist" className="mt-6">
                <div className="rounded-xl border border-border bg-card p-8 text-center">
                  <Heart className="mx-auto h-12 w-12 text-muted-foreground" />
                  <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                    Your wishlist is empty
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    Save books you love for later
                  </p>
                  <Link to="/shop">
                    <Button className="mt-4">Browse Books</Button>
                  </Link>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Account;
