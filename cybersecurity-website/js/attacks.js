/* CYBERGUARD — Attack Library Data & Logic */

const attacksData = [
    {
        id: 'phishing', name: 'Phishing', category: 'Social Engineering', severity: 'high', icon: '🎣',
        short: 'Deceptive emails or messages that trick users into revealing sensitive information like passwords and credit card numbers.',
        description: 'Phishing is a type of social engineering attack where cybercriminals send fraudulent communications that appear to come from a trusted source. The goal is to steal sensitive data such as login credentials, credit card numbers, or install malware on the victim\'s machine. Phishing attacks most commonly arrive via email, but can also come through SMS (smishing), voice calls (vishing), or social media.',
        howItWorks: [
            { title: 'Reconnaissance', desc: 'The attacker researches the target organization or individual to craft a convincing message.' },
            { title: 'Crafting the Lure', desc: 'A deceptive email or message is created, often mimicking a trusted brand, colleague, or authority figure.' },
            { title: 'Delivery', desc: 'The phishing message is sent to the target, usually containing a malicious link or attachment.' },
            { title: 'Exploitation', desc: 'The victim clicks the link, entering credentials on a fake website, or opens a malicious attachment.' },
            { title: 'Data Harvesting', desc: 'Stolen credentials are collected and used for unauthorized access, identity theft, or sold on dark markets.' }
        ],
        realWorld: 'In 2020, a massive Twitter hack used phone-based spear phishing to target employees, gaining access to internal tools and compromising high-profile accounts including Barack Obama and Elon Musk. The attackers posted cryptocurrency scams from these accounts.',
        impact: 'Phishing accounts for over 80% of reported security incidents. It can lead to data breaches, financial loss, identity theft, ransomware infections, and reputational damage to organizations.',
        defenses: [
            { icon: '🔍', title: 'Verify Sender Identity', desc: 'Always check the sender\'s email address carefully. Look for misspellings or unusual domains.' },
            { icon: '🔗', title: 'Hover Before Clicking', desc: 'Hover over links to preview the URL destination before clicking. Never click suspicious links.' },
            { icon: '🛡️', title: 'Enable MFA', desc: 'Multi-factor authentication adds an extra layer of security even if credentials are compromised.' },
            { icon: '📧', title: 'Email Filtering', desc: 'Use advanced email security solutions that detect and block phishing attempts automatically.' }
        ],
        related: ['spear-phishing', 'baiting', 'pretexting']
    },
    {
        id: 'spear-phishing', name: 'Spear Phishing', category: 'Social Engineering', severity: 'critical', icon: '🎯',
        short: 'Highly targeted phishing attacks directed at specific individuals or organizations using personalized information.',
        description: 'Spear phishing is a more sophisticated variant of phishing that targets specific individuals or organizations. Unlike generic phishing campaigns, spear phishing emails are carefully crafted using personal information gathered about the target, making them highly convincing and difficult to detect.',
        howItWorks: [
            { title: 'Target Selection', desc: 'Attackers identify high-value targets such as executives, finance staff, or IT administrators.' },
            { title: 'OSINT Gathering', desc: 'Personal and professional details are harvested from social media, company websites, and public records.' },
            { title: 'Personalized Attack', desc: 'A highly tailored message is crafted referencing real projects, colleagues, or events the target would recognize.' },
            { title: 'Credential Theft or Payload', desc: 'The target is directed to a convincing fake login page or sent a weaponized document.' }
        ],
        realWorld: 'The 2016 DNC email hack began with a spear phishing email sent to John Podesta, which appeared to be a Google security alert. The attack led to the leak of thousands of sensitive emails.',
        impact: 'Spear phishing has a much higher success rate than generic phishing (estimated 65% click rate). It frequently leads to massive data breaches, corporate espionage, and financial fraud.',
        defenses: [
            { icon: '🧠', title: 'Security Awareness Training', desc: 'Regular training helps employees recognize targeted attacks and social engineering tactics.' },
            { icon: '📋', title: 'Verify Unusual Requests', desc: 'Always verify unexpected requests for money transfers or sensitive data through a separate communication channel.' },
            { icon: '🔒', title: 'Zero Trust Architecture', desc: 'Implement least-privilege access and verify every request regardless of source.' },
            { icon: '🤖', title: 'AI-Based Detection', desc: 'Deploy AI-powered email security that analyzes writing patterns and detects anomalies.' }
        ],
        related: ['phishing', 'whaling', 'pretexting']
    },
    {
        id: 'ransomware', name: 'Ransomware', category: 'Malware', severity: 'critical', icon: '🔐',
        short: 'Malicious software that encrypts your files and demands payment for the decryption key.',
        description: 'Ransomware is a type of malware that encrypts a victim\'s files or locks their entire system, demanding a ransom payment (usually in cryptocurrency) in exchange for the decryption key. Modern ransomware operations (RaaS - Ransomware as a Service) have become sophisticated criminal enterprises with customer support, negotiations, and data exfiltration for double extortion.',
        howItWorks: [
            { title: 'Initial Access', desc: 'Entry through phishing emails, exploited vulnerabilities, compromised RDP, or infected software downloads.' },
            { title: 'Lateral Movement', desc: 'The malware spreads across the network, identifying and accessing critical systems and backup servers.' },
            { title: 'Data Exfiltration', desc: 'Sensitive data is stolen before encryption for double extortion leverage.' },
            { title: 'Encryption', desc: 'Files across the network are encrypted using strong cryptographic algorithms, rendering them inaccessible.' },
            { title: 'Ransom Demand', desc: 'A ransom note is displayed demanding cryptocurrency payment, often with a deadline and increasing amounts.' }
        ],
        realWorld: 'The 2021 Colonial Pipeline attack by DarkSide ransomware group shut down the largest fuel pipeline in the US for 6 days, causing fuel shortages across the East Coast. The company paid $4.4 million in Bitcoin.',
        impact: 'Global ransomware damage costs are predicted to exceed $265 billion by 2031. Average downtime is 24 days. Beyond ransom payments, costs include lost productivity, data loss, reputation damage, and regulatory fines.',
        defenses: [
            { icon: '💾', title: 'Regular Backups', desc: 'Maintain offline, encrypted backups following the 3-2-1 backup rule. Test restoration regularly.' },
            { icon: '🔄', title: 'Patch Management', desc: 'Keep all systems and software updated to close known vulnerability entry points.' },
            { icon: '🛡️', title: 'Endpoint Protection', desc: 'Deploy advanced EDR solutions that can detect and stop ransomware behavior patterns.' },
            { icon: '🔀', title: 'Network Segmentation', desc: 'Segment networks to limit lateral movement and contain potential infections.' }
        ],
        related: ['trojans', 'cryptojacking', 'supply-chain']
    },
    {
        id: 'ddos', name: 'DDoS Attack', category: 'Network', severity: 'high', icon: '🌊',
        short: 'Overwhelming a server or network with massive traffic to make it unavailable to legitimate users.',
        description: 'A Distributed Denial of Service (DDoS) attack floods a target server, service, or network with an overwhelming volume of internet traffic from multiple distributed sources (often a botnet). The goal is to exhaust the target\'s resources, making it slow or completely unavailable to legitimate users.',
        howItWorks: [
            { title: 'Botnet Assembly', desc: 'Attackers compromise thousands of devices (computers, IoT devices) to form a botnet army.' },
            { title: 'Target Identification', desc: 'The victim\'s server IP address and infrastructure are identified and analyzed for weaknesses.' },
            { title: 'Attack Launch', desc: 'The botnet simultaneously sends massive volumes of requests or data packets to the target.' },
            { title: 'Resource Exhaustion', desc: 'The target\'s bandwidth, CPU, memory, or connection limits are overwhelmed, causing service disruption.' }
        ],
        realWorld: 'In 2016, the Mirai botnet launched a massive DDoS attack against DNS provider Dyn, taking down major websites including Twitter, Netflix, Reddit, and Spotify for most of a day. The botnet consisted of IoT devices like cameras and routers.',
        impact: 'DDoS attacks can cost businesses $20,000-$40,000 per hour of downtime. Beyond financial loss, they damage brand reputation, customer trust, and can serve as a smokescreen for other attacks.',
        defenses: [
            { icon: '☁️', title: 'CDN & DDoS Protection', desc: 'Use services like Cloudflare or AWS Shield that can absorb and filter malicious traffic.' },
            { icon: '📊', title: 'Traffic Monitoring', desc: 'Implement real-time traffic analysis to detect anomalies and trigger automatic mitigation.' },
            { icon: '🔧', title: 'Rate Limiting', desc: 'Configure rate limiting to restrict the number of requests a single source can make.' },
            { icon: '📋', title: 'Incident Response Plan', desc: 'Have a documented DDoS response plan with clear roles and communication procedures.' }
        ],
        related: ['arp-poisoning', 'dns-spoofing', 'botnet']
    },
    {
        id: 'sql-injection', name: 'SQL Injection', category: 'Web', severity: 'critical', icon: '💉',
        short: 'Inserting malicious SQL code into application queries to manipulate or steal database information.',
        description: 'SQL Injection (SQLi) is a code injection technique that exploits vulnerabilities in web applications that use SQL databases. Attackers insert malicious SQL statements into input fields, which are then executed by the database. This can allow unauthorized access to sensitive data, modification of database contents, or even complete system compromise.',
        howItWorks: [
            { title: 'Identify Vulnerable Input', desc: 'Attackers find input fields (login forms, search boxes, URLs) that interact with a database.' },
            { title: 'Test for Vulnerability', desc: 'Special characters like single quotes are inserted to test if the application is vulnerable.' },
            { title: 'Craft Malicious Query', desc: 'SQL commands are constructed to extract data, bypass authentication, or modify records.' },
            { title: 'Data Extraction', desc: 'Using techniques like UNION-based or blind SQLi, attackers systematically extract database contents.' }
        ],
        realWorld: 'The 2017 Equifax breach exposed personal data of 147 million people. While primarily an Apache Struts vulnerability, SQL injection techniques were used to extract massive amounts of data from internal databases.',
        impact: 'SQL injection remains in the OWASP Top 10 and accounts for over 65% of web application attacks. It can lead to complete database compromise, data theft, data manipulation, and unauthorized administrative access.',
        defenses: [
            { icon: '🔧', title: 'Parameterized Queries', desc: 'Use prepared statements with parameterized queries to separate SQL code from user data.' },
            { icon: '✅', title: 'Input Validation', desc: 'Validate and sanitize all user inputs on both client and server side.' },
            { icon: '🔒', title: 'Least Privilege DB Access', desc: 'Database accounts used by applications should have minimum required permissions.' },
            { icon: '🧪', title: 'Regular Security Testing', desc: 'Conduct regular penetration testing and use automated SQL injection scanning tools.' }
        ],
        related: ['xss', 'csrf', 'session-hijacking']
    },
    {
        id: 'xss', name: 'Cross-Site Scripting (XSS)', category: 'Web', severity: 'high', icon: '📜',
        short: 'Injecting malicious scripts into trusted websites that execute in victims\' browsers.',
        description: 'Cross-Site Scripting (XSS) is a web security vulnerability that allows attackers to inject malicious client-side scripts into web pages viewed by other users. There are three main types: Stored XSS (persistent), Reflected XSS (non-persistent), and DOM-based XSS. When a victim visits the compromised page, the malicious script executes in their browser with the same permissions as the legitimate site.',
        howItWorks: [
            { title: 'Find Injection Point', desc: 'Attackers locate input fields, URL parameters, or other vectors where user data is reflected in page output.' },
            { title: 'Craft Malicious Script', desc: 'JavaScript code is written to steal cookies, capture keystrokes, redirect users, or modify page content.' },
            { title: 'Inject Payload', desc: 'The script is injected via comments, forums, search queries, or manipulated URLs.' },
            { title: 'Victim Execution', desc: 'When other users load the page, the script executes in their browser, sending stolen data to the attacker.' }
        ],
        realWorld: 'In 2018, a stored XSS vulnerability in British Airways\' payment page was exploited by the Magecart group, stealing credit card details of 380,000 customers over a 2-week period.',
        impact: 'XSS can lead to session hijacking, account takeover, credential theft, malware distribution, website defacement, and phishing attacks launched from trusted domains.',
        defenses: [
            { icon: '🧹', title: 'Output Encoding', desc: 'Encode all user-supplied data before rendering it in HTML, JavaScript, CSS, or URL contexts.' },
            { icon: '🛡️', title: 'Content Security Policy', desc: 'Implement CSP headers to restrict which scripts can execute on your pages.' },
            { icon: '🍪', title: 'HttpOnly Cookies', desc: 'Set the HttpOnly flag on session cookies to prevent JavaScript access.' },
            { icon: '✅', title: 'Input Sanitization', desc: 'Use allowlisting to accept only expected input formats and strip HTML tags.' }
        ],
        related: ['csrf', 'session-hijacking', 'sql-injection']
    },
    {
        id: 'mitm', name: 'Man-in-the-Middle', category: 'Network', severity: 'high', icon: '👤',
        short: 'Intercepting communication between two parties to eavesdrop, modify, or steal data in transit.',
        description: 'A Man-in-the-Middle (MitM) attack occurs when an attacker secretly intercepts and potentially alters the communication between two parties who believe they are communicating directly with each other. The attacker can eavesdrop, capture credentials, inject malicious content, or modify transactions in real-time.',
        howItWorks: [
            { title: 'Interception', desc: 'The attacker positions themselves between the victim and the intended destination using ARP spoofing, DNS hijacking, or rogue Wi-Fi.' },
            { title: 'Decryption', desc: 'SSL stripping or forged certificates may be used to decrypt HTTPS traffic.' },
            { title: 'Eavesdropping', desc: 'All communication including credentials, messages, and financial data is captured.' },
            { title: 'Manipulation', desc: 'The attacker can modify data in transit, such as changing bank account numbers in wire transfers.' }
        ],
        realWorld: 'In 2015, the Lenovo Superfish scandal revealed pre-installed adware that performed MitM attacks on HTTPS connections by installing its own root certificate, compromising the security of millions of users.',
        impact: 'MitM attacks can lead to complete compromise of sensitive communications, financial fraud, credential theft, and unauthorized data modification.',
        defenses: [
            { icon: '🔐', title: 'Use HTTPS Everywhere', desc: 'Ensure all web traffic uses HTTPS. Look for the padlock icon in your browser.' },
            { icon: '📡', title: 'Avoid Public Wi-Fi', desc: 'Use a VPN when connecting to public networks to encrypt your traffic.' },
            { icon: '📜', title: 'Certificate Pinning', desc: 'Implement certificate pinning in applications to prevent forged certificate attacks.' },
            { icon: '🔑', title: 'End-to-End Encryption', desc: 'Use E2E encrypted messaging for sensitive communications.' }
        ],
        related: ['arp-poisoning', 'dns-spoofing', 'session-hijacking']
    },
    {
        id: 'csrf', name: 'Cross-Site Request Forgery', category: 'Web', severity: 'medium', icon: '🔄',
        short: 'Tricking an authenticated user\'s browser into making unwanted requests to a trusted site.',
        description: 'CSRF is an attack that forces an authenticated user to execute unwanted actions on a web application. If the victim is logged into their bank, a CSRF attack could transfer funds without their knowledge. The attack works because the browser automatically includes cookies with every request to a site.',
        howItWorks: [
            { title: 'Identify Target Action', desc: 'The attacker finds a state-changing action (like changing email or transferring money) that doesn\'t have CSRF protection.' },
            { title: 'Craft Malicious Request', desc: 'A hidden form or image tag is constructed that will submit a request to the target site.' },
            { title: 'Deliver to Victim', desc: 'The malicious page is hosted and the victim is lured to visit via email or social engineering.' },
            { title: 'Automatic Execution', desc: 'The victim\'s browser automatically includes their session cookies, making the forged request appear legitimate.' }
        ],
        realWorld: 'A CSRF vulnerability in Netflix in 2006 allowed attackers to change account details, add items to queues, and alter shipping addresses of any logged-in Netflix user who visited a malicious page.',
        impact: 'CSRF can lead to unauthorized fund transfers, email/password changes, purchases, and administrative actions performed without the user\'s consent.',
        defenses: [
            { icon: '🎫', title: 'CSRF Tokens', desc: 'Include unique, unpredictable tokens in every form and verify them server-side.' },
            { icon: '🍪', title: 'SameSite Cookies', desc: 'Set the SameSite attribute on cookies to Strict or Lax to prevent cross-origin requests.' },
            { icon: '✅', title: 'Origin Validation', desc: 'Check the Origin and Referer headers on the server to verify request sources.' },
            { icon: '🔑', title: 'Re-authentication', desc: 'Require password confirmation for sensitive operations like changing credentials.' }
        ],
        related: ['xss', 'session-hijacking', 'sql-injection']
    },
    {
        id: 'trojans', name: 'Trojan Horse', category: 'Malware', severity: 'high', icon: '🐴',
        short: 'Malware disguised as legitimate software that creates backdoors for unauthorized access.',
        description: 'A Trojan horse is malware that disguises itself as legitimate software to trick users into installing it. Unlike viruses, Trojans don\'t self-replicate but create backdoors for attackers, steal data, or download additional malware. Types include Remote Access Trojans (RATs), banking Trojans, and dropper Trojans.',
        howItWorks: [
            { title: 'Disguise', desc: 'The malware is bundled with or disguised as legitimate software, games, or utility tools.' },
            { title: 'Distribution', desc: 'Spread through email attachments, fake downloads, compromised websites, or pirated software.' },
            { title: 'Installation', desc: 'The user installs the seemingly harmless program, which secretly installs the Trojan.' },
            { title: 'Backdoor Access', desc: 'The Trojan establishes a connection to the attacker\'s server, granting remote control of the system.' }
        ],
        realWorld: 'The Emotet Trojan, first detected in 2014, evolved from a banking Trojan to a major malware distribution platform, infecting over 1.6 million machines worldwide before being taken down by law enforcement in 2021.',
        impact: 'Trojans can lead to complete system compromise, data theft, financial fraud, keylogging, webcam spying, and serving as a foothold for further attacks.',
        defenses: [
            { icon: '⬇️', title: 'Download from Official Sources', desc: 'Only download software from official websites and verified app stores.' },
            { icon: '🛡️', title: 'Antivirus Protection', desc: 'Use reputable antivirus software with real-time scanning enabled.' },
            { icon: '⚠️', title: 'Be Suspicious of Free Software', desc: 'If it seems too good to be true, it probably is. Avoid pirated software.' },
            { icon: '🔍', title: 'Monitor System Behavior', desc: 'Watch for unusual system activity, network connections, or performance degradation.' }
        ],
        related: ['ransomware', 'keyloggers', 'rootkits']
    },
    {
        id: 'keyloggers', name: 'Keyloggers', category: 'Malware', severity: 'high', icon: '⌨️',
        short: 'Software or hardware that records every keystroke to capture passwords, messages, and sensitive data.',
        description: 'Keyloggers are surveillance tools that record every keystroke made on a computer or mobile device. They can be software-based (installed as malware) or hardware-based (physical devices attached to keyboards). They capture passwords, credit card numbers, private messages, and all typed content.',
        howItWorks: [
            { title: 'Installation', desc: 'Software keyloggers are installed via Trojans, phishing, or physical access. Hardware keyloggers are plugged between keyboard and computer.' },
            { title: 'Keystroke Capture', desc: 'Every key press is recorded with timestamps, active window information, and sometimes screenshots.' },
            { title: 'Data Storage', desc: 'Captured data is stored locally in hidden files or transmitted to the attacker in real-time.' },
            { title: 'Data Retrieval', desc: 'The attacker retrieves logs and extracts passwords, messages, and sensitive information.' }
        ],
        realWorld: 'In 2017, HP was found to have an audio driver that contained a built-in keylogger component on hundreds of laptop models, potentially exposing millions of users.',
        impact: 'Keyloggers compromise all typed information including passwords, financial data, private communications, and intellectual property.',
        defenses: [
            { icon: '🛡️', title: 'Endpoint Security', desc: 'Use comprehensive security suites that detect keylogging behavior and unauthorized screen capture.' },
            { icon: '🔑', title: 'Password Managers', desc: 'Use password managers that auto-fill credentials without typing, bypassing keyloggers.' },
            { icon: '📱', title: 'Two-Factor Authentication', desc: 'Even captured passwords are useless without the second authentication factor.' },
            { icon: '🔍', title: 'Physical Inspection', desc: 'Regularly check USB ports and keyboard connections for unauthorized hardware devices.' }
        ],
        related: ['trojans', 'rootkits', 'ransomware']
    },
    {
        id: 'rootkits', name: 'Rootkits', category: 'Malware', severity: 'critical', icon: '👻',
        short: 'Stealthy malware that hides deep in the system to maintain persistent, undetectable access.',
        description: 'Rootkits are sophisticated malware designed to hide their presence and maintain persistent privileged access to a computer. They modify the operating system itself to conceal files, processes, and network connections, making them extremely difficult to detect and remove. They can exist at various levels: user-mode, kernel-mode, bootkits, and firmware rootkits.',
        howItWorks: [
            { title: 'Delivery', desc: 'Rootkits arrive via exploits, Trojans, or physical access, often bundled with other malware.' },
            { title: 'Installation', desc: 'The rootkit installs at a deep system level, modifying OS kernel functions or boot processes.' },
            { title: 'Concealment', desc: 'It hides its own presence by intercepting system calls and filtering its files from directory listings.' },
            { title: 'Persistence', desc: 'The rootkit survives reboots and can reinstall itself if partially removed.' }
        ],
        realWorld: 'The Sony BMG copy protection rootkit scandal of 2005 installed rootkit technology on users\' computers when they played certain music CDs, creating security vulnerabilities that malware authors quickly exploited.',
        impact: 'Rootkits provide complete stealth control over infected systems, enabling data theft, surveillance, and use as attack platforms while evading all standard security tools.',
        defenses: [
            { icon: '🔄', title: 'Secure Boot', desc: 'Enable UEFI Secure Boot to prevent unauthorized boot-level modifications.' },
            { icon: '🔍', title: 'Rootkit Scanners', desc: 'Use specialized rootkit detection tools like GMER or Malwarebytes Anti-Rootkit.' },
            { icon: '💻', title: 'Behavioral Analysis', desc: 'Monitor system behavior for anomalies that signature-based tools might miss.' },
            { icon: '🔒', title: 'Kernel Integrity', desc: 'Use kernel integrity checking mechanisms and keep firmware updated.' }
        ],
        related: ['trojans', 'keyloggers', 'zero-day']
    },
    {
        id: 'dns-spoofing', name: 'DNS Spoofing', category: 'Network', severity: 'high', icon: '🌐',
        short: 'Corrupting DNS records to redirect users to malicious websites without their knowledge.',
        description: 'DNS Spoofing (DNS Cache Poisoning) involves introducing corrupt DNS data into a DNS resolver\'s cache, causing the server to return an incorrect IP address. This redirects traffic to malicious websites that may look identical to legitimate ones, enabling credential theft and malware distribution.',
        howItWorks: [
            { title: 'DNS Vulnerability', desc: 'The attacker identifies a vulnerable DNS server or poisons the local DNS cache.' },
            { title: 'Cache Injection', desc: 'False DNS records are injected, mapping legitimate domain names to attacker-controlled IPs.' },
            { title: 'User Redirection', desc: 'When users request the legitimate domain, they are silently redirected to a fake site.' },
            { title: 'Data Theft', desc: 'Users enter credentials on the fake site, unknowingly handing them to the attacker.' }
        ],
        realWorld: 'In 2018, attackers used DNS hijacking to target cryptocurrency platform MyEtherWallet, redirecting users to a phishing server in Russia and stealing approximately $150,000 in cryptocurrency.',
        impact: 'DNS spoofing can affect thousands of users simultaneously, redirecting them to phishing sites, intercepting communications, and distributing malware at scale.',
        defenses: [
            { icon: '🔐', title: 'DNSSEC', desc: 'Implement DNS Security Extensions to authenticate DNS responses and prevent tampering.' },
            { icon: '🔒', title: 'DNS over HTTPS', desc: 'Use DoH or DoT to encrypt DNS queries and prevent interception.' },
            { icon: '🧹', title: 'Flush DNS Cache', desc: 'Regularly flush local DNS cache and use trusted DNS resolvers like 1.1.1.1 or 8.8.8.8.' },
            { icon: '✅', title: 'Certificate Validation', desc: 'Always check SSL certificates when visiting sensitive websites.' }
        ],
        related: ['mitm', 'arp-poisoning', 'phishing']
    },
    {
        id: 'arp-poisoning', name: 'ARP Poisoning', category: 'Network', severity: 'medium', icon: '☠️',
        short: 'Sending fake ARP messages to link the attacker\'s MAC address with a legitimate IP on the network.',
        description: 'ARP (Address Resolution Protocol) Poisoning involves sending falsified ARP messages over a local network. This links the attacker\'s MAC address with the IP address of a legitimate network device, causing traffic intended for that IP to be sent to the attacker instead. It\'s a foundational technique for MitM attacks on local networks.',
        howItWorks: [
            { title: 'Network Access', desc: 'The attacker gains access to the target\'s local network (same subnet).' },
            { title: 'ARP Broadcast', desc: 'Fake ARP reply packets are broadcast, associating the attacker\'s MAC with the gateway\'s IP.' },
            { title: 'Traffic Redirection', desc: 'Network traffic intended for the gateway now flows through the attacker\'s machine.' },
            { title: 'Interception', desc: 'The attacker can monitor, modify, or block all network traffic passing through their machine.' }
        ],
        realWorld: 'ARP poisoning is commonly used in corporate espionage scenarios where insiders or attackers with physical network access intercept sensitive internal communications.',
        impact: 'Enables eavesdropping on all local network traffic, session hijacking, data manipulation, and denial of service on local networks.',
        defenses: [
            { icon: '📌', title: 'Static ARP Entries', desc: 'Use static ARP table entries for critical network devices to prevent spoofing.' },
            { icon: '🛡️', title: 'ARP Inspection', desc: 'Enable Dynamic ARP Inspection (DAI) on network switches.' },
            { icon: '🔐', title: 'Encryption', desc: 'Use encrypted protocols (HTTPS, SSH, VPN) so intercepted traffic cannot be read.' },
            { icon: '📊', title: 'Network Monitoring', desc: 'Monitor for ARP anomalies using tools like ARPwatch or Wireshark.' }
        ],
        related: ['mitm', 'dns-spoofing', 'session-hijacking']
    },
    {
        id: 'session-hijacking', name: 'Session Hijacking', category: 'Web', severity: 'high', icon: '🎭',
        short: 'Stealing or manipulating active session tokens to take over authenticated user sessions.',
        description: 'Session hijacking occurs when an attacker takes over a valid user session by stealing or predicting the session token. Once in possession of the session ID, the attacker can impersonate the victim and perform any action the victim is authorized to do, without needing their credentials.',
        howItWorks: [
            { title: 'Session Token Theft', desc: 'The attacker steals the session ID through XSS, network sniffing, or malware.' },
            { title: 'Token Injection', desc: 'The stolen session token is injected into the attacker\'s browser or requests.' },
            { title: 'Session Takeover', desc: 'The server accepts the valid session token, granting the attacker full access to the victim\'s account.' },
            { title: 'Malicious Actions', desc: 'The attacker performs actions as the victim—changing settings, stealing data, or making transactions.' }
        ],
        realWorld: 'The Firesheep browser extension (2010) demonstrated how easy session hijacking could be on public Wi-Fi by automatically capturing unencrypted session cookies for sites like Facebook and Twitter.',
        impact: 'Complete account takeover without needing passwords, leading to data theft, unauthorized transactions, and privacy violations.',
        defenses: [
            { icon: '🔐', title: 'HTTPS Only', desc: 'Enforce HTTPS for all pages to prevent session token interception over the network.' },
            { icon: '⏱️', title: 'Session Timeouts', desc: 'Implement short session timeouts and re-authentication for sensitive operations.' },
            { icon: '🔄', title: 'Token Rotation', desc: 'Regenerate session tokens after login and periodically during sessions.' },
            { icon: '📍', title: 'IP Binding', desc: 'Bind sessions to client IP addresses and user agents to detect hijacking.' }
        ],
        related: ['xss', 'mitm', 'csrf']
    },
    {
        id: 'baiting', name: 'Baiting', category: 'Social Engineering', severity: 'medium', icon: '🪤',
        short: 'Luring victims with enticing offers like free downloads or USB drives planted with malware.',
        description: 'Baiting attacks use the promise of a reward to pique curiosity and tempt victims. The "bait" can be physical (infected USB drives left in parking lots) or digital (free movie downloads, fake software). Once the victim takes the bait, malware is installed and begins operating.',
        howItWorks: [
            { title: 'Create Bait', desc: 'Attacker prepares an enticing package: infected USB drives, free software, or premium content downloads.' },
            { title: 'Plant the Bait', desc: 'Physical media is left in high-traffic areas, or malicious downloads are promoted online.' },
            { title: 'Victim Engagement', desc: 'Curiosity or desire drives the victim to plug in the USB or download the file.' },
            { title: 'Payload Execution', desc: 'Malware auto-executes, compromising the system and potentially spreading across the network.' }
        ],
        realWorld: 'A 2016 University of Illinois study found that 48% of people who found USB drives in a parking lot plugged them into their computers, with many doing so within minutes.',
        impact: 'Baiting can introduce ransomware, keyloggers, and backdoors into secure networks, bypassing digital security measures through physical vectors.',
        defenses: [
            { icon: '🚫', title: 'Never Plug Unknown USB', desc: 'Treat found USB drives as potentially dangerous and never connect them to your devices.' },
            { icon: '⬇️', title: 'Safe Download Practices', desc: 'Only download from trusted, official sources. Verify file hashes when possible.' },
            { icon: '🔒', title: 'Disable AutoRun', desc: 'Disable automatic execution of removable media on all computers.' },
            { icon: '📚', title: 'Awareness Training', desc: 'Educate employees about baiting tactics and the dangers of unknown devices.' }
        ],
        related: ['phishing', 'pretexting', 'trojans']
    },
    {
        id: 'pretexting', name: 'Pretexting', category: 'Social Engineering', severity: 'medium', icon: '🎭',
        short: 'Creating a fabricated scenario to manipulate victims into divulging information or performing actions.',
        description: 'Pretexting involves creating a fabricated identity or situation (a pretext) to obtain information or influence behavior. The attacker builds trust by impersonating figures of authority, colleagues, vendors, or service personnel. Unlike phishing, pretexting often involves interactive conversations and relationship building.',
        howItWorks: [
            { title: 'Research Target', desc: 'The attacker gathers information about the target and organization through OSINT.' },
            { title: 'Create Persona', desc: 'A convincing false identity is crafted—IT support, auditor, vendor, executive, or law enforcement.' },
            { title: 'Build Trust', desc: 'The attacker initiates contact, using gathered knowledge to establish credibility and rapport.' },
            { title: 'Extract Information', desc: 'Once trust is established, the attacker requests sensitive information or access.' }
        ],
        realWorld: 'In 2020, attackers used pretexting to call Twitter employees posing as IT support, eventually gaining credentials that led to the compromise of 130 celebrity and company accounts.',
        impact: 'Pretexting bypasses technical controls entirely, exploiting human trust. It can lead to credential theft, wire fraud, and unauthorized access to sensitive systems.',
        defenses: [
            { icon: '📞', title: 'Verify Identity', desc: 'Always verify the identity of anyone requesting sensitive information through a separate channel.' },
            { icon: '📋', title: 'Information Policies', desc: 'Establish clear policies for what information can be shared and with whom.' },
            { icon: '🧠', title: 'Social Engineering Training', desc: 'Train employees to recognize manipulation tactics and pretexting scenarios.' },
            { icon: '🔑', title: 'Need-to-Know Basis', desc: 'Limit information access to only those who need it for their role.' }
        ],
        related: ['phishing', 'spear-phishing', 'baiting']
    },
    {
        id: 'zero-day', name: 'Zero-Day Exploits', category: 'Advanced', severity: 'critical', icon: '💣',
        short: 'Attacks exploiting previously unknown vulnerabilities before developers can create patches.',
        description: 'Zero-day exploits target vulnerabilities that are unknown to the software vendor and for which no patch exists. The term "zero-day" refers to the fact that developers have had zero days to fix the vulnerability. These exploits are extremely valuable on the black market and are often used by nation-state actors and advanced persistent threat groups.',
        howItWorks: [
            { title: 'Vulnerability Discovery', desc: 'Researchers or attackers discover an unknown flaw in software, hardware, or firmware.' },
            { title: 'Exploit Development', desc: 'Working exploit code is written to take advantage of the vulnerability.' },
            { title: 'Weaponization', desc: 'The exploit is packaged for delivery via email, websites, or targeted attacks.' },
            { title: 'Deployment', desc: 'The attack is launched against targets before any defense or patch is available.' }
        ],
        realWorld: 'Stuxnet, discovered in 2010, used four zero-day vulnerabilities to target Iran\'s nuclear enrichment facilities. It is considered the first known cyber weapon used by nation-states.',
        impact: 'Zero-day exploits can compromise any system regardless of security measures, as no known defense exists. They command prices of $100K-$2.5M on the vulnerability market.',
        defenses: [
            { icon: '🤖', title: 'Behavioral Analysis', desc: 'Use behavior-based detection that identifies suspicious activity rather than known signatures.' },
            { icon: '🏗️', title: 'Defense in Depth', desc: 'Layer multiple security controls so no single vulnerability can compromise the entire system.' },
            { icon: '📊', title: 'Threat Intelligence', desc: 'Subscribe to threat intelligence feeds to learn about emerging threats quickly.' },
            { icon: '🔄', title: 'Rapid Patching', desc: 'Maintain a fast patch deployment pipeline to apply fixes as soon as vendors release them.' }
        ],
        related: ['apt', 'supply-chain', 'rootkits']
    },
    {
        id: 'apt', name: 'Advanced Persistent Threats', category: 'Advanced', severity: 'critical', icon: '🕵️',
        short: 'Long-term, sophisticated cyber campaigns by well-funded groups targeting specific organizations.',
        description: 'An APT is a prolonged and targeted cyber attack in which an intruder gains access to a network and remains undetected for an extended period. APTs are typically sponsored by nation-states or well-funded criminal organizations and target high-value entities like governments, defense contractors, and critical infrastructure.',
        howItWorks: [
            { title: 'Initial Compromise', desc: 'Entry through spear phishing, zero-day exploits, or supply chain attacks.' },
            { title: 'Establish Foothold', desc: 'Backdoors and remote access tools are installed to ensure persistent access.' },
            { title: 'Lateral Movement', desc: 'The attacker moves through the network, escalating privileges and accessing key systems.' },
            { title: 'Data Exfiltration', desc: 'Sensitive data is slowly extracted over months or years to avoid detection.' },
            { title: 'Maintain Presence', desc: 'The attacker maintains access for future operations, often surviving detection attempts.' }
        ],
        realWorld: 'The SolarWinds attack (2020) compromised the software supply chain, inserting a backdoor into updates sent to 18,000 organizations including US government agencies. The APT group operated undetected for over 9 months.',
        impact: 'APTs can cause catastrophic damage including intellectual property theft worth billions, national security breaches, critical infrastructure disruption, and long-term espionage.',
        defenses: [
            { icon: '🔍', title: 'Advanced Monitoring', desc: 'Deploy SIEM and UEBA solutions for continuous monitoring and anomaly detection.' },
            { icon: '🔀', title: 'Network Segmentation', desc: 'Isolate critical systems and implement micro-segmentation to limit lateral movement.' },
            { icon: '🔑', title: 'Privileged Access Management', desc: 'Strictly control and monitor all privileged accounts and administrative access.' },
            { icon: '🏃', title: 'Incident Response Team', desc: 'Maintain a dedicated IR team with regular tabletop exercises and playbooks.' }
        ],
        related: ['zero-day', 'supply-chain', 'spear-phishing']
    },
    {
        id: 'supply-chain', name: 'Supply Chain Attacks', category: 'Advanced', severity: 'critical', icon: '🔗',
        short: 'Compromising a trusted vendor or software provider to infiltrate their customers\' systems.',
        description: 'Supply chain attacks target the less-secure elements in the software or hardware supply chain to compromise the end target. By injecting malicious code into legitimate software updates, libraries, or hardware components, attackers can reach thousands of organizations simultaneously through a single point of compromise.',
        howItWorks: [
            { title: 'Target Vendor', desc: 'Attackers identify and compromise a software vendor, open-source library, or hardware manufacturer.' },
            { title: 'Inject Malicious Code', desc: 'Malware is inserted into the vendor\'s code repository, build system, or update mechanism.' },
            { title: 'Legitimate Distribution', desc: 'The compromised update is distributed through normal channels, signed with legitimate certificates.' },
            { title: 'Mass Compromise', desc: 'Thousands of organizations install the trojanized update, giving attackers widespread access.' }
        ],
        realWorld: 'The 2021 Kaseya VSA attack by REvil ransomware group exploited the IT management software to deploy ransomware to over 1,500 businesses worldwide through a single compromise point.',
        impact: 'Supply chain attacks are devastating because they exploit inherent trust relationships, can affect thousands of organizations simultaneously, and are extremely difficult to detect.',
        defenses: [
            { icon: '✅', title: 'Vendor Assessment', desc: 'Conduct thorough security assessments of all vendors and third-party software.' },
            { icon: '🔍', title: 'Software Composition Analysis', desc: 'Monitor all dependencies and third-party components for known vulnerabilities.' },
            { icon: '📋', title: 'SBOM', desc: 'Maintain a Software Bill of Materials to track all components in your software stack.' },
            { icon: '🔑', title: 'Code Signing Verification', desc: 'Verify digital signatures and checksums for all software updates and downloads.' }
        ],
        related: ['apt', 'zero-day', 'trojans']
    },
    {
        id: 'cryptojacking', name: 'Cryptojacking', category: 'Malware', severity: 'medium', icon: '⛏️',
        short: 'Secretly using other people\'s computing resources to mine cryptocurrency.',
        description: 'Cryptojacking is the unauthorized use of someone\'s computing resources to mine cryptocurrency. It can happen through malicious scripts on websites (browser-based) or through malware installed on devices. Victims typically notice slower performance, higher electricity bills, and overheating hardware.',
        howItWorks: [
            { title: 'Script Injection', desc: 'Mining scripts are injected into websites, ads, or installed as malware on victim devices.' },
            { title: 'Resource Hijacking', desc: 'The victim\'s CPU/GPU is silently used to solve cryptocurrency mining puzzles.' },
            { title: 'Mining Operation', desc: 'Mined cryptocurrency is sent to the attacker\'s wallet while the victim bears the computing costs.' },
            { title: 'Persistence', desc: 'The mining continues indefinitely, often surviving browser closures through pop-unders or system persistence.' }
        ],
        realWorld: 'In 2018, Tesla\'s AWS cloud infrastructure was hijacked for cryptocurrency mining after attackers found an unprotected Kubernetes console.',
        impact: 'While less destructive than ransomware, cryptojacking causes increased electricity costs, hardware degradation, reduced system performance, and unauthorized resource usage.',
        defenses: [
            { icon: '🔌', title: 'Ad/Script Blockers', desc: 'Use browser extensions that block known cryptocurrency mining scripts.' },
            { icon: '📊', title: 'Resource Monitoring', desc: 'Monitor CPU usage for unexplained spikes that could indicate mining activity.' },
            { icon: '🔄', title: 'Keep Software Updated', desc: 'Patch all systems and browsers to prevent exploitation.' },
            { icon: '🛡️', title: 'Endpoint Protection', desc: 'Use security software that detects and blocks cryptomining malware.' }
        ],
        related: ['ransomware', 'trojans', 'supply-chain']
    },
    {
        id: 'whaling', name: 'Whaling', category: 'Social Engineering', severity: 'critical', icon: '🐋',
        short: 'Highly targeted phishing attacks aimed at senior executives and high-level decision makers.',
        description: 'Whaling is a specialized form of spear phishing that specifically targets C-level executives, directors, and other high-profile individuals within an organization. These attacks are meticulously crafted using deep research about the target and often involve impersonating other executives, board members, or legal authorities.',
        howItWorks: [
            { title: 'Executive Profiling', desc: 'Attackers research the target executive\'s role, responsibilities, communication style, and business relationships.' },
            { title: 'Impersonation Setup', desc: 'Domains mimicking legitimate partners or regulatory bodies are registered.' },
            { title: 'Crafted Communication', desc: 'Professional, contextually relevant messages are sent—often involving urgent business matters, legal issues, or financial transactions.' },
            { title: 'High-Value Extraction', desc: 'The executive is tricked into authorizing wire transfers, sharing confidential data, or providing system access.' }
        ],
        realWorld: 'In 2016, the CEO of Austrian aerospace parts maker FACC was fired after a whaling attack tricked employees into transferring €42 million ($47 million) to attackers impersonating the CEO.',
        impact: 'Whaling attacks result in the largest financial losses of any phishing variant, often involving six or seven-figure wire transfers and access to the most sensitive organizational data.',
        defenses: [
            { icon: '👥', title: 'Dual Authorization', desc: 'Require multiple approvals for large financial transactions, especially wire transfers.' },
            { icon: '📞', title: 'Out-of-Band Verification', desc: 'Always verify unusual executive requests through phone calls or in-person confirmation.' },
            { icon: '🎓', title: 'Executive Security Training', desc: 'Provide specialized security awareness training tailored to executive-level threats.' },
            { icon: '📧', title: 'Email Authentication', desc: 'Implement DMARC, DKIM, and SPF to prevent email spoofing of your domain.' }
        ],
        related: ['spear-phishing', 'phishing', 'pretexting']
    },
    {
        id: 'password-attacks', name: 'Password Attacks', category: 'Network', severity: 'high', icon: '🔓',
        short: 'Systematic attempts to crack or guess passwords using brute force, dictionaries, or stolen databases.',
        description: 'Password attacks encompass various methods to gain unauthorized access by discovering or cracking user passwords. Common techniques include brute force (trying every combination), dictionary attacks (using lists of common passwords), credential stuffing (using leaked credentials), rainbow table attacks, and password spraying.',
        howItWorks: [
            { title: 'Target Identification', desc: 'Attackers identify login portals, stolen password hashes, or leaked credential databases.' },
            { title: 'Attack Method Selection', desc: 'Based on the target, attackers choose brute force, dictionary, credential stuffing, or rainbow table attacks.' },
            { title: 'Automated Testing', desc: 'Tools like Hashcat or John the Ripper systematically test candidates at millions of attempts per second.' },
            { title: 'Credential Access', desc: 'Successfully cracked passwords grant unauthorized access to accounts and systems.' }
        ],
        realWorld: 'The 2012 LinkedIn breach exposed 6.5 million password hashes. Due to weak hashing (unsalted SHA-1), 90% were cracked within days, later expanded to 117 million passwords.',
        impact: 'Password attacks combined with credential reuse can compromise multiple accounts. They remain the most common initial attack vector for data breaches.',
        defenses: [
            { icon: '🔐', title: 'Strong Unique Passwords', desc: 'Use passwords with 16+ characters combining uppercase, lowercase, numbers, and symbols. Never reuse passwords.' },
            { icon: '📱', title: 'Multi-Factor Authentication', desc: 'Add MFA to all accounts to ensure passwords alone cannot grant access.' },
            { icon: '🔑', title: 'Password Manager', desc: 'Use a reputable password manager to generate and store unique passwords for every account.' },
            { icon: '⏳', title: 'Account Lockout Policies', desc: 'Implement account lockout after failed attempts and CAPTCHA to prevent automated attacks.' }
        ],
        related: ['phishing', 'mitm', 'session-hijacking']
    },
    {
        id: 'insider-threats', name: 'Insider Threats', category: 'Advanced', severity: 'high', icon: '🏢',
        short: 'Security threats originating from within the organization—employees, contractors, or partners.',
        description: 'Insider threats come from individuals within an organization who have authorized access to networks, systems, or data. These can be malicious (intentional sabotage, theft, or espionage) or unintentional (negligence, accidental data exposure). Insiders are particularly dangerous because they already have legitimate access and knowledge of security controls.',
        howItWorks: [
            { title: 'Access Leverage', desc: 'The insider uses their legitimate access to systems, data, or physical locations.' },
            { title: 'Data Collection', desc: 'Sensitive data is collected over time using normal work tools and access permissions.' },
            { title: 'Exfiltration', desc: 'Data is removed via USB drives, cloud storage, personal email, or physical documents.' },
            { title: 'Concealment', desc: 'The insider may cover tracks by deleting logs, modifying records, or using encryption.' }
        ],
        realWorld: 'Edward Snowden\'s 2013 leak of NSA classified documents is one of the most significant insider threat incidents, revealing global surveillance programs and affecting international relations.',
        impact: 'Insider threats account for 60% of data breaches. They cause an average of $15.4 million in damages per incident and are the most difficult threats to prevent.',
        defenses: [
            { icon: '👁️', title: 'User Activity Monitoring', desc: 'Monitor user behavior analytics (UBA) to detect anomalous access patterns.' },
            { icon: '🔒', title: 'Least Privilege Access', desc: 'Grant only the minimum access required for each role and regularly review permissions.' },
            { icon: '🚪', title: 'Offboarding Procedures', desc: 'Immediately revoke all access when employees leave the organization.' },
            { icon: '📋', title: 'Data Loss Prevention', desc: 'Deploy DLP tools to detect and prevent unauthorized data exfiltration.' }
        ],
        related: ['apt', 'pretexting', 'password-attacks']
    },
    {
        id: 'botnet', name: 'Botnets', category: 'Network', severity: 'high', icon: '🤖',
        short: 'Networks of compromised devices remotely controlled to launch coordinated large-scale attacks.',
        description: 'A botnet is a network of internet-connected devices that have been infected with malware and are controlled by a cybercriminal (bot herder). These zombified devices can number in the millions and are used for DDoS attacks, spam campaigns, credential stuffing, cryptocurrency mining, and distributing malware.',
        howItWorks: [
            { title: 'Infection', desc: 'Devices are compromised through malware, exploits, or weak credentials (especially IoT devices).' },
            { title: 'Command & Control', desc: 'Infected devices connect to C2 servers to receive instructions from the bot herder.' },
            { title: 'Dormancy', desc: 'Bots operate silently, waiting for commands while collecting system information.' },
            { title: 'Attack Execution', desc: 'On command, the entire botnet acts in concert—flooding targets, sending spam, or mining cryptocurrency.' }
        ],
        realWorld: 'The Mirai botnet (2016) infected over 600,000 IoT devices using default credentials and launched the largest DDoS attacks in history, reaching 1.2 Tbps.',
        impact: 'Botnets enable attacks at massive scale. Device owners experience performance degradation and legal liability, while targets face devastating DDoS and fraud campaigns.',
        defenses: [
            { icon: '🔑', title: 'Change Default Credentials', desc: 'Immediately change default passwords on all IoT devices, routers, and cameras.' },
            { icon: '🔄', title: 'Firmware Updates', desc: 'Keep all network-connected devices updated with the latest firmware.' },
            { icon: '🌐', title: 'Network Monitoring', desc: 'Monitor for unusual outbound traffic that could indicate botnet communication.' },
            { icon: '🔒', title: 'Network Access Control', desc: 'Implement NAC to ensure only authorized devices connect to your network.' }
        ],
        related: ['ddos', 'cryptojacking', 'trojans']
    },
    {
        id: 'watering-hole', name: 'Watering Hole Attack', category: 'Advanced', severity: 'high', icon: '💧',
        short: 'Compromising websites frequently visited by a target group to infect their systems.',
        description: 'A watering hole attack targets a specific group by infecting websites that the group is known to visit. The attacker observes which websites the target group frequents, compromises one or more of these sites, and inserts malicious code that exploits visitors\' browsers to install malware.',
        howItWorks: [
            { title: 'Profiling the Group', desc: 'The attacker identifies which websites the target group regularly visits.' },
            { title: 'Website Compromise', desc: 'Vulnerabilities in the chosen website are exploited to inject malicious code.' },
            { title: 'Exploit Deployment', desc: 'Browser exploits or drive-by downloads are placed on the compromised site.' },
            { title: 'Selective Targeting', desc: 'The malware may only activate for visitors matching certain criteria (IP range, browser type).' }
        ],
        realWorld: 'In 2013, attackers compromised the website of the US Department of Labor to target nuclear researchers, using an Internet Explorer zero-day exploit.',
        impact: 'Watering hole attacks are highly effective because they leverage trusted websites, making detection by the victim extremely difficult.',
        defenses: [
            { icon: '🔄', title: 'Browser Updates', desc: 'Keep browsers updated and enable automatic updates to patch vulnerabilities.' },
            { icon: '🛡️', title: 'Web Filtering', desc: 'Use web filtering solutions that can detect compromised websites.' },
            { icon: '🔒', title: 'Browser Isolation', desc: 'Implement remote browser isolation for high-risk web browsing.' },
            { icon: '📊', title: 'Endpoint Detection', desc: 'Deploy EDR solutions that can detect exploit attempts and malicious downloads.' }
        ],
        related: ['apt', 'zero-day', 'supply-chain']
    }
];

// ---- Render & Filter Logic ----
function renderAttackCards(container, data) {
    container.innerHTML = '';
    if (data.length === 0) {
        container.innerHTML = `<div class="no-results"><div class="icon">🔍</div><h3>No attacks found</h3><p>Try a different search or filter.</p></div>`;
        return;
    }
    data.forEach((attack, i) => {
        const card = document.createElement('div');
        card.className = 'card attack-card reveal';
        card.style.animationDelay = `${i * 0.05}s`;
        card.innerHTML = `
      <div class="card-top">
        <div class="card-icon">${attack.icon}</div>
        <span class="badge badge-${attack.severity}">${attack.severity}</span>
      </div>
      <h3>${attack.name}</h3>
      <div class="category">${attack.category}</div>
      <p>${attack.short}</p>
      <div class="card-footer">
        <a href="attack-detail.html?id=${attack.id}" class="card-link">Learn More →</a>
      </div>
    `;
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.card-link')) {
                window.location.href = `attack-detail.html?id=${attack.id}`;
            }
        });
        container.appendChild(card);
        // Trigger reveal
        setTimeout(() => card.classList.add('visible'), 50 + i * 50);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.querySelector('.attacks-grid');
    const searchInput = document.querySelector('.search-box input');
    const filterTabs = document.querySelectorAll('.filter-tab');

    if (!grid) return;

    let activeCategory = 'all';

    function filterAndRender() {
        let filtered = attacksData;
        if (activeCategory !== 'all') {
            filtered = filtered.filter(a => a.category.toLowerCase().replace(/\s/g, '-') === activeCategory);
        }
        if (searchInput && searchInput.value.trim()) {
            const q = searchInput.value.trim().toLowerCase();
            filtered = filtered.filter(a =>
                a.name.toLowerCase().includes(q) ||
                a.short.toLowerCase().includes(q) ||
                a.category.toLowerCase().includes(q)
            );
        }
        renderAttackCards(grid, filtered);
    }

    filterAndRender();

    if (searchInput) {
        searchInput.addEventListener('input', filterAndRender);
    }

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            activeCategory = tab.dataset.category;
            filterAndRender();
        });
    });
});

// ---- Attack Detail Page Logic ----
function loadAttackDetail() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (!id) return;

    const attack = attacksData.find(a => a.id === id);
    if (!attack) return;

    document.title = `${attack.name} — CyberGuard`;

    const fill = (sel, val) => { const el = document.querySelector(sel); if (el) el.innerHTML = val; };

    fill('.detail-title', `${attack.icon} ${attack.name}`);
    fill('.detail-description', attack.description);
    fill('.detail-category', attack.category);
    fill('.detail-severity-badge', `<span class="badge badge-${attack.severity}">${attack.severity}</span>`);
    fill('.detail-impact', attack.impact);
    fill('.detail-realworld', attack.realWorld);

    // Severity bar
    const severityMap = { low: 25, medium: 50, high: 75, critical: 100 };
    const severityColors = { low: '#00e676', medium: '#ffea00', high: '#ff9100', critical: '#ff1744' };
    const bar = document.querySelector('.severity-fill');
    if (bar) {
        setTimeout(() => {
            bar.style.width = severityMap[attack.severity] + '%';
            bar.style.background = severityColors[attack.severity];
        }, 300);
    }

    // How it works steps
    const stepsContainer = document.querySelector('.steps');
    if (stepsContainer && attack.howItWorks) {
        stepsContainer.innerHTML = attack.howItWorks.map(s => `
      <div class="step-item">
        <div class="step-content">
          <h4>${s.title}</h4>
          <p>${s.desc}</p>
        </div>
      </div>
    `).join('');
    }

    // Defenses
    const defContainer = document.querySelector('.defense-list');
    if (defContainer && attack.defenses) {
        defContainer.innerHTML = attack.defenses.map(d => `
      <div class="defense-item">
        <div class="d-icon">${d.icon}</div>
        <div>
          <h4>${d.title}</h4>
          <p>${d.desc}</p>
        </div>
      </div>
    `).join('');
    }

    // Related attacks
    const relContainer = document.querySelector('.related-attacks');
    if (relContainer && attack.related) {
        relContainer.innerHTML = attack.related.map(rid => {
            const r = attacksData.find(a => a.id === rid);
            if (!r) return '';
            return `<a href="attack-detail.html?id=${rid}" class="related-attack">${r.icon} ${r.name}</a>`;
        }).join('');
    }
}

document.addEventListener('DOMContentLoaded', loadAttackDetail);
