import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Brand from "./pages/Brand";
import Order from "./pages/Order";
import Cart from "./pages/Cart";
import Share from "./pages/Share";
import OrderStatus from "./pages/OrderStatus";
import StoreMap from "./pages/StoreMap";

// Admin Pages
import AdminLogin from "./pages/admin/Login";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminOrders from "./pages/admin/Orders";
import AdminOrderDetail from "./pages/admin/AdminOrderDetail";
import AdminSummary from "./pages/admin/Summary";
import AdminHistory from "./pages/admin/History";
import AdminLosses from "./pages/admin/Losses";
import AdminProducts from "./pages/admin/Products";
import AdminInventory from "./pages/admin/Inventory";
import AdminCosts from "./pages/admin/Costs";
import AdminProfit from "./pages/admin/Profit";

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path={"/"} component={Home} />
      <Route path={"/brand"} component={Brand} />
      <Route path={"/order"} component={Order} />
      <Route path={"/cart"} component={Cart} />
      <Route path={"/share"} component={Share} />
      <Route path={"/order-query"} component={OrderStatus} />
      <Route path={"/status"} component={OrderStatus} />   
      <Route path={"/map"} component={StoreMap} />

      {/* Admin Routes */}
      <Route path={"/admin/login"} component={AdminLogin} />
      <Route path={"/admin/dashboard"} component={AdminDashboard} />
      <Route path={"/admin/orders"} component={AdminOrders} />
      <Route path={"/admin/orders/:id"} component={AdminOrderDetail} />
      <Route path={"/admin/summary"} component={AdminSummary} />
      <Route path={"/admin/history"} component={AdminHistory} />
      <Route path={"/admin/losses"} component={AdminLosses} />
      <Route path={"/admin/products"} component={AdminProducts} />
      <Route path={"/admin/inventory"} component={AdminInventory} />
      <Route path={"/admin/costs"} component={AdminCosts} />
      <Route path={"/admin/profit"} component={AdminProfit} />

      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
