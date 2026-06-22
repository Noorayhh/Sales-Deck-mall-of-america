# Mall of America - Interactive Sales Deck

A high-end, immersive, browser-based sales deck designed for the Mall of America. This project serves as a compelling digital pitch for prospective retail tenants, corporate sponsors, and event partners.

## Features & Architecture

- **Video-First Storytelling**: Cinematic intro and media-rich sections to create immediate emotional buy-in.
- **Luxury Aesthetic**: Minimalist chrome, dark mode (`#0a0a0a`), and premium typography (Inter & Playfair Display).
- **Non-Linear Navigation**: A sleek, hidden sidebar menu allowing users to explore the deck at their own pace.
- **High Performance**: Built with Vanilla HTML/JS/CSS to guarantee a 90+ Lighthouse score without the overhead of heavy frameworks.
- **Expandable Modules**: Includes an `events.html` sub-module demonstrating how the architecture easily supports deep dives into specific venues or leasing paths.

## Tech Stack
- **HTML5 & CSS3** (Vanilla CSS for maximum control and performance).
- **JavaScript (Vanilla)**
- **GSAP (GreenSock)** for scroll-triggered animations and cinematic reveals.
- **Lucide Icons** for clean, modern iconography.

## Setup Instructions

Because this project is built with Vanilla web technologies to prioritize performance, there is no build step required.

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd moa-sales-deck
   ```
2. **Run locally:**
   Simply open `index.html` in any modern web browser.
   Alternatively, run a local server:
   ```bash
   python -m http.server 8000
   # Then visit http://localhost:8000 in your browser
   ```

## Design Decisions
- **Vanilla over React**: To ensure a blazingly fast initial load time and maximum performance (90+ Lighthouse), I opted for Vanilla JS over React.
- **GSAP ScrollTrigger**: Used for horizontal scrolling (Retail section) and parallax image reveals, matching the sophisticated feel of luxury brands like Apple and Tesla.
- **Expandability**: The codebase is segmented cleanly. The `events.html` demonstrates how new business units can be added without rewriting the core layout.

## AI Integration
- **Code Assistance**: AI (Antigravity/Gemini) was used to rapidly scaffold the semantic HTML structure, write the GSAP timeline logic, and enforce consistent CSS variables for the luxury design system.
- **Asset Sourcing**: Placeholder media was sourced via Unsplash to simulate the high-quality, AI-generated, or professional photography expected from a mega-mall. 
