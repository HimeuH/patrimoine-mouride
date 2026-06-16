import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Layout from './components/layout/Layout';
import {
  AboutPage,
  AdminPage,
  HomePage,
  MapPage,
  NotFoundPage,
  ObjectDetailPage,
  ScanPage,
  SiteDetailPage,
  SitesPage,
} from './pages';
import * as ROUTES from './constants/routes';

function RouteTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.18 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <RouteTransition>
          <Routes>
            <Route path={ROUTES.HOME} element={<HomePage />} />
            <Route path={ROUTES.SITES} element={<SitesPage />} />
            <Route path={ROUTES.SITE_DETAIL} element={<SiteDetailPage />} />
            <Route path={ROUTES.OBJECT_DETAIL} element={<ObjectDetailPage />} />
            <Route path={ROUTES.MAP} element={<MapPage />} />
            <Route path={ROUTES.SCAN} element={<ScanPage />} />
            <Route path={ROUTES.ABOUT} element={<AboutPage />} />
            <Route path={ROUTES.ADMIN} element={<AdminPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </RouteTransition>
      </Layout>
    </BrowserRouter>
  );
}
