---
title: "Applicatif de gestion de bureaux flexibles"
description: "Application de gestion de bureaux flexibles, avec une architecture multi-modules et multi-tenant."
stack: ["Java 21", "Spring Boot 3.4", "Spring Security", "JPA", "JTE", "Tailwind", "Keycloak", "Docker", "Jenkins", "Gradle"]
period: "2026 – aujourd'hui"
category: "personnel"
date: 2026-06-01
---

- Architecture modulaire avec un module `plugin-api` définissant les contrats d'intégration et des plugins JAR activables de façon indépendante pour chaque tenant.
- Isolation des tenants et gestion fine des droits avec Spring Security et Keycloak, selon les organisations et les utilisateurs connectés.
- Industrialisation complète avec des builds Gradle reproductibles, des environnements Docker et une chaîne CI Jenkins intégrant les tests JUnit.
