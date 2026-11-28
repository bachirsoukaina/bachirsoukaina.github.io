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
              "Script Python <b>Wazuh ↔ MISP</b> (IP, MD5, domaine), alertes vers TheHive, workflow Shuffle SOAR (en cours), scan OpenVAS/Greenbone (<b>14 CVE</b> dont CVSS 9.8), guide analyste SOC."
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
          { id: "P11", y: "11/2026–12/2026 · en cours", c: ["cloud", "soc"], h: "Architecture cloud hybride Zero Trust (Azure) avec supervision SIEM Microsoft Sentinel (en cours)", p: "Conçoit une architecture hybride alignée sur <b>NIST SP 800-207</b> : Azure (Entra ID, NSG, Bastion, Key Vault) reliée à un laboratoire Active Directory local par <b>Azure Arc + AMA</b>, décrite en Terraform. Prévu : règles de détection KQL (MITRE ATT&amp;CK) pour les attaques AD et script Python d'évaluation (détection, délai, fausses alertes).", t: ["Azure", "Sentinel", "Zero Trust", "Active Directory", "Terraform"] },
          { id: "P10", y: "09/2026–11/2026 · en cours", c: ["dev", "cloud"], h: "Plateforme web sécurisée de gestion des dons de sang : frontend React/TypeScript, Docker et détection de secrets en CI/CD", p: "Frontend en <b>3 langues</b> (dont arabe RTL et tamazight), carte Leaflet, graphiques Recharts, <b>guards de routes par rôle</b> (donneur / centre / admin) et gestion JWT derrière une API Gateway. Frontend dockerisé (Nginx) et <b>détection de secrets Gitleaks</b> dans le pipeline. Projet d'équipe en Scrum (4 personnes), backend en microservices Java.", t: ["React", "TypeScript", "Docker", "Gitleaks", "JWT"] },
          { id: "P9", y: "2025–2026 · juin 2026", c: ["cloud"], h: "Pipeline CI/CD DevSecOps sur AWS (EKS, Terraform) : 6 contrôles de sécurité automatisés", p: "Pipeline GitHub Actions à <b>6 security gates</b> (GitLeaks, SonarQube, OWASP Dependency-Check, Trivy, Checkov, OWASP ZAP) qui bloque le déploiement en cas de vulnérabilité. Infrastructure AWS en <b>Terraform</b> (15 ressources : VPC, EKS 1.31, ECR, IAM, ELB), testée avec des vulnérabilités volontaires sur une application Spring Boot 3.2 / React 18.", t: ["AWS EKS", "Terraform", "GitHub Actions", "Trivy", "SonarQube"], u: "https://github.com/bachirsoukaina/devsecops-pipeline" },
          { id: "P8", y: "2025–2026", c: ["soc", "off"], h: "Déploiement d'un SOC cloud avec Microsoft Sentinel : détection d'attaques Active Directory (Purple Team)", p: "Forêt AD volontairement vulnérable (lab.local + info.lab.local) supervisée par <b>Azure Arc + AMA</b> vers Log Analytics. <b>6 attaques</b> depuis Kali (Password Spraying, Kerberoasting, AS-REP Roasting, DCSync, Golden Ticket, BloodHound) détectées en <b>5–10 min</b> par 6 règles analytiques KQL.", t: ["Active Directory", "Sentinel", "KQL", "Impacket", "BloodHound", "MITRE ATT&CK"] },
          { id: "P7", y: "2025–2026", c: ["data"], h: "Traitement de données en temps réel avec Apache Flink", p: "Étude et mise en œuvre de Flink : stream vs batch, architecture distribuée, gestion d'état, <b>checkpointing</b> et garantie <b>exactly-once</b> ; installation et manipulation sous Linux.", t: ["Apache Flink", "Streaming", "Exactly-once", "Linux"] },
          { id: "P6", y: "2025–2026 · soutenance 02/01/2026", c: ["data", "soc"], h: "Détection d'anomalies en temps réel dans des logs web : pipeline Big Data", p: "Pipeline sur <b>1,9 Go</b> de logs web NASA : NiFi → Kafka (3 partitions) → Spark Streaming, avec règles de détection (scan de répertoires : +10 erreurs 404 en 5 min, rafales &gt; 50 req/min, erreurs 5XX). Stockage Parquet sur HDFS et tables Hive (<b>5 686 585 lignes</b> interrogées).", t: ["Kafka", "Spark", "NiFi", "HDFS", "Hive"] },
          { id: "P5", y: "2025–2026", c: ["off", "sys"], h: "Audit de sécurité (pentest) et durcissement d'une infrastructure VoIP Asterisk", p: "Asterisk 20.18.2 (pjsip, Zoiper), tests de charge et analyse RTP sous Wireshark. Attaques : Nmap, SIPVicious, ARP poisoning, DoS hping3, capture et cassage de hachages SIP. Durcissement : Fail2ban, iptables, QoS DSCP, <b>SIP over TLS + SRTP</b>, VPN WireGuard.", t: ["Asterisk", "SIP/TLS", "SRTP", "WireGuard", "Wireshark"] },
          { id: "P4", y: "2025–2026", c: ["sys", "cloud"], h: "Conception et durcissement d'une architecture web 3 tiers sécurisée", p: "Architecture Nginx / Node.js / MySQL 8.0 sur Ubuntu Server 24.04 LTS (VirtualBox), segmentation réseau iptables/UFW, administration via <b>VPN WireGuard</b>, Helmet / rate limiting / JWT, journalisation centralisée rsyslog, Auditd, AIDE, Fail2ban, ClamAV.", t: ["Linux hardening", "WireGuard", "iptables", "Auditd", "AIDE"] },
          { id: "P3", y: "2024–2025", c: ["dev"], h: "Plateforme de services de cryptographie et PKI", p: "Site de services de confiance : chiffrement <b>AES</b> et <b>RSA</b>, hachage, signature numérique, gestion de certificats, coffre-fort chiffré, blockchain et proxy.", t: ["AES", "RSA", "PKI", "Signature numérique"], u: "https://github.com/bachirsoukaina/Trustify" },
          { id: "P2", y: "2024–2025", c: ["off", "dev"], h: "Simulation d'attaque de phishing et détection d'URL malveillantes par machine learning", p: "Offensif : simulation de phishing en temps réel avec SEToolkit. Défensif : plateforme Python orientée objet (Flask, Docker) analysant les URL par heuristiques et machine learning (PyCaret, PCA).", t: ["Python", "Flask", "PyCaret", "Docker", "SEToolkit"], u: "https://github.com/bachirsoukaina/simulation_phishing_offensive" },
          { id: "P1", y: "2024–2025", c: ["dev"], h: "Application web sécurisée de gestion budgétaire avec authentification 2FA et assistant IA", p: "Suivi des revenus et dépenses, méthode 50/30/20, assistant IA et authentification <b>2FA par code OTP</b> envoyé par e-mail. PHP / MySQL / JavaScript.", t: ["PHP", "MySQL", "2FA OTP", "API IA"], u: "https://github.com/bachirsoukaina/application_gestion_budget" }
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
          { h: "SOC & Détection", t: ["Wazuh", "Microsoft Sentinel (KQL, UEBA)", "Graylog", "OpenSearch", "MISP", "TheHive", "OpenVAS", "MITRE ATT&CK", "Atomic Red Team"] },
          { h: "DevSecOps & AppSec", t: ["GitHub Actions", "GitLeaks", "SonarQube", "OWASP Dependency-Check", "OWASP ZAP", "Trivy", "Checkov", "Burp Suite", "Keycloak (OAuth2/OIDC, JWT)"] },
          { h: "Offensif", t: ["Kali", "Impacket", "BloodHound", "Hashcat", "Nmap", "Wireshark"] },
          { h: "Systèmes & Réseaux", t: ["Linux hardening (UFW, iptables, Fail2ban, AIDE, Auditd)", "Active Directory", "WireGuard", "VoIP TLS/SRTP", "PKI", "Nginx"] },
          { h: "Développement & Data", t: ["Python", "Java (Spring Boot)", "TypeScript / Node.js", "React", "PHP", "SQL", "Flask", "Kafka", "Spark", "HDFS", "Hive"] }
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
              "Python <b>Wazuh ↔ MISP</b> threat-intel script (IP, MD5, domain), alerts to TheHive, Shuffle SOAR workflow (in progress), OpenVAS/Greenbone scan (<b>14 CVEs</b> incl. CVSS 9.8), SOC analyst guide."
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
          { id: "P11", y: "11/2026–12/2026 · in progress", c: ["cloud", "soc"], h: "Hybrid Zero Trust cloud architecture (Azure) with Microsoft Sentinel SIEM monitoring (in progress)", p: "Designing a hybrid architecture aligned with <b>NIST SP 800-207</b>: Azure (Entra ID, NSG, Bastion, Key Vault) connected to an on-prem Active Directory lab through <b>Azure Arc + AMA</b>, described in Terraform. Planned: KQL detection rules (MITRE ATT&amp;CK) for AD attacks and a Python evaluation script (detection, delay, false alerts).", t: ["Azure", "Sentinel", "Zero Trust", "Active Directory", "Terraform"] },
          { id: "P10", y: "09/2026–11/2026 · in progress", c: ["dev", "cloud"], h: "Secure blood-donation web platform: React/TypeScript frontend, Docker and secret scanning in CI/CD", p: "Frontend in <b>3 languages</b> (incl. RTL Arabic and Tamazight), Leaflet map, Recharts charts, <b>role-based route guards</b> (donor / center / admin) and JWT handling behind an API Gateway. Dockerized frontend (Nginx) and <b>Gitleaks secret scanning</b> in the pipeline. Team project in Scrum (4 people), Java microservices backend.", t: ["React", "TypeScript", "Docker", "Gitleaks", "JWT"] },
          { id: "P9", y: "2025–2026 · June 2026", c: ["cloud"], h: "DevSecOps CI/CD pipeline on AWS (EKS, Terraform): 6 automated security gates", p: "GitHub Actions pipeline with <b>6 security gates</b> (GitLeaks, SonarQube, OWASP Dependency-Check, Trivy, Checkov, OWASP ZAP) that blocks deployment on vulnerabilities. AWS infrastructure in <b>Terraform</b> (15 resources: VPC, EKS 1.31, ECR, IAM, ELB), tested with intentional vulnerabilities on a Spring Boot 3.2 / React 18 app.", t: ["AWS EKS", "Terraform", "GitHub Actions", "Trivy", "SonarQube"], u: "https://github.com/bachirsoukaina/devsecops-pipeline" },
          { id: "P8", y: "2025–2026", c: ["soc", "off"], h: "Cloud SOC deployment with Microsoft Sentinel: Active Directory attack detection (Purple Team)", p: "Deliberately vulnerable AD forest (lab.local + info.lab.local) monitored through <b>Azure Arc + AMA</b> into Log Analytics. <b>6 attacks</b> from Kali (Password Spraying, Kerberoasting, AS-REP Roasting, DCSync, Golden Ticket, BloodHound) detected in <b>5–10 min</b> by 6 KQL analytic rules.", t: ["Active Directory", "Sentinel", "KQL", "Impacket", "BloodHound", "MITRE ATT&CK"] },
          { id: "P7", y: "2025–2026", c: ["data"], h: "Real-time data stream processing with Apache Flink", p: "Study and hands-on use of Flink: stream vs batch, distributed architecture, state management, <b>checkpointing</b> and <b>exactly-once</b> guarantee; installation and use on Linux.", t: ["Apache Flink", "Streaming", "Exactly-once", "Linux"] },
          { id: "P6", y: "2025–2026 · defense 02/01/2026", c: ["data", "soc"], h: "Real-time web log anomaly detection: Big Data pipeline", p: "Pipeline on <b>1.9 GB</b> of NASA web logs: NiFi → Kafka (3 partitions) → Spark Streaming, with detection rules (directory scan: 10+ 404 errors in 5 min, bursts &gt; 50 req/min, 5XX errors). Parquet storage on HDFS and Hive tables (<b>5,686,585 rows</b> queried).", t: ["Kafka", "Spark", "NiFi", "HDFS", "Hive"] },
          { id: "P5", y: "2025–2026", c: ["off", "sys"], h: "VoIP security assessment (pentest) and hardening of an Asterisk infrastructure", p: "Asterisk 20.18.2 (pjsip, Zoiper), load tests and RTP analysis in Wireshark. Attacks: Nmap, SIPVicious, ARP poisoning, hping3 DoS, SIP hash capture and cracking. Hardening: Fail2ban, iptables, DSCP QoS, <b>SIP over TLS + SRTP</b>, WireGuard VPN.", t: ["Asterisk", "SIP/TLS", "SRTP", "WireGuard", "Wireshark"] },
          { id: "P4", y: "2025–2026", c: ["sys", "cloud"], h: "Secure 3-tier web architecture design and hardening", p: "Nginx / Node.js / MySQL 8.0 architecture on Ubuntu Server 24.04 LTS (VirtualBox), iptables/UFW network segmentation, administration over a <b>WireGuard VPN</b>, Helmet / rate limiting / JWT, centralized rsyslog logging, Auditd, AIDE, Fail2ban, ClamAV.", t: ["Linux hardening", "WireGuard", "iptables", "Auditd", "AIDE"] },
          { id: "P3", y: "2024–2025", c: ["dev"], h: "Cryptography and PKI services platform", p: "Trust-services website: <b>AES</b> and <b>RSA</b> encryption, hashing, digital signatures, certificate management, encrypted vault, blockchain and proxy.", t: ["AES", "RSA", "PKI", "Signature numérique"], u: "https://github.com/bachirsoukaina/Trustify" },
          { id: "P2", y: "2024–2025", c: ["off", "dev"], h: "Phishing attack simulation and malicious URL detection with machine learning", p: "Offensive: real-time phishing simulation with SEToolkit. Defensive: object-oriented Python platform (Flask, Docker) analyzing URLs with heuristics and machine learning (PyCaret, PCA).", t: ["Python", "Flask", "PyCaret", "Docker", "SEToolkit"], u: "https://github.com/bachirsoukaina/simulation_phishing_offensive" },
          { id: "P1", y: "2024–2025", c: ["dev"], h: "Secure personal budget web application with 2FA authentication and AI assistant", p: "Income and expense tracking, 50/30/20 method, AI assistant and <b>OTP 2FA</b> sent by e-mail. PHP / MySQL / JavaScript.", t: ["PHP", "MySQL", "2FA OTP", "API IA"], u: "https://github.com/bachirsoukaina/application_gestion_budget" }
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
          { h: "SOC & Detection", t: ["Wazuh", "Microsoft Sentinel (KQL, UEBA)", "Graylog", "OpenSearch", "MISP", "TheHive", "OpenVAS", "MITRE ATT&CK", "Atomic Red Team"] },
          { h: "DevSecOps & AppSec", t: ["GitHub Actions", "GitLeaks", "SonarQube", "OWASP Dependency-Check", "OWASP ZAP", "Trivy", "Checkov", "Burp Suite", "Keycloak (OAuth2/OIDC, JWT)"] },
          { h: "Offensive", t: ["Kali", "Impacket", "BloodHound", "Hashcat", "Nmap", "Wireshark"] },
          { h: "Systems & Networks", t: ["Linux hardening (UFW, iptables, Fail2ban, AIDE, Auditd)", "Active Directory", "WireGuard", "VoIP TLS/SRTP", "PKI", "Nginx"] },
          { h: "Development & Data", t: ["Python", "Java (Spring Boot)", "TypeScript / Node.js", "React", "PHP", "SQL", "Flask", "Kafka", "Spark", "HDFS", "Hive"] }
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
      return '<article class="card proj reveal" data-c="' + p.c.join(" ") + '"><div class="top"><span class="id">' + p.id + '</span><span class="yr">' + p.y + "</span></div><h3>" + esc(p.h) + "</h3><p>" + p.p + '</p>' + (p.u ? '<a class="plink" href="' + p.u + '" target="_blank" rel="noopener">' + (state.lang === "fr" ? "Code source" : "Source code") + ' ↗</a>' : "") + '<div class="tags">' +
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
