---
title: "Cluster Kubernetes avec stockage distribué Ceph"
description: "Cluster Kubernetes construit de zéro, avec Cilium pour le réseau et Rook-Ceph pour le stockage."
stack: ["Kubernetes", "kubeadm", "Cilium", "Rook-Ceph", "MetalLB", "Contour", "Linux", "eBPF"]
period: "2026"
category: "personnel"
date: 2026-09-01
featured: true
---

- Cluster Kubernetes from scratch avec kubeadm et Cilium (eBPF) pour le réseau et la politique de sécurité.
- Stockage distribué Rook-Ceph au sein du cluster, pour fournir des volumes persistants aux workloads.
- Exposition des services via MetalLB (LoadBalancer bare-metal) et Contour comme Ingress controller.
