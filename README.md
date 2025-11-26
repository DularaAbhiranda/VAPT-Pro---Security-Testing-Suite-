# VAPT Pro - Security Testing Suite 🛡️

A comprehensive, standalone web application for Vulnerability Assessment and Penetration Testing (VAPT) with a premium dark mode interface.

![VAPT Pro Dashboard](https://via.placeholder.com/1200x600/0a0e27/00d4ff?text=VAPT+Pro+Dashboard)

## ✨ Features

### 10 Security Testing Modules

- **🔐 Password Strength Analyzer** - Evaluate password security with entropy calculation and pattern detection
- **⚠️ XSS Vulnerability Tester** - Detect cross-site scripting vulnerabilities with 10+ attack patterns
- **💉 SQL Injection Detector** - Identify SQL injection patterns and attack vectors
- **🔒 Security Headers Checker** - Analyze HTTP security headers (HSTS, CSP, X-Frame-Options, etc.)
- **🔑 SSL/TLS Certificate Checker** - Verify HTTPS connections and certificate validity
- **🔣 Hash Generator** - Generate cryptographic hashes (SHA-256, SHA-384, SHA-512, SHA-1)
- **🔄 Encode/Decode Tools** - Base64 and URL encoding/decoding utilities
- **🌐 Port Scanner** - Educational port scanning simulation
- **📊 Dashboard** - Real-time security statistics and quick actions
- **📄 Reports** - Comprehensive security assessment reports with JSON export

### Premium User Interface

- **Dark Mode Theme** - Professional dark UI with vibrant cyan and purple accents
- **Glassmorphism Effects** - Modern frosted glass design elements
- **Smooth Animations** - Micro-interactions and transitions throughout
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Modern Typography** - Clean, readable Inter font from Google Fonts
- **Data Persistence** - Automatic saving of scan history using localStorage

## 🚀 Quick Start

### Prerequisites

No dependencies required! This is a pure HTML/CSS/JavaScript application.

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/vapt-pro.git
   cd vapt-pro
   ```

2. **Run the application**

   Choose one of the following methods:

   #### Option 1: Using npx (Recommended)
   ```bash
   npx -y http-server -p 8000
   ```

   #### Option 2: Using Python
   ```bash
   # Python 3
   python -m http.server 8000

   # Python 2
   python -m SimpleHTTPServer 8000
   ```

   #### Option 3: Using Node.js http-server
   ```bash
   # Install globally (one-time)
   npm install -g http-server

   # Run the server
   http-server -p 8000
   ```

   #### Option 4: Direct File Open
   Simply open `index.html` in a modern web browser (Chrome, Firefox, Edge, Safari)

3. **Access the application**
   
   Open your browser and navigate to:
   ```
   http://localhost:8000
   ```

## 📖 Usage

### Password Analyzer
1. Navigate to "Password Analyzer" from the sidebar
2. Enter a password to test
3. Click "Analyze Password"
4. Review the strength score, entropy, and recommendations

### XSS Tester
1. Navigate to "XSS Tester"
2. Enter input to test or click "Load Sample Payloads"
3. Click "Test for XSS"
4. Review detected vulnerabilities and severity levels

### SQL Injection Detector
1. Navigate to "SQL Injection"
2. Enter query strings or user input
3. Click "Test for SQL Injection"
4. Review detected patterns and prevention tips

### Security Headers Checker
1. Navigate to "Security Headers"
2. Enter a URL to check (must be CORS-enabled)
3. Click "Check Headers"
4. Review missing or present security headers

### Hash Generator
1. Navigate to "Hash Generator"
2. Enter text to hash
3. Select algorithm (SHA-256, SHA-384, SHA-512, SHA-1)
4. Click "Generate Hash"
5. Copy the hash to clipboard

### Generate Reports
1. Perform various security tests
2. Navigate to "Reports"
3. Click "Generate Full Report"
4. Export as JSON if needed

## 🛠️ Technology Stack

- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with custom properties and animations
- **JavaScript (ES6+)** - Application logic and security algorithms
- **Web Crypto API** - Cryptographic hash generation
- **LocalStorage API** - Data persistence

### No Frameworks Required
This application is built with vanilla web technologies for maximum compatibility and minimal dependencies.

## 📁 Project Structure

```
vapt-pro/
├── index.html          # Main HTML structure
├── style.css           # Premium design system
├── script.js           # Application logic
└── README.md           # Documentation
```

## 🎨 Design Highlights

- **Color Palette**: Deep navy background with cyan (#00d4ff) and purple (#b537ff) accents
- **Glassmorphism**: Frosted glass effects with backdrop blur
- **Animations**: Smooth transitions, hover effects, and micro-interactions
- **Typography**: Inter font family for modern, clean readability
- **Responsive**: Mobile-first design with flexible grid layouts

## 🔒 Security Algorithms

### Password Strength
- Entropy calculation based on character set diversity
- Pattern detection (repeated characters, common passwords, dictionary + numbers)
- Score-based rating (0-100) with detailed recommendations

### XSS Detection
- Pattern matching for script tags, event handlers, JavaScript protocols
- Detection of iframe, SVG, and image tag injections
- DOM manipulation and eval function identification

### SQL Injection
- Pattern recognition for OR/AND injections, UNION SELECT
- Detection of DROP TABLE, DELETE commands
- Identification of SQL comment syntax and command execution attempts

## ⚠️ Important Notes

### Browser Limitations
This is a **client-side application** with inherent browser security restrictions:

- **Port Scanner**: Simulated only (browsers cannot perform actual network scanning)
- **Security Headers**: Limited to CORS-enabled URLs
- **SSL/TLS**: Basic HTTPS validation (use professional tools for detailed analysis)

### Educational Purpose
While fully functional for many tests, this application is designed for:
- Learning security concepts
- Quick client-side analysis
- Educational demonstrations
- Security awareness training

For **production penetration testing**, use alongside professional tools like:
- Burp Suite
- OWASP ZAP
- Metasploit
- Nmap
- SQLMap

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2025

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 🙏 Acknowledgments

- Inspired by professional security testing tools
- Built with modern web standards
- Designed for educational purposes and security awareness

## 📬 Contact

For questions, feedback, or suggestions, please open an issue on GitHub.

---

**⭐ Star this repository if you find it helpful!**

Made with ❤️ for the security community
