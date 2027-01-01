import { BrowserRouter, Routes, Route } from 'react-router-dom'
import CookieBanner from './components/CookieBanner'
import HomePage from './pages/HomePage'
import AutophagyCalculatorPage from './pages/AutophagyCalculatorPage'
import CatholicFastingRulesPage from './pages/CatholicFastingRulesPage'
import ZeroAlternativePage from './pages/ZeroAlternativePage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import TermsConditionsPage from './pages/TermsConditionsPage'
import ContactPage from './pages/ContactPage'
import BlogPage from './pages/BlogPage'
import BlogPostPage from './pages/BlogPostPage'
import ReportAuditPage from './pages/ReportAuditPage'
import NotFoundPage from './pages/NotFoundPage'

export function AppRoutes() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/autophagy-calculator" element={<AutophagyCalculatorPage />} />
        <Route path="/catholic-fasting-rules" element={<CatholicFastingRulesPage />} />
        <Route path="/zero-alternative" element={<ZeroAlternativePage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/report-audit" element={<ReportAuditPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <CookieBanner />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
