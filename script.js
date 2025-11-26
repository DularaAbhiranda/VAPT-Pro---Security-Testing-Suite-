// VAPT Pro - Security Testing Application
// Global state management
const appState = {
  scans: [],
  stats: {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0
  },
  currentHash: ''
};

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
  initializeNavigation();
  loadStoredData();
  updateDashboard();
});

// Navigation Management
function initializeNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const moduleName = link.getAttribute('data-module');
      switchModule(moduleName);
      
      // Update active state
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
}

function switchModule(moduleName) {
  const modules = document.querySelectorAll('.module');
  modules.forEach(module => {
    module.classList.remove('active');
  });
  
  const targetModule = document.getElementById(moduleName);
  if (targetModule) {
    targetModule.classList.add('active');
  }
}

// Dashboard Functions
function updateDashboard() {
  document.getElementById('criticalCount').textContent = appState.stats.critical;
  document.getElementById('highCount').textContent = appState.stats.high;
  document.getElementById('mediumCount').textContent = appState.stats.medium;
  document.getElementById('lowCount').textContent = appState.stats.low;
  document.getElementById('totalScans').textContent = appState.scans.length;
  
  if (appState.scans.length > 0) {
    const lastScan = appState.scans[appState.scans.length - 1];
    document.getElementById('lastScan').textContent = new Date(lastScan.timestamp).toLocaleString();
  }
}

// Password Strength Analyzer
function analyzePassword() {
  const password = document.getElementById('passwordInput').value;
  
  if (!password) {
    showAlert('Please enter a password to analyze', 'warning');
    return;
  }
  
  const analysis = {
    length: password.length,
    hasLower: /[a-z]/.test(password),
    hasUpper: /[A-Z]/.test(password),
    hasNumbers: /\d/.test(password),
    hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    entropy: calculateEntropy(password),
    commonPatterns: checkCommonPatterns(password),
    score: 0,
    strength: '',
    color: ''
  };
  
  // Calculate score
  analysis.score = calculatePasswordScore(analysis);
  
  // Determine strength
  if (analysis.score >= 80) {
    analysis.strength = 'Very Strong';
    analysis.color = 'low';
    appState.stats.low++;
  } else if (analysis.score >= 60) {
    analysis.strength = 'Strong';
    analysis.color = 'medium';
    appState.stats.medium++;
  } else if (analysis.score >= 40) {
    analysis.strength = 'Moderate';
    analysis.color = 'high';
    appState.stats.high++;
  } else {
    analysis.strength = 'Weak';
    analysis.color = 'critical';
    appState.stats.critical++;
  }
  
  displayPasswordResults(analysis);
  
  // Record scan
  appState.scans.push({
    type: 'Password Analysis',
    timestamp: new Date().toISOString(),
    result: analysis.strength,
    risk: analysis.color
  });
  
  saveData();
  updateDashboard();
}

function calculateEntropy(password) {
  const charset = new Set(password).size;
  const entropy = password.length * Math.log2(charset);
  return entropy.toFixed(2);
}

function checkCommonPatterns(password) {
  const patterns = [];
  
  if (/^[0-9]+$/.test(password)) patterns.push('Only numbers');
  if (/^[a-zA-Z]+$/.test(password)) patterns.push('Only letters');
  if (/(.)\1{2,}/.test(password)) patterns.push('Repeated characters');
  if (/12345|qwerty|password|admin/i.test(password)) patterns.push('Common password');
  if (/^[a-z]+[0-9]+$/.test(password)) patterns.push('Dictionary word + numbers');
  
  return patterns;
}

function calculatePasswordScore(analysis) {
  let score = 0;
  
  // Length scoring
  if (analysis.length >= 12) score += 25;
  else if (analysis.length >= 8) score += 15;
  else if (analysis.length >= 6) score += 5;
  
  // Character variety
  if (analysis.hasLower) score += 10;
  if (analysis.hasUpper) score += 10;
  if (analysis.hasNumbers) score += 10;
  if (analysis.hasSpecial) score += 15;
  
  // Entropy bonus
  if (analysis.entropy > 60) score += 20;
  else if (analysis.entropy > 40) score += 10;
  
  // Penalty for common patterns
  score -= analysis.commonPatterns.length * 10;
  
  return Math.max(0, Math.min(100, score));
}

function displayPasswordResults(analysis) {
  const resultsDiv = document.getElementById('passwordResults');
  const analysisDiv = document.getElementById('passwordAnalysis');
  const badge = document.getElementById('passwordStrengthBadge');
  
  badge.className = `badge badge-${analysis.color}`;
  badge.textContent = analysis.strength;
  
  let html = `
    <div class="result-item">
      <div class="result-label">Password Length</div>
      <div class="result-value">${analysis.length} characters</div>
    </div>
    <div class="result-item">
      <div class="result-label">Entropy</div>
      <div class="result-value">${analysis.entropy} bits</div>
    </div>
    <div class="result-item">
      <div class="result-label">Score</div>
      <div class="result-value">${analysis.score}/100</div>
    </div>
    <div class="result-item">
      <div class="result-label">Character Types</div>
      <div class="result-value">
        ${analysis.hasLower ? '✅' : '❌'} Lowercase &nbsp;
        ${analysis.hasUpper ? '✅' : '❌'} Uppercase &nbsp;
        ${analysis.hasNumbers ? '✅' : '❌'} Numbers &nbsp;
        ${analysis.hasSpecial ? '✅' : '❌'} Special
      </div>
    </div>
  `;
  
  if (analysis.commonPatterns.length > 0) {
    html += `
      <div class="result-item">
        <div class="result-label">⚠️ Security Issues</div>
        <div class="result-value">${analysis.commonPatterns.join(', ')}</div>
      </div>
    `;
  }
  
  html += `
    <div class="result-item">
      <div class="result-label">Recommendations</div>
      <div class="result-value">
        ${getPasswordRecommendations(analysis)}
      </div>
    </div>
  `;
  
  analysisDiv.innerHTML = html;
  resultsDiv.classList.remove('hidden');
}

function getPasswordRecommendations(analysis) {
  const recommendations = [];
  
  if (analysis.length < 12) recommendations.push('Use at least 12 characters');
  if (!analysis.hasLower) recommendations.push('Add lowercase letters');
  if (!analysis.hasUpper) recommendations.push('Add uppercase letters');
  if (!analysis.hasNumbers) recommendations.push('Add numbers');
  if (!analysis.hasSpecial) recommendations.push('Add special characters');
  if (analysis.commonPatterns.length > 0) recommendations.push('Avoid common patterns');
  
  return recommendations.length > 0 ? recommendations.join(' • ') : 'Your password meets security requirements!';
}

// XSS Vulnerability Tester
function testXSS() {
  const input = document.getElementById('xssInput').value;
  
  if (!input) {
    showAlert('Please enter input to test', 'warning');
    return;
  }
  
  const xssPatterns = [
    { pattern: /<script/i, name: 'Script tag injection', severity: 'critical' },
    { pattern: /javascript:/i, name: 'JavaScript protocol', severity: 'critical' },
    { pattern: /on\w+\s*=/i, name: 'Event handler injection', severity: 'high' },
    { pattern: /<iframe/i, name: 'iFrame injection', severity: 'high' },
    { pattern: /<img[^>]+src/i, name: 'Image tag injection', severity: 'medium' },
    { pattern: /eval\(/i, name: 'Eval function', severity: 'high' },
    { pattern: /document\./i, name: 'DOM manipulation', severity: 'medium' },
    { pattern: /\.innerHTML/i, name: 'innerHTML usage', severity: 'medium' },
    { pattern: /<svg/i, name: 'SVG injection', severity: 'medium' },
    { pattern: /alert\(/i, name: 'Alert function', severity: 'low' }
  ];
  
  const detectedThreats = [];
  let highestSeverity = 'low';
  
  xssPatterns.forEach(({ pattern, name, severity }) => {
    if (pattern.test(input)) {
      detectedThreats.push({ name, severity });
      
      // Update highest severity
      const severityOrder = ['low', 'medium', 'high', 'critical'];
      if (severityOrder.indexOf(severity) > severityOrder.indexOf(highestSeverity)) {
        highestSeverity = severity;
      }
    }
  });
  
  displayXSSResults(input, detectedThreats, highestSeverity);
  
  // Update stats
  if (detectedThreats.length > 0) {
    appState.stats[highestSeverity]++;
  } else {
    appState.stats.low++;
  }
  
  appState.scans.push({
    type: 'XSS Test',
    timestamp: new Date().toISOString(),
    result: detectedThreats.length > 0 ? 'Vulnerabilities Found' : 'Clean',
    risk: detectedThreats.length > 0 ? highestSeverity : 'low'
  });
  
  saveData();
  updateDashboard();
}

function displayXSSResults(input, threats, severity) {
  const resultsDiv = document.getElementById('xssResults');
  const analysisDiv = document.getElementById('xssAnalysis');
  const badge = document.getElementById('xssRiskBadge');
  
  if (threats.length > 0) {
    badge.className = `badge badge-${severity}`;
    badge.textContent = `${threats.length} Threats Detected`;
  } else {
    badge.className = 'badge badge-low';
    badge.textContent = 'No Threats Detected';
  }
  
  let html = `
    <div class="result-item">
      <div class="result-label">Input Length</div>
      <div class="result-value">${input.length} characters</div>
    </div>
    <div class="result-item">
      <div class="result-label">Threats Detected</div>
      <div class="result-value">${threats.length}</div>
    </div>
  `;
  
  if (threats.length > 0) {
    html += '<div class="result-item"><div class="result-label">⚠️ Detected Vulnerabilities</div><div class="result-value">';
    threats.forEach(threat => {
      html += `<span class="badge badge-${threat.severity}">${threat.name}</span> `;
    });
    html += '</div></div>';
    
    html += `
      <div class="result-item">
        <div class="result-label">Recommendations</div>
        <div class="result-value">
          • Sanitize user input before rendering<br>
          • Use Content Security Policy (CSP)<br>
          • Implement proper output encoding<br>
          • Use framework security features
        </div>
      </div>
    `;
  } else {
    html += `
      <div class="result-item">
        <div class="result-label">✅ Status</div>
        <div class="result-value">No XSS patterns detected in the input</div>
      </div>
    `;
  }
  
  analysisDiv.innerHTML = html;
  resultsDiv.classList.remove('hidden');
}

function loadXSSPayloads() {
  const samplePayloads = `<script>alert('XSS')</script>
<img src=x onerror=alert('XSS')>
<iframe src="javascript:alert('XSS')"></iframe>
<svg onload=alert('XSS')>
<body onload=alert('XSS')>`;
  
  document.getElementById('xssInput').value = samplePayloads;
}

// SQL Injection Detector
function testSQLInjection() {
  const input = document.getElementById('sqlInput').value;
  
  if (!input) {
    showAlert('Please enter input to test', 'warning');
    return;
  }
  
  const sqlPatterns = [
    { pattern: /('|")\s*(OR|AND)\s*('|")?[0-9a-zA-Z_]+=('|")?[0-9a-zA-Z_]+/i, name: 'OR/AND injection', severity: 'critical' },
    { pattern: /;\s*DROP\s+TABLE/i, name: 'DROP TABLE command', severity: 'critical' },
    { pattern: /UNION\s+SELECT/i, name: 'UNION SELECT', severity: 'critical' },
    { pattern: /--/g, name: 'SQL comment syntax', severity: 'high' },
    { pattern: /\/\*/g, name: 'Multi-line comment', severity: 'high' },
    { pattern: /'\s*OR\s*'1'\s*=\s*'1/i, name: 'Always-true condition', severity: 'critical' },
    { pattern: /;\s*DELETE\s+FROM/i, name: 'DELETE command', severity: 'critical' },
    { pattern: /EXEC\s*\(/i, name: 'EXEC command', severity: 'high' },
    { pattern: /xp_cmdshell/i, name: 'Command execution attempt', severity: 'critical' },
    { pattern: /CONCAT\s*\(/i, name: 'String concatenation', severity: 'medium' }
  ];
  
  const detectedPatterns = [];
  let highestSeverity = 'low';
  
  sqlPatterns.forEach(({ pattern, name, severity }) => {
    if (pattern.test(input)) {
      detectedPatterns.push({ name, severity });
      
      const severityOrder = ['low', 'medium', 'high', 'critical'];
      if (severityOrder.indexOf(severity) > severityOrder.indexOf(highestSeverity)) {
        highestSeverity = severity;
      }
    }
  });
  
  displaySQLResults(input, detectedPatterns, highestSeverity);
  
  if (detectedPatterns.length > 0) {
    appState.stats[highestSeverity]++;
  } else {
    appState.stats.low++;
  }
  
  appState.scans.push({
    type: 'SQL Injection Test',
    timestamp: new Date().toISOString(),
    result: detectedPatterns.length > 0 ? 'Patterns Detected' : 'Clean',
    risk: detectedPatterns.length > 0 ? highestSeverity : 'low'
  });
  
  saveData();
  updateDashboard();
}

function displaySQLResults(input, patterns, severity) {
  const resultsDiv = document.getElementById('sqlResults');
  const analysisDiv = document.getElementById('sqlAnalysis');
  const badge = document.getElementById('sqlRiskBadge');
  
  if (patterns.length > 0) {
    badge.className = `badge badge-${severity}`;
    badge.textContent = `${patterns.length} Patterns Detected`;
  } else {
    badge.className = 'badge badge-low';
    badge.textContent = 'No Patterns Detected';
  }
  
  let html = `
    <div class="result-item">
      <div class="result-label">Input Length</div>
      <div class="result-value">${input.length} characters</div>
    </div>
    <div class="result-item">
      <div class="result-label">SQL Patterns Detected</div>
      <div class="result-value">${patterns.length}</div>
    </div>
  `;
  
  if (patterns.length > 0) {
    html += '<div class="result-item"><div class="result-label">⚠️ Detected Patterns</div><div class="result-value">';
    patterns.forEach(pattern => {
      html += `<span class="badge badge-${pattern.severity}">${pattern.name}</span> `;
    });
    html += '</div></div>';
    
    html += `
      <div class="result-item">
        <div class="result-label">Recommendations</div>
        <div class="result-value">
          • Use parameterized queries/prepared statements<br>
          • Implement input validation and sanitization<br>
          • Apply principle of least privilege<br>
          • Use ORM frameworks with built-in protection<br>
          • Escape special characters
        </div>
      </div>
    `;
  } else {
    html += `
      <div class="result-item">
        <div class="result-label">✅ Status</div>
        <div class="result-value">No SQL injection patterns detected</div>
      </div>
    `;
  }
  
  analysisDiv.innerHTML = html;
  resultsDiv.classList.remove('hidden');
}

function loadSQLPayloads() {
  const samplePayloads = `' OR '1'='1
'; DROP TABLE users; --
' UNION SELECT * FROM users--
admin'--
1' OR 1=1--`;
  
  document.getElementById('sqlInput').value = samplePayloads;
}

// Security Headers Checker
async function checkHeaders() {
  const url = document.getElementById('headerUrl').value;
  
  if (!url) {
    showAlert('Please enter a URL to check', 'warning');
    return;
  }
  
  const resultsDiv = document.getElementById('headerResults');
  const analysisDiv = document.getElementById('headerAnalysis');
  
  analysisDiv.innerHTML = '<div class="spinner"></div>';
  resultsDiv.classList.remove('hidden');
  
  try {
    const response = await fetch(url, { method: 'HEAD' });
    const headers = {};
    
    response.headers.forEach((value, key) => {
      headers[key] = value;
    });
    
    displayHeaderResults(headers, url);
    
    appState.scans.push({
      type: 'Security Headers',
      timestamp: new Date().toISOString(),
      result: 'Checked',
      risk: 'info'
    });
    
  } catch (error) {
    analysisDiv.innerHTML = `
      <div class="alert alert-danger">
        <span>❌</span>
        <span>Error: ${error.message}. This may be due to CORS restrictions.</span>
      </div>
      <div class="result-item">
        <div class="result-label">Note</div>
        <div class="result-value">
          Many websites block cross-origin requests. For production testing, use server-side tools or browser extensions.
        </div>
      </div>
    `;
  }
  
  saveData();
  updateDashboard();
}

function displayHeaderResults(headers, url) {
  const analysisDiv = document.getElementById('headerAnalysis');
  
  const securityHeaders = {
    'strict-transport-security': 'HSTS - Forces HTTPS connections',
    'content-security-policy': 'CSP - Prevents XSS attacks',
    'x-frame-options': 'Prevents clickjacking',
    'x-content-type-options': 'Prevents MIME sniffing',
    'x-xss-protection': 'XSS filter protection',
    'referrer-policy': 'Controls referrer information',
    'permissions-policy': 'Controls browser features'
  };
  
  let html = `
    <div class="result-item">
      <div class="result-label">URL Tested</div>
      <div class="result-value">${url}</div>
    </div>
  `;
  
  Object.entries(securityHeaders).forEach(([header, description]) => {
    const value = headers[header] || headers[header.toLowerCase()];
    const status = value ? '✅' : '❌';
    const badge = value ? 'badge-low' : 'badge-high';
    
    html += `
      <div class="result-item">
        <div class="result-label">${status} ${header}</div>
        <div class="result-value">
          ${value || '<span class="badge ' + badge + '">Missing</span>'}
          <br><small>${description}</small>
        </div>
      </div>
    `;
  });
  
  analysisDiv.innerHTML = html;
}

// SSL/TLS Checker
async function checkSSL() {
  const url = document.getElementById('sslUrl').value;
  
  if (!url) {
    showAlert('Please enter a URL to check', 'warning');
    return;
  }
  
  if (!url.startsWith('https://')) {
    showAlert('URL must start with https://', 'warning');
    return;
  }
  
  const resultsDiv = document.getElementById('sslResults');
  const analysisDiv = document.getElementById('sslAnalysis');
  
  analysisDiv.innerHTML = '<div class="spinner"></div>';
  resultsDiv.classList.remove('hidden');
  
  try {
    const response = await fetch(url);
    
    let html = `
      <div class="result-item">
        <div class="result-label">URL</div>
        <div class="result-value">${url}</div>
      </div>
      <div class="result-item">
        <div class="result-label">✅ SSL/TLS Status</div>
        <div class="result-value">Connection successful via HTTPS</div>
      </div>
      <div class="result-item">
        <div class="result-label">Protocol</div>
        <div class="result-value">HTTPS (Browser enforces TLS 1.2+)</div>
      </div>
      <div class="result-item">
        <div class="result-label">Note</div>
        <div class="result-value">
          Browser-based SSL checking has limitations. For detailed certificate analysis, use:<br>
          • SSL Labs (ssllabs.com)<br>
          • OpenSSL command-line tools<br>
          • Browser DevTools Security tab
        </div>
      </div>
    `;
    
    analysisDiv.innerHTML = html;
    
    appState.scans.push({
      type: 'SSL/TLS Check',
      timestamp: new Date().toISOString(),
      result: 'Valid',
      risk: 'low'
    });
    
  } catch (error) {
    analysisDiv.innerHTML = `
      <div class="alert alert-danger">
        <span>❌</span>
        <span>Error: ${error.message}</span>
      </div>
    `;
  }
  
  saveData();
  updateDashboard();
}

// Hash Generator
async function generateHash() {
  const text = document.getElementById('hashInput').value;
  const algorithm = document.getElementById('hashAlgorithm').value;
  
  if (!text) {
    showAlert('Please enter text to hash', 'warning');
    return;
  }
  
  try {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest(algorithm, data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    
    appState.currentHash = hashHex;
    displayHashResult(hashHex, algorithm);
    
    appState.scans.push({
      type: 'Hash Generation',
      timestamp: new Date().toISOString(),
      result: algorithm,
      risk: 'info'
    });
    
    saveData();
    updateDashboard();
    
  } catch (error) {
    showAlert('Error generating hash: ' + error.message, 'danger');
  }
}

function displayHashResult(hash, algorithm) {
  const resultsDiv = document.getElementById('hashResults');
  const outputDiv = document.getElementById('hashOutput');
  
  outputDiv.innerHTML = `
    <div class="result-item">
      <div class="result-label">Algorithm</div>
      <div class="result-value">${algorithm}</div>
    </div>
    <div class="result-item">
      <div class="result-label">Hash Value</div>
      <div class="result-value" style="word-break: break-all; font-family: 'Courier New', monospace;">
        ${hash}
      </div>
    </div>
    <div class="result-item">
      <div class="result-label">Length</div>
      <div class="result-value">${hash.length} characters</div>
    </div>
  `;
  
  resultsDiv.classList.remove('hidden');
}

function copyHash() {
  if (appState.currentHash) {
    navigator.clipboard.writeText(appState.currentHash).then(() => {
      showAlert('Hash copied to clipboard!', 'success');
    });
  }
}

// Encoding Tools
function encodeBase64() {
  const text = document.getElementById('base64Input').value;
  if (!text) {
    showAlert('Please enter text to encode', 'warning');
    return;
  }
  
  const encoded = btoa(text);
  document.getElementById('base64Result').textContent = encoded;
  document.getElementById('base64Result').classList.remove('hidden');
}

function decodeBase64() {
  const text = document.getElementById('base64Input').value;
  if (!text) {
    showAlert('Please enter text to decode', 'warning');
    return;
  }
  
  try {
    const decoded = atob(text);
    document.getElementById('base64Result').textContent = decoded;
    document.getElementById('base64Result').classList.remove('hidden');
  } catch (error) {
    showAlert('Invalid Base64 string', 'danger');
  }
}

function encodeURL() {
  const text = document.getElementById('urlInput').value;
  if (!text) {
    showAlert('Please enter text to encode', 'warning');
    return;
  }
  
  const encoded = encodeURIComponent(text);
  document.getElementById('urlResult').textContent = encoded;
  document.getElementById('urlResult').classList.remove('hidden');
}

function decodeURL() {
  const text = document.getElementById('urlInput').value;
  if (!text) {
    showAlert('Please enter text to decode', 'warning');
    return;
  }
  
  try {
    const decoded = decodeURIComponent(text);
    document.getElementById('urlResult').textContent = decoded;
    document.getElementById('urlResult').classList.remove('hidden');
  } catch (error) {
    showAlert('Invalid URL encoding', 'danger');
  }
}

// Port Scanner (Simulated)
function scanPorts() {
  const host = document.getElementById('portHost').value;
  const startPort = parseInt(document.getElementById('portStart').value);
  const endPort = parseInt(document.getElementById('portEnd').value);
  
  if (!host || !startPort || !endPort) {
    showAlert('Please fill in all fields', 'warning');
    return;
  }
  
  if (startPort > endPort || startPort < 1 || endPort > 65535) {
    showAlert('Invalid port range', 'danger');
    return;
  }
  
  const resultsDiv = document.getElementById('portResults');
  const tbody = document.getElementById('portTableBody');
  
  tbody.innerHTML = '';
  resultsDiv.classList.remove('hidden');
  
  // Common ports and services
  const commonPorts = {
    20: 'FTP Data',
    21: 'FTP Control',
    22: 'SSH',
    23: 'Telnet',
    25: 'SMTP',
    53: 'DNS',
    80: 'HTTP',
    110: 'POP3',
    143: 'IMAP',
    443: 'HTTPS',
    3306: 'MySQL',
    3389: 'RDP',
    5432: 'PostgreSQL',
    8080: 'HTTP Proxy',
    8443: 'HTTPS Alt'
  };
  
  // Simulate scanning
  const maxPorts = Math.min(endPort - startPort + 1, 50); // Limit display
  
  for (let i = 0; i < maxPorts; i++) {
    const port = startPort + i;
    const isCommon = commonPorts[port];
    const isOpen = isCommon && Math.random() > 0.3; // Simulate some as open
    
    const row = tbody.insertRow();
    row.innerHTML = `
      <td>${port}</td>
      <td><span class="badge badge-${isOpen ? 'high' : 'low'}">${isOpen ? 'Open (Simulated)' : 'Closed'}</span></td>
      <td>${isCommon || 'Unknown'}</td>
    `;
  }
  
  appState.scans.push({
    type: 'Port Scan',
    timestamp: new Date().toISOString(),
    result: `Scanned ${maxPorts} ports`,
    risk: 'info'
  });
  
  saveData();
  updateDashboard();
}

// Report Generation
function generateReport() {
  const summaryDiv = document.getElementById('reportSummary');
  
  if (appState.scans.length === 0) {
    summaryDiv.innerHTML = '<p style="color: var(--text-secondary);">No scans have been performed yet.</p>';
    return;
  }
  
  let html = `
    <div class="result-item">
      <div class="result-label">Report Generated</div>
      <div class="result-value">${new Date().toLocaleString()}</div>
    </div>
    <div class="result-item">
      <div class="result-label">Total Security Scans</div>
      <div class="result-value">${appState.scans.length}</div>
    </div>
    <div class="result-item">
      <div class="result-label">Risk Summary</div>
      <div class="result-value">
        <span class="badge badge-critical">${appState.stats.critical} Critical</span>
        <span class="badge badge-high">${appState.stats.high} High</span>
        <span class="badge badge-medium">${appState.stats.medium} Medium</span>
        <span class="badge badge-low">${appState.stats.low} Low</span>
      </div>
    </div>
    <div class="result-item">
      <div class="result-label">Recent Scans</div>
      <div class="result-value">
        <table style="width: 100%; margin-top: 1rem;">
          <thead>
            <tr>
              <th>Type</th>
              <th>Result</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
  `;
  
  appState.scans.slice(-10).reverse().forEach(scan => {
    html += `
      <tr>
        <td>${scan.type}</td>
        <td><span class="badge badge-${scan.risk}">${scan.result}</span></td>
        <td>${new Date(scan.timestamp).toLocaleString()}</td>
      </tr>
    `;
  });
  
  html += `
          </tbody>
        </table>
      </div>
    </div>
  `;
  
  summaryDiv.innerHTML = html;
}

function exportReportJSON() {
  const report = {
    generatedAt: new Date().toISOString(),
    statistics: appState.stats,
    scans: appState.scans,
    summary: {
      totalScans: appState.scans.length,
      applicationVersion: 'VAPT Pro v1.0.0'
    }
  };
  
  const dataStr = JSON.stringify(report, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `vapt-report-${Date.now()}.json`;
  link.click();
  
  showAlert('Report exported successfully!', 'success');
}

function clearReports() {
  if (confirm('Are you sure you want to clear all scan data? This cannot be undone.')) {
    appState.scans = [];
    appState.stats = { critical: 0, high: 0, medium: 0, low: 0 };
    saveData();
    updateDashboard();
    document.getElementById('reportSummary').innerHTML = '<p style="color: var(--text-secondary);">All data cleared.</p>';
    showAlert('All data cleared', 'info');
  }
}

// Data Persistence
function saveData() {
  try {
    localStorage.setItem('vaptProData', JSON.stringify(appState));
  } catch (error) {
    console.error('Error saving data:', error);
  }
}

function loadStoredData() {
  try {
    const stored = localStorage.getItem('vaptProData');
    if (stored) {
      const data = JSON.parse(stored);
      appState.scans = data.scans || [];
      appState.stats = data.stats || { critical: 0, high: 0, medium: 0, low: 0 };
    }
  } catch (error) {
    console.error('Error loading data:', error);
  }
}

// Alert System
function showAlert(message, type = 'info') {
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type}`;
  alertDiv.innerHTML = `
    <span>${getAlertIcon(type)}</span>
    <span>${message}</span>
  `;
  
  const mainContent = document.querySelector('.main-content');
  const activeModule = document.querySelector('.module.active');
  
  if (activeModule) {
    activeModule.insertBefore(alertDiv, activeModule.firstChild);
  } else {
    mainContent.insertBefore(alertDiv, mainContent.firstChild);
  }
  
  setTimeout(() => {
    alertDiv.style.opacity = '0';
    setTimeout(() => alertDiv.remove(), 300);
  }, 3000);
}

function getAlertIcon(type) {
  const icons = {
    info: 'ℹ️',
    success: '✅',
    warning: '⚠️',
    danger: '❌'
  };
  return icons[type] || icons.info;
}
