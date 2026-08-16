# Toggle Emerald — Feature Flag Rollout & Progressive Delivery Console

<div align="center">

![Application ID](https://img.shields.io/badge/App%20ID-45-green?style=for-the-badge)
![Tauri v2](https://img.shields.io/badge/Tauri-v2.0-orange?style=for-the-badge&logo=tauri)
![Rust Backend](https://img.shields.io/badge/Rust-2021%20Edition-red?style=for-the-badge&logo=rust)
![React 19](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)
![SQLite WAL](https://img.shields.io/badge/SQLite-Embedded%20WAL-003B57?style=for-the-badge&logo=sqlite)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**Local & remote feature flag management console supporting percentage-based rollouts, user targeting rules, and instant global kill-switches with zero third-party latency.**

[Live Documentation](https://hsini.dev) • [Architecture Specification](./SPEC.md) • [Report Issue](https://github.com/hsinidev/45-feature-flag-rollout-manager/issues)

</div>

---

## ⚡ Overview

**Toggle Emerald — Feature Flag Rollout & Progressive Delivery Console (`45-feature-flag-rollout-manager`)** is an enterprise-grade desktop automation application designed for **Software Delivery, Feature Management, Canary Releases & Kill-Switches**. Built with **Tauri v2**, an embedded **Rust backend**, **SQLite Write-Ahead Logging (`WAL`) local storage**, and a **React 19 + Tailwind CSS** frontend, this workstation operates completely offline with zero external server dependencies, providing sub-millisecond local latency, data privacy, and built-in multi-model AI orchestration (Google Gemini, OpenAI ChatGPT, and local Ollama).

---

## 🎨 Visual Identity & Design System

- **Theme**: Toggle Emerald (Feature Toggle Switch & Percentage Rollout Meter)
- **Base Canvas (`bg-base`)**: `#040906` — Deep dark desktop background.
- **Surface Elevation (`surface`)**: `#08140e` — High-contrast container cards.
- **Primary Accent (`accent`)**: `#059669` — Focus indicators, active status badges, and telemetry sparklines.
- **Typography**: `Plus Jakarta Sans` & `Inter` for crisp UI controls, paired with `JetBrains Mono` for telemetry values, currency, and IDs.

---

## 🌟 Key Capabilities & Feature Highlights

- ⚡ Instant Global Kill-Switch: Deactivates buggy features across all client apps in sub-5ms.
- 📈 Percentage-Based Canary Rollouts: Safely ramps up feature exposure from 1% to 10% to 100% with live error monitoring.
- 🎯 User Segmentation & Targeting: Restricts beta features by user ID, email domain, company tier, or app version.
- 📜 Audit History & State Snapshots: Records who enabled each flag, the business justification, and rollback points.
- 📦 Standalone Offline Studio: Works with local SQLite storage and lightweight client SDKs.

---

## 🏗️ Architecture & Data Flow

```mermaid
graph TD
    A["User Interaction / External Webhooks"] --> B["Tauri v2 Native Rust Core"]
    B --> C["Embedded SQLite WAL Database"]
    C --> D["Fast Query Engine & State Cache"]
    D --> E["Tauri IPC Command Channel"]
    E --> F["React 19 High-Density Operations Canvas"]
    F --> G["Universal Multi-Model AI Engine (Gemini / OpenAI / Ollama)"]
    G --> H["Automated Local Action Execution & Export"]
```

---

## 🗄️ Embedded Database Schema (`rusqlite`)

The application persists all state in a local SQLite database utilizing Write-Ahead Logging (`WAL`) mode for concurrent reads and sub-millisecond transactions:

| Table Name | Description |
| :--- | :--- |
| `feature_flags` | Flag keys, feature descriptions, enabled statuses, rollout percentages, and target environments |
| `targeting_rules` | Rule IDs, flag keys, attribute conditions (e.g. tier = 'enterprise'), and values |
| `flag_evaluations_telemetry` | Evaluation counts, cache hit rates, latency metrics, and error rates |
| `flag_audit_logs` | Author names, previous states, new states, change reasons, and timestamps |

---

## 🔌 Tauri v2 Native IPC Command Interface

| Command | Purpose |
| :--- | :--- |
| `fetch_flags_overview` | Loads feature flag catalog, canary rollout meters, and audit logs |
| `toggle_feature_flag` | Updates flag state, percentage rollout, and emits instant event bus trigger |
| `save_targeting_rules` | Configures complex audience evaluation rules for specific feature keys |

---

## 📦 Dual-Distribution Directory Structure

```text
apps/45-feature-flag-rollout-manager/dist/
├── desktop/
│   └── 45-feature-flag-rollout-manager.exe      # Standalone Portable Windows Binary (Embedded SQLite + UI Assets)
└── web/
    ├── index.html          # Minified SPA Web Production Entrypoint
    └── assets/             # Optimized CSS & JavaScript Chunks
```

---

## 🚀 Getting Started & Local Development

### Prerequisites
1. **Node.js & pnpm**: Node.js `v20+` and pnpm `v9+` (`npm install -g pnpm`)
2. **Rust Toolchain**: `rustup default stable-x86_64-pc-windows-msvc`
3. **C++ Build Tools**: Visual Studio 2022 C++ Build Tools (MSVC v143)
4. **WebView2 Runtime**: Installed natively on Windows 10/11

### 1. Launch in Development Mode
```bash
# From the repository root
pnpm --filter @apps/45-feature-flag-rollout-manager dev

# Or launch with Tauri native desktop window
pnpm --filter @apps/45-feature-flag-rollout-manager tauri dev
```

### 2. Build Web Distribution (VPS / Cloud Hosting)
```bash
pnpm --filter @apps/45-feature-flag-rollout-manager build
# Output will be located in apps/45-feature-flag-rollout-manager/dist/web/
```

### 3. Build Standalone Portable Desktop Executable
```bash
pnpm --filter @apps/45-feature-flag-rollout-manager exec tauri build --no-bundle
# Output standalone executable will be located in apps/45-feature-flag-rollout-manager/dist/desktop/45-feature-flag-rollout-manager.exe
```

---

## 🧠 Universal Multi-Model AI Engine

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

1. **Google Gemini**: High-speed cloud reasoning via `gemini-1.5-flash` or `gemini-1.5-pro`.
2. **OpenAI ChatGPT**: Flagship cloud reasoning via `gpt-4o-mini` or `gpt-4o`.
3. **Local Ollama (100% Offline & Private)**: Local LLM inference via `http://localhost:11434` (`llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`) for zero-token cost and complete privacy.

---

## 🛡️ License & Author

- **Author**: HSINI MOHAMED (<contact@hsini.dev>)
- **Repository**: [https://github.com/hsinidev/45-feature-flag-rollout-manager](https://github.com/hsinidev/45-feature-flag-rollout-manager)
- **License**: MIT License — Free for commercial and private use.
