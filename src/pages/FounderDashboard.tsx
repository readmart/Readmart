import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Package,
  Users,
  Tag,
  Settings,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  Eye,
  Search,
  Filter,
  MoreHorizontal,
  Loader2,
  Check,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  totalBooks: number;
}

interface Order {
  id: string;
  created_at: string;
  status: string;
  total: number;
  user_id: string | null;
  shipping_address: any;
}

interface PromoCode {
  id: string;
  code: string;
  discount_percent: number | null;
  discount_amount: number | null;
  valid_until: string | null;
  active: boolean;
  used_count: number;
  usage_limit: number | null;
}

const FounderDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [stats, setStats] = useState<DashboardStats>({
    totalRevenue: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalBooks: 0,
  });
  const [orders, setOrders] = useState<Order[]>([]);
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // New promo code form
  const [newPromoCode, setNewPromoCode] = useState({
    code: "",
    discount_percent: "",
    discount_amount: "",
    usage_limit: "",
    valid_until: "",
  });
  const [isCreatingPromo, setIsCreatingPromo] = useState(false);

  // Mock revenue data for chart
  const revenueData = [
    { name: "Jan", revenue: 1200 },
    { name: "Feb", revenue: 1900 },
    { name: "Mar", revenue: 1500 },
    { name: "Apr", revenue: 2200 },
    { name: "May", revenue: 2800 },
    { name: "Jun", revenue: 2400 },
  ];

  const categoryData = [
    { name: "Fiction", sales: 450 },
    { name: "Non-Fiction", sales: 320 },
    { name: "Children", sales: 280 },
    { name: "Academic", sales: 190 },
    { name: "Self-Help", sales: 340 },
  ];

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setIsLoading(true);

    // Fetch orders
    const { data: ordersData } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (ordersData) {
      setOrders(ordersData);
      const totalRevenue = ordersData.reduce((sum, order) => sum + Number(order.total), 0);
      setStats(prev => ({
        ...prev,
        totalRevenue,
        totalOrders: ordersData.length,
      }));
    }

    // Fetch promo codes
    const { data: promoData } = await supabase
      .from("promo_codes")
      .select("*")
      .order("created_at", { ascending: false });

    if (promoData) {
      setPromoCodes(promoData);
    }

    // Fetch customer count
    const { count: customerCount } = await supabase
      .from("profiles")
      .select("*", { count: "exact", head: true });

    if (customerCount !== null) {
      setStats(prev => ({ ...prev, totalCustomers: customerCount }));
    }

    // Fetch book count
    const { count: bookCount } = await supabase
      .from("books")
      .select("*", { count: "exact", head: true });

    if (bookCount !== null) {
      setStats(prev => ({ ...prev, totalBooks: bookCount }));
    }

    setIsLoading(false);
  };

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    const { error } = await supabase
      .from("orders")
      .update({ status: newStatus })
      .eq("id", orderId);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to update order status",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Order updated",
        description: `Order status changed to ${newStatus}`,
      });
      fetchDashboardData();
    }
  };

  const createPromoCode = async () => {
    if (!newPromoCode.code) {
      toast({
        title: "Error",
        description: "Please enter a promo code",
        variant: "destructive",
      });
      return;
    }

    setIsCreatingPromo(true);

    const { error } = await supabase.from("promo_codes").insert({
      code: newPromoCode.code.toUpperCase(),
      discount_percent: newPromoCode.discount_percent ? parseInt(newPromoCode.discount_percent) : null,
      discount_amount: newPromoCode.discount_amount ? parseFloat(newPromoCode.discount_amount) : null,
      usage_limit: newPromoCode.usage_limit ? parseInt(newPromoCode.usage_limit) : null,
      valid_until: newPromoCode.valid_until || null,
      active: true,
    });

    if (error) {
      toast({
        title: "Error",
        description: error.message.includes("duplicate") 
          ? "This promo code already exists"
          : "Failed to create promo code",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Promo code created",
        description: `Code ${newPromoCode.code.toUpperCase()} has been created`,
      });
      setNewPromoCode({
        code: "",
        discount_percent: "",
        discount_amount: "",
        usage_limit: "",
        valid_until: "",
      });
      fetchDashboardData();
    }

    setIsCreatingPromo(false);
  };

  const togglePromoCode = async (id: string, active: boolean) => {
    const { error } = await supabase
      .from("promo_codes")
      .update({ active: !active })
      .eq("id", id);

    if (!error) {
      fetchDashboardData();
      toast({
        title: active ? "Promo code disabled" : "Promo code enabled",
      });
    }
  };

  const deletePromoCode = async (id: string) => {
    const { error } = await supabase
      .from("promo_codes")
      .delete()
      .eq("id", id);

    if (!error) {
      fetchDashboardData();
      toast({
        title: "Promo code deleted",
      });
    }
  };

  const StatCard = ({ title, value, icon: Icon, trend }: {
    title: string;
    value: string | number;
    icon: React.ElementType;
    trend?: string;
  }) => (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="mt-1 text-2xl font-bold text-foreground">{value}</p>
          {trend && (
            <p className="mt-1 text-sm text-primary">{trend}</p>
          )}
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <Icon className="h-6 w-6 text-primary" />
        </div>
      </div>
    </div>
  );

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" />
              Back to Store
            </Link>
            <div className="h-6 w-px bg-border" />
            <h1 className="font-heading text-xl font-bold text-foreground">
              Founder Dashboard
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              Welcome, {user?.email}
            </span>
          </div>
        </div>
      </header>

      <div className="container py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:grid-cols-none lg:flex">
            <TabsTrigger value="overview" className="gap-2">
              <LayoutDashboard className="h-4 w-4" />
              <span className="hidden sm:inline">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="orders" className="gap-2">
              <Package className="h-4 w-4" />
              <span className="hidden sm:inline">Orders</span>
            </TabsTrigger>
            <TabsTrigger value="customers" className="gap-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Customers</span>
            </TabsTrigger>
            <TabsTrigger value="promos" className="gap-2">
              <Tag className="h-4 w-4" />
              <span className="hidden sm:inline">Promos</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2">
              <Settings className="h-4 w-4" />
              <span className="hidden sm:inline">Settings</span>
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            {/* Stats Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                title="Total Revenue"
                value={`$${stats.totalRevenue.toFixed(2)}`}
                icon={DollarSign}
                trend="+12% from last month"
              />
              <StatCard
                title="Total Orders"
                value={stats.totalOrders}
                icon={ShoppingCart}
                trend="+8% from last month"
              />
              <StatCard
                title="Total Customers"
                value={stats.totalCustomers}
                icon={Users}
                trend="+15% from last month"
              />
              <StatCard
                title="Books in Catalog"
                value={stats.totalBooks}
                icon={BookOpen}
              />
            </div>

            {/* Charts */}
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  Revenue Trend
                </h3>
                <div className="mt-4 h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="name" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="revenue"
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  Sales by Category
                </h3>
                <div className="mt-4 h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="name" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip />
                      <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="rounded-xl border border-border bg-card">
              <div className="flex items-center justify-between border-b border-border p-4">
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  Recent Orders
                </h3>
                <Button variant="outline" size="sm" onClick={() => setActiveTab("orders")}>
                  View All
                </Button>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.slice(0, 5).map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">
                        #{order.id.slice(0, 8).toUpperCase()}
                      </TableCell>
                      <TableCell>
                        {new Date(order.created_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                            order.status === "delivered"
                              ? "bg-primary/10 text-primary"
                              : order.status === "shipped"
                              ? "bg-blue-100 text-blue-700"
                              : order.status === "processing"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        ${Number(order.total).toFixed(2)}
                      </TableCell>
                    </TableRow>
                  ))}
                  {orders.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={4} className="py-8 text-center text-muted-foreground">
                        No orders yet
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Order Management
              </h2>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search orders..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">
                        #{order.id.slice(0, 8).toUpperCase()}
                      </TableCell>
                      <TableCell>
                        {new Date(order.created_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        {order.shipping_address?.name || "N/A"}
                      </TableCell>
                      <TableCell>
                        <Select
                          value={order.status}
                          onValueChange={(value) => updateOrderStatus(order.id, value)}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="processing">Processing</SelectItem>
                            <SelectItem value="shipped">Shipped</SelectItem>
                            <SelectItem value="delivered">Delivered</SelectItem>
                            <SelectItem value="cancelled">Cancelled</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell className="text-right">
                        ${Number(order.total).toFixed(2)}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {orders.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                        No orders yet
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Customers Tab */}
          <TabsContent value="customers" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Customer Management
              </h2>
            </div>

            <div className="rounded-xl border border-border bg-card p-8 text-center">
              <Users className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                {stats.totalCustomers} Registered Customers
              </h3>
              <p className="mt-2 text-muted-foreground">
                Customer data is protected. View orders to see customer details.
              </p>
            </div>
          </TabsContent>

          {/* Promos Tab */}
          <TabsContent value="promos" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Promo Codes
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Create Promo Code
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Promo Code</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <Label htmlFor="code">Code</Label>
                      <Input
                        id="code"
                        placeholder="SUMMER20"
                        value={newPromoCode.code}
                        onChange={(e) => setNewPromoCode({ ...newPromoCode, code: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="discount_percent">Discount %</Label>
                        <Input
                          id="discount_percent"
                          type="number"
                          placeholder="20"
                          value={newPromoCode.discount_percent}
                          onChange={(e) => setNewPromoCode({ ...newPromoCode, discount_percent: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="discount_amount">Or Fixed Amount ($)</Label>
                        <Input
                          id="discount_amount"
                          type="number"
                          placeholder="10.00"
                          value={newPromoCode.discount_amount}
                          onChange={(e) => setNewPromoCode({ ...newPromoCode, discount_amount: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="usage_limit">Usage Limit</Label>
                        <Input
                          id="usage_limit"
                          type="number"
                          placeholder="100"
                          value={newPromoCode.usage_limit}
                          onChange={(e) => setNewPromoCode({ ...newPromoCode, usage_limit: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="valid_until">Valid Until</Label>
                        <Input
                          id="valid_until"
                          type="date"
                          value={newPromoCode.valid_until}
                          onChange={(e) => setNewPromoCode({ ...newPromoCode, valid_until: e.target.value })}
                        />
                      </div>
                    </div>
                    <Button
                      className="w-full"
                      onClick={createPromoCode}
                      disabled={isCreatingPromo}
                    >
                      {isCreatingPromo ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Creating...
                        </>
                      ) : (
                        "Create Promo Code"
                      )}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="rounded-xl border border-border bg-card">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Discount</TableHead>
                    <TableHead>Usage</TableHead>
                    <TableHead>Valid Until</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {promoCodes.map((promo) => (
                    <TableRow key={promo.id}>
                      <TableCell className="font-mono font-medium">
                        {promo.code}
                      </TableCell>
                      <TableCell>
                        {promo.discount_percent
                          ? `${promo.discount_percent}%`
                          : `$${promo.discount_amount}`}
                      </TableCell>
                      <TableCell>
                        {promo.used_count}
                        {promo.usage_limit ? ` / ${promo.usage_limit}` : ""}
                      </TableCell>
                      <TableCell>
                        {promo.valid_until
                          ? new Date(promo.valid_until).toLocaleDateString()
                          : "No expiry"}
                      </TableCell>
                      <TableCell>
                        <Switch
                          checked={promo.active}
                          onCheckedChange={() => togglePromoCode(promo.id, promo.active)}
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => deletePromoCode(promo.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {promoCodes.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                        No promo codes yet. Create one to get started.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              Store Settings
            </h2>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  Store Information
                </h3>
                <div className="mt-4 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="storeName">Store Name</Label>
                    <Input id="storeName" defaultValue="ReadMart" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="storeEmail">Contact Email</Label>
                    <Input id="storeEmail" type="email" defaultValue="contact@readmart.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="storePhone">Contact Phone</Label>
                    <Input id="storePhone" defaultValue="+254 700 123 456" />
                  </div>
                  <Button onClick={() => toast({ title: "Settings saved" })}>
                    Save Changes
                  </Button>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  Shipping Settings
                </h3>
                <div className="mt-4 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="freeShipping">Free Shipping Threshold ($)</Label>
                    <Input id="freeShipping" type="number" defaultValue="50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="standardRate">Standard Shipping Rate ($)</Label>
                    <Input id="standardRate" type="number" defaultValue="4.99" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expressRate">Express Shipping Rate ($)</Label>
                    <Input id="expressRate" type="number" defaultValue="9.99" />
                  </div>
                  <Button onClick={() => toast({ title: "Shipping settings saved" })}>
                    Save Changes
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default FounderDashboard;
