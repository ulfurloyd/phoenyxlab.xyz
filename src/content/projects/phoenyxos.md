---
title: phoenyxos
description: declarative nixos configuration
github: https://github.com/ulfurloyd/phoenyxos
featured: true
order: 2
---

phoenyxos is my personal NixOS configuration built with flakes, flake-parts and a modular structure.

the repository serves as the source of truth for my system configurations, bringing operating system
settings, user environments, and application configurations together in a reproducible setup.

## goals

primary goals include:

- reproducible and declarative system configurations
- modular and reusable configuration
- consistent environments across multiple machines
- centralized management of system and user configuration
- reducing manual system configuration and maintenance

## tech

phoenyxos currently uses:

- nixos + nix flakes
- umbriel
- noctalia
- neovim
- doom-emacs

## features

notable features include:

- modular configuration through flake-parts
- declarative system and home-manager configurations
- host-specific configuration
- centralized package and application management
- GitOps-style system configuration updates through Comin

## what i've learned

- Nix and Nix expression language
- declarative system configuration
- managing multi-host configurations
- functional package management
- configuration modularity and reuse
- GitOps concepts and infrastructure automation

## current status

phoenyxos is actively maintained and evolves alongside my daily workflow.

the configuration is continuously refined as i explore the Nix ecosystem, improve
existing modules, and work towards making my environments more reproducible and
easier to maintain.
