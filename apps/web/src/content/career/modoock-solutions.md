---
title: Senior Software Engineer
company: Modoock Solutions
companyWebsite: https://www.modoock.com/
companyUrl: https://www.linkedin.com/company/102614308/
logo: /logos/modoock.png
logoMono: true
type: Full-time
description: "Replaced a brittle custom sync engine with Kafka on an EMR and hospital management platform, and built Go and Node.js backend services on PostgreSQL."
startDate: "2023-06"
endDate: "2025-04"
updatedAt: "2026-12-16"
location: "Marrakesh, Morocco"
locationType: Hybrid
technologies:
  - Node.js
  - Go
  - Docker
  - PostgreSQL
  - Kafka
  - REST APIs
intro: "Modoock builds an electronic medical record (EMR) and hospital management platform. I worked on its backend in Go and Node.js for nearly two years, mostly untangling how core services stayed in sync."
work:
  - name: Replacing a brittle sync engine with Kafka
    summary: "The platform originally relied on a legacy custom syncing engine that broke constantly. Because it was tightly coupled across the database, frontend, and multiple microservices, it was hard to even tell where a failure started, and shipping changes was slow. I helped move patient data, billing, and appointments off the old sync service onto Kafka so each service and listener could run independently. Changes got faster to ship, and when something broke we could actually see where."
    tech:
      - Kafka
      - Go
      - Node.js
  - name: Dockerized microservices and production debugging
    summary: "Built and maintained the Dockerized Go and Node.js services on PostgreSQL and exposed them through REST APIs. Whenever something broke in production, I debugged it across the stack with the frontend and DevOps teams."
    tech:
      - Node.js
      - Go
      - Docker
      - PostgreSQL
      - REST APIs
published: true
---
