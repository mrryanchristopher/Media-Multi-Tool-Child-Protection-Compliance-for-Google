export interface AppComplianceStatus {
  id: string;
  name: string;
  category: 'AI Analysis' | 'Investigative' | 'OSINT / Security' | 'Gamified Utility' | 'Utility';
  isPro: boolean;
  description: string;
  targetAudience: string;
  complianceScore: number; // 0 to 100
  status: 'FULLY_COMPLIANT' | 'CERTIFIED' | 'UNDER_REVIEW';
  requirements: {
    publishedStandards: boolean;
    inAppReporting: boolean;
    csamRemediation: boolean;
    lawCompliance: boolean;
    designatedPOC: boolean;
    noAdultThemesInChildApp: boolean;
    anonymousChatCompliant: boolean; // Effective Aug 26, 2026
  };
  ageRating: string;
  lastAudited: string;
  inAppReportEndpoint: string;
  policyUrl: string;
  keySafetyFeatures: string[];
}

export interface PolicyRule {
  id: string;
  title: string;
  effectiveDate: string;
  category: 'Child Endangerment' | 'CSAM / CSAE' | 'Child Safety Standards' | 'Anonymous & Random Chat';
  googleSummary: string;
  fullPolicyQuote: string;
  mediaMultiToolImplementation: string;
  status: 'COMPLIANT' | 'ENFORCED';
  keyConsiderations: {
    do: string[];
    dont: string[];
  };
}

export interface SafetyIncidentReport {
  id: string;
  appId: string;
  appName: string;
  timestamp: string;
  reporterType: 'User' | 'Parent' | 'Law Enforcement' | 'Automated Scanner' | 'Google Play Notice';
  severity: 'CRITICAL_CSAM' | 'EXPLOITATION_ATTEMPT' | 'INAPPROPRIATE_CONTENT' | 'INQUIRY';
  description: string;
  evidenceProvided: boolean;
  status: 'PENDING_REVIEW' | 'REMOVED_AND_NCMEC_REPORTED' | 'DISMISSED_INVALID' | 'RESOLVED';
  ncmecReported: boolean;
  actionTaken: string;
  pocNotified: boolean;
}

export interface DesignatedPOC {
  name: string;
  title: string;
  organization: string;
  email: string;
  secondaryEmail: string;
  phone: string;
  address: string;
  availability: string;
  ncmecRegistrationId: string;
}

export interface AuditRequest {
  appName: string;
  appDescription: string;
  hasUserGeneratedContent: boolean;
  hasChatOrMessaging: boolean;
  isAnonymousChat: boolean;
  targetAgeGroup: string;
}

export interface AuditResponse {
  score: number;
  complianceStatus: 'PASS' | 'WARNING' | 'FAIL';
  summary: string;
  prohibitedContentRisk: string;
  august2026ChatRisk: string;
  actionableRecommendations: string[];
  generatedStandardClause: string;
}
