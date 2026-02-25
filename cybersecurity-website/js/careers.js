/* CYBERGUARD — Careers Data & Logic */

const careersData = [
    {
        id: 'security-analyst', title: 'Security Analyst', icon: '🔍', salary: '$70K - $110K',
        desc: 'Monitors an organization\'s networks and systems for security breaches, investigates violations, and implements security measures. They are the frontline defenders of cybersecurity.',
        tasks: ['Monitor SIEM dashboards for security alerts and anomalies', 'Investigate and triage security incidents', 'Conduct vulnerability assessments and risk analysis', 'Create and maintain security documentation and policies', 'Perform log analysis and threat correlation', 'Assist in incident response and remediation'],
        skills: ['SIEM Tools', 'Log Analysis', 'Network Security', 'Risk Assessment', 'Incident Response', 'Compliance'],
        certs: ['CompTIA Security+', 'CEH', 'GSEC', 'CySA+'],
        level: 'Entry-Mid'
    },
    {
        id: 'penetration-tester', title: 'Penetration Tester', icon: '🎯', salary: '$85K - $140K',
        desc: 'Ethically hacks into systems, networks, and applications to find vulnerabilities before malicious actors do. They simulate real-world attacks to test an organization\'s defenses.',
        tasks: ['Plan and execute penetration tests on networks, web apps, and infrastructure', 'Discover and exploit vulnerabilities in target systems', 'Write detailed reports with findings and remediation recommendations', 'Develop custom exploits and testing tools', 'Perform social engineering assessments', 'Stay current with latest attack techniques and CVEs'],
        skills: ['Kali Linux', 'Burp Suite', 'Metasploit', 'Python', 'Network Protocols', 'Web App Security'],
        certs: ['OSCP', 'CEH', 'GPEN', 'PNPT', 'eJPT'],
        level: 'Mid-Senior'
    },
    {
        id: 'security-engineer', title: 'Security Engineer', icon: '⚙️', salary: '$95K - $160K',
        desc: 'Designs, builds, and maintains the security infrastructure that protects organizations. They implement firewalls, IDS/IPS, encryption, and security monitoring solutions.',
        tasks: ['Design and implement security architecture and controls', 'Configure and manage firewalls, WAFs, and IDS/IPS systems', 'Automate security processes and develop security tools', 'Implement encryption and key management solutions', 'Perform security hardening on servers and infrastructure', 'Integrate security tools into CI/CD pipelines (DevSecOps)'],
        skills: ['Firewalls', 'Cloud Security', 'Python/Bash', 'IAM', 'DevSecOps', 'Infrastructure as Code'],
        certs: ['CISSP', 'AWS Security Specialty', 'Google Cloud Security', 'CCSE'],
        level: 'Mid-Senior'
    },
    {
        id: 'incident-responder', title: 'Incident Responder', icon: '🚨', salary: '$80K - $130K',
        desc: 'Handles active security breaches and cyber attacks. They contain threats, investigate root causes, coordinate recovery efforts, and implement measures to prevent recurrence.',
        tasks: ['Respond to and contain active security incidents 24/7', 'Perform forensic analysis on compromised systems', 'Coordinate incident response across teams and stakeholders', 'Document incidents and write post-mortem reports', 'Develop and test incident response playbooks', 'Conduct tabletop exercises and IR training'],
        skills: ['Digital Forensics', 'Malware Analysis', 'SIEM', 'Memory Forensics', 'Threat Hunting', 'Communication'],
        certs: ['GCIH', 'GCFE', 'ECIH', 'GFACT'],
        level: 'Mid-Senior'
    },
    {
        id: 'security-architect', title: 'Security Architect', icon: '🏗️', salary: '$130K - $200K',
        desc: 'Designs the overall security strategy and architecture for an organization. They create comprehensive security frameworks that align with business objectives and regulatory requirements.',
        tasks: ['Design enterprise security architecture and frameworks', 'Evaluate and select security technologies and vendors', 'Create security reference architectures for cloud and on-premise', 'Define security standards, policies, and guidelines', 'Conduct threat modeling for new systems and applications', 'Lead security design reviews for major projects'],
        skills: ['Enterprise Architecture', 'Cloud Security', 'Zero Trust', 'Risk Management', 'Threat Modeling', 'Compliance Frameworks'],
        certs: ['CISSP', 'SABSA', 'TOGAF', 'CCSP'],
        level: 'Senior-Executive'
    },
    {
        id: 'malware-analyst', title: 'Malware Analyst', icon: '🔬', salary: '$85K - $140K',
        desc: 'Reverse engineers malicious software to understand its behavior, capabilities, origin, and impact. Their analysis helps develop detection signatures and defensive strategies.',
        tasks: ['Reverse engineer malware samples using disassemblers and debuggers', 'Analyze malware behavior in sandboxed environments', 'Create YARA rules and detection signatures', 'Document malware capabilities, IOCs, and attack chains', 'Collaborate with threat intelligence teams on attribution', 'Develop automated analysis tools and pipelines'],
        skills: ['Reverse Engineering', 'Assembly Language', 'IDA Pro/Ghidra', 'Sandbox Analysis', 'Python', 'Operating System Internals'],
        certs: ['GREM', 'CREA', 'FOR610'],
        level: 'Mid-Senior'
    },
    {
        id: 'ciso', title: 'Chief Information Security Officer (CISO)', icon: '👔', salary: '$180K - $400K+',
        desc: 'The executive responsible for establishing and maintaining the enterprise vision, strategy, and program to ensure information assets and technologies are adequately protected.',
        tasks: ['Define and execute the organization\'s cybersecurity strategy', 'Present security posture and risks to the board of directors', 'Manage security budgets, teams, and vendor relationships', 'Ensure compliance with regulations (GDPR, HIPAA, SOX, PCI-DSS)', 'Lead crisis management during major security incidents', 'Build a security-first culture across the organization'],
        skills: ['Leadership', 'Risk Management', 'Business Acumen', 'Regulatory Compliance', 'Strategic Planning', 'Communication'],
        certs: ['CISSP', 'CISM', 'CRISC', 'MBA'],
        level: 'Executive'
    },
    {
        id: 'forensic-analyst', title: 'Digital Forensic Analyst', icon: '🔎', salary: '$75K - $120K',
        desc: 'Investigates cybercrimes by collecting, preserving, and analyzing digital evidence from computers, networks, and mobile devices for use in legal proceedings.',
        tasks: ['Acquire and preserve digital evidence following chain of custody', 'Analyze disk images, memory dumps, and network captures', 'Recover deleted files and hidden data', 'Create detailed forensic reports for legal proceedings', 'Testify as an expert witness in court', 'Work with law enforcement on cybercrime investigations'],
        skills: ['EnCase', 'FTK', 'Autopsy', 'Memory Forensics', 'Mobile Forensics', 'Legal Knowledge'],
        certs: ['GCFE', 'EnCE', 'CFCE', 'CHFI'],
        level: 'Mid-Senior'
    },
    {
        id: 'cloud-security', title: 'Cloud Security Engineer', icon: '☁️', salary: '$110K - $175K',
        desc: 'Specializes in securing cloud infrastructure, platforms, and services. They ensure that cloud deployments across AWS, Azure, and GCP follow security best practices.',
        tasks: ['Design and implement cloud security architectures', 'Configure IAM policies, VPCs, and security groups', 'Monitor cloud environments for misconfigurations and threats', 'Implement cloud-native security tools (GuardDuty, Security Center)', 'Automate security compliance checks using Infrastructure as Code', 'Secure containerized environments (Docker, Kubernetes)'],
        skills: ['AWS/Azure/GCP', 'Terraform', 'Container Security', 'IAM', 'Cloud Networking', 'Compliance Automation'],
        certs: ['AWS Security Specialty', 'CCSP', 'Google Cloud Security', 'AZ-500'],
        level: 'Mid-Senior'
    },
    {
        id: 'threat-intelligence', title: 'Threat Intelligence Analyst', icon: '📡', salary: '$80K - $135K',
        desc: 'Collects, analyzes, and contextualizes information about current and emerging cyber threats. They provide actionable intelligence that helps organizations proactively defend against attacks.',
        tasks: ['Monitor dark web forums, paste sites, and threat feeds', 'Analyze threat actor tactics, techniques, and procedures (TTPs)', 'Create threat intelligence reports and briefings', 'Track threat actor campaigns and attribute attacks', 'Develop indicators of compromise (IOCs) and detection rules', 'Collaborate with security operations on threat-informed defense'],
        skills: ['OSINT', 'MITRE ATT&CK', 'Threat Modeling', 'Intelligence Analysis', 'Python', 'Report Writing'],
        certs: ['GCTI', 'CTIA', 'FOR578'],
        level: 'Mid-Senior'
    },
    {
        id: 'grc-analyst', title: 'GRC Analyst', icon: '📋', salary: '$70K - $120K',
        desc: 'Focuses on Governance, Risk management, and Compliance. They ensure organizations meet regulatory requirements and maintain proper security controls and documentation.',
        tasks: ['Conduct risk assessments and maintain risk registers', 'Manage compliance audits (SOC 2, ISO 27001, PCI-DSS, HIPAA)', 'Develop and maintain security policies and procedures', 'Perform vendor risk assessments and third-party due diligence', 'Create security awareness training programs', 'Map controls to regulatory frameworks and standards'],
        skills: ['Risk Management', 'Compliance Frameworks', 'Audit', 'Policy Writing', 'Vendor Management', 'Data Privacy'],
        certs: ['CRISC', 'CISA', 'CISM', 'ISO 27001 Lead Auditor'],
        level: 'Entry-Mid'
    },
    {
        id: 'soc-analyst', title: 'SOC Analyst', icon: '🖥️', salary: '$55K - $95K',
        desc: 'Works in a Security Operations Center monitoring systems around the clock. They are the first to detect, analyze, and escalate potential security threats.',
        tasks: ['Monitor security alerts 24/7 across SIEM dashboards', 'Triage and investigate security events and alerts', 'Escalate confirmed incidents to senior analysts or IR team', 'Tune detection rules to reduce false positives', 'Maintain documentation of SOC procedures and runbooks', 'Participate in threat hunting activities'],
        skills: ['SIEM Tools', 'Log Analysis', 'Networking', 'Windows/Linux', 'Ticketing Systems', 'Communication'],
        certs: ['CompTIA Security+', 'CySA+', 'Splunk Core Certified', 'BTL1'],
        level: 'Entry'
    },
    {
        id: 'appsec-engineer', title: 'Application Security Engineer', icon: '💻', salary: '$100K - $165K',
        desc: 'Ensures that software applications are designed, developed, and deployed securely. They integrate security throughout the software development lifecycle (SDLC).',
        tasks: ['Conduct secure code reviews and static analysis (SAST)', 'Perform dynamic application security testing (DAST)', 'Develop secure coding guidelines and training for developers', 'Integrate security tools into CI/CD pipelines', 'Manage bug bounty programs and vulnerability disclosure', 'Perform threat modeling for new application features'],
        skills: ['Secure Coding', 'OWASP Top 10', 'SAST/DAST Tools', 'Programming Languages', 'API Security', 'DevSecOps'],
        certs: ['CSSLP', 'GWEB', 'CASE', 'OSWE'],
        level: 'Mid-Senior'
    },
    {
        id: 'red-team', title: 'Red Team Operator', icon: '🔴', salary: '$100K - $170K',
        desc: 'Simulates advanced adversaries to test an organization\'s detection and response capabilities. Unlike penetration testers, red teamers conduct long-term, objective-based campaigns.',
        tasks: ['Plan and execute multi-phase adversary simulation campaigns', 'Develop and use custom tools, exploits, and C2 frameworks', 'Perform physical security assessments and social engineering', 'Evade detection systems (EDR, SIEM, SOC) during operations', 'Collaborate with blue teams on purple team exercises', 'Document findings and present to leadership'],
        skills: ['Offensive Security', 'Custom Tool Development', 'C2 Frameworks', 'Evasion Techniques', 'Active Directory', 'Social Engineering'],
        certs: ['OSCP', 'CRTO', 'OSED', 'OSEP'],
        level: 'Senior'
    },
    {
        id: 'devsecops', title: 'DevSecOps Engineer', icon: '🔄', salary: '$105K - $165K',
        desc: 'Bridges the gap between development, security, and operations by embedding security practices throughout the entire software delivery pipeline.',
        tasks: ['Build and maintain secure CI/CD pipelines', 'Automate security scanning in build processes (SAST, DAST, SCA)', 'Manage container and infrastructure security', 'Implement secrets management and secure configuration', 'Develop security-as-code policies and guardrails', 'Train development teams on secure practices'],
        skills: ['CI/CD Tools', 'Container Security', 'Infrastructure as Code', 'Python/Go', 'Cloud Platforms', 'Security Scanning Tools'],
        certs: ['AWS DevOps', 'CKS', 'Docker Certified', 'CSSLP'],
        level: 'Mid-Senior'
    }
];

// ---- Render Career Cards ----
function renderCareerCards(container, data) {
    container.innerHTML = '';
    data.forEach((career, i) => {
        const card = document.createElement('div');
        card.className = 'card career-card reveal';
        card.style.animationDelay = `${i * 0.05}s`;
        card.innerHTML = `
      <div class="card-header">
        <div class="role-icon">${career.icon}</div>
        <span class="salary">${career.salary}</span>
      </div>
      <h3>${career.title}</h3>
      <div class="category" style="margin-bottom: var(--space-sm);">${career.level} Level</div>
      <p class="role-desc">${career.desc}</p>
      <div class="skills-list">
        ${career.skills.map(s => `<span class="tag">${s}</span>`).join('')}
      </div>
      <div class="expand-content">
        <h4>Key Responsibilities</h4>
        <ul>${career.tasks.map(t => `<li>${t}</li>`).join('')}</ul>
        <h4>Recommended Certifications</h4>
        <ul>${career.certs.map(c => `<li>${c}</li>`).join('')}</ul>
      </div>
      <div class="expand-toggle">
        <span class="toggle-text">Show Details</span>
        <span class="arrow">▼</span>
      </div>
    `;

        card.querySelector('.expand-toggle').addEventListener('click', (e) => {
            e.stopPropagation();
            card.classList.toggle('expanded');
            const text = card.querySelector('.toggle-text');
            text.textContent = card.classList.contains('expanded') ? 'Hide Details' : 'Show Details';
        });

        container.appendChild(card);
        setTimeout(() => card.classList.add('visible'), 50 + i * 50);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.querySelector('.careers-grid');
    const filterTabs = document.querySelectorAll('.career-filter .filter-tab');

    if (!grid) return;

    renderCareerCards(grid, careersData);

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const level = tab.dataset.level;
            if (level === 'all') {
                renderCareerCards(grid, careersData);
            } else {
                renderCareerCards(grid, careersData.filter(c => c.level.toLowerCase().includes(level)));
            }
        });
    });
});
