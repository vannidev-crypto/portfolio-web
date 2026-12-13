// =====================================================
//  GIOVANNI HERNÁNDEZ — certs.js
//  Certificaciones AWS Skill Builder
//  Los PDFs viven en: assets/img/Certificaciones AWS/
// =====================================================

const AWS_CERT_BASE = "assets/img/";

const AWS_CERTS = [
  {
    category: "General / Cloud Practitioner",
    emoji: "☁️",
    color: "cyber",
    description: "Fundamentos de AWS, facturación, IAM, contenedores y preparación para las certificaciones Cloud Practitioner y Solutions Architect Associate.",
    items: [
      { title: "AWS Billing and Cost Management", file: "Certificaciones AWS/AWS Billing and Cost Management (Español LATAM).pdf" },
      { title: "AWS Cloud Practitioner Essentials", file: "Certificaciones AWS/AWS Cloud Practitioner Essentials.pdf" },
      { title: "Exam Prep Plan — AWS Certified Cloud Practitioner (CLF-C02)", file: "Certificaciones AWS/Exam Prep Plan Overview AWS Certified Cloud Practitioner (CLF-C02 - Español LATAM).pdf" },
      { title: "Foundations of Prompt Engineering", file: "Certificaciones AWS/Foundations of Prompt Engineering (Español LATAM).pdf" },
      { title: "Introduction to AWS Identity and Access Management (IAM)", file: "Certificaciones AWS/Introduction to AWS Identity and Access Management (IAM) (Español LATAM).pdf" },
      { title: "Introduction to Containers", file: "Certificaciones AWS/Introduction to Containers (Español LATAM).pdf" },
      { title: "Roles laborales en la nube de AWS", file: "Certificaciones AWS/Job_roles_in_the_nube_aws.pdf" },
      { title: "Official Practice Question Set — Cloud Practitioner (CLF-C02)", file: "Certificaciones AWS/Official Practice Question Set AWS Certified Cloud Practitioner CLF-C02.pdf" },
      { title: "Official Practice Question Set — Solutions Architect Associate (SAA-C03)", file: "Certificaciones AWS/Official Practice Question Set AWS Certified Solutions Architect - Associate (SAA-C03 - Español LATAM).pdf" },
    ],
  },
  {
    category: "DevOps",
    emoji: "⚙️",
    color: "hot",
    description: "Serverless, Lambda, API Gateway, DynamoDB, CloudFormation, microservicios en EKS y prácticas de despliegue y testing en AWS.",
    items: [
      { title: "AWS Lambda Foundations", file: "Certificaciones AWS/DevOps/AWS Lambda Foundations (Español LATAM).pdf" },
      { title: "Advanced CloudFormation Macros", file: "Certificaciones AWS/DevOps/Advanced CloudFormation Macros (Español LATAM).pdf" },
      { title: "Advanced Testing Practices Using AWS DevOps Tools", file: "Certificaciones AWS/DevOps/Advanced Testing Practices Using AWS DevOps Tools (Español LATAM).pdf" },
      { title: "Amazon API Gateway for Serverless Applications", file: "Certificaciones AWS/DevOps/Amazon API Gateway for Serverless Applications (Español LATAM).pdf" },
      { title: "Amazon DynamoDB for Serverless Architectures", file: "Certificaciones AWS/DevOps/Amazon DynamoDB for Serverless Architectures (Español LATAM).pdf" },
      { title: "Basic Observability for Amazon EKS", file: "Certificaciones AWS/DevOps/Basic Observability for Amazon EKS (Español LATAM).pdf" },
      { title: "Deploying Microservices to Amazon EKS", file: "Certificaciones AWS/DevOps/Deploying Microservices to Amazon EKS (Español LATAM).pdf" },
      { title: "Deploying Serverless Applications", file: "Certificaciones AWS/DevOps/Deploying Serverless Applications (Español LATAM).pdf" },
      { title: "Getting Started with AWS CloudFormation", file: "Certificaciones AWS/DevOps/Getting Started with AWS CloudFormation (Español LATAM).pdf" },
      { title: "Getting Started with DevOps on AWS", file: "Certificaciones AWS/DevOps/Getting Started with DevOps on AWS (Español LATAM).pdf" },
      { title: "Getting into the Serverless Mindset", file: "Certificaciones AWS/DevOps/Getting into the Serverless Mindset (Español LATAM).pdf" },
      { title: "Introduction to AWS Lambda", file: "Certificaciones AWS/DevOps/Introduction to AWS Lambda (Español LATAM).pdf" },
      { title: "Introduction to Amazon API Gateway", file: "Certificaciones AWS/DevOps/Introduction to Amazon API Gateway (Español LATAM).pdf" },
      { title: "Introduction to Serverless Development", file: "Certificaciones AWS/DevOps/Introduction to Serverless Development (Español LATAM).pdf" },
    ],
  },
  {
    category: "Ingeniero de Machine Learning",
    emoji: "🤖",
    color: "neon",
    description: "IA generativa, Amazon Bedrock, SageMaker, prompt engineering, ciclo de vida de proyectos de ML e IA responsable.",
    items: [
      { title: "AWS Artificial Intelligence Practitioner Learning Plan", file: "Certificaciones AWS/Ingeniero de Machine Learning/AWS Artificial Intelligence Practitioner Learning Plan (Español LATAM).pdf" },
      { title: "Amazon Bedrock Getting Started", file: "Certificaciones AWS/Ingeniero de Machine Learning/Amazon Bedrock Getting Started (Español LATAM).pdf" },
      { title: "Amazon SageMaker AI Getting Started", file: "Certificaciones AWS/Ingeniero de Machine Learning/Amazon SageMaker AI Getting Started (Español LATAM).pdf" },
      { title: "Building a Generative AI-Ready Organization", file: "Certificaciones AWS/Ingeniero de Machine Learning/Building a Generative AI-Ready Organization (Español LATAM).pdf" },
      { title: "Developing Generative Artificial Intelligence Solutions", file: "Certificaciones AWS/Ingeniero de Machine Learning/Developing Generative Artificial Intelligence Solutions (Español LATAM).pdf" },
      { title: "Developing Machine Learning Solutions", file: "Certificaciones AWS/Ingeniero de Machine Learning/Developing Machine Learning Solutions (Español LATAM).pdf" },
      { title: "Essentials of Prompt Engineering", file: "Certificaciones AWS/Ingeniero de Machine Learning/Essentials of Prompt Engineering (Español LATAM).pdf" },
      { title: "Exploring Artificial Intelligence Use Cases and Applications", file: "Certificaciones AWS/Ingeniero de Machine Learning/Exploring Artificial Intelligence Use Cases and Applications (Español LATAM).pdf" },
      { title: "Fundamentals of Machine Learning and Artificial Intelligence", file: "Certificaciones AWS/Ingeniero de Machine Learning/Fundamentals of Machine Learning and Artificial Intelligence (Español LATAM).pdf" },
      { title: "Introduction to Machine Learning Art of the Possible", file: "Certificaciones AWS/Ingeniero de Machine Learning/Introduction to Machine Learning Art of the Possible (Español LATAM).pdf" },
      { title: "Machine Learning Essentials for Business and Technical Decision Makers", file: "Certificaciones AWS/Ingeniero de Machine Learning/Machine Learning Essentials for Business and Technical Decision Makers (Español LATAM).pdf" },
      { title: "Machine Learning Terminology and Process", file: "Certificaciones AWS/Ingeniero de Machine Learning/Machine Learning Terminology and Process (Español LATAM).pdf" },
      { title: "Optimizing Foundation Models", file: "Certificaciones AWS/Ingeniero de Machine Learning/Optimizing Foundation Models (Español LATAM).pdf" },
      { title: "Planning a Machine Learning Project", file: "Certificaciones AWS/Ingeniero de Machine Learning/Planning a Machine Learning Project (Español LATAM).pdf" },
      { title: "Responsible Artificial Intelligence Practices", file: "Certificaciones AWS/Ingeniero de Machine Learning/Responsible Artificial Intelligence Practices (Español LATAM).pdf" },
      { title: "Security, Compliance, and Governance for AI Solutions", file: "Certificaciones AWS/Ingeniero de Machine Learning/Security, Compliance, and Governance for AI Solutions (Español LATAM).pdf" },
    ],
  },
  {
    category: "SysOps Operador de la nube",
    emoji: "📡",
    color: "cyber",
    description: "Observabilidad, CloudWatch, monitoreo de red, S3, AWS Organizations, Control Tower y seguridad operativa.",
    items: [
      { title: "AWS Network — Monitoring and Troubleshooting", file: "Certificaciones AWS/SysOps Operador de la nube/AWS Network – Monitoring and Troubleshooting (Español LATAM).pdf" },
      { title: "AWS Observability", file: "Certificaciones AWS/SysOps Operador de la nube/AWS Observability (Español LATAM).pdf" },
      { title: "AWS Organizations Getting Started", file: "Certificaciones AWS/SysOps Operador de la nube/AWS Organizations Getting Started (Español LATAM).pdf" },
      { title: "AWS Security Best Practices Monitoring and Alerting", file: "Certificaciones AWS/SysOps Operador de la nube/AWS Security Best Practices Monitoring and Alerting (Español LATAM).pdf" },
      { title: "Amazon CloudWatch Getting Started", file: "Certificaciones AWS/SysOps Operador de la nube/Amazon CloudWatch Getting Started (Español LATAM).pdf" },
      { title: "Amazon Simple Storage Service (Amazon S3) Performance Optimization", file: "Certificaciones AWS/SysOps Operador de la nube/Amazon Simple Storage Service (Amazon S3) Performance Optimization (Español LATAM).pdf" },
      { title: "Designing Landing Zone Architectures with AWS Control Tower", file: "Certificaciones AWS/SysOps Operador de la nube/Designing Landing Zone Architectures with AWS Control Tower (Español LATAM).pdf" },
      { title: "Scaling Serverless Architectures", file: "Certificaciones AWS/SysOps Operador de la nube/Scaling Serverless Architectures (Español LATAM).pdf" },
      { title: "Security and Observability for Serverless Applications", file: "Certificaciones AWS/SysOps Operador de la nube/Security and Observability for Serverless Applications (Español LATAM).pdf" },
    ],
  },
];

window.AWS_CERTS = AWS_CERTS;
window.AWS_CERT_BASE = AWS_CERT_BASE;

/* ── RENDER ── */
(function () {
  "use strict";

  const wrap = document.getElementById("aws-certs");
  if (!wrap || !window.AWS_CERTS) return;

  const total = AWS_CERTS.reduce((n, g) => n + g.items.length, 0);
  const totalEl = document.getElementById("aws-cert-count");
  if (totalEl) totalEl.textContent = total;

  wrap.innerHTML = AWS_CERTS.map((g, gi) => {
    const items = g.items
      .map(
        (it) => `
        <li>
          <a href="${U.assetUrl(AWS_CERT_BASE + it.file)}"
             target="_blank" rel="noopener noreferrer"
             class="cert-item">
            <span class="cert-dot"></span>
            <span class="cert-name">${it.title}</span>
            <span class="cert-ext">PDF</span>
          </a>
        </li>`
      )
      .join("");

    return `
      <div class="cert-group">
        <button class="cert-head" data-g="${gi}" aria-expanded="false">
          <span class="cert-emoji">${U.icon(g.emoji, "award")}</span>
          <span class="cert-head-txt">
            <span class="cert-cat text-${g.color}">${g.category}</span>
            <span class="cert-desc">${g.description}</span>
          </span>
          <span class="cert-count">${g.items.length}</span>
          <span class="cert-arrow"><i data-lucide="chevron-down" aria-hidden="true"></i></span>
        </button>
        <ul class="cert-list" data-list="${gi}">${items}</ul>
      </div>`;
  }).join("");

  U.refreshIcons();

  wrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".cert-head");
    if (!btn) return;
    const list = wrap.querySelector(`[data-list="${btn.dataset.g}"]`);
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    btn.classList.toggle("open", !open);
    if (list) list.classList.toggle("open", !open);
  });
})();
