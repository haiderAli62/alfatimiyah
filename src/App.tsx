/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Button } from './components/Button';
import { MainLayout } from './layouts/MainLayout';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { AeoPage } from './pages/services/AeoPage';
import { AiServicesPage } from './pages/services/AiServicesPage';
import { CustomSoftwarePage } from './pages/services/CustomSoftwarePage';
import { SeoPage } from './pages/services/SeoPage';
import { SocialMediaPage } from './pages/services/SocialMediaPage';
import { WebsiteDevelopmentPage } from './pages/services/WebsiteDevelopmentPage';
import { TermsPage } from './pages/TermsPage';

function NotFoundPage() {
  return (
    <section className="py-24 sm:py-32">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <p className="font-mono text-sm text-[#22D3EE] mb-3">404</p>
        <h1 className="font-display text-4xl font-bold text-white">
          Page Not Found
        </h1>
        <p className="mt-4 text-base text-[#A1A1AA]">
          The page you requested could not be found. Return to the homepage or contact our team directly.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button to="/" variant="primary" size="md">
            Back to Home
          </Button>
          <Button to="/contact" variant="secondary" size="md">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services/website-development" element={<WebsiteDevelopmentPage />} />
          <Route path="/services/seo" element={<SeoPage />} />
          <Route path="/services/aeo" element={<AeoPage />} />
          <Route path="/services/social-media-management" element={<SocialMediaPage />} />
          <Route path="/services/custom-software-solutions" element={<CustomSoftwarePage />} />
          <Route path="/services/ai-services" element={<AiServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}
