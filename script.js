(function () {
  "use strict";

  /* ============ DATA (FR / EN) ============ */
  var L = {
    email: "bachirsoukaina03@gmail.com",
    linkedin: "https://www.linkedin.com/in/soukaina-bachir-a36833209/",
    github: "https://github.com/bachirsoukaina"
  };

  var T = {
    fr: {
      nav: { about: "À propos", journey: "Parcours", experience: "Expériences", projects: "Projets", distinctions: "Distinctions", certs: "Certifications", skills: "Compétences", contact: "Contact" },
      eyebrow: "Élève-ingénieure · Cyberdéfense · ENSA Marrakech",
      lead: "Je construis des chaînes de détection SOC, des architectures cloud Zero Trust et des pipelines DevSecOps.",
      avail: "Stage PFE de 6 mois · disponible dès le 18/01/2027",
      cta: { contact: "Me contacter", projects: "Voir mes projets" },
      stats: [
        { v: "43 % → 0 %", l: "faux positifs après tuning du SOC" },
        { n: 1065, l: "règles MITRE ATT&CK auditées" },
        { n: 6, l: "security gates dans mon pipeline DevSecOps" },
        { v: "4e", l: "au CTF GCDxN7, parmi plus de 34 équipes" }
      ],
      about: {
        t: "À propos",
        big: "Élève-ingénieure en <em>Génie Cyberdéfense</em> à l'ENSA Marrakech. Je déploie des SOC, je sécurise le cloud, j'automatise les contrôles de sécurité, et je teste les défenses côté offensif.",
        facts: [
          ["Diplôme", "Bac+5 – Ingénieur d'État (2027)"],
          ["Objectif", "Stage PFE rémunéré, 6 mois"],
          ["Disponibilité", "Dès le 18 janvier 2027"],
          ["Mobilité", "Maroc · France · Remote"],
          ["Langues", "Arabe (natif) · Français C1 · Anglais B2/C1"]
        ]
      },
      journey: {
        t: "Parcours",
        items: [
          { w: "09/2022 – 06/2024", h: "Classes Préparatoires Intégrées", p: "ENSA Marrakech" },
          { w: "09/2024 – 07/2027", h: "Cycle ingénieur · Génie Cyberdéfense et Systèmes de Télécommunications Embarquées (GCDSTE)", p: "ENSA Marrakech, Université Cadi Ayyad · Bac+5 – Diplôme d'Ingénieur d'État · 5e année" },
          { w: "2025", h: "Stage · Sécurité & Microservices", p: "ABSEC Technologies" },
          { w: "07/2026 – 08/2026", h: "Stage · Ingénieure Détection SOC", p: "Lean Secure" },
          { w: "2026 – 2027", h: "PFE visé : SOC, Cloud Security, DevSecOps, IAM", p: "Stage de 6 mois, dès le 18/01/2027" }
        ]
      },
      experience: {
        t: "Expériences",
        items: [
          {
            h: "Stagiaire Ingénieure Détection SOC", co: "Lean Secure", m: "07/2026 – 08/2026 · 2 mois",
            b: [
              "Déploiement d'une <b>chaîne SOC</b> sur 3 VPS OVH (Docker, KVM/libvirt) : <b>Wazuh 4.14.6</b>, OpenSearch 2.x (ILM 90 j), Graylog 6.0+, MongoDB 6.0, SSO OIDC Authentik avec MFA TOTP.",
              "Endpoints Debian 13 et Windows 10, agents multi-OS, décodeurs XML (<b>wazuh-logtest</b>).",
              "Audit de <b>1 065 règles MITRE ATT&CK</b>, simulations Atomic Red Team (T1110, T1078, T1059.001), tuning ramenant les faux positifs de <b>43 % à 0 %</b>.",
              "Script Python <b>Wazuh ↔ MISP</b> (IP, MD5, domaine), alertes vers TheHive, Shuffle SOAR, scan OpenVAS/Greenbone (<b>14 CVE</b> dont CVSS 9.8), guide analyste SOC."
            ]
          },
          {
            h: "Stagiaire Ingénieure Sécurité & Microservices", co: "ABSEC Technologies", m: "2025",
            b: [
              "Migration d'une plateforme de scoring vers <b>7 microservices</b> (Node.js, Express, React, TypeScript, MySQL) sous Docker, derrière une API Gateway (CORS, Morgan, health checks).",
              "Sécurité IAM avec <b>Keycloak</b> (OAuth2/OIDC, JWT), RBAC multi-rôles, flux HTTPS."
            ]
          }
        ]
      },
      projects: {
        t: "Projets",
        filters: { all: "Tous", soc: "SOC & Détection", cloud: "Cloud & DevSecOps", off: "Offensif", sys: "Réseaux & Systèmes", data: "Data & Streaming", dev: "Dev sécurisé & Crypto" },
        items: [
          { id: "P10", y: "2026–2027", c: ["cloud", "soc"], h: "Architecture Cloud hybride Zero Trust & SIEM", p: "NIST SP 800-207 : AD local (Windows Server 2022 Core) relié à Azure via Azure Arc. Entra ID (MFA/RBAC), Key Vault (identités managées), Bastion (zéro port exposé), NSG. <b>10 règles KQL</b> Sentinel et script Python d'évaluation (détection, faux positifs, MTTD).", t: ["Azure", "Sentinel", "KQL", "Zero Trust", "Entra ID"] },
          { id: "P9", y: "2025–2026", c: ["cloud"], h: "SecurLearn · Pipeline DevSecOps Shift-Left sur AWS/EKS", p: "<b>Terraform</b> (15 ressources AWS : VPC, EKS 1.31, ECR, IAM, ELB) pour une app Spring Boot / React. Pipeline GitHub Actions à <b>6 security gates</b> : GitLeaks, SonarQube, OWASP Dependency-Check, Trivy, Checkov, OWASP ZAP.", t: ["AWS EKS", "Terraform", "GitHub Actions", "Trivy", "SonarQube"] },
          { id: "P8", y: "2025–2026", c: ["soc", "off"], h: "SOC cloud hybride Sentinel & attaques AD (Purple Team)", p: "Forêt AD multi-domaines via Azure Arc/AMA. <b>6 attaques</b> depuis Kali (Password Spraying, Kerberoasting, AS-REP Roasting, DCSync, Golden Ticket, BloodHound) détectées en <b>5–10 min</b> par des règles KQL.", t: ["Active Directory", "Sentinel", "Impacket", "BloodHound", "MITRE"] },
          { id: "P7", y: "2025–2026", c: ["off", "sys"], h: "Pentest & durcissement VoIP (Asterisk 20.18.2)", p: "Offensif : Nmap, SIPVicious, ARP poisoning, capture RTP, DoS hping3. Défensif : Fail2ban, iptables, QoS DSCP, <b>SIP over TLS + SRTP</b>, VPN WireGuard.", t: ["Asterisk", "SIP/TLS", "SRTP", "WireGuard", "Wireshark"] },
          { id: "P6", y: "2025–2026", c: ["data", "soc"], h: "Détection d'anomalies sur logs web en streaming", p: "<b>1,9 Go</b> de logs NASA (&gt; 5,68 M lignes) : NiFi → Kafka → Spark Streaming → Elasticsearch/Kibana. <b>9 092 anomalies</b> détectées (scans 404, rafales &gt; 50 req/min, erreurs 5XX). Stockage Parquet sur HDFS + Hive.", t: ["Kafka", "Spark", "NiFi", "Elasticsearch", "HDFS"] },
          { id: "P4", y: "2025–2026", c: ["data"], h: "Streaming temps réel avec Apache Flink", p: "Cluster Flink (Java 11, Maven) sous Linux, fenêtrage temporel et checkpointing <b>exactly-once</b>.", t: ["Flink", "Java 11", "Maven"] },
          { id: "P3", y: "2025–2026", c: ["sys", "cloud"], h: "CyberGuard · Architecture web 3-tiers durcie", p: "Ubuntu 24.04 LTS, Nginx TLS 1.3 / Node.js / MySQL 8.0. UFW/iptables, SSH via WireGuard, CSP/HSTS/Helmet.js/JWT, AIDE, Auditd, Fail2ban, ClamAV, script <b>security-audit.sh</b>.", t: ["Linux hardening", "TLS 1.3", "AIDE", "Auditd", "Fail2ban"] },
          { id: "P5", y: "2024–2025", c: ["off", "dev"], h: "ScanShield · Ingénierie sociale & détection de phishing par IA", p: "Offensif : SEToolkit + serveur HTTP Python. Défensif : Flask + 10 features (WHOIS/DNS, HTTPX asynchrone) + ML (PyCaret + PCA). Python POO + Docker.", t: ["Python", "Flask", "PyCaret", "Docker"] },
          { id: "P11", y: "2024–2025", c: ["dev"], h: "Trustify · Plateforme crypto & PKI", p: "AES, RSA, SHA-2/SHA-3, signatures numériques, PKI (certificats X.509), coffre-fort chiffré, blockchain signée RSA.", t: ["AES", "RSA", "X.509", "PKI"] },
          { id: "P2", y: "2024–2025", c: ["dev"], h: "Microservices sécurisés & Elasticsearch", p: "Docker Compose, Nginx, Spring Boot, Node.js, React, MySQL, Elasticsearch, Swagger. JWT + 2FA OTP, Bcrypt, RBAC, protections SQLi/XSS/CSRF.", t: ["Spring Boot", "JWT", "RBAC", "Docker"] },
          { id: "P1", y: "2024–2025", c: ["dev"], h: "Expensio · Gestion budgétaire sécurisée & IA", p: "PHP/MySQL/JS, 2FA OTP par e-mail, requêtes préparées, configuration <b>.env/.htaccess</b>, API IA.", t: ["PHP", "MySQL", "2FA", "API IA"] }
        ]
      },
      distinctions: {
        t: "Compétitions & distinctions",
        items: [
          { r: "4e", h: "GCDxN7 CTF", p: "Parmi plus de 34 équipes, en 12 heures : crypto, web, reverse engineering, forensics, OSINT. Équipe Hacklight.", b: "Top 4" },
          { r: "7e", h: "AISec25 CTF · Finaliste", p: "CTF organisé par le GCDSTE Secure Tech Club. Seule équipe 100 % féminine en finale. Équipe Hacklight.", b: "Finaliste" },
          { r: "94 %", h: "Sécurité des Applications Mobiles", p: "Certification avec la note de 94 % (MLIAEdu Academy, 11/2026).", b: "Certifié" }
        ]
      },
      certs: {
        t: "Certifications",
        items: [
          { h: "ISO/IEC 27001:2022 Associate", by: "SkillFront", s: "Obtenue" },
          { h: "Certified Associate Penetration Tester (CAPT)", by: "Hackviser", s: "Obtenue" },
          { h: "Sécurité des Applications Mobiles · 94 %", by: "MLIAEdu Academy · 11/2026", s: "Obtenue" },
          { h: "Programmation Mobile Android Java · 90 %", by: "MLIAEdu Academy · 11/2026", s: "Obtenue" },
          { h: "AWS Solutions Architect Associate (SAA-C03)", by: "Amazon Web Services", s: "En cours", w: 1 },
          { h: "HashiCorp Terraform Associate", by: "HashiCorp", s: "En cours", w: 1 }
        ]
      },
      skills: {
        t: "Compétences",
        items: [
          { h: "Cloud & Infrastructure", t: ["Azure (Entra ID, Key Vault, Bastion, Azure Arc, AMA, Log Analytics, NSG)", "AWS (VPC, EKS, ECR, IAM, EC2, RDS, S3, ELB)", "Terraform", "Docker", "Kubernetes"] },
          { h: "SOC & Détection", t: ["Wazuh", "Microsoft Sentinel (KQL, UEBA)", "Graylog", "OpenSearch", "MISP", "TheHive", "Shuffle SOAR", "OpenVAS", "MITRE ATT&CK", "Atomic Red Team"] },
          { h: "DevSecOps & AppSec", t: ["GitHub Actions", "GitLeaks", "SonarQube", "OWASP Dependency-Check", "OWASP ZAP", "Trivy", "Checkov", "Burp Suite", "Keycloak (OAuth2/OIDC, JWT)"] },
          { h: "Offensif", t: ["Kali", "Impacket", "BloodHound", "Hashcat", "Nmap", "Wireshark"] },
          { h: "Systèmes & Réseaux", t: ["Linux hardening (UFW, iptables, Fail2ban, AIDE, Auditd)", "Active Directory", "WireGuard", "VoIP TLS/SRTP", "PKI X.509", "Nginx"] },
          { h: "Développement & Data", t: ["Python", "Java (Spring Boot)", "TypeScript / Node.js", "React", "PHP", "SQL", "Flask", "Kafka", "Spark", "HDFS", "Hive", "Elasticsearch / Kibana"] }
        ]
      },
      contact: { t: "Parlons de mon PFE", text: "Je cherche un stage de fin d'études de 6 mois, rémunéré, dès le 18 janvier 2027, au Maroc, en France ou en remote. La convention de stage est disponible.", mail: "Écrire un e-mail", li: "LinkedIn", gh: "GitHub" },
      foot: "© 2026 Soukaina BACHIR · ENSA Marrakech",
      langBtn: "EN"
    },

    en: {
      nav: { about: "About", journey: "Journey", experience: "Experience", projects: "Projects", distinctions: "Awards", certs: "Certifications", skills: "Skills", contact: "Contact" },
      eyebrow: "Engineering student · Cyberdefense · ENSA Marrakech",
      lead: "I build SOC detection pipelines, Zero Trust cloud architectures and DevSecOps pipelines.",
      avail: "6-month final-year internship · available from 18 Jan 2027",
      cta: { contact: "Get in touch", projects: "See my projects" },
      stats: [
        { v: "43 % → 0 %", l: "false positives after SOC tuning" },
        { n: 1065, l: "MITRE ATT&CK rules audited" },
        { n: 6, l: "security gates in my DevSecOps pipeline" },
        { v: "4th", l: "at GCDxN7 CTF, among 34+ teams" }
      ],
      about: {
        t: "About",
        big: "Engineering student in <em>Cyberdefense</em> at ENSA Marrakech. I deploy SOCs, secure cloud environments, automate security controls, and test defenses from the offensive side.",
        facts: [
          ["Degree", "Bac+5 – State Engineer (2027)"],
          ["Goal", "Paid 6-month final-year internship"],
          ["Availability", "From 18 January 2027"],
          ["Mobility", "Morocco · France · Remote"],
          ["Languages", "Arabic (native) · French C1 · English B2/C1"]
        ]
      },
      journey: {
        t: "Journey",
        items: [
          { w: "09/2022 – 06/2024", h: "Integrated Preparatory Classes", p: "ENSA Marrakech" },
          { w: "09/2024 – 07/2027", h: "Engineering cycle · Cyberdefense and Embedded Telecommunication Systems (GCDSTE)", p: "ENSA Marrakech, Cadi Ayyad University · Bac+5 – State Engineering Degree · 5th year" },
          { w: "2025", h: "Internship · Security & Microservices", p: "ABSEC Technologies" },
          { w: "07/2026 – 08/2026", h: "Internship · SOC Detection Engineer", p: "Lean Secure" },
          { w: "2026 – 2027", h: "Target: SOC, Cloud Security, DevSecOps, IAM", p: "6-month internship, from 18/01/2027" }
        ]
      },
      experience: {
        t: "Experience",
        items: [
          {
            h: "SOC Detection Engineer Intern", co: "Lean Secure", m: "07/2026 – 08/2026 · 2 months",
            b: [
              "Deployed a <b>SOC stack</b> on 3 OVH VPS (Docker, KVM/libvirt): <b>Wazuh 4.14.6</b>, OpenSearch 2.x (90-day ILM), Graylog 6.0+, MongoDB 6.0, Authentik OIDC SSO with TOTP MFA.",
              "Provisioned Debian 13 and Windows 10 endpoints, multi-OS agents, XML decoders (<b>wazuh-logtest</b>).",
              "Audited <b>1,065 MITRE ATT&CK rules</b>, ran Atomic Red Team simulations (T1110, T1078, T1059.001), and cut false positives from <b>43% to 0%</b>.",
              "Python <b>Wazuh ↔ MISP</b> threat-intel script (IP, MD5, domain), alerts to TheHive, Shuffle SOAR, OpenVAS/Greenbone scan (<b>14 CVEs</b> incl. CVSS 9.8), SOC analyst guide."
            ]
          },
          {
            h: "Security & Microservices Engineer Intern", co: "ABSEC Technologies", m: "2025",
            b: [
              "Migrated a scoring platform to <b>7 microservices</b> (Node.js, Express, React, TypeScript, MySQL) on Docker behind an API Gateway (CORS, Morgan, health checks).",
              "IAM security with <b>Keycloak</b> (OAuth2/OIDC, JWT), multi-role RBAC, HTTPS flows."
            ]
          }
        ]
      },
      projects: {
        t: "Projects",
        filters: { all: "All", soc: "SOC & Detection", cloud: "Cloud & DevSecOps", off: "Offensive", sys: "Networks & Systems", data: "Data & Streaming", dev: "Secure dev & Crypto" },
        items: [
          { id: "P10", y: "2026–2027", c: ["cloud", "soc"], h: "Hybrid Cloud Zero Trust & SIEM architecture", p: "NIST SP 800-207: on-prem AD (Windows Server 2022 Core) connected to Azure via Azure Arc. Entra ID (MFA/RBAC), Key Vault (managed identities), Bastion (zero exposed ports), NSG. <b>10 KQL rules</b> in Sentinel and a Python evaluation script (detection, false positives, MTTD).", t: ["Azure", "Sentinel", "KQL", "Zero Trust", "Entra ID"] },
          { id: "P9", y: "2025–2026", c: ["cloud"], h: "SecurLearn · Shift-Left DevSecOps pipeline on AWS/EKS", p: "<b>Terraform</b> (15 AWS resources: VPC, EKS 1.31, ECR, IAM, ELB) for a Spring Boot / React app. GitHub Actions pipeline with <b>6 security gates</b>: GitLeaks, SonarQube, OWASP Dependency-Check, Trivy, Checkov, OWASP ZAP.", t: ["AWS EKS", "Terraform", "GitHub Actions", "Trivy", "SonarQube"] },
          { id: "P8", y: "2025–2026", c: ["soc", "off"], h: "Hybrid cloud SOC with Sentinel & AD attacks (Purple Team)", p: "Multi-domain AD forest through Azure Arc/AMA. <b>6 attacks</b> from Kali (Password Spraying, Kerberoasting, AS-REP Roasting, DCSync, Golden Ticket, BloodHound) detected in <b>5–10 min</b> by KQL rules.", t: ["Active Directory", "Sentinel", "Impacket", "BloodHound", "MITRE"] },
          { id: "P7", y: "2025–2026", c: ["off", "sys"], h: "VoIP pentest & hardening (Asterisk 20.18.2)", p: "Offensive: Nmap, SIPVicious, ARP poisoning, RTP capture, hping3 DoS. Defensive: Fail2ban, iptables, DSCP QoS, <b>SIP over TLS + SRTP</b>, WireGuard VPN.", t: ["Asterisk", "SIP/TLS", "SRTP", "WireGuard", "Wireshark"] },
          { id: "P6", y: "2025–2026", c: ["data", "soc"], h: "Streaming web-log anomaly detection", p: "<b>1.9 GB</b> of NASA logs (&gt; 5.68M lines): NiFi → Kafka → Spark Streaming → Elasticsearch/Kibana. <b>9,092 anomalies</b> detected (404 scans, bursts &gt; 50 req/min, 5XX errors). Parquet storage on HDFS + Hive.", t: ["Kafka", "Spark", "NiFi", "Elasticsearch", "HDFS"] },
          { id: "P4", y: "2025–2026", c: ["data"], h: "Real-time streaming with Apache Flink", p: "Flink cluster (Java 11, Maven) on Linux, time windowing and <b>exactly-once</b> checkpointing.", t: ["Flink", "Java 11", "Maven"] },
          { id: "P3", y: "2025–2026", c: ["sys", "cloud"], h: "CyberGuard · Hardened 3-tier web architecture", p: "Ubuntu 24.04 LTS, Nginx TLS 1.3 / Node.js / MySQL 8.0. UFW/iptables, SSH over WireGuard, CSP/HSTS/Helmet.js/JWT, AIDE, Auditd, Fail2ban, ClamAV, <b>security-audit.sh</b> script.", t: ["Linux hardening", "TLS 1.3", "AIDE", "Auditd", "Fail2ban"] },
          { id: "P5", y: "2024–2025", c: ["off", "dev"], h: "ScanShield · Social engineering & AI phishing detection", p: "Offensive: SEToolkit + Python HTTP server. Defensive: Flask + 10 features (WHOIS/DNS, async HTTPX) + ML (PyCaret + PCA). OOP Python + Docker.", t: ["Python", "Flask", "PyCaret", "Docker"] },
          { id: "P11", y: "2024–2025", c: ["dev"], h: "Trustify · Crypto & PKI platform", p: "AES, RSA, SHA-2/SHA-3, digital signatures, PKI (X.509 certificates), encrypted vault, RSA-signed blockchain.", t: ["AES", "RSA", "X.509", "PKI"] },
          { id: "P2", y: "2024–2025", c: ["dev"], h: "Secure microservices & Elasticsearch", p: "Docker Compose, Nginx, Spring Boot, Node.js, React, MySQL, Elasticsearch, Swagger. JWT + OTP 2FA, Bcrypt, RBAC, SQLi/XSS/CSRF protections.", t: ["Spring Boot", "JWT", "RBAC", "Docker"] },
          { id: "P1", y: "2024–2025", c: ["dev"], h: "Expensio · Secure budget management & AI", p: "PHP/MySQL/JS, email OTP 2FA, prepared statements, <b>.env/.htaccess</b> configuration, AI API.", t: ["PHP", "MySQL", "2FA", "AI API"] }
        ]
      },
      distinctions: {
        t: "Competitions & awards",
        items: [
          { r: "4th", h: "GCDxN7 CTF", p: "Among 34+ teams, in 12 hours: crypto, web, reverse engineering, forensics, OSINT. Team Hacklight.", b: "Top 4" },
          { r: "7th", h: "AISec25 CTF · Finalist", p: "CTF organized by the GCDSTE Secure Tech Club. The only all-female team in the final. Team Hacklight.", b: "Finalist" },
          { r: "94%", h: "Mobile Application Security", p: "Certification with a 94% score (MLIAEdu Academy, 11/2026).", b: "Certified" }
        ]
      },
      certs: {
        t: "Certifications",
        items: [
          { h: "ISO/IEC 27001:2022 Associate", by: "SkillFront", s: "Earned" },
          { h: "Certified Associate Penetration Tester (CAPT)", by: "Hackviser", s: "Earned" },
          { h: "Mobile Application Security · 94%", by: "MLIAEdu Academy · 11/2026", s: "Earned" },
          { h: "Android Java Mobile Programming · 90%", by: "MLIAEdu Academy · 11/2026", s: "Earned" },
          { h: "AWS Solutions Architect Associate (SAA-C03)", by: "Amazon Web Services", s: "In progress", w: 1 },
          { h: "HashiCorp Terraform Associate", by: "HashiCorp", s: "In progress", w: 1 }
        ]
      },
      skills: {
        t: "Skills",
        items: [
          { h: "Cloud & Infrastructure", t: ["Azure (Entra ID, Key Vault, Bastion, Azure Arc, AMA, Log Analytics, NSG)", "AWS (VPC, EKS, ECR, IAM, EC2, RDS, S3, ELB)", "Terraform", "Docker", "Kubernetes"] },
          { h: "SOC & Detection", t: ["Wazuh", "Microsoft Sentinel (KQL, UEBA)", "Graylog", "OpenSearch", "MISP", "TheHive", "Shuffle SOAR", "OpenVAS", "MITRE ATT&CK", "Atomic Red Team"] },
          { h: "DevSecOps & AppSec", t: ["GitHub Actions", "GitLeaks", "SonarQube", "OWASP Dependency-Check", "OWASP ZAP", "Trivy", "Checkov", "Burp Suite", "Keycloak (OAuth2/OIDC, JWT)"] },
          { h: "Offensive", t: ["Kali", "Impacket", "BloodHound", "Hashcat", "Nmap", "Wireshark"] },
          { h: "Systems & Networks", t: ["Linux hardening (UFW, iptables, Fail2ban, AIDE, Auditd)", "Active Directory", "WireGuard", "VoIP TLS/SRTP", "PKI X.509", "Nginx"] },
          { h: "Development & Data", t: ["Python", "Java (Spring Boot)", "TypeScript / Node.js", "React", "PHP", "SQL", "Flask", "Kafka", "Spark", "HDFS", "Hive", "Elasticsearch / Kibana"] }
        ]
      },
      contact: { t: "Let's talk about my internship", text: "I'm looking for a paid 6-month final-year internship starting 18 January 2027, in Morocco, France or remote. My internship agreement is available.", mail: "Send an email", li: "LinkedIn", gh: "GitHub" },
      foot: "© 2026 Soukaina BACHIR · ENSA Marrakech",
      langBtn: "FR"
    }
  };

  /* ============ STATE ============ */
  var state = { lang: "fr", theme: "dark", filter: "all" };
  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }

  var savedLang = safeGet("sb-lang");
  var savedTheme = safeGet("sb-theme");
  if (savedLang === "fr" || savedLang === "en") state.lang = savedLang;
  else if ((navigator.language || "").toLowerCase().indexOf("fr") !== 0) state.lang = "en";
  if (savedTheme === "light" || savedTheme === "dark") state.theme = savedTheme;
  else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) state.theme = "light";

  /* ============ HELPERS ============ */
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function render() {
    var t = T[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.setAttribute("data-theme", state.theme);
    $("lang").textContent = t.langBtn;
    $("lang").setAttribute("aria-label", state.lang === "fr" ? "Switch to English" : "Passer en français");
    $("theme-ico").textContent = state.theme === "dark" ? "☾" : "☀";

    var order = ["about", "journey", "experience", "projects", "distinctions", "skills", "contact"];
    $("nav").innerHTML = order.map(function (k) { return '<a href="#' + k + '" data-k="' + k + '">' + esc(t.nav[k]) + "</a>"; }).join("");

    $("h-eyebrow").textContent = t.eyebrow;
    $("h-lead").textContent = t.lead;
    $("h-avail").textContent = t.avail;
    $("h-cta").innerHTML =
      '<a class="btn primary" href="#contact">' + esc(t.cta.contact) + "</a>" +
      '<a class="btn" href="#projects">' + esc(t.cta.projects) + "</a>" +
      '<a class="btn" href="' + L.linkedin + '" target="_blank" rel="noopener">LinkedIn</a>' +
      '<a class="btn" href="' + L.github + '" target="_blank" rel="noopener">GitHub</a>';

    $("c-stats").innerHTML = t.stats.map(function (s, i) {
      var val = s.n !== undefined ? '<b data-count="' + s.n + '">0</b>' : "<b>" + esc(s.v) + "</b>";
      return '<div class="card stat reveal" style="transition-delay:' + i * 70 + 'ms">' + val + "<span>" + esc(s.l) + "</span></div>";
    }).join("");

    $("t-about").textContent = t.about.t;
    $("c-about").innerHTML =
      '<div class="card reveal"><p class="big" style="margin:0">' + t.about.big + "</p></div>" +
      '<div class="card facts reveal">' + t.about.facts.map(function (f) { return '<div class="fact"><span>' + esc(f[0]) + "</span><b>" + esc(f[1]) + "</b></div>"; }).join("") + "</div>";

    $("t-journey").textContent = t.journey.t;
    $("c-journey").innerHTML = t.journey.items.map(function (j) {
      return '<li class="tl reveal"><span class="when">' + esc(j.w) + "</span><h3>" + esc(j.h) + "</h3><p>" + esc(j.p) + "</p></li>";
    }).join("");

    $("t-experience").textContent = t.experience.t;
    $("c-experience").innerHTML = t.experience.items.map(function (e) {
      return '<article class="card exp reveal"><h3>' + esc(e.h) + '</h3><p class="co">' + esc(e.co) + '</p><p class="meta">' + esc(e.m) + "</p><ul>" +
        e.b.map(function (b) { return "<li>" + b + "</li>"; }).join("") + "</ul></article>";
    }).join("");

    $("t-projects").textContent = t.projects.t;
    var fk = Object.keys(t.projects.filters);
    $("c-filters").innerHTML = fk.map(function (k) {
      return '<button class="fbtn" role="tab" type="button" data-f="' + k + '" aria-selected="' + (state.filter === k) + '">' + esc(t.projects.filters[k]) + "</button>";
    }).join("");
    $("c-projects").innerHTML = t.projects.items.map(function (p) {
      return '<article class="card proj reveal" data-c="' + p.c.join(" ") + '"><div class="top"><span class="id">' + p.id + '</span><span class="yr">' + p.y + "</span></div><h3>" + esc(p.h) + "</h3><p>" + p.p + '</p><div class="tags">' +
        p.t.map(function (x) { return '<span class="tag">' + esc(x) + "</span>"; }).join("") + "</div></article>";
    }).join("");
    applyFilter();

    $("t-distinctions").textContent = t.distinctions.t;
    $("c-distinctions").innerHTML = t.distinctions.items.map(function (d) {
      return '<article class="card dist reveal"><div class="rank">' + esc(d.r) + "</div><h3>" + esc(d.h) + "</h3><p>" + esc(d.p) + '</p><span class="badge">' + esc(d.b) + "</span></article>";
    }).join("");

    $("t-certs").textContent = t.certs.t;
    $("c-certs").innerHTML = t.certs.items.map(function (c) {
      return '<article class="card cert reveal"><h3>' + esc(c.h) + '</h3><span class="by">' + esc(c.by) + '</span><span class="st' + (c.w ? " wip" : "") + '">' + (c.w ? "◔ " : "✓ ") + esc(c.s) + "</span></article>";
    }).join("");

    $("t-skills").textContent = t.skills.t;
    $("c-skills").innerHTML = t.skills.items.map(function (s) {
      return '<article class="card sk reveal"><h3>' + esc(s.h) + '</h3><div class="tags">' + s.t.map(function (x) { return '<span class="tag">' + esc(x) + "</span>"; }).join("") + "</div></article>";
    }).join("");

    $("t-contact").textContent = t.contact.t;
    $("c-contact-text").textContent = t.contact.text;
    $("c-contact").innerHTML =
      '<a class="btn primary" href="mailto:' + L.email + '">' + esc(t.contact.mail) + "</a>" +
      '<a class="btn" href="' + L.linkedin + '" target="_blank" rel="noopener">' + esc(t.contact.li) + "</a>" +
      '<a class="btn" href="' + L.github + '" target="_blank" rel="noopener">' + esc(t.contact.gh) + "</a>";
    $("foot").textContent = t.foot;

    observe();
  }

  function applyFilter() {
    var cards = document.querySelectorAll(".proj");
    for (var i = 0; i < cards.length; i++) {
      var cats = cards[i].getAttribute("data-c").split(" ");
      var show = state.filter === "all" || cats.indexOf(state.filter) !== -1;
      cards[i].classList.toggle("hide", !show);
    }
  }

  /* ============ REVEAL + COUNT-UP ============ */
  var io = null;
  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target)) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { el.textContent = target.toLocaleString(state.lang === "fr" ? "fr-FR" : "en-US"); return; }
    var start = null, dur = 1200;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * e).toLocaleString(state.lang === "fr" ? "fr-FR" : "en-US");
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function observe() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      for (var i = 0; i < els.length; i++) { els[i].classList.add("in"); }
      var cs = document.querySelectorAll("[data-count]");
      for (var j = 0; j < cs.length; j++) countUp(cs[j]);
      return;
    }
    if (io) io.disconnect();
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          var c = en.target.querySelector("[data-count]");
          if (c) countUp(c);
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ============ EVENTS ============ */
  document.addEventListener("click", function (e) {
    var f = e.target.closest && e.target.closest("[data-f]");
    if (f) { state.filter = f.getAttribute("data-f"); var bs = document.querySelectorAll(".fbtn"); for (var i = 0; i < bs.length; i++) bs[i].setAttribute("aria-selected", bs[i] === f ? "true" : "false"); applyFilter(); }
  });
  $("lang").addEventListener("click", function () { state.lang = state.lang === "fr" ? "en" : "fr"; safeSet("sb-lang", state.lang); render(); });
  $("theme").addEventListener("click", function () { state.theme = state.theme === "dark" ? "light" : "dark"; safeSet("sb-theme", state.theme); document.documentElement.setAttribute("data-theme", state.theme); $("theme-ico").textContent = state.theme === "dark" ? "☾" : "☀"; var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", state.theme === "dark" ? "#07080c" : "#fbfbfd"); });

  var bar = $("bar");
  window.addEventListener("scroll", function () {
    bar.classList.toggle("scrolled", window.scrollY > 12);
    var ids = ["about", "journey", "experience", "projects", "distinctions", "skills", "contact"], cur = "";
    for (var i = 0; i < ids.length; i++) { var s = $(ids[i]); if (s && s.getBoundingClientRect().top < 140) cur = ids[i]; }
    var links = document.querySelectorAll("#nav a");
    for (var j = 0; j < links.length; j++) links[j].classList.toggle("on", links[j].getAttribute("data-k") === cur);
  }, { passive: true });

  render();
})();
