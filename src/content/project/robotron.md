---
title: "Robotron : robot autonome de détection d'objet"
description: "Robot piloté par Raspberry Pi qui détecte un objet à la caméra et calcule la meilleure approche."
heroImage: "https://opengraph.githubassets.com/1/AirbnbEcoPlus/robotron"
link: "https://github.com/AirbnbEcoPlus/robotron"
stack: ["Python", "YOLOv8", "OpenCV", "Flask", "Raspberry Pi", "GPIO"]
period: "2023"
category: "personnel"
date: 2023-05-27
---

- Robot piloté par Raspberry Pi : détection d'un objet à la caméra et calcul de la meilleure approche pour se placer face à la cible.
- Modèle YOLOv8 entraîné pour reconnaître une trousse, avec inférence OpenCV et commande des moteurs via relais GPIO.
- Interface web Flask : flux caméra, contrôle du robot et configuration des zones de détection.
