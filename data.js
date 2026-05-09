// ═══════════════════════════════════════════════
// data.js — Default & Sample Resume Data
// ═══════════════════════════════════════════════

const SAMPLE_DATA = {
  name: "Mohammad Tauseef Khan",
  role: "DevSecOps Engineer",
  badge: "DevSecOps · Cloud · Security",
  summary: "Results-driven DevSecOps Engineer with 11.5+ years of IT experience, including 6+ years in Cloud, DevOps & Security. Expert in designing scalable, secure, and highly available cloud infrastructure using Terraform and Kubernetes (AKS). Strong hands-on experience in CI/CD automation, Infrastructure as Code (IaC), and cloud security practices.",
  phone: "+91-8920577996",
  email: "Tauseef4962@gmail.com",
  location: "Aligarh, U.P., India",
  linkedin: "",
  photo: "",
  yexp: "11.5+",
  dexp: "6+",
  comp: "6",
  expert: "Azure",

  skills: [
    { icon: "☁️", name: "Azure Cloud", dots: 5 },
    { icon: "🏗️", name: "Terraform (IaC)", dots: 5 },
    { icon: "⎈",  name: "Kubernetes / AKS", dots: 5 },
    { icon: "🐳", name: "Docker", dots: 5 },
    { icon: "🔄", name: "CI/CD Pipelines", dots: 5 },
    { icon: "🚀", name: "Azure DevOps", dots: 4 },
    { icon: "🐙", name: "GitHub Actions", dots: 4 },
    { icon: "🔐", name: "DevSecOps / Security", dots: 4 },
    { icon: "⛵", name: "Helm / ArgoCD", dots: 4 },
    { icon: "📊", name: "Prometheus / Grafana", dots: 4 },
    { icon: "💻", name: "Bash / PowerShell", dots: 4 },
    { icon: "🐧", name: "Linux / Windows", dots: 5 },
  ],

  tools: [
    { icon: "🔍", name: "SonarQube" },
    { icon: "🛡️", name: "tfsec" },
    { icon: "✅", name: "Checkov" },
    { icon: "🔎", name: "TFLint" },
    { icon: "📋", name: "Azure Policies" },
    { icon: "🔑", name: "RBAC" },
    { icon: "🌐", name: "NSG" },
    { icon: "📡", name: "Azure Monitor" },
    { icon: "🔥", name: "Prometheus" },
    { icon: "📈", name: "Grafana" },
    { icon: "📝", name: "Loki" },
  ],

  langs: ["English", "Hindi", "Urdu"],

  experience: [
    {
      title: "DevSecOps Engineer",
      company: "JIS Infrastructure Pvt Ltd",
      dates: "May 2025 – Mar 2026",
      bullets: [
        "Designed and implemented end-to-end Azure infrastructure using Terraform, ensuring scalability and security",
        "Developed reusable and modular Terraform code for multi-environment deployments",
        "Automated provisioning of Azure resources — VMs, VNets, Subnets, NSGs, and Storage Accounts",
        "Integrated Terraform workflows with Git-based version control for controlled infrastructure changes",
        "Managed Terraform state and modules for scalable infrastructure management",
      ]
    },
    {
      title: "DevOps Engineer",
      company: "Reliance Jio",
      dates: "Jul 2022 – Jun 2024",
      bullets: [
        "Automated Azure VM deployments using Terraform, Azure CLI, and Azure DevOps pipelines",
        "Designed and managed Kubernetes (AKS) clusters for microservices-based applications",
        "Deployed applications using Docker, Helm, and ArgoCD with GitOps practices",
        "Built and maintained CI/CD pipelines using Azure DevOps and GitHub Actions",
        "Implemented security gates using SonarQube, tfsec, Checkov, and TFLint",
        "Configured monitoring and alerting using Azure Monitor, Prometheus, Grafana, and Loki",
      ]
    },
    {
      title: "DevOps Cloud Engineer",
      company: "Kutumbbh Care Pvt. Ltd.",
      dates: "Feb 2018 – Jun 2022",
      bullets: [
        "Supported deployment of applications on Azure VMs and AKS clusters",
        "Assisted in developing Terraform scripts for infrastructure provisioning",
        "Containerized applications using Docker and managed images in ACR",
        "Implemented RBAC and network security controls in Azure",
      ]
    },
    {
      title: "IT Engineer",
      company: "Telesuprecone SA",
      dates: "Aug 2016 – Jul 2017",
      bullets: [
        "Provided technical support for Linux and Windows servers",
        "Monitored system performance and resolved infrastructure issues",
        "Gained exposure to Azure, Terraform, and Docker through internal projects",
      ]
    },
    {
      title: "IT Engineer",
      company: "HFCL Pvt. Ltd.",
      dates: "Oct 2014 – Jul 2016",
      bullets: [
        "Managed Linux servers, user accounts, and routine maintenance",
        "Assisted in basic cloud infrastructure tasks",
      ]
    },
  ],

  education: [
    {
      icon: "🏛️",
      degree: "Bachelor of Technology (B.Tech) — Information Technology",
      institute: "MDU Rohtak, Haryana",
      year: "2009 – 2013"
    }
  ],

  achievements: [
    { icon: "⚡", text: "Improved deployment efficiency by automating infrastructure provisioning using Terraform — significantly reducing manual errors" },
    { icon: "🔄", text: "Successfully implemented end-to-end CI/CD pipelines, reducing manual intervention and errors across multiple environments" },
    { icon: "🔐", text: "Enhanced cloud security posture using DevSecOps tools (SonarQube, tfsec, Checkov) and best practices across enterprise environments" },
    { icon: "☁️", text: "Delivered scalable, highly available cloud solutions serving enterprise-grade workloads on Azure & AKS" },
  ],

  ftags: ["☁️ Azure", "🏗️ Terraform", "⎈ Kubernetes", "🐳 Docker", "🔄 CI/CD", "🐙 GitHub Actions", "🔐 DevSecOps", "⛵ GitOps", "📊 Grafana"],
};

// Live state — editable by the form
let state = JSON.parse(JSON.stringify(SAMPLE_DATA));
