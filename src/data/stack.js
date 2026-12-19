import {
  siAngular, siApacheparquet, siC, siClickhouse, siCplusplus, siGit, siGo, siGooglecloud, siGrafana, siJenkins, siNvidia, siOpenjdk, siPostgresql, siPrometheus, siPython, siReact, siRedux, siSnowflake, siSpringboot, siTemporal, siTypescript,
} from "simple-icons";

// level: "core" = use it daily / know it deeply · "solid" = shipped real work with it
// where: one honest line on where you used it.
export const groups = ["Languages", "Backend", "Data & infra", "Frontend", "Systems & GPU"];

export const stack = [
  { name: "Java", icon: siOpenjdk, group: "Languages", level: "core", where: "3 years of production services at Mastercard" },
  { name: "Python", icon: siPython, group: "Languages", level: "core", where: "Connectors, ETL and agents at Outmarket AI" },
  { name: "C++", icon: siCplusplus, group: "Languages", level: "core", where: "Competitive programming, CUDA work" },
  { name: "SQL", icon: siPostgresql, group: "Languages", level: "core", where: "Six-stage ETL, analytics models" },
  { name: "TypeScript", icon: siTypescript, group: "Languages", level: "solid", where: "Angular and React frontends" },
  { name: "Go", icon: siGo, group: "Languages", level: "solid", where: "Raft key-value store" },
  { name: "C", icon: siC, group: "Languages", level: "solid", where: "Veritas object store" },

  { name: "Spring Boot", icon: siSpringboot, group: "Backend", level: "core", where: "15+ REST APIs for a fraud & risk platform" },
  { name: "Temporal", icon: siTemporal, group: "Backend", level: "solid", where: "Daily production pipelines, zero manual steps" },

  { name: "ClickHouse", icon: siClickhouse, group: "Data & infra", level: "core", where: "Revenue system of record at Outmarket AI" },
  { name: "Google Cloud", icon: siGooglecloud, group: "Data & infra", level: "solid", where: "GCS ingestion, Drive API, service accounts" },
  { name: "Parquet", icon: siApacheparquet, group: "Data & infra", level: "solid", where: "Snapshot ingestion from billing exports" },
  { name: "Jenkins", icon: siJenkins, group: "Data & infra", level: "solid", where: "CI/CD at Mastercard" },
  { name: "Prometheus", icon: siPrometheus, group: "Data & infra", level: "solid", where: "Service metrics at Mastercard" },
  { name: "Grafana", icon: siGrafana, group: "Data & infra", level: "solid", where: "Operational dashboards" },
  { name: "Snowflake", icon: siSnowflake, group: "Data & infra", level: "solid", where: "Vertica-to-Snowflake regression testing" },

  { name: "React", icon: siReact, group: "Frontend", level: "core", where: "Mastercard UI, taught it as a CS571 TA" },
  { name: "React Native", icon: siReact, group: "Frontend", level: "solid", where: "Taught it in CS571" },
  { name: "Redux", icon: siRedux, group: "Frontend", level: "solid", where: "State for large React apps" },
  { name: "Angular", icon: siAngular, group: "Frontend", level: "solid", where: "Mastercard frontends, migration POC" },

  { name: "CUDA", icon: siNvidia, group: "Systems & GPU", level: "solid", where: "GPU hash joins for Sirius, with NVIDIA" },
  { name: "Git", icon: siGit, group: "Systems & GPU", level: "core", where: "Every day" },
];
