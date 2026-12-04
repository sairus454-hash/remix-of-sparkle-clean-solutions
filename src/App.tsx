import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { AuthProvider } from "@/hooks/useAuth";
import ProtectedRoute from "@/components/ProtectedRoute";
import ScrollToTop from "@/components/ScrollToTop";
import LegacyLangRedirect from "@/components/LegacyLangRedirect";
import IdleMount from "@/components/IdleMount";
import OptionalFeatureBoundary from "@/components/OptionalFeatureBoundary";
import GoogleTracking from '@/components/GoogleTracking';
const GeoCityRedirect = lazy(() => import("@/components/GeoCityRedirect"));

// Defer non-critical global components — they don't affect FCP/LCP
const SecurityHeaders = lazy(() => import("@/components/SecurityHeaders"));
const PWAUpdatePrompt = lazy(() => import("@/components/PWAUpdatePrompt"));

// Lazy load non-critical UI (mounted only after browser is idle)
const FreeDeliveryBadge = lazy(() => import("@/components/FreeDeliveryBadge"));
const CookieConsent = lazy(() => import("@/components/CookieConsent"));

// Lazy load all pages for code splitting
const Index = lazy(() => import("./pages/Index"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Prices = lazy(() => import("./pages/Prices"));
const Equipment = lazy(() => import("./pages/Equipment"));
const Impregnation = lazy(() => import("./pages/Impregnation"));
const Auto = lazy(() => import("./pages/Auto"));
const Ozone = lazy(() => import("./pages/Ozone"));
const Reviews = lazy(() => import("./pages/Reviews"));
const Contacts = lazy(() => import("./pages/Contacts"));
const Handyman = lazy(() => import("./pages/Handyman"));
const NotFound = lazy(() => import("./pages/NotFound"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const Admin = lazy(() => import("./pages/Admin"));
const ItemStats = lazy(() => import("./pages/ItemStats"));
const Leads = lazy(() => import("./pages/Leads"));
const TrafficStats = lazy(() => import("./pages/TrafficStats"));
const Windows = lazy(() => import("./pages/Windows"));
const Cleaning = lazy(() => import("./pages/Cleaning"));
const FloorCleaning = lazy(() => import("./pages/FloorCleaning"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogArticle = lazy(() => import("./pages/BlogArticle"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const Terms = lazy(() => import("./pages/Terms"));
const Cookies = lazy(() => import("./pages/Cookies"));
const Sitemap = lazy(() => import("./pages/Sitemap"));
const CityPage = lazy(() => import("./pages/CityPage"));
const MattressCleaning = lazy(() => import("./pages/MattressCleaning"));
const SofaCleaning = lazy(() => import("./pages/SofaCleaning"));
const CarUpholsteryGuide = lazy(() => import("./pages/CarUpholsteryGuide"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 min cache
      gcTime: 10 * 60 * 1000,
    },
  },
});

const ADMIN_ROOT = '/admin';

// Admin has no language versions: drop a /ru, /en or /uk prefix and keep the rest of the address.
const LocalizedAdminRedirect = () => {
  const { pathname, search, hash } = useLocation();
  return <Navigate to={pathname.replace(/^\/(ru|en|uk)(?=\/admin)/, '') + search + hash} replace />;
};
const ADMIN_LOGIN = `${ADMIN_ROOT}/login`;

// Subtle loading fallback — no jarring spinner
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center animate-page-loader">
    <div className="w-10 h-10 rounded-full bg-gradient-hero opacity-40" />
  </div>
);

const App = () => {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <LanguageProvider>
          <AuthProvider>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <BrowserRouter>
                <GoogleTracking />
              <Suspense fallback={null}><SecurityHeaders /></Suspense>
                <Suspense fallback={null}><PWAUpdatePrompt /></Suspense>
                <ScrollToTop />
                <LegacyLangRedirect />
                <OptionalFeatureBoundary>
                  <Suspense fallback={null}><GeoCityRedirect /></Suspense>
                </OptionalFeatureBoundary>

                <IdleMount timeout={2500}>
                  <Suspense fallback={null}>
                    <FreeDeliveryBadge />
                  </Suspense>
                </IdleMount>
                <IdleMount timeout={3000}>
                  <Suspense fallback={null}>
                    <CookieConsent />
                  </Suspense>
                </IdleMount>
                
                <Suspense fallback={<PageLoader />}>
                  {(() => {
                    // Define every route once and replicate it under /ru, /en, /uk
                    // so each language has its own indexable URL.
                    const ROUTES: Array<{ path: string; element: JSX.Element }> = [
                      { path: '/', element: <Index /> },
                      { path: '/about', element: <About /> },
                      { path: '/services', element: <Services /> },
                      { path: '/prices', element: <Prices /> },
                      { path: '/equipment', element: <Equipment /> },
                      { path: '/impregnation', element: <Impregnation /> },
                      { path: '/auto', element: <Auto /> },
                      { path: '/ozone', element: <Ozone /> },
                      { path: '/windows', element: <Windows /> },
                      { path: '/cleaning', element: <Cleaning /> },
                      { path: '/floor-cleaning', element: <FloorCleaning /> },
                      { path: '/blog', element: <Blog /> },
                      { path: '/blog/:id', element: <BlogArticle /> },
                      { path: '/handyman', element: <Handyman /> },
                      { path: '/reviews', element: <Reviews /> },
                      { path: '/privacy-policy', element: <PrivacyPolicy /> },
                      { path: '/terms', element: <Terms /> },
                      { path: '/contacts', element: <Contacts /> },
                      { path: '/cookies', element: <Cookies /> },
                      { path: '/sitemap', element: <Sitemap /> },
                      { path: '/city/:slug', element: <CityPage /> },
                      { path: '/pranie-materacy', element: <MattressCleaning /> },
                      { path: '/pranie-kanap', element: <SofaCleaning /> },
                      { path: '/poradnik-prania-tapicerki-samochodowej', element: <CarUpholsteryGuide /> },
                    ];
                    const PREFIXES = ['', '/ru', '/en', '/uk'];
                    return (
                      <Routes>
                        {/* Explicit literal routes (mirrors PL entries above) — kept so static
                            scanners (SEO sitemap audit) can trace these paths without evaluating
                            the PREFIXES x ROUTES loop below. */}
                        <Route path="/" element={<Index />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/prices" element={<Prices />} />
                        <Route path="/equipment" element={<Equipment />} />
                        <Route path="/impregnation" element={<Impregnation />} />
                        <Route path="/auto" element={<Auto />} />
                        <Route path="/ozone" element={<Ozone />} />
                        <Route path="/windows" element={<Windows />} />
                        <Route path="/cleaning" element={<Cleaning />} />
                        <Route path="/floor-cleaning" element={<FloorCleaning />} />
                        <Route path="/blog" element={<Blog />} />
                        <Route path="/blog/:id" element={<BlogArticle />} />
                        <Route path="/handyman" element={<Handyman />} />
                        <Route path="/reviews" element={<Reviews />} />
                        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                        <Route path="/terms" element={<Terms />} />
                        <Route path="/contacts" element={<Contacts />} />
                        <Route path="/cookies" element={<Cookies />} />
                        <Route path="/sitemap" element={<Sitemap />} />
                        <Route path="/city/:slug" element={<CityPage />} />
                        <Route path="/pranie-materacy" element={<MattressCleaning />} />
                        <Route path="/ru/pranie-materacy" element={<MattressCleaning />} />
                        <Route path="/en/pranie-materacy" element={<MattressCleaning />} />
                        <Route path="/uk/pranie-materacy" element={<MattressCleaning />} />
                        <Route path="/pranie-kanap" element={<SofaCleaning />} />
                        <Route path="/ru/pranie-kanap" element={<SofaCleaning />} />
                        <Route path="/en/pranie-kanap" element={<SofaCleaning />} />
                        <Route path="/uk/pranie-kanap" element={<SofaCleaning />} />
                        <Route path="/poradnik-prania-tapicerki-samochodowej" element={<CarUpholsteryGuide />} />
                        <Route path="/ru/poradnik-prania-tapicerki-samochodowej" element={<CarUpholsteryGuide />} />
                        <Route path="/en/poradnik-prania-tapicerki-samochodowej" element={<CarUpholsteryGuide />} />
                        <Route path="/uk/poradnik-prania-tapicerki-samochodowej" element={<CarUpholsteryGuide />} />
                        <Route path="/ru" element={<Index />} />
                        <Route path="/ru/about" element={<About />} />
                        <Route path="/ru/services" element={<Services />} />
                        <Route path="/ru/prices" element={<Prices />} />
                        <Route path="/ru/equipment" element={<Equipment />} />
                        <Route path="/ru/impregnation" element={<Impregnation />} />
                        <Route path="/ru/auto" element={<Auto />} />
                        <Route path="/ru/ozone" element={<Ozone />} />
                        <Route path="/ru/windows" element={<Windows />} />
                        <Route path="/ru/cleaning" element={<Cleaning />} />
                        <Route path="/ru/floor-cleaning" element={<FloorCleaning />} />
                        <Route path="/ru/blog" element={<Blog />} />
                        <Route path="/ru/blog/:id" element={<BlogArticle />} />
                        <Route path="/ru/handyman" element={<Handyman />} />
                        <Route path="/ru/reviews" element={<Reviews />} />
                        <Route path="/ru/privacy-policy" element={<PrivacyPolicy />} />
                        <Route path="/ru/terms" element={<Terms />} />
                        <Route path="/ru/contacts" element={<Contacts />} />
                        <Route path="/ru/cookies" element={<Cookies />} />
                        <Route path="/ru/sitemap" element={<Sitemap />} />
                        <Route path="/ru/city/:slug" element={<CityPage />} />
                        <Route path="/en" element={<Index />} />
                        <Route path="/en/about" element={<About />} />
                        <Route path="/en/services" element={<Services />} />
                        <Route path="/en/prices" element={<Prices />} />
                        <Route path="/en/equipment" element={<Equipment />} />
                        <Route path="/en/impregnation" element={<Impregnation />} />
                        <Route path="/en/auto" element={<Auto />} />
                        <Route path="/en/ozone" element={<Ozone />} />
                        <Route path="/en/windows" element={<Windows />} />
                        <Route path="/en/cleaning" element={<Cleaning />} />
                        <Route path="/en/floor-cleaning" element={<FloorCleaning />} />
                        <Route path="/en/blog" element={<Blog />} />
                        <Route path="/en/blog/:id" element={<BlogArticle />} />
                        <Route path="/en/handyman" element={<Handyman />} />
                        <Route path="/en/reviews" element={<Reviews />} />
                        <Route path="/en/privacy-policy" element={<PrivacyPolicy />} />
                        <Route path="/en/terms" element={<Terms />} />
                        <Route path="/en/contacts" element={<Contacts />} />
                        <Route path="/en/cookies" element={<Cookies />} />
                        <Route path="/en/sitemap" element={<Sitemap />} />
                        <Route path="/en/city/:slug" element={<CityPage />} />
                        <Route path="/uk" element={<Index />} />
                        <Route path="/uk/about" element={<About />} />
                        <Route path="/uk/services" element={<Services />} />
                        <Route path="/uk/prices" element={<Prices />} />
                        <Route path="/uk/equipment" element={<Equipment />} />
                        <Route path="/uk/impregnation" element={<Impregnation />} />
                        <Route path="/uk/auto" element={<Auto />} />
                        <Route path="/uk/ozone" element={<Ozone />} />
                        <Route path="/uk/windows" element={<Windows />} />
                        <Route path="/uk/cleaning" element={<Cleaning />} />
                        <Route path="/uk/floor-cleaning" element={<FloorCleaning />} />
                        <Route path="/uk/blog" element={<Blog />} />
                        <Route path="/uk/blog/:id" element={<BlogArticle />} />
                        <Route path="/uk/handyman" element={<Handyman />} />
                        <Route path="/uk/reviews" element={<Reviews />} />
                        <Route path="/uk/privacy-policy" element={<PrivacyPolicy />} />
                        <Route path="/uk/terms" element={<Terms />} />
                        <Route path="/uk/contacts" element={<Contacts />} />
                        <Route path="/uk/cookies" element={<Cookies />} />
                        <Route path="/uk/sitemap" element={<Sitemap />} />
                        <Route path="/uk/city/:slug" element={<CityPage />} />
                        {PREFIXES.flatMap((prefix) =>
                          ROUTES.map((r) => (
                            <Route
                              key={`${prefix}${r.path}`}
                              path={prefix + (r.path === '/' ? (prefix ? '' : '/') : r.path)}
                              element={r.element}
                            />
                          )),
                        )}
                        {/* Admin stays unprefixed */}
                        <Route path={ADMIN_LOGIN} element={<AdminLogin />} />
                        <Route
                          path={ADMIN_ROOT}
                          element={
                            <ProtectedRoute requireAdmin>
                              <Admin />
                            </ProtectedRoute>
                          }
                        />
                        <Route
                          path={`${ADMIN_ROOT}/leads`}
                          element={
                            <ProtectedRoute requireAdmin>
                              <Leads />
                            </ProtectedRoute>
                          }
                        />
                        <Route
                          path={`${ADMIN_ROOT}/stats`}
                          element={
                            <ProtectedRoute requireAdmin>
                              <ItemStats />
                            </ProtectedRoute>
                          }
                        />
                        <Route
                          path={`${ADMIN_ROOT}/traffic`}
                          element={
                            <ProtectedRoute requireAdmin>
                              <TrafficStats />
                            </ProtectedRoute>
                          }
                        />
                        {['/ru', '/en', '/uk'].flatMap((lp) => [
                          <Route key={`${lp}-admin`} path={`${lp}${ADMIN_ROOT}`} element={<LocalizedAdminRedirect />} />,
                          <Route key={`${lp}-admin-sub`} path={`${lp}${ADMIN_ROOT}/*`} element={<LocalizedAdminRedirect />} />,
                        ])}
                        <Route path="*" element={<NotFound />} />
                      </Routes>
                    );
                  })()}
                </Suspense>
              </BrowserRouter>
            </TooltipProvider>
          </AuthProvider>
        </LanguageProvider>
      </QueryClientProvider>
    </>
  );
};

export default App;
