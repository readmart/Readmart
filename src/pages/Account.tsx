import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Package,
  Heart,
  LogOut,
  ChevronRight,
  Crown,
  Loader2,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useWishlist } from "@/contexts/WishlistContext";
import { useCart } from "@/contexts/CartContext";
import { books } from "@/data/books";

interface Profile {
  full_name: string | null;
  email: string | null;
  phone: string | null;
}

interface Order {
  id: string;
  created_at: string;
  status: string;
  total: number;
}

const Account = () => {
  const { user, signOut, isFounder } = useAuth();
  const navigate = useNavigate();
  const { items: wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  
  const [profile, setProfile] = useState<Profile>({
    full_name: "",
    email: "",
    phone: "",
  });
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (user) {
      fetchProfile();
      fetchOrders();
    }
  }, [user]);

  const fetchProfile = async () => {
    if (!user) return;
    
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (data) {
      setProfile({
        full_name: data.full_name || "",
        email: data.email || user.email || "",
        phone: data.phone || "",
      });
    }
    setIsLoading(false);
  };

  const fetchOrders = async () => {
    if (!user) return;

    const { data } = await supabase
      .from("orders")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (data) {
      setOrders(data);
    }
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsSaving(true);
    
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: profile.full_name,
        phone: profile.phone,
      })
      .eq("id", user.id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Profile updated",
        description: "Your profile has been updated successfully.",
      });
    }
    setIsSaving(false);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
    toast({
      title: "Signed out",
      description: "You have been signed out successfully.",
    });
  };

  const handleMoveToCart = (bookId: string) => {
    const book = books.find(b => b.id === bookId);
    if (book) {
      addToCart(book);
      removeFromWishlist(bookId);
      toast({
        title: "Moved to cart",
        description: `${book.title} has been moved to your cart.`,
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container flex min-h-[50vh] items-center justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    );
  }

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
                  {profile.full_name || "User"}
                </p>
                <p className="text-sm text-muted-foreground">{profile.email}</p>
              </div>
            </div>

            <nav className="space-y-1">
              {isFounder && (
                <Link
                  to="/founder-dashboard"
                  className="flex items-center gap-3 rounded-lg px-4 py-3 text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-950"
                >
                  <Crown className="h-5 w-5" />
                  Founder Dashboard
                  <ChevronRight className="ml-auto h-4 w-4" />
                </Link>
              )}
              <Link
                to="/account"
                className="flex items-center gap-3 rounded-lg bg-primary/10 px-4 py-3 text-primary"
              >
                <User className="h-5 w-5" />
                Profile
                <ChevronRight className="ml-auto h-4 w-4" />
              </Link>
              <Link
                to="/wishlist"
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-foreground hover:bg-muted"
              >
                <Heart className="h-5 w-5" />
                Wishlist ({wishlistItems.length})
              </Link>
              <button 
                onClick={handleSignOut}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-destructive hover:bg-destructive/10"
              >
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
                      <div className="space-y-2 sm:col-span-2">
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input
                          id="fullName"
                          value={profile.full_name || ""}
                          onChange={(e) =>
                            setProfile({ ...profile, full_name: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={profile.email || ""}
                          disabled
                          className="bg-muted"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          value={profile.phone || ""}
                          onChange={(e) =>
                            setProfile({ ...profile, phone: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <Button type="submit" disabled={isSaving}>
                      {isSaving ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        "Save Changes"
                      )}
                    </Button>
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
                  {orders.length === 0 ? (
                    <div className="p-8 text-center">
                      <Package className="mx-auto h-12 w-12 text-muted-foreground" />
                      <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                        No orders yet
                      </h3>
                      <p className="mt-2 text-muted-foreground">
                        Start shopping to see your orders here
                      </p>
                      <Link to="/shop">
                        <Button className="mt-4">Browse Books</Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="divide-y divide-border">
                      {orders.map((order) => (
                        <div
                          key={order.id}
                          className="flex items-center justify-between p-4"
                        >
                          <div>
                            <p className="font-medium text-foreground">
                              #{order.id.slice(0, 8).toUpperCase()}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {new Date(order.created_at).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-foreground">
                              ${Number(order.total).toFixed(2)}
                            </p>
                            <span
                              className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                                order.status === "delivered"
                                  ? "bg-primary/10 text-primary"
                                  : order.status === "shipped"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-amber-100 text-amber-700"
                              }`}
                            >
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="wishlist" className="mt-6">
                {wishlistItems.length === 0 ? (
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
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {wishlistItems.map((bookId) => {
                      const book = books.find(b => b.id === bookId);
                      if (!book) return null;
                      return (
                        <div
                          key={bookId}
                          className="flex gap-4 rounded-xl border border-border bg-card p-4"
                        >
                          <img
                            src={book.image}
                            alt={book.title}
                            className="h-24 w-16 rounded object-cover"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium text-foreground">{book.title}</h4>
                            <p className="text-sm text-muted-foreground">{book.author}</p>
                            <p className="mt-1 font-semibold text-primary">${book.price}</p>
                            <div className="mt-2 flex gap-2">
                              <Button
                                size="sm"
                                onClick={() => handleMoveToCart(bookId)}
                              >
                                Add to Cart
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => removeFromWishlist(bookId)}
                              >
                                Remove
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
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
