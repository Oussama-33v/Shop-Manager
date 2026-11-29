Markdown# Shop Manager 🛒 (Parts 1 & 2)

> **Connecting a web application to external services and data** — A complete e-commerce catalog and shop management web application built across two progressive iterations (**Shop Manager 1/2** and **Shop Manager 2/2**).

---

## 📋 Overview

**Shop Manager** is a web application designed to manage a product catalog, search and filter items dynamically, handle stock/pricing states, and connect a frontend interface to external services and structured data sources.

The project is split into two phases:
- **Shop Manager 1/2 : Establishes the core catalog layout, product rendering, search/filtering workflows, and initial data/service integration.
- **Shop Manager 2/2 : Expands on Part 1 with deeper external service/data connectivity, refined state management, richer interactive flows, and edge-case handling.

---

## ✨ Features Across Part 1 & Part 2

### Part 1 — Core Foundation & Initial Data Connection
- **Product Catalog Display**: Renders product cards with titles, descriptions, pricing, categories, and availability indicators.
- **Search & Filtering**: Allows users to search products by keyword and filter by category, stock status, or price constraints.
- **External Data / Service Integration**: Fetches and structures product data cleanly so UI components stay decoupled from raw data shapes.
- **Responsive Layout**: Adapts cleanly across desktop and smaller viewports.

### Part 2 — Extended Service Integration & Interactive Workflows
- **Enhanced External Service / API Sync**: Expands integration with external services/endpoints, including loading states, error handling, and resilient data updates.
- **Expanded Cart & Shop Management Actions**: Supports richer interactions such as adding/updating/removing items, tracking quantities/totals, and synchronizing UI state with underlying data.
- **State Persistence & UX Polish**: Improves user feedback, empty/no-results states, filter resets, and predictable state transitions.

---

## 🗂️ Project Structure

```text
shop-manager/
├── index.html              # Main application entry point
├── src/
│   ├── main.js             # Application initialization and event wiring
│   ├── api/                # External service / data fetching & adapters
│   ├── state/              # Application & cart/filter state management
│   ├── components/         # UI rendering modules (catalog, filters, cart/details)
│   └── styles/             # Stylesheets / utility styles
├── README.md               # Project documentation
└── .env.example            # Environment variables template (if API keys/endpoints are used)

Adjust directory and file names above to match your exact repository layout.
```text

🛠️ Tech StackFrontend: HTML5, CSS3 / Tailwind CSS, JavaScript (ES6+ Modules)Data & External Services: REST APIs / JSON data sources / fetch APITooling & Workflow: Git, GitHub, VS Code

🚀 Getting StartedPrerequisitesA modern web browser (Chrome, Firefox, Edge)Node.js (optional, if running a local dev server or bundler)GitInstallation & RunClone the repositoryBashgit clone <https://github.com/Oussama-33v/Shop-Manager.git>
cd shop-manager
Configure environment variables (if applicable)Bashcp .env.example .env
Add any required API base URLs or keys in .env (never commit real secrets to Git).Start a local serverUsing VS Code Live Server: Open index.html and click Go Live.Using Node / npx:Bashnpx serve .
Using Python:Bashpython3 -m http.server 5500
Open in browser
Navigate to http://localhost:5500 (or the port shown in your terminal/server)

.🔄 Evolution: Part 1 vs. Part 2AspectShop Manager 1/2Shop Manager 2/2FocusInitial catalog UI, filtering, and baseline external data hookupDeeper service integration, state robustness, and full interactive flowsData HandlingFetches and displays catalog items with basic filteringHandles async states, errors, updates, and multi-criteria filtering more thoroughlyUser ActionsBrowse, search, filter, and basic item interactionsComplete shop/cart workflows with synchronized totals and state updates

🧪 Testing & Verification Checklist[ ] Catalog items render properly with name, price, category, and stock status.[ ] Keyword search and category/price/stock filters return expected results and reset cleanly.[ ] Empty states display clearly when no products match active filters.[ ] External service / API responses render accurately, and network/API errors fail gracefully.[ ] Cart or shop actions update quantities, totals, and UI state without inconsistencies.[ ] Layout remains usable and legible across desktop and mobile screen sizes.

📌 Notes & Future ImprovementsAdd automated unit/integration tests for filtering logic and state updates.Support caching or offline fallback when external services are slow or unavailable.Expand accessibility (ARIA labels, keyboard navigation on filters, modals, and buttons).

👤 Author Oussama Akhrraz — Full Stack Web Developer trainee at YouCode.