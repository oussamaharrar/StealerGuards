export type SeverityLevel = 'critical' | 'high' | 'medium' | 'low' | 'info';

export type StealerStrain = 'LummaC2' | 'Vidar' | 'RedLine' | 'Stealc' | 'Raccoon' | 'Meduza' | 'Meta' | 'Unknown';

export interface ThreatFeedItem {
  id: string;
  timestamp: string;
  source: string;
  sourceType: 'telegram' | 'darkweb' | 'stealer_cloud' | 'paste_site';
  channelName?: string;
  strain: StealerStrain;
  infectedHost: string;
  ipLocation: string;
  countryCode: string;
  domainTarget: string;
  victimEmail: string;
  maskedPassword: string;
  sessionTokensFound: number;
  cookieTypes: string[];
  severity: SeverityLevel;
  actionTaken: 'Token Revocation Queued' | 'Alert Dispatched' | 'Session Invalidated' | 'Under Analysis';
}

export interface DomainExposureResult {
  domain: string;
  scanTimestamp: string;
  threatScore: number; // 0-100
  riskLevel: 'CRITICAL' | 'HIGH' | 'ELEVATED' | 'LOW';
  summary: string;
  totalExposedCredentials: number;
  activeSessionCookiesCount: number;
  infectedEndpointsCount: number;
  stealerFamilyBreakdown: {
    strain: StealerStrain;
    percentage: number;
    count: number;
  }[];
  exposedDepartments: {
    name: string;
    exposedCount: number;
    risk: SeverityLevel;
  }[];
  compromisedCredentialsSample: {
    id: string;
    email: string;
    maskedSecret: string;
    source: string;
    dateDetected: string;
    stealer: string;
    hostname: string;
    hasActiveCookie: boolean;
    cookieType?: string;
    status: 'EXPIRED' | 'CRITICAL_ACTIVE' | 'NEUTRALIZED';
  }[];
  exposedServices: string[];
  suggestedActions: string[];
}

export interface MalwareIntel {
  id: string;
  strain: StealerStrain;
  version: string;
  c2Type: string;
  prevalence: 'Extremely High' | 'High' | 'Surging' | 'Moderate';
  activeTargets: string[];
  deliveryMethods: string[];
  signatureFeatures: string[];
  yaraRule: string;
  recentTelemetry: string;
  description: string;
  iocs: {
    c2Ips: string[];
    fileHashes: string[];
  };
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  priceMonthly: number;
  priceAnnual: number;
  isPopular?: boolean;
  idealFor: string;
  features: string[];
  containmentSla: string;
  domainsMonitored: string;
  ctaText: string;
}

export interface SocIntegration {
  id: string;
  name: string;
  category: 'IdP & SSO' | 'SIEM & SOAR' | 'EDR & XDR' | 'Communication';
  iconName: string;
  status: 'Connected' | 'Ready' | 'Real-time Webhook';
  description: string;
}
