# Hedamo – Product Disclosure UI

This project is a frontend implementation of the **Hedamo Product Disclosure Interface**, developed as part of the **Full Stack + AI Intern assessment** for Altibbe Health.

The focus of this assignment is to demonstrate clear understanding of **disclosure-based systems** and the ability to build a **professional, institutional-quality user interface**.

---

## Overview

Hedamo is a structured disclosure system that allows producers to publish product-related information in a standardized format.  
This system emphasizes **transparency through disclosure**, not certification or verification.

All information shown in this interface is **producer-declared**.

---

## Features

### Product List View
- Displays product name, category, producer, status, and last updated date
- Search functionality for product disclosures
- Filters by status and category
- Sorting by last updated date
- Clean, card-based layout with subtle interaction states

### Product Detail View
- Disclosure summary (declared by, date, evidence count)
- Version history with multiple versions
- Clear disclaimer highlighting producer-declared nature of data
- Status indicators showing workflow stage only

### UI & UX
- Calm, institutional visual design
- Clear typographic hierarchy
- Neutral color palette suitable for healthcare/compliance systems
- Keyboard-accessible inputs
- Responsive layout for desktop viewports

---

## Disclosure Philosophy

This interface follows the principle of **disclosure over verification**.

- Hedamo does not verify, certify, or endorse products
- All data is provided by producers
- Status labels indicate workflow stage, not quality or approval
- Disclaimer text is included to clearly communicate system boundaries

---

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Static mock data for demonstration

---

## Project Structure

hedamo-ui/
├─ app/
│ ├─ page.tsx
│ ├─ product/[id]/page.tsx
│ ├─ layout.tsx
│
├─ components/
│ ├─ Header.tsx
│ ├─ ProductCard.tsx
│ ├─ StatusBadge.tsx
│ ├─ Filters.tsx
│ ├─ SearchBar.tsx
│ ├─ SkeletonCard.tsx
│
├─ data/
│ └─ products.ts
│
├─ styles/
│ └─ globals.css
│
├─ README.md


---

## Running the Project

### Prerequisites
- Node.js v18 or later
- npm

### Installation & Run

```bash
npm install
npm run dev
```