import React from "react";
import { Toaster } from "@/components/ui/sonner";
import { Toaster as ShadcnToaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { RFQCartProvider } from "@/contexts/RFQCartContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Layout from "@/components/Layout";
import IndustryHome from "./pages/IndustryHome";
import CollectionPage from "./pages/CollectionPage";
import Index from "./pages/Index";
import HomePage from "./pages/HomePage";
import AboutPage, { HowItWorks } from "./pages/AboutPage";
import SupportPage, { EnquiryPage } from "./pages/SupportPage";
import NotFound from "./pages/NotFound";
import { RoleBasedRoute } from "./components/RoleBasedRoute";

const JodhpurDirectory = React.lazy(() => import("./pages/JodhpurDirectory"));
const RFQPage = React.lazy(() => import("./pages/RFQPage"));
const ProductsPage = React.lazy(() => import("./pages/ProductsPage"));
const SuppliersPage = React.lazy(() => import("./pages/SuppliersPage"));
const SupplierProfilePage = React.lazy(() => import("./pages/SupplierProfilePage"));
const SupplierPortfolioPage = React.lazy(() => import("./pages/SupplierPortfolioPage"));
const ManufacturersPage = React.lazy(() => import("./pages/ManufacturersPage"));
const ManufacturerProfilePage = React.lazy(() => import("./pages/ManufacturerProfilePage"));
const CastingsPage = React.lazy(() => import("./pages/CastingsPage"));
const TermsPage = React.lazy(() => import("./pages/TermsPage"));
const PrivacyPolicyPage = React.lazy(() => import("./pages/PrivacyPolicyPage"));
const RFQDashboard = React.lazy(() => import("./pages/RFQDashboard"));
const QuoteDetailsPage = React.lazy(() => import("./pages/QuoteDetailsPage"));
const AuthPage = React.lazy(() => import("./pages/AuthPage"));
const ForgotPasswordPage = React.lazy(() => import("./pages/ForgotPasswordPage"));
const ResetPasswordPage = React.lazy(() => import("./pages/ResetPasswordPage"));
const AdminPanel = React.lazy(() => import("./pages/AdminPanel"));
const AdminProductsPage = React.lazy(() => import("./pages/AdminProductsPage"));
const AdminBulkProductImport = React.lazy(() => import("./pages/AdminBulkProductImport"));
const AdminCategoriesPage = React.lazy(() => import("./pages/AdminCategoriesPage"));
const AdminDashboard = React.lazy(() => import("./pages/AdminDashboard"));
const AdminRFQManagement = React.lazy(() => import("./pages/AdminRFQManagement"));
const AdminOrderManagement = React.lazy(() => import("./pages/AdminOrderManagement"));
const AdminFilesPage = React.lazy(() => import("./pages/AdminFilesPage"));
const AdminVendorImportPage = React.lazy(() => import("./pages/AdminVendorImportPage"));
const RFQResponses = React.lazy(() => import("./pages/RFQResponses"));
const UserDashboard = React.lazy(() => import("./pages/UserDashboard"));
const SupplierUnifiedDashboard = React.lazy(() => import("./pages/SupplierUnifiedDashboard"));
const SourcingAssistantPage = React.lazy(() => import("./pages/SourcingAssistantPage"));
const SupplierProducts = React.lazy(() => import("./pages/SupplierProducts"));
const CreateQuotePage = React.lazy(() => import("./pages/CreateQuotePage"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes
    },
  },
});

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <ShadcnToaster />
        <BrowserRouter>
          <AuthProvider>
          <RFQCartProvider>
            <React.Suspense fallback={<div role="status" className="frame py-16 text-muted-foreground">Loading page…</div>}>
            <Routes>
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />
              <Route path="/" element={<Layout><Index /></Layout>} />
              <Route path="/home" element={<Layout><IndustryHome /></Layout>} />
              <Route path="/engineering/:category?" element={<Layout><HomePage /></Layout>} />
              <Route path="/furniture/jodhpur/manufacturers/:id?" element={<Layout><JodhpurDirectory /></Layout>} />
              {["/furniture", "/handicrafts", "/furniture/jodhpur"].map(path =>
                <Route key={path} path={path} element={<Layout><CollectionPage key={path} /></Layout>} />
              )}
              <Route path="/products" element={<Layout><ProductsPage /></Layout>} />
              <Route path="/suppliers" element={<Layout><SuppliersPage /></Layout>} />
              <Route path="/suppliers/:id" element={<Layout><SupplierProfilePage /></Layout>} />
              <Route path="/s/:username" element={<Layout><SupplierPortfolioPage /></Layout>} />
              <Route path="/manufacturers" element={<Layout><ManufacturersPage /></Layout>} />
              <Route path="/manufacturers/:slug" element={<Layout><ManufacturerProfilePage /></Layout>} />
              <Route path="/castings" element={<Layout><CastingsPage /></Layout>} />
              <Route path="/how-it-works" element={<Layout><HowItWorks /></Layout>} />
              <Route path="/enquiry" element={<Layout><EnquiryPage /></Layout>} />
              <Route path="/about" element={<Layout><AboutPage /></Layout>} />
              <Route path="/support" element={<Layout><SupportPage /></Layout>} />
              <Route path="/terms" element={<Layout><TermsPage /></Layout>} />
              <Route path="/policy" element={<Layout><PrivacyPolicyPage /></Layout>} />
              <Route path="/sourcing-assistant" element={<Layout><SourcingAssistantPage /></Layout>} />
              
              {/* Protected Routes */}
              <Route path="/user-dashboard" element={<RoleBasedRoute allowedRoles={['customer', 'supplier', 'admin']}><Layout><UserDashboard /></Layout></RoleBasedRoute>} />
              <Route path="/rfq" element={<RoleBasedRoute allowedRoles={['customer']}><Layout><RFQPage /></Layout></RoleBasedRoute>} />
              {/* Admin Routes */}
              <Route path="/admin" element={<RoleBasedRoute allowedRoles={['admin']}><AdminDashboard /></RoleBasedRoute>} />
              <Route path="/admin/dashboard" element={<RoleBasedRoute allowedRoles={['admin']}><AdminDashboard /></RoleBasedRoute>} />
              <Route path="/admin/users" element={<RoleBasedRoute allowedRoles={['admin']}><AdminPanel /></RoleBasedRoute>} />
              <Route path="/admin/rfqs" element={<RoleBasedRoute allowedRoles={['admin']}><AdminRFQManagement /></RoleBasedRoute>} />
              <Route path="/admin/products" element={<RoleBasedRoute allowedRoles={['admin']}><Layout><AdminProductsPage /></Layout></RoleBasedRoute>} />
              <Route path="/admin/products/import" element={<RoleBasedRoute allowedRoles={['admin']}><Layout><AdminBulkProductImport /></Layout></RoleBasedRoute>} />
              <Route path="/admin/categories" element={<RoleBasedRoute allowedRoles={['admin']}><AdminCategoriesPage /></RoleBasedRoute>} />
              <Route path="/admin/orders" element={<RoleBasedRoute allowedRoles={['admin']}><AdminOrderManagement /></RoleBasedRoute>} />
              <Route path="/admin/files" element={<RoleBasedRoute allowedRoles={['admin']}><AdminFilesPage /></RoleBasedRoute>} />
              <Route path="/admin/vendors/import" element={<RoleBasedRoute allowedRoles={['admin']}><AdminVendorImportPage /></RoleBasedRoute>} />
              
              {/* Legacy admin routes for backwards compatibility */}
              <Route path="/admin-panel" element={<RoleBasedRoute allowedRoles={['admin']}><AdminPanel /></RoleBasedRoute>} />
              <Route path="/admin-products" element={<RoleBasedRoute allowedRoles={['admin']}><Layout><AdminProductsPage /></Layout></RoleBasedRoute>} />
              <Route path="/supplier-dashboard" element={<RoleBasedRoute allowedRoles={['supplier']}><Layout><SupplierUnifiedDashboard /></Layout></RoleBasedRoute>} />
              <Route path="/supplier-products" element={<RoleBasedRoute allowedRoles={['supplier']}><Layout><SupplierProducts /></Layout></RoleBasedRoute>} />
              <Route path="/rfq-responses" element={<RoleBasedRoute allowedRoles={['supplier']}><Layout><RFQResponses /></Layout></RoleBasedRoute>} />
              <Route path="/quote/create/:id" element={<RoleBasedRoute allowedRoles={['supplier']}><Layout><CreateQuotePage /></Layout></RoleBasedRoute>} />
              <Route path="/rfq/:id" element={<ProtectedRoute><Layout><QuoteDetailsPage /></Layout></ProtectedRoute>} />
              <Route path="/rfq-dashboard" element={<ProtectedRoute><Layout><RFQDashboard /></Layout></ProtectedRoute>} />
              <Route path="/quote/:id" element={<ProtectedRoute><Layout><QuoteDetailsPage /></Layout></ProtectedRoute>} />
              <Route path="*" element={<Layout><NotFound /></Layout>} />
            </Routes>
            </React.Suspense>
          </RFQCartProvider>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
