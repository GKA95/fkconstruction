import React from 'react';
import { RouterProvider, useRouter, AppLink } from './context/RouterContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';
import { FloatingActions } from './components/FloatingActions';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ApproachPage } from './pages/ApproachPage';
import { DiasporaPage } from './pages/DiasporaPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { QuotePage } from './pages/QuotePage';
import { PrivacyPage } from './pages/PrivacyPage';

function PageSwitch() {
  const { pathname } = useRouter();

  if (pathname === '/') return <HomePage />;
  if (pathname === '/about') return <AboutPage />;
  if (pathname === '/services') return <ServicesPage />;
  if (pathname === '/projects') return <ProjectsPage />;
  if (pathname === '/approach') return <ApproachPage />;
  if (pathname === '/diaspora') return <DiasporaPage />;
  if (pathname === '/resources' || pathname.startsWith('/resources/')) {
    return <ResourcesPage />;
  }
  if (pathname === '/faq') return <FaqPage />;
  if (pathname === '/contact') return <ContactPage />;
  if (pathname === '/quote') return <QuotePage />;
  if (pathname === '/privacy') return <PrivacyPage />;

  return (
    <div className="bg-[#F8F7F3] py-24 px-4 text-center space-y-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A437]">404</p>
      <h1 className="font-display text-3xl font-bold text-[#101D2C]">Page Not Found</h1>
      <p className="text-sm text-[#64748B] max-w-md mx-auto">
        The requested page could not be located. Return to the F.K Construction Ltd homepage or
        request a quotation.
      </p>
      <div className="flex justify-center gap-3 pt-2">
        <AppLink
          to="/"
          className="px-5 py-2.5 text-sm font-semibold bg-[#101D2C] text-white hover:bg-[#192B40]"
        >
          Back to Home
        </AppLink>
        <AppLink
          to="/quote"
          className="px-5 py-2.5 text-sm font-semibold bg-[#D4A437] text-[#101D2C] hover:bg-[#c3942c]"
        >
          Request a Quotation
        </AppLink>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-[#F8F7F3] text-[#101D2C]">
        <Header />
        <main className="flex-1">
          <PageSwitch />
        </main>
        <Footer />
        <MobileBottomBar />
        <FloatingActions />
      </div>
    </RouterProvider>
  );
}
