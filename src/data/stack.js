import {
  siAmazonwebservices, siC, siAngular, siClickhouse, siCplusplus, siDocker, siFastapi, siGit, siGnubash, siGooglebigquery, siGooglecloud, siJavascript, siJenkins, siJunit5, siLangchain, siNvidia, siOpenjdk, siPostgresql, siPython, siPytorch, siReact, siRedux, siSplunk, siSpringboot, siTypescript,
} from "simple-icons";

// level: "core" = use it daily / know it deeply · "solid" = shipped real work with it
// where: one honest line on where you used it. icon: null draws a monogram.
export const groups = ["Languages", "AI & ML", "Backend", "Data", "Cloud & DevOps", "Frontend"];

export const stack = [
  { name: "Python", icon: siPython, group: "Languages", level: "core", where: "Revenue engine, data connectors and LLM agents" },
  { name: "Java", icon: siOpenjdk, group: "Languages", level: "core", where: "3 years of production services at Mastercard" },
  { name: "C++", icon: siCplusplus, group: "Languages", level: "core", where: "CUDA joins for Sirius, competitive programming" },
  { name: "SQL", icon: null, group: "Languages", level: "core", where: "Analytics pipelines on PostgreSQL and ClickHouse" },
  { name: "TypeScript", icon: siTypescript, group: "Languages", level: "core", where: "Led the 0→1 Angular UI for Mastercard's CRMS" },
  { name: "C", icon: siC, group: "Languages", level: "solid", where: "Object storage system at Veritas" },
  { name: "CUDA", icon: siNvidia, group: "Languages", level: "solid", where: "Three-phase GPU hash joins, with NVIDIA" },
  { name: "JavaScript", icon: siJavascript, group: "Languages", level: "solid", where: "React apps and tooling" },
  { name: "Bash", icon: siGnubash, group: "Languages", level: "solid", where: "Automation and Linux tooling" },

  { name: "LangGraph", icon: siLangchain, group: "AI & ML", level: "core", where: "Orchestrates my multi-agent and self-correcting LLM systems" },
  { name: "LangChain", icon: siLangchain, group: "AI & ML", level: "solid", where: "Retrieval-augmented generation" },
  { name: "vLLM", icon: null, group: "AI & ML", level: "solid", where: "Fast inference for the agentic LLM system" },
  { name: "ChromaDB", icon: null, group: "AI & ML", level: "solid", where: "Vector retrieval in the research assistant" },
  { name: "PyTorch", icon: siPytorch, group: "AI & ML", level: "solid", where: "Foundation models and computer vision coursework" },

  { name: "Spring Boot", icon: siSpringboot, group: "Backend", level: "core", where: "REST APIs for compliance reporting, 200+ banks" },
  { name: "FastAPI", icon: siFastapi, group: "Backend", level: "solid", where: "Python services and APIs" },
  { name: "JUnit", icon: siJunit5, group: "Backend", level: "solid", where: "Took Java test coverage from 70% to 95%" },

  { name: "PostgreSQL", icon: siPostgresql, group: "Data", level: "core", where: "Backbone of the revenue opportunity engine" },
  { name: "ClickHouse", icon: siClickhouse, group: "Data", level: "core", where: "Unified analytics pipelines at Outmarket AI" },
  { name: "BigQuery", icon: siGooglebigquery, group: "Data", level: "solid", where: "Config-driven data connectors" },

  { name: "Git", icon: siGit, group: "Cloud & DevOps", level: "core", where: "Every day" },
  { name: "Jenkins", icon: siJenkins, group: "Cloud & DevOps", level: "solid", where: "CI/CD pipelines, 25% faster deploys" },
  { name: "Google Cloud", icon: siGooglecloud, group: "Cloud & DevOps", level: "solid", where: "Invoice reconciliation, GCS connectors" },
  { name: "AWS", icon: siAmazonwebservices, group: "Cloud & DevOps", level: "solid", where: "S3 data connectors" },
  { name: "Splunk", icon: siSplunk, group: "Cloud & DevOps", level: "solid", where: "Dashboards and alerts for API and job health" },
  { name: "Docker", icon: siDocker, group: "Cloud & DevOps", level: "solid", where: "Packaging and running services" },

  { name: "Angular", icon: siAngular, group: "Frontend", level: "core", where: "Modular CRMS UI built from scratch" },
  { name: "React", icon: siReact, group: "Frontend", level: "core", where: "Mastercard POC, taught it as a CS571 TA" },
  { name: "React Native", icon: siReact, group: "Frontend", level: "solid", where: "Taught it in CS571" },
  { name: "Redux", icon: siRedux, group: "Frontend", level: "solid", where: "State for large React apps" },
];
