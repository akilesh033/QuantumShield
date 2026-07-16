export interface Transaction {
  id: string;
  customerName: string;
  customerId: string;
  amount: number;
  type: string;
  timestamp: string;
  location: string;
  ipAddress: string;
  deviceFingerprint: string;
  vpnDetected: boolean;
  proxyDetected: boolean;
  rooted: boolean;
  emulator: boolean;
  riskScore: number;
  status: 'APPROVED' | 'BLOCKED' | 'FLAGGED' | 'INVESTIGATING';
  mitreTechnique?: string;
  behaviorDeviation: number;
  velocityScore: number;
  confidenceScore: number;
  aiExplanation: string;
  historicalRange: { min: number; max: number };
}

export interface TelemetryEvent {
  id: string;
  timestamp: string;
  source: 'SIEM' | 'EDR' | 'FIREWALL' | 'VPN' | 'API_GATEWAY' | 'OKTA' | 'CORE_BANKING';
  eventType: string;
  severity: 'INFO' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  ipAddress: string;
  details: string;
  correlatedTxId?: string;
}

export interface SecurityAlert {
  id: string;
  title: string;
  category: 'FRAUD' | 'ACCOUNT_TAKEOVER' | 'MALWARE' | 'PHISHING' | 'QUANTUM_RISK' | 'INSIDER_THREAT';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED';
  timestamp: string;
  riskScore: number;
  mitreCode: string;
  mitreName: string;
  description: string;
  aiRecommendation: string;
  affectedEntities: string[];
}

export interface DeviceInfo {
  id: string;
  os: string;
  browser: string;
  ip: string;
  location: string;
  vpn: boolean;
  proxy: boolean;
  rooted: boolean;
  emulator: boolean;
  trustScore: number;
  fingerprint: string;
  lastActive: string;
}

export interface QuantumStatus {
  totalCertificates: number;
  pqcReadyCount: number;
  vulnerableCount: number;
  quantumRiskScore: number; // 0-100
  pqcAlgorithm: string; // e.g. Kyber-768, Dilithium-3
  migrationProgress: number; // 0-100
  inventory: {
    systemName: string;
    encryptionType: string;
    status: 'COMPLIANT' | 'VULNERABLE' | 'MIGRATING';
    keysize: number;
  }[];
}

// Global Static Data to initialize
export const initialTransactions: Transaction[] = [
  {
    id: "TX-9402",
    customerName: "Alexander Wright",
    customerId: "CUST-4912",
    amount: 145000.00,
    type: "WIRE_TRANSFER",
    timestamp: "2026-07-16T14:32:10Z",
    location: "Zurich, CH (via VPN: New York, US)",
    ipAddress: "192.42.116.12",
    deviceFingerprint: "df9876a8b7c6c4",
    vpnDetected: true,
    proxyDetected: false,
    rooted: false,
    emulator: false,
    riskScore: 89,
    status: "FLAGGED",
    mitreTechnique: "T1078 - Valid Accounts",
    behaviorDeviation: 92,
    velocityScore: 85,
    confidenceScore: 94,
    aiExplanation: "Unusually high wire transfer initiated from a commercial VPN address within 10 minutes of a standard login from Zurich. Transaction amount exceeds customer's 90-day moving average by 430%.",
    historicalRange: { min: 100, max: 15000 }
  },
  {
    id: "TX-9401",
    customerName: "Sophia Martinez",
    customerId: "CUST-8831",
    amount: 1250.00,
    type: "ATM_WITHDRAWAL",
    timestamp: "2026-07-16T14:28:45Z",
    location: "London, UK",
    ipAddress: "82.165.41.9",
    deviceFingerprint: "df3456a1b2c3d4",
    vpnDetected: false,
    proxyDetected: false,
    rooted: true,
    emulator: false,
    riskScore: 65,
    status: "INVESTIGATING",
    mitreTechnique: "T1456 - Root/Jailbreak Anomaly",
    behaviorDeviation: 45,
    velocityScore: 78,
    confidenceScore: 81,
    aiExplanation: "ATM withdrawal initiated from a device flagged as Rooted/Jailbroken. High probability of overlay/malware injection.",
    historicalRange: { min: 50, max: 2000 }
  },
  {
    id: "TX-9400",
    customerName: "David Chen",
    customerId: "CUST-1049",
    amount: 820.50,
    type: "MERCHANT_POS",
    timestamp: "2026-07-16T14:25:01Z",
    location: "Singapore, SG",
    ipAddress: "202.130.4.15",
    deviceFingerprint: "df1234x5y6z7w8",
    vpnDetected: false,
    proxyDetected: false,
    rooted: false,
    emulator: false,
    riskScore: 12,
    status: "APPROVED",
    behaviorDeviation: 5,
    velocityScore: 8,
    confidenceScore: 98,
    aiExplanation: "Normal merchant transaction matching the customer's typical spending habits, timing, and verified location.",
    historicalRange: { min: 10, max: 1500 }
  },
  {
    id: "TX-9399",
    customerName: "Marcus Vance",
    customerId: "CUST-3021",
    amount: 54000.00,
    type: "ACH_PAYOUT",
    timestamp: "2026-07-16T13:58:12Z",
    location: "Chicago, US",
    ipAddress: "64.120.44.11",
    deviceFingerprint: "df8844f2e1a5c6",
    vpnDetected: false,
    proxyDetected: false,
    rooted: false,
    emulator: false,
    riskScore: 94,
    status: "BLOCKED",
    mitreTechnique: "T1539 - Steal Web Session Cookie",
    behaviorDeviation: 98,
    velocityScore: 91,
    confidenceScore: 97,
    aiExplanation: "Session hijacking detected. Web session token signature does not match the customer's established hardware telemetry. Transfer blocked automatically by Real-Time Decisioning Engine.",
    historicalRange: { min: 200, max: 5000 }
  },
  {
    id: "TX-9398",
    customerName: "Emma Watson",
    customerId: "CUST-5542",
    amount: 3200.00,
    type: "BILL_PAY",
    timestamp: "2026-07-16T13:12:40Z",
    location: "Paris, FR",
    ipAddress: "195.154.122.9",
    deviceFingerprint: "df6622b8c9d2f1",
    vpnDetected: false,
    proxyDetected: false,
    rooted: false,
    emulator: false,
    riskScore: 24,
    status: "APPROVED",
    behaviorDeviation: 15,
    velocityScore: 20,
    confidenceScore: 95,
    aiExplanation: "Standard bill payment to a pre-authorized utility vendor from a trusted residential IP address.",
    historicalRange: { min: 100, max: 4000 }
  }
];

export const initialTelemetry: TelemetryEvent[] = [
  {
    id: "TEL-2009",
    timestamp: "2026-07-16T14:31:05Z",
    source: "VPN",
    eventType: "impossible_travel_detected",
    severity: "HIGH",
    ipAddress: "192.42.116.12",
    details: "Impossible travel alert: Account CUST-4912 logged in from Zurich, CH and New York, US within 15 minutes.",
    correlatedTxId: "TX-9402"
  },
  {
    id: "TEL-2008",
    timestamp: "2026-07-16T14:27:12Z",
    source: "EDR",
    eventType: "rooted_device_access",
    severity: "MEDIUM",
    ipAddress: "82.165.41.9",
    details: "Host defense agent reports rooted Android device initiating banking session.",
    correlatedTxId: "TX-9401"
  },
  {
    id: "TEL-2007",
    timestamp: "2026-07-16T14:15:30Z",
    source: "FIREWALL",
    eventType: "malicious_ip_connection_attempt",
    severity: "LOW",
    ipAddress: "185.220.101.4",
    details: "Inbound packet blocked from known Tor exit node trying to access Customer Portal gateway.",
  },
  {
    id: "TEL-2006",
    timestamp: "2026-07-16T13:57:44Z",
    source: "API_GATEWAY",
    eventType: "session_token_mismatch",
    severity: "CRITICAL",
    ipAddress: "64.120.44.11",
    details: "Active session token used with differing TLS fingerprint and User-Agent than session creation.",
    correlatedTxId: "TX-9399"
  },
  {
    id: "TEL-2005",
    timestamp: "2026-07-16T13:02:11Z",
    source: "OKTA",
    eventType: "mfa_bypass_attempt",
    severity: "HIGH",
    ipAddress: "72.14.213.99",
    details: "Multiple MFA push requests sent to customer phone within 2 minutes; user reported unsolicited prompt.",
  }
];

export const initialAlerts: SecurityAlert[] = [
  {
    id: "ALT-704",
    title: "High-Risk Wire via Commercial VPN",
    category: "ACCOUNT_TAKEOVER",
    severity: "HIGH",
    status: "OPEN",
    timestamp: "2026-07-16T14:32:10Z",
    riskScore: 89,
    mitreCode: "T1078",
    mitreName: "Valid Accounts",
    description: "Alexander Wright (CUST-4912) requested a wire of $145,000 from a commercial VPN. An impossible travel alert was triggered 1 minute prior.",
    aiRecommendation: "Block transfer, flag device df9876a8b7c6c4, force step-up authentication via hardware token, and notify the Fraud Investigation unit.",
    affectedEntities: ["Alexander Wright (CUST-4912)", "IP: 192.42.116.12", "Device: df9876a8b7c6c4"]
  },
  {
    id: "ALT-703",
    title: "Session Hijacking & Impersonation",
    category: "INSIDER_THREAT",
    severity: "CRITICAL",
    status: "OPEN",
    timestamp: "2026-07-16T13:58:12Z",
    riskScore: 94,
    mitreCode: "T1539",
    mitreName: "Steal Web Session Cookie",
    description: "Session token hijacking detected during $54,000 ACH payout for Marcus Vance. Device fingerprint shifted mid-session.",
    aiRecommendation: "Instantly terminate web session, black-list browser fingerprint, trigger active response API to freeze the destination ACH routing account.",
    affectedEntities: ["Marcus Vance (CUST-3021)", "IP: 64.120.44.11", "Device: df8844f2e1a5c6"]
  },
  {
    id: "ALT-702",
    title: "Rooted Device Cashout Attempt",
    category: "MALWARE",
    severity: "MEDIUM",
    status: "IN_PROGRESS",
    timestamp: "2026-07-16T14:28:45Z",
    riskScore: 65,
    mitreCode: "T1456",
    mitreName: "Root/Jailbreak Anomaly",
    description: "Sophia Martinez (CUST-8831) initiated ATM withdrawal from a Rooted device. Possible banking Trojan (Anubis or TeaBot) overlay active.",
    aiRecommendation: "Limit daily transaction limits to $200 on this device, prompt for biometric face verification on next session launch.",
    affectedEntities: ["Sophia Martinez (CUST-8831)", "Device: df3456a1b2c3d4"]
  }
];

export const initialQuantumStatus: QuantumStatus = {
  totalCertificates: 1450,
  pqcReadyCount: 1120,
  vulnerableCount: 330,
  quantumRiskScore: 34,
  pqcAlgorithm: "ML-KEM (Kyber-768)",
  migrationProgress: 77,
  inventory: [
    { systemName: "Core Transaction Ledger", encryptionType: "AES-GCM 256 / Kyber-768", status: "COMPLIANT", keysize: 256 },
    { systemName: "Retail Customer Database", encryptionType: "RSA-4096 (Vulnerable)", status: "VULNERABLE", keysize: 4096 },
    { systemName: "Interbank SWIFT Gateway", encryptionType: "Dilithium-3 Hybrid", status: "COMPLIANT", keysize: 384 },
    { systemName: "Corporate API Gateway", encryptionType: "ECDH-256 (Vulnerable)", status: "VULNERABLE", keysize: 256 },
    { systemName: "HSM Settlement Ledger", encryptionType: "Falcon-512 Hybrid", status: "MIGRATING", keysize: 512 }
  ]
};

// Generation Engine
const FIRST_NAMES = ["Ethan", "Liam", "Ava", "Olivia", "Noah", "Emma", "Isabella", "Sophia", "Mason", "William", "Lucas", "Oliver", "James", "Benjamin", "Mia", "Charlotte", "Amelia", "Harper"];
const LAST_NAMES = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Miller", "Davis", "Garcia", "Rodriguez", "Wilson", "Martinez", "Anderson", "Taylor", "Thomas", "Hernandez", "Moore", "Martin"];
const LOCATIONS = ["New York, US", "London, UK", "Zurich, CH", "Singapore, SG", "Paris, FR", "Tokyo, JP", "Frankfurt, DE", "Sydney, AU", "Hong Kong, HK", "Dubai, AE", "Mumbai, IN"];
const TX_TYPES = ["WIRE_TRANSFER", "ACH_PAYOUT", "BILL_PAY", "ATM_WITHDRAWAL", "PEER_TO_PEER", "INTERNAL_TRANSFER"];
const IP_RANGES = ["192.42.116.", "82.165.41.", "202.130.4.", "64.120.44.", "195.154.122.", "72.14.213.", "185.220.101.", "103.22.200."];
const SO_TYPES = ["SIEM", "EDR", "FIREWALL", "VPN", "API_GATEWAY", "OKTA", "CORE_BANKING"];
const MITRE_TECHNIQUES = [
  { code: "T1078", name: "Valid Accounts" },
  { code: "T1539", name: "Steal Web Session Cookie" },
  { code: "T1456", name: "Root/Jailbreak Anomaly" },
  { code: "T1110", name: "Brute Force" },
  { code: "T1566", name: "Phishing" },
  { code: "T1189", name: "Drive-by Compromise" },
  { code: "T1428", name: "Man-in-the-Middle" }
];

export function generateNextTx(prevId: string): Transaction {
  const num = parseInt(prevId.split('-')[1]) + 1;
  const firstName = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
  const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
  const location = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
  const type = TX_TYPES[Math.floor(Math.random() * TX_TYPES.length)];
  const amount = Math.floor(Math.random() * 8) === 0 ? Math.floor(Math.random() * 200000) + 10000 : Math.floor(Math.random() * 5000) + 50;
  
  const isHighRisk = amount > 80000 || Math.random() < 0.15;
  const vpnDetected = isHighRisk && Math.random() < 0.7;
  const proxyDetected = isHighRisk && Math.random() < 0.3;
  const rooted = !vpnDetected && Math.random() < 0.1;
  const emulator = !rooted && Math.random() < 0.05;
  
  const riskScore = isHighRisk 
    ? Math.floor(Math.random() * 31) + 70  // 70 - 100
    : Math.floor(Math.random() * 30) + 5;   // 5 - 35
    
  let status: 'APPROVED' | 'BLOCKED' | 'FLAGGED' | 'INVESTIGATING' = 'APPROVED';
  if (riskScore >= 90) status = 'BLOCKED';
  else if (riskScore >= 75) status = 'FLAGGED';
  else if (riskScore >= 50) status = 'INVESTIGATING';
  
  const mitreIdx = Math.floor(Math.random() * MITRE_TECHNIQUES.length);
  const mitre = isHighRisk ? MITRE_TECHNIQUES[mitreIdx] : undefined;
  
  const ip = IP_RANGES[Math.floor(Math.random() * IP_RANGES.length)] + Math.floor(Math.random() * 254 + 1);
  const fingerprint = "df" + Math.random().toString(16).substr(2, 12);
  
  const behaviorDeviation = isHighRisk ? Math.floor(Math.random() * 40) + 60 : Math.floor(Math.random() * 20);
  const velocityScore = isHighRisk ? Math.floor(Math.random() * 50) + 50 : Math.floor(Math.random() * 15);
  const confidenceScore = Math.floor(Math.random() * 15) + 83; // 83% - 98%
  
  let aiExplanation = `Transaction approved. Matches standard pattern for customer ${firstName} ${lastName}.`;
  if (isHighRisk) {
    if (vpnDetected) {
      aiExplanation = `High risk detected: Transfer of $${amount.toLocaleString()} initiated via commercial proxy/VPN. Physical location mismatch.`;
    } else if (rooted) {
      aiExplanation = `Security risk: Customer account accessed via rooted device with active application overlay detection. Potential malware/keylogger alert.`;
    } else {
      aiExplanation = `Anomalous transaction frequency. Velocity limits breached (3 transactions within 45 seconds). Behavior score indicates highly unusual velocity pattern.`;
    }
  }

  return {
    id: `TX-${num}`,
    customerName: `${firstName} ${lastName}`,
    customerId: `CUST-${Math.floor(Math.random() * 9000) + 1000}`,
    amount,
    type,
    timestamp: new Date().toISOString(),
    location,
    ipAddress: ip,
    deviceFingerprint: fingerprint,
    vpnDetected,
    proxyDetected,
    rooted,
    emulator,
    riskScore,
    status,
    mitreTechnique: mitre ? `${mitre.code} - ${mitre.name}` : undefined,
    behaviorDeviation,
    velocityScore,
    confidenceScore,
    aiExplanation,
    historicalRange: { min: Math.floor(amount * 0.1), max: Math.floor(amount * 0.8) }
  };
}

export function generateNextTelemetry(prevId: string, correlatedTx?: Transaction): TelemetryEvent {
  const num = parseInt(prevId.split('-')[1]) + 1;
  const source = SO_TYPES[Math.floor(Math.random() * SO_TYPES.length)];
  const severityOpts: ('INFO' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL')[] = ['INFO', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
  
  let severity = severityOpts[Math.floor(Math.random() * 3)]; // Bias to Info/Low/Medium
  if (correlatedTx && correlatedTx.riskScore > 70) {
    severity = correlatedTx.riskScore > 90 ? 'CRITICAL' : 'HIGH';
  }
  
  let eventType = "port_scan_blocked";
  let details = "Inbound connection blocked by firewall policy.";
  
  if (source === 'VPN') {
    eventType = "suspicious_vpn_login";
    details = `VPN session established from active VPN endpoint for ${correlatedTx ? correlatedTx.customerName : 'customer'}.`;
  } else if (source === 'EDR') {
    eventType = "host_integrity_check";
    details = `EDR Agent reported high confidence rooted shell / emulator detection on host device.`;
  } else if (source === 'API_GATEWAY') {
    eventType = "rate_limit_exceeded";
    details = "API gateway rate limiting applied to client subnet due to high burst traffic.";
  } else if (source === 'OKTA') {
    eventType = "mfa_push_sent";
    details = "Multi-factor authentication prompt sent to verified device.";
  } else if (source === 'CORE_BANKING') {
    eventType = "balance_query_sweep";
    details = "Multiple balance inquiries executed in a 10s window prior to transactional request.";
  }
  
  return {
    id: `TEL-${num}`,
    timestamp: new Date().toISOString(),
    source: source as any,
    eventType,
    severity,
    ipAddress: correlatedTx ? correlatedTx.ipAddress : "185.220.101." + Math.floor(Math.random() * 254 + 1),
    details,
    correlatedTxId: correlatedTx ? correlatedTx.id : undefined
  };
}

export function generateNextAlert(prevId: string, tx: Transaction): SecurityAlert {
  const num = parseInt(prevId.split('-')[1]) + 1;
  
  const categories: ('FRAUD' | 'ACCOUNT_TAKEOVER' | 'MALWARE' | 'PHISHING' | 'QUANTUM_RISK' | 'INSIDER_THREAT')[] = 
    ['FRAUD', 'ACCOUNT_TAKEOVER', 'MALWARE', 'INSIDER_THREAT'];
  const category = categories[Math.floor(Math.random() * categories.length)];
  
  let title = "High-Risk Transaction Flagged";
  let mitreCode = "T1078";
  let mitreName = "Valid Accounts";
  if (tx.mitreTechnique) {
    const parts = tx.mitreTechnique.split(' - ');
    mitreCode = parts[0];
    mitreName = parts[1];
  }
  
  if (category === 'ACCOUNT_TAKEOVER') title = `Account Compromise Warning for ${tx.customerName}`;
  else if (category === 'MALWARE') title = `Anubis/TeaBot Overlay Anomaly Detected`;
  else if (category === 'FRAUD') title = `Suspicious Wire Velocity Limit Exceeded`;
  else title = `Credential stuffing warning on customer portal`;

  return {
    id: `ALT-${num}`,
    title,
    category,
    severity: tx.riskScore > 90 ? 'CRITICAL' : tx.riskScore > 75 ? 'HIGH' : 'MEDIUM',
    status: 'OPEN',
    timestamp: new Date().toISOString(),
    riskScore: tx.riskScore,
    mitreCode,
    mitreName,
    description: tx.aiExplanation,
    aiRecommendation: `Trigger auto-verification on user ${tx.customerName} (${tx.customerId}). Suspend active OAuth session. Send secondary push alert to backup email.`,
    affectedEntities: [tx.customerName, `Device: ${tx.deviceFingerprint}`, `IP: ${tx.ipAddress}`]
  };
}
