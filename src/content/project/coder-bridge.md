---
title: "Coder Bridge"
description: "Application desktop Tauri qui expose un téléphone Android branché en USB à un workspace Coder distant, via un tunnel SSH inverse."
heroImage: "https://opengraph.githubassets.com/1/AirbnbEcoPlus/coder-bridge"
link: "https://github.com/AirbnbEcoPlus/coder-bridge"
stack: ["Tauri v2", "Rust", "React", "adb", "SSH", "GitHub Actions"]
period: "2026"
category: "personnel"
date: 2026-12-10
featured: true
---

- Application desktop Tauri v2 + Rust reliant un téléphone Android en USB local à un workspace Coder distant, sans `adb connect` ni `adb tcpip`.
- Tunnel SSH inverse : le client adb du workspace voit le téléphone comme un appareil USB normal (`adb devices`, `scrcpy`, `logcat`, Gradle, Android Studio).
- CI GitHub Actions verte et releases automatiques en `.deb`, `.rpm` et AppImage.
