import { ThreatFeedItem, DomainExposureResult, MalwareIntel, PricingPlan, SocIntegration } from '../types';

export const LIVE_THREAT_FEED_STREAM: ThreatFeedItem[] = [
  {
    id: 'TID-98241',
    timestamp: 'Just now',
    source: 'Telegram Channel: @DarkLogs_VIP_Drops',
    sourceType: 'telegram',
    channelName: 'DarkLogs VIP Influx #412',
    strain: 'LummaC2',
    infectedHost: 'DESKTOP-8K4F9Q (Win11 Pro)',
    ipLocation: 'Frankfurt, Germany',
    countryCode: 'DE',
    domainTarget: 'enterprise-corp.com',
    victimEmail: 'dev.ops@enterprise-corp.com',
    maskedPassword: 'P4s************!',
    sessionTokensFound: 4,
    cookieTypes: ['_Secure-next-auth.session-token', 'okta_session_id', 'AWS_SSO_BEARER', 'gh_enterprise_session'],
    severity: 'critical',
    actionTaken: 'Session Invalidated'
  },
  {
    id: 'TID-98240',
    timestamp: '12s ago',
    source: 'Stealer Cloud: DropBox-MegaLeak-v9',
    sourceType: 'stealer_cloud',
    strain: 'Vidar',
    infectedHost: 'CORP-LAPTOP-M9 (Win10 Enterprise)',
    ipLocation: 'Dallas, USA',
    countryCode: 'US',
    domainTarget: 'fintech-apex.io',
    victimEmail: 'cfo.office@fintech-apex.io',
    maskedPassword: 'Fin************#9',
    sessionTokensFound: 6,
    cookieTypes: ['azure_entra_id_token', 'salesforce_sid', 'slack_auth_d'],
    severity: 'critical',
    actionTaken: 'Token Revocation Queued'
  },
  {
    id: 'TID-98239',
    timestamp: '28s ago',
    source: 'Dark Web Forum: XSS / BreachForums Drop',
    sourceType: 'darkweb',
    strain: 'Stealc',
    infectedHost: 'ENGINEER-PC-01 (Win11)',
    ipLocation: 'London, United Kingdom',
    countryCode: 'GB',
    domainTarget: 'cloudscale-health.com',
    victimEmail: 'lead.sec@cloudscale-health.com',
    maskedPassword: 'Sec************@',
    sessionTokensFound: 3,
    cookieTypes: ['google_sso_session', 'jira_crowd_token', 'grafana_sess'],
    severity: 'critical',
    actionTaken: 'Alert Dispatched'
  },
  {
    id: 'TID-98238',
    timestamp: '45s ago',
    source: 'Telegram Channel: @LummaPrivateCloud_Auto',
    sourceType: 'telegram',
    channelName: 'Lumma Private Logs Feed #89',
    strain: 'LummaC2',
    infectedHost: 'WIN-SRV-DEV44 (Win10)',
    ipLocation: 'Toronto, Canada',
    countryCode: 'CA',
    domainTarget: 'defensecyber-corp.com',
    victimEmail: 'a.morrison@defensecyber-corp.com',
    maskedPassword: 'Adm************2',
    sessionTokensFound: 5,
    cookieTypes: ['okta_auth_cookie', 'gitlab_session', 'aws_access_key_stolen'],
    severity: 'critical',
    actionTaken: 'Session Invalidated'
  },
  {
    id: 'TID-98237',
    timestamp: '1m ago',
    source: 'Telegram Channel: @RedLine_HQ_Dumps',
    sourceType: 'telegram',
    channelName: 'RedLine Stealer Global Logs',
    strain: 'RedLine',
    infectedHost: 'DESKTOP-A1B2C3D (Win10)',
    ipLocation: 'Singapore',
    countryCode: 'SG',
    domainTarget: 'asia-logistics.net',
    victimEmail: 'ops.dispatch@asia-logistics.net',
    maskedPassword: 'Log************$',
    sessionTokensFound: 2,
    cookieTypes: ['workday_sso_token', 'm365_exchange_token'],
    severity: 'high',
    actionTaken: 'Alert Dispatched'
  },
  {
    id: 'TID-98236',
    timestamp: '1m 20s ago',
    source: 'Stealer Cloud: LummaC2 v4.8 Auto-Harvester',
    sourceType: 'stealer_cloud',
    strain: 'LummaC2',
    infectedHost: 'RESEARCH-NODE-03 (Win11)',
    ipLocation: 'Stockholm, Sweden',
    countryCode: 'SE',
    domainTarget: 'biotech-pharma.org',
    victimEmail: 'dr.vance@biotech-pharma.org',
    maskedPassword: 'Bio************9',
    sessionTokensFound: 4,
    cookieTypes: ['docusign_session', 'sharepoint_saml_token'],
    severity: 'critical',
    actionTaken: 'Token Revocation Queued'
  },
  {
    id: 'TID-98235',
    timestamp: '2m ago',
    source: 'Dark Web Forum: RussianMarket Stealer DB',
    sourceType: 'darkweb',
    strain: 'Meduza',
    infectedHost: 'MAC-PARALLELS-WIN11',
    ipLocation: 'Amsterdam, Netherlands',
    countryCode: 'NL',
    domainTarget: 'crypto-vault.co',
    victimEmail: 'treasury@crypto-vault.co',
    maskedPassword: 'Cry************!',
    sessionTokensFound: 8,
    cookieTypes: ['binance_auth_cookie', 'coinbase_session_id', 'ledger_extension_token'],
    severity: 'critical',
    actionTaken: 'Session Invalidated'
  },
  {
    id: 'TID-98234',
    timestamp: '2m 40s ago',
    source: 'Telegram Channel: @RaccoonLeaksDaily',
    sourceType: 'telegram',
    channelName: 'Raccoon Logs Archive #22',
    strain: 'Raccoon',
    infectedHost: 'MARKETING-MAC-VIRTUAL',
    ipLocation: 'Sydney, Australia',
    countryCode: 'AU',
    domainTarget: 'globalbrand-media.com',
    victimEmail: 'campaigns@globalbrand-media.com',
    maskedPassword: 'Mar************5',
    sessionTokensFound: 3,
    cookieTypes: ['hubspot_sso', 'google_ads_manager'],
    severity: 'medium',
    actionTaken: 'Under Analysis'
  }
];

export const PRESET_DOMAIN_REPORTS: Record<string, DomainExposureResult> = {
  'fintech-apex.io': {
    domain: 'fintech-apex.io',
    scanTimestamp: new Date().toISOString(),
    threatScore: 84,
    riskLevel: 'CRITICAL',
    summary: 'Multiple active high-privilege session cookies and 28 corporate mail:pass pairs identified across 14 Telegram stealer drop channels.',
    totalExposedCredentials: 28,
    activeSessionCookiesCount: 11,
    infectedEndpointsCount: 9,
    stealerFamilyBreakdown: [
      { strain: 'LummaC2', percentage: 48, count: 13 },
      { strain: 'Vidar', percentage: 26, count: 7 },
      { strain: 'Stealc', percentage: 15, count: 5 },
      { strain: 'RedLine', percentage: 11, count: 3 }
    ],
    exposedDepartments: [
      { name: 'DevOps & Cloud Engineering', exposedCount: 12, risk: 'critical' },
      { name: 'Executive & C-Suite', exposedCount: 4, risk: 'critical' },
      { name: 'Finance & Payments', exposedCount: 8, risk: 'high' },
      { name: 'Customer Support', exposedCount: 4, risk: 'medium' }
    ],
    compromisedCredentialsSample: [
      {
        id: 'EX-01',
        email: 'cfo.office@fintech-apex.io',
        maskedSecret: 'Apex************9',
        source: 'Telegram @LummaPrivateCloud_Auto',
        dateDetected: '2 hours ago',
        stealer: 'LummaC2 v4.8',
        hostname: 'DESKTOP-CFO-W11',
        hasActiveCookie: true,
        cookieType: 'Azure Entra ID SSO / Workday Token',
        status: 'CRITICAL_ACTIVE'
      },
      {
        id: 'EX-02',
        email: 'lead.architect@fintech-apex.io',
        maskedSecret: 'K8s************!',
        source: 'Stealer Cloud: DropBox-MegaLeak',
        dateDetected: 'Yesterday',
        stealer: 'Vidar v5.2',
        hostname: 'DEV-LAPTOP-X1',
        hasActiveCookie: true,
        cookieType: 'AWS Console IAM / GitHub Enterprise',
        status: 'CRITICAL_ACTIVE'
      },
      {
        id: 'EX-03',
        email: 'payments-lead@fintech-apex.io',
        maskedSecret: 'Str************@',
        source: 'Dark Web BreachForums Drop',
        dateDetected: '3 days ago',
        stealer: 'Stealc v2.0',
        hostname: 'FIN-WS-094',
        hasActiveCookie: false,
        cookieType: 'Stripe Dashboard Bearer (Revoked)',
        status: 'EXPIRED'
      },
      {
        id: 'EX-04',
        email: 'dev.deploy@fintech-apex.io',
        maskedSecret: 'Git************4',
        source: 'Telegram @RedLine_HQ_Dumps',
        dateDetected: '5 days ago',
        stealer: 'RedLine',
        hostname: 'CORP-HOME-PC',
        hasActiveCookie: false,
        cookieType: 'GitLab Session Token',
        status: 'NEUTRALIZED'
      }
    ],
    exposedServices: ['Okta SSO', 'Azure Active Directory', 'AWS Cloud Console', 'GitHub Enterprise', 'Salesforce CRM', 'Slack Enterprise Grid'],
    suggestedActions: [
      'Trigger instant session invalidation for 11 active Okta/Azure tokens via StealerGuards API.',
      'Enforce hardware FIDO2 MFA on infected endpoint hostnames DESKTOP-CFO-W11 and DEV-LAPTOP-X1.',
      'Deploy post-compromise malware sweep on BYOD devices connected to corporate VPN.',
      'Rotate AWS IAM Access Keys exfiltrated via Chrome SQLite cookie database.'
    ]
  },
  'cloudscale-health.com': {
    domain: 'cloudscale-health.com',
    scanTimestamp: new Date().toISOString(),
    threatScore: 68,
    riskLevel: 'HIGH',
    summary: '17 credentials detected in stealer logs with 5 live session tokens granting direct access to clinical EHR and internal JIRA systems.',
    totalExposedCredentials: 17,
    activeSessionCookiesCount: 5,
    infectedEndpointsCount: 6,
    stealerFamilyBreakdown: [
      { strain: 'LummaC2', percentage: 55, count: 9 },
      { strain: 'Stealc', percentage: 30, count: 5 },
      { strain: 'Vidar', percentage: 15, count: 3 }
    ],
    exposedDepartments: [
      { name: 'Clinical IT Operations', exposedCount: 7, risk: 'critical' },
      { name: 'HIPAA Compliance Staff', exposedCount: 4, risk: 'high' },
      { name: 'Patient Billing', exposedCount: 6, risk: 'medium' }
    ],
    compromisedCredentialsSample: [
      {
        id: 'EX-11',
        email: 'hipaa.officer@cloudscale-health.com',
        maskedSecret: 'Med************$',
        source: 'Telegram @DarkLogs_VIP_Drops',
        dateDetected: '4 hours ago',
        stealer: 'LummaC2',
        hostname: 'CLINICAL-ADM-02',
        hasActiveCookie: true,
        cookieType: 'Google Workspace SAML Token',
        status: 'CRITICAL_ACTIVE'
      },
      {
        id: 'EX-12',
        email: 'ehr.admin@cloudscale-health.com',
        maskedSecret: 'Ehr************#',
        source: 'Stealer Cloud: DropBox-MegaLeak',
        dateDetected: '1 day ago',
        stealer: 'Stealc',
        hostname: 'NURSE-STATION-WIN10',
        hasActiveCookie: true,
        cookieType: 'Epic EHR Web Access Token',
        status: 'CRITICAL_ACTIVE'
      }
    ],
    exposedServices: ['Google Workspace SSO', 'Epic Systems EHR Web', 'JIRA Software', 'Zendesk Support'],
    suggestedActions: [
      'Kill active Google Workspace session tokens for flagged clinical accounts immediately.',
      'Quarantine nurse station endpoint CLINICAL-ADM-02 for forensic artifact extraction.',
      'Audit access logs for unauthorized patient data queries from foreign IP ranges.'
    ]
  },
  'defensecyber-corp.com': {
    domain: 'defensecyber-corp.com',
    scanTimestamp: new Date().toISOString(),
    threatScore: 92,
    riskLevel: 'CRITICAL',
    summary: 'HIGH-SEVERITY ALERT: Executive and engineer session tokens found in LummaC2 v4.8 targeted campaign with live Okta bypass cookies.',
    totalExposedCredentials: 42,
    activeSessionCookiesCount: 19,
    infectedEndpointsCount: 14,
    stealerFamilyBreakdown: [
      { strain: 'LummaC2', percentage: 65, count: 27 },
      { strain: 'Vidar', percentage: 20, count: 8 },
      { strain: 'Meduza', percentage: 15, count: 7 }
    ],
    exposedDepartments: [
      { name: 'Executive Leadership (CEO, VP Sec)', exposedCount: 6, risk: 'critical' },
      { name: 'Core Infrastructure & Defense R&D', exposedCount: 22, risk: 'critical' },
      { name: 'Procurement & Contracts', exposedCount: 14, risk: 'high' }
    ],
    compromisedCredentialsSample: [
      {
        id: 'EX-21',
        email: 'vp.security@defensecyber-corp.com',
        maskedSecret: 'Def************!',
        source: 'Telegram @LummaPrivateCloud_Auto',
        dateDetected: '35m ago',
        stealer: 'LummaC2 v4.8',
        hostname: 'VP-MACBOOK-SEC',
        hasActiveCookie: true,
        cookieType: 'Okta Session Token + CrowdStrike API Key',
        status: 'CRITICAL_ACTIVE'
      },
      {
        id: 'EX-22',
        email: 'lead.cryptographer@defensecyber-corp.com',
        maskedSecret: 'Rsa************$',
        source: 'Telegram @DarkLogs_VIP_Drops',
        dateDetected: '1 hour ago',
        stealer: 'Vidar',
        hostname: 'LINUX-WS-CRYPT',
        hasActiveCookie: true,
        cookieType: 'SSH Key Vault + GitHub PAT',
        status: 'CRITICAL_ACTIVE'
      }
    ],
    exposedServices: ['Okta Identity Engine', 'CrowdStrike Falcon API', 'GitHub Enterprise Cloud', 'Splunk Cloud', 'HashiCorp Vault'],
    suggestedActions: [
      'Activate StealerGuards Emergency Containment Hotline (Priority 1 Retainer).',
      'Execute automated Okta session revocation for all executive and engineering accounts.',
      'Revoke all GitHub Personal Access Tokens and AWS IAM STS temporary credentials.',
      'Conduct forensic sweep on 14 flagged infected endpoints.'
    ]
  }
};

export const MALWARE_INTELLIGENCE_DOSSIERS: MalwareIntel[] = [
  {
    id: 'lumma-c2',
    strain: 'LummaC2',
    version: 'v4.8 (Latest 2026 Strain)',
    c2Type: 'Encrypted HTTPS / Cloudflare Tunnel / Discord Webhooks',
    prevalence: 'Extremely High',
    activeTargets: ['Chrome/Edge SQLite Cookies', 'Okta & Azure AD Sessions', 'MetaMask / Crypto Wallets', 'Telegram Desktop Sessions', 'KeePass DBs'],
    deliveryMethods: ['Fake CAPTCHA / Proof of Human ClickFix scripts', 'Cracked software torrents', 'Spear-phishing ZIP attachments', 'Fake AI video generation installers'],
    signatureFeatures: [
      'Extracts AppData\\Local\\Google\\Chrome\\User Data\\Default\\Network\\Cookies',
      'Memory patching of anti-analysis hooks (IsDebuggerPresent)',
      'Direct exfiltration of unexpired OAuth2 refresh tokens',
      'Bypasses Chrome App-Bound Encryption via privileged COM objects'
    ],
    yaraRule: `rule LummaC2_Stealer_v48 {
  meta:
    description = "Detects LummaC2 Infostealer active payload"
    author = "StealerGuards Threat Research Lab"
  strings:
    $s1 = "Chrome\\\\User Data\\\\Default\\\\Network\\\\Cookies" wide
    $s2 = "LUMMA_BUILD_ID_" ascii
    $s3 = "api.telegram.org/bot" ascii
    $s4 = { 8B 45 ?? 83 C0 ?? 89 45 ?? 8B 4D ?? 8B 11 }
  condition:
    uint16(0) == 0x5a4d and 3 of ($s*)
}`,
    recentTelemetry: '4,892 enterprise domains impacted in the past 7 days across 1,120 Telegram drop channels.',
    description: 'LummaC2 is currently the most active commercial infostealer malware-as-a-service (MaaS). It specializes in stealthily grabbing browser cookies to bypass multi-factor authentication (MFA).',
    iocs: {
      c2Ips: ['185.196.10.44', '194.26.29.112', '91.215.85.19'],
      fileHashes: ['e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', '7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069']
    }
  },
  {
    id: 'vidar-stealer',
    strain: 'Vidar',
    version: 'v5.2',
    c2Type: 'Mastodon / Telegram / Steam Profiles (Dead Drop Resolvers)',
    prevalence: 'High',
    activeTargets: ['Two-Factor Authenticator Apps', 'FileZilla FTP Credentials', 'Outlook & Thunderbird Mail', 'Discord / Slack Tokens', 'Cryptocurrency Keystores'],
    deliveryMethods: ['Malvertising on Google Search (Fake AnyDesk, Notepad++, Slack)', 'Macro-enabled Office documents', 'ISO/VHD disk image drops'],
    signatureFeatures: [
      'Dead-drop resolver utilizing Telegram channel bios to fetch live C2 IPs',
      'Scrapes desktop files matching regex: *(password|secret|seed|vpn)*.txt',
      'Takes instant high-resolution screenshot of infected machine desktop',
      'Automatic self-deletion after ZIP exfiltration to prevent forensic recovery'
    ],
    yaraRule: `rule Vidar_Stealer_C2_DDR {
  meta:
    description = "Detects Vidar Stealer Dead Drop Resolver module"
    author = "StealerGuards Threat Research Lab"
  strings:
    $v1 = "passwords.txt" ascii
    $v2 = "cookie.txt" ascii
    $v3 = "information.txt" ascii
    $v4 = "steamcommunity.com/profiles/" ascii
  condition:
    uint16(0) == 0x5a4d and all of ($v*)
}`,
    recentTelemetry: '2,140 enterprise credential dumps indexed with active VPN and FTP configs.',
    description: 'Vidar is an established, highly resilient infostealer that leverages social media bios as dead-drop resolvers, preventing traditional C2 domain takedowns.',
    iocs: {
      c2Ips: ['45.154.255.89', '185.220.101.5', '193.106.191.24'],
      fileHashes: ['c3499c2729730a7f807efb8676a92dcb6f8a3f8f', 'a1b2c3d4e5f67890123456789abcdef012345678']
    }
  },
  {
    id: 'redline-stealer',
    strain: 'RedLine',
    version: 'v24.1 Enterprise Target',
    c2Type: 'Raw TCP Sockets with SOAP/WCF Protocol',
    prevalence: 'High',
    activeTargets: ['Chrome / Brave / Opera Passwords', 'VPN Profiles (OpenVPN, Nord, Cisco AnyConnect)', 'Discord Nitro Tokens', 'Steam / Epic Games Accounts'],
    deliveryMethods: ['YouTube video descriptions claiming to offer cheats/AI tools', 'Discord direct message bot lures', 'Phishing emails mimicking HR or IT'],
    signatureFeatures: [
      'C# .NET architecture communicating via NetTcpBinding over custom ports',
      'Deep system profiling (Hardware ID, Graphics Card, OS version, AntiVirus status)',
      'Scrapes memory processes for unencrypted bearer tokens',
      'Extracts installed antivirus signature timestamps'
    ],
    yaraRule: `rule RedLine_Stealer_NetTcp {
  meta:
    description = "Detects RedLine Stealer WCF communication and credential crawler"
  strings:
    $net1 = "NetTcpBinding" ascii
    $net2 = "ListOfProcesses" ascii
    $net3 = "ListOfPrograms" ascii
  condition:
    uint16(0) == 0x5a4d and all of ($net*)
}`,
    recentTelemetry: '1,890 active enterprise infections tracked across SMB and enterprise networks.',
    description: 'RedLine remains a widespread threat that harvests credentials, hardware specs, and VPN configurations to sell on dark web markets like RussianMarket and Genesis.',
    iocs: {
      c2Ips: ['95.214.24.18', '194.38.20.104'],
      fileHashes: ['b6d767d2f8ed5d21a44b0e5886680cb9e43b30e9', '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8']
    }
  },
  {
    id: 'stealc-stealer',
    strain: 'Stealc',
    version: 'v2.0 Lightweight',
    c2Type: 'RC4 Encrypted HTTP POST to Bulletproof Hosting',
    prevalence: 'Surging',
    activeTargets: ['75+ Browser Extensions', 'Cryptocurrency Wallets (Exodus, Electrum, Trust)', 'RDP / SSH Saved Sessions', 'Microsoft Outlook Accounts'],
    deliveryMethods: ['SEO Poisoning on technical documentation queries', 'Compromised WordPress blogs pushing fake browser updates'],
    signatureFeatures: [
      'Ultra-compact C-based payload (< 80KB) with zero runtime dependencies',
      'Dynamically loads DLLs at runtime to bypass static AV heuristics',
      'Targeted targeting of 75+ Chromium and Gecko browser extensions',
      'Sub-second execution time on endpoint before terminating'
    ],
    yaraRule: `rule Stealc_Lightweight_Stealer {
  meta:
    description = "Detects Stealc Infostealer modular payload"
  strings:
    $rc4 = { 8A 04 0A 88 04 0B 88 04 0A }
    $ext1 = "Chrome Extension" ascii
    $ext2 = "nkbihfbeogaeaoehlefnkodbefgpgknn" ascii // MetaMask ID
  condition:
    uint16(0) == 0x5a4d and 2 of them
}`,
    recentTelemetry: 'Surge of 340% in Telegram channel drops over the past quarter.',
    description: 'Stealc is a lightweight, high-speed C-based stealer designed to execute in milliseconds, grab browser extension keys, and terminate before EDR sensors can correlate behavior.',
    iocs: {
      c2Ips: ['195.58.39.12', '185.161.248.88'],
      fileHashes: ['9f834ec64e1e0d3144e98cb1824d6bda4859ff31', '3c9909afec25354d551dae21590bb26e38d53f2173b8d3dc3eee4c047e7ab1c1']
    }
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plan-starter',
    name: 'Starter Threat Intel',
    tagline: 'Essential dark web & Telegram exposure visibility for growing businesses.',
    priceMonthly: 199,
    priceAnnual: 159,
    isPopular: false,
    idealFor: 'SMBs & Tech Startups (up to 150 employees)',
    domainsMonitored: 'Up to 3 Corporate Domains',
    containmentSla: '4-hour notification SLA',
    features: [
      '24/7 Telegram stealer channel log ingestion (1,000+ public & VIP channels)',
      'Automated dark web forum & paste site monitoring',
      'Corporate mail:pass credential leak alerts',
      'Weekly CTI Executive Summary Report',
      'Slack & Microsoft Teams instant alert webhooks',
      'Basic REST API access (1,000 queries/mo)'
    ],
    ctaText: 'Start 14-Day Intel Trial'
  },
  {
    id: 'plan-enterprise',
    name: 'Enterprise Sentinel',
    tagline: 'Continuous threat monitoring with automated post-compromise session invalidation.',
    priceMonthly: 599,
    priceAnnual: 479,
    isPopular: true,
    idealFor: 'Enterprises, FinTech, Healthcare & Mid-Market (150 - 5,000+ seats)',
    domainsMonitored: 'Up to 15 Domains + Unlimited Subdomains',
    containmentSla: '15-minute Automated Containment SLA',
    features: [
      'Everything in Starter Threat Intel, plus:',
      'Real-time VIP Session Cookie Token Extraction & Analysis',
      'Automated Okta, Azure AD (Entra), and Google Workspace Session Killing',
      'Infected Endpoint Hostname & Machine Telemetry Correlation',
      'Executive & C-Suite VIP Identity Hardening & Continuous Watchlist',
      'Full REST API & SIEM Integration (Splunk, Sentinel, CrowdStrike, Elastic)',
      'Dedicated Threat Intelligence Analyst & Monthly CISO Briefing'
    ],
    ctaText: 'Deploy Enterprise Sentinel'
  },
  {
    id: 'plan-retainer',
    name: 'Executive IR Retainer',
    tagline: 'Dedicated 24/7 post-compromise containment, digital forensics, and proactive defense.',
    priceMonthly: 2499,
    priceAnnual: 1999,
    isPopular: false,
    idealFor: 'Critical Infrastructure, Banks, Defense Contractors & Global 2000',
    domainsMonitored: 'Unlimited Global Corporate Assets',
    containmentSla: 'Guaranteed 5-minute Human Response SLA',
    features: [
      'Everything in Enterprise Sentinel, plus:',
      '24/7/365 Dedicated Incident Response Command & Emergency War Room',
      'Forensic Endpoint Cleaning & Remote Artifact Triage',
      'Private Stealer Cloud Infiltration & Takedown Operations',
      'Custom YARA Rule Development & Malware Reverse Engineering',
      'Direct WhatsApp / Signal Emergency Hotline to Principal CTI Lead',
      'Zero-Log On-Premises & Private VPC Gateway Deployment Option'
    ],
    ctaText: 'Request Retainer Consultation'
  }
];

export const SOC_INTEGRATIONS_LIST: SocIntegration[] = [
  {
    id: 'okta',
    name: 'Okta Identity Engine',
    category: 'IdP & SSO',
    iconName: 'ShieldCheck',
    status: 'Real-time Webhook',
    description: 'Instant revocation of compromised user sessions, API tokens, and WebAuthn credentials across all SSO applications.'
  },
  {
    id: 'entra',
    name: 'Microsoft Entra ID (Azure AD)',
    category: 'IdP & SSO',
    iconName: 'KeyRound',
    status: 'Real-time Webhook',
    description: 'Triggers Continuous Access Evaluation (CAE) token revocation and forces hardware-bound FIDO2 passwordless reset.'
  },
  {
    id: 'google-workspace',
    name: 'Google Workspace Enterprise',
    category: 'IdP & SSO',
    iconName: 'Globe',
    status: 'Connected',
    description: 'Invalidates active OAuth2 refresh tokens and signs out compromised devices from Gmail, Drive, and GCP consoles.'
  },
  {
    id: 'crowdstrike',
    name: 'CrowdStrike Falcon',
    category: 'EDR & XDR',
    iconName: 'Cpu',
    status: 'Connected',
    description: 'Automatically matches infected hostname fingerprints from stealer logs to Falcon sensor IDs for immediate network isolation.'
  },
  {
    id: 'sentinelone',
    name: 'SentinelOne Singularity',
    category: 'EDR & XDR',
    iconName: 'Server',
    status: 'Connected',
    description: 'Dispatches automated endpoint remediation scripts to eliminate stealer persistence and restore corrupted browser profiles.'
  },
  {
    id: 'splunk',
    name: 'Splunk & Elastic SIEM',
    category: 'SIEM & SOAR',
    iconName: 'Terminal',
    status: 'Ready',
    description: 'Streams structured CEF/JSON threat events directly into your Security Operations Center dashboards.'
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    stepNumber: '01',
    title: 'Ingestion & Continuous Crawling',
    badge: '1,420+ SOURCES 24/7',
    description: 'Our proprietary harvester cluster continuously monitors private Telegram VIP log drops, dark web dump markets, stealer clouds, and Discord bot distribution channels.',
    details: [
      'Live parser for LummaC2 v4.8, Vidar, RedLine, Stealc, and Meduza archives',
      'Automated extraction of unencrypted browser SQLite databases and cookie jars',
      'Zero-delay indexing of credentials matching your enterprise domain (@company.com)'
    ],
    icon: 'Radio'
  },
  {
    stepNumber: '02',
    title: 'Instant Alerting & Token Verification',
    badge: '<3.2s PARSING SPEED',
    description: 'Within seconds of a log drop, our intelligence engine analyzes the payload, verifies whether session cookies are still active, and correlates victim hostnames.',
    details: [
      'Differentiates between stale passwords and live, bypass-capable SSO session tokens',
      'Identifies compromised executive accounts, dev API keys, and privileged cloud roles',
      'Dispatches high-priority webhooks to your SecOps team via Slack, Teams, and SIEM'
    ],
    icon: 'Zap'
  },
  {
    stepNumber: '03',
    title: 'Automated Post-Compromise Containment',
    badge: 'ZERO-DAY CONTAINMENT',
    description: 'Before threat actors can use stolen cookies to bypass MFA, StealerGuards communicates with your Identity Provider to kill sessions and isolate infected machines.',
    details: [
      '1-Click or automated Okta / Entra ID / Google session token invalidation',
      'EDR hostname matching (CrowdStrike / SentinelOne) for instant host quarantine',
      'Comprehensive forensic report generated for audit, insurance, and regulatory compliance'
    ],
    icon: 'ShieldAlert'
  }
];
