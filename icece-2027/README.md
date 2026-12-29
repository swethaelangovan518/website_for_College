# ICECE 2027 — International Conference Website

**International Conference on Emerging Innovations in Electronics and Communication Engineering (ICECE 2027)**  
Hosted by the **Department of Electronics and Communication Engineering**,  
**Pallavan College of Engineering**, Thimmasamudram, Kanchipuram, Tamil Nadu – 631502, India.

## Visual & Design System
Modeled after the visual language, color system, and presentation rhythm of the ADHI ECE Conference 2024 reference (`https://www.adhi.edu.in/ece-conference-2024/`), elevated with modern motion design and responsive architecture:
- **Primary Deep Midnight Navy:** `#090446` / `#071E3D` / `#210352`
- **Signature Accent Palette:** Saffron Amber `#FFA600`, Coral-Orange `#FD6B31`, Gold `#FFD000`
- **Showcase Sections:** Crisp White `#FFFFFF`, Ice-Cyan `#E6F8F9` (Chief Guest & Keynote Speakers), Fixed Abstract Parallax Texture (Registration & Enrollment)
- **Typography:** Space Grotesk (Display Headings), Inter (Body), DM Sans (Labels & Navigation)

## Tech Stack
- React 18 + Vite 6 + TypeScript
- Tailwind CSS
- Framer Motion (scroll reveals, page loader, letter-by-letter hero, progress bar, reduced-motion support)
- GSAP + ScrollTrigger (hero ambient choreography, staggered conference themes grid)
- Lucide React icons
- React Router v6 (with branded 404 fallback)

## Updating Conference Details
All institutional details, dates, speakers, Chief Guest, organizing committee, registration categories, fees, and external links are centralized in **`src/data/conferenceData.ts`**.
- **Verified details pre-filled:** Pallavan College of Engineering (Est. 1997, Pallavan Educational Trust, Anna University affiliation, AICTE approval, verified address, phone `044-27277967`, email `pce_kanchi@rediffmail.com`, 6 ECE laboratories, and Google Maps location).
- **Editable placeholders:** Chief Guest, Keynote Speakers, Organizing Committee names, Important Dates, Registration Fees, Registration Form URL, and Paper Submission URL.

## Run Locally
```bash
npm install
npm run dev      # Starts on http://127.0.0.1:5174
npm run build    # Type-checks and builds production bundle in dist/
```
