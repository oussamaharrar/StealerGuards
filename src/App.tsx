import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CoreServices } from './components/CoreServices';
import { HowItWorks } from './components/HowItWorks';
import { InteractiveExposureChecker } from './components/InteractiveExposureChecker';
import { MalwareMatrix } from './components/MalwareMatrix';
import { SocPlaybookSimulator } from './components/SocPlaybookSimulator';
import { PricingSection } from './components/PricingSection';
import { BreachReportingSection } from './components/BreachReportingSection';
import { SecurityComplianceFooter } from './components/SecurityComplianceFooter';
import { CookieConsentBanner } from './components/CookieConsentBanner';

// Modals
import { AuditRequestModal } from './components/modals/AuditRequestModal';
import { EmergencyBreachModal } from './components/modals/EmergencyBreachModal';
import { MalwareDossierModal } from './components/modals/MalwareDossierModal';
import { SampleReportModal } from './components/modals/SampleReportModal';
import { CookiePolicyModal, CookiePreferences } from './components/modals/CookiePolicyModal';
import { SitemapModal } from './components/modals/SitemapModal';
import { AiArchiveModal } from './components/modals/AiArchiveModal';

import { DomainExposureResult, MalwareIntel, PricingPlan } from './types';

const DEFAULT_COOKIE_PREFS: CookiePreferences = {
  strictlyNecessary: true,
  sessionDefense: true,
  threatAnalytics: true,
  functionalPrefs: true
};

export const App: React.FC = () => {
  // Modal states
  const [auditModalOpen, setAuditModalOpen] = useState<boolean>(false);
  const [auditPresetDomain, setAuditPresetDomain] = useState<string>('');
  
  const [emergencyModalOpen, setEmergencyModalOpen] = useState<boolean>(false);
  
  const [selectedMalwareDossier, setSelectedMalwareDossier] = useState<MalwareIntel | null>(null);
  const [selectedReportPreview, setSelectedReportPreview] = useState<DomainExposureResult | null>(null);

  // New Modals: Sitemap, AI Archive, Cookie Policy
  const [sitemapModalOpen, setSitemapModalOpen] = useState<boolean>(false);
  const [aiArchiveModalOpen, setAiArchiveModalOpen] = useState<boolean>(false);
  const [cookieModalOpen, setCookieModalOpen] = useState<boolean>(false);

  // Cookie consent state
  const [cookiePrefs, setCookiePrefs] = useState<CookiePreferences>(DEFAULT_COOKIE_PREFS);
  const [hasConsentedCookies, setHasConsentedCookies] = useState<boolean>(true); // start true to check storage

  useEffect(() => {
    try {
      const stored = localStorage.getItem('sg_cookie_prefs');
      if (stored) {
        setCookiePrefs(JSON.parse(stored));
        setHasConsentedCookies(true);
      } else {
        setHasConsentedCookies(false);
      }
    } catch {
      setHasConsentedCookies(false);
    }
  }, []);

  const handleSaveCookiePreferences = (newPrefs: CookiePreferences) => {
    setCookiePrefs(newPrefs);
    setHasConsentedCookies(true);
    try {
      localStorage.setItem('sg_cookie_prefs', JSON.stringify(newPrefs));
    } catch (e) {
      console.warn('Unable to persist cookie prefs', e);
    }
  };

  const handleAcceptAllCookies = () => {
    const allEnabled: CookiePreferences = {
      strictlyNecessary: true,
      sessionDefense: true,
      threatAnalytics: true,
      functionalPrefs: true
    };
    handleSaveCookiePreferences(allEnabled);
  };

  const handleRejectNonEssentialCookies = () => {
    const essentialOnly: CookiePreferences = {
      strictlyNecessary: true,
      sessionDefense: false,
      threatAnalytics: false,
      functionalPrefs: false
    };
    handleSaveCookiePreferences(essentialOnly);
  };

  const handleOpenAuditModal = (presetDomain?: string) => {
    setAuditPresetDomain(presetDomain || '');
    setAuditModalOpen(true);
  };

  const handleOpenEmergencyModal = () => {
    setEmergencyModalOpen(true);
  };

  const handleSelectMalware = (intel: MalwareIntel) => {
    setSelectedMalwareDossier(intel);
  };

  const handleOpenReportModal = (report: DomainExposureResult) => {
    setSelectedReportPreview(report);
  };

  const handleSelectPricingPlan = (_plan: PricingPlan) => {
    setAuditModalOpen(true);
  };

  const handleNavigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Navbar */}
      <Navbar
        onOpenAuditModal={handleOpenAuditModal}
        onOpenEmergencyModal={handleOpenEmergencyModal}
        onOpenSitemapModal={() => setSitemapModalOpen(true)}
        onOpenAiArchiveModal={() => setAiArchiveModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section + Live Threat Feed Terminal */}
        <HeroSection
          onOpenAuditModal={() => handleOpenAuditModal()}
          onOpenEmergencyModal={handleOpenEmergencyModal}
        />

        {/* 2. Core Services (The 3 Pivots) */}
        <CoreServices
          onOpenAuditModal={() => handleOpenAuditModal()}
          onOpenEmergencyModal={handleOpenEmergencyModal}
        />

        {/* 3. How It Works (3-Step Ingestion & Remediation Lifecycle) */}
        <HowItWorks
          onOpenAuditModal={() => handleOpenAuditModal()}
        />

        {/* 4. Interactive Domain Exposure Checker & Live Report Preview */}
        <InteractiveExposureChecker
          onOpenAuditModal={handleOpenAuditModal}
          onOpenReportModal={handleOpenReportModal}
        />

        {/* 5. Malware Strains Matrix & Reverse Engineering Radar */}
        <MalwareMatrix
          onSelectMalware={handleSelectMalware}
          onOpenAuditModal={() => handleOpenAuditModal()}
        />

        {/* 6. SOC Automation & IdP Webhook Simulator */}
        <SocPlaybookSimulator
          onOpenAuditModal={() => handleOpenAuditModal()}
        />

        {/* 7. B2B Pricing Plans, SLAs, and Retainers */}
        <PricingSection
          onSelectPlan={handleSelectPricingPlan}
          onOpenAuditModal={() => handleOpenAuditModal()}
        />

        {/* 8. Breach Reporting & Intake Contact Form */}
        <BreachReportingSection
          onOpenEmergencyModal={handleOpenEmergencyModal}
        />
      </main>

      {/* Security & Compliance Footer */}
      <SecurityComplianceFooter
        onOpenAuditModal={() => handleOpenAuditModal()}
        onOpenEmergencyModal={handleOpenEmergencyModal}
        onOpenCookieModal={() => setCookieModalOpen(true)}
        onOpenSitemapModal={() => setSitemapModalOpen(true)}
        onOpenAiArchiveModal={() => setAiArchiveModalOpen(true)}
      />

      {/* GDPR / CCPA Cookie Consent Banner */}
      <CookieConsentBanner
        hasConsented={hasConsentedCookies}
        onAcceptAll={handleAcceptAllCookies}
        onRejectNonEssential={handleRejectNonEssentialCookies}
        onOpenSettings={() => setCookieModalOpen(true)}
      />

      {/* Interactive Modals */}
      <AuditRequestModal
        isOpen={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
        presetDomain={auditPresetDomain}
      />

      <EmergencyBreachModal
        isOpen={emergencyModalOpen}
        onClose={() => setEmergencyModalOpen(false)}
      />

      <MalwareDossierModal
        intel={selectedMalwareDossier}
        onClose={() => setSelectedMalwareDossier(null)}
        onOpenAuditModal={() => {
          setSelectedMalwareDossier(null);
          handleOpenAuditModal();
        }}
      />

      <SampleReportModal
        report={selectedReportPreview}
        onClose={() => setSelectedReportPreview(null)}
        onOpenAuditModal={() => {
          setSelectedReportPreview(null);
          handleOpenAuditModal(selectedReportPreview?.domain);
        }}
      />

      {/* Cookie Privacy Policy & Settings Modal */}
      <CookiePolicyModal
        isOpen={cookieModalOpen}
        onClose={() => setCookieModalOpen(false)}
        preferences={cookiePrefs}
        onSavePreferences={handleSaveCookiePreferences}
      />

      {/* Google Search Sitemap & Index Modal */}
      <SitemapModal
        isOpen={sitemapModalOpen}
        onClose={() => setSitemapModalOpen(false)}
        onNavigateSection={handleNavigateSection}
      />

      {/* AI & LLM Model Archive Knowledge Vault Modal */}
      <AiArchiveModal
        isOpen={aiArchiveModalOpen}
        onClose={() => setAiArchiveModalOpen(false)}
      />
    </div>
  );
};

export default App;

