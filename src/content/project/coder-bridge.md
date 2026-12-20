---
title: "Coder Bridge"
description: "Application desktop Tauri qui expose un téléphone Android branché en USB à un workspace Coder distant, via un tunnel SSH inverse."
heroImage: "https://opengraph.githubassets.com/1/AirbnbEcoPlus/coder-bridge"
link: "https://github.com/AirbnbEcoPlus/coder-bridge"
stack: ["Tauri v2", "Rust", "React", "adb", "SSH", "GitHub Actions"]
period: "2026"
category: "personnel"
date: 2026-12-10
---

Coder-Bridge est une application permettant de connecter un téléphone Android branché en USB à l’environnement distant Coder. Concrètement, elle ouvre un tunnel SSH inversé et transmet le serveur ADB du client directement dans cet environnement distant.