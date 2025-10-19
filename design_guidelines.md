# Design Guidelines: Enskild Firma IT Consulting Website

## Design Approach
**Selected Approach:** Reference-Based with B2B Professional Focus

Drawing inspiration from professional B2B platforms like Stripe, Linear, and modern consulting firms. The design prioritizes credibility, clarity, and conversion while maintaining a contemporary Swedish business aesthetic.

**Key Principles:**
- Trust and professionalism through clean, confident design
- Clear value communication without clutter
- Modern but not trendy (stability-valued)
- Scandinavian minimalism with purposeful elements

## Color Palette

### Light Mode
- **Primary:** 220 60% 20% (Deep professional blue)
- **Secondary:** 220 15% 40% (Muted blue-grey)
- **Accent:** 160 50% 45% (Nordic green for CTAs)
- **Background:** 0 0% 98% (Soft white)
- **Surface:** 0 0% 100% (Pure white)
- **Text Primary:** 220 20% 15%
- **Text Secondary:** 220 10% 45%

### Dark Mode
- **Primary:** 220 70% 65% (Lighter professional blue)
- **Secondary:** 220 15% 60%
- **Accent:** 160 55% 55%
- **Background:** 220 15% 10%
- **Surface:** 220 12% 14%
- **Text Primary:** 0 0% 95%
- **Text Secondary:** 220 5% 70%

## Typography

**Font Stack:**
- Primary: 'Inter' (Google Fonts) - body text, UI elements
- Headings: 'Inter' with tighter letter-spacing and increased weight

**Scale:**
- Hero Headline: text-5xl/text-6xl, font-bold
- Section Headers: text-3xl/text-4xl, font-semibold
- Subheadings: text-xl/text-2xl, font-medium
- Body: text-base/text-lg, font-normal
- Small: text-sm, font-normal

## Layout System

**Spacing Primitives:** Consistently use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for spacing
- Component padding: p-6 to p-8
- Section vertical spacing: py-16 to py-24 (desktop), py-12 (mobile)
- Card spacing: p-6 to p-8
- Grid gaps: gap-6 to gap-8

**Container Strategy:**
- Max-width: max-w-7xl for content
- Horizontal padding: px-6 (mobile), px-8 (desktop)
- Sections: w-full with centered max-w-7xl container

## Component Library

### Hero Section
- Full-width with professional IT/monitoring imagery (server rooms, dashboards, or abstract tech)
- Overlay with semi-transparent gradient (from primary color at 70% opacity to transparent)
- Centered content with tagline, headline, and prominent CTA
- Height: min-h-[600px] to min-h-[700px]
- Text on image: use white with subtle shadow for readability

### Navigation
- Sticky header with blur backdrop
- Logo left, navigation center/right
- "Book Consultation" CTA button in accent color
- Clean, minimal navigation items

### Services Grid
- 2x2 grid on desktop (grid-cols-1 md:grid-cols-2)
- Each card: icon (from Heroicons), title, description
- Cards with subtle border and hover elevation
- Consistent padding p-8

### About/Beliefs Section
- Two-column layout: text left, supporting image right
- Image: Professional office/consulting setting
- Quote styling with larger text and subtle background

### Why Choose Us
- Single column with bullet points styled as feature cards
- Icon + text in horizontal layout
- Alternating subtle background shades for visual interest

### Contact/Booking CTA
- Full-width section with accent background
- Centered content with clear value proposition
- Single prominent button
- Minimal form or direct link to contact page

### Footer
- Three-column grid: Company info, Quick links, Legal (F-skatt mention)
- Subdued colors with clear hierarchy
- Copyright and compliance information

## Images

**Required Images:**

1. **Hero Image:** High-quality professional image showing IT monitoring dashboards, server infrastructure, or modern office with technology. Should convey expertise and reliability. Aspect ratio: 16:9, full-width.

2. **About Section Image:** Team collaboration or professional consulting setting. Aspect ratio: 4:3 or 1:1.

3. **Services Icons:** Use Heroicons (outline style) for each service - server, arrows-right-left, cog-6-tooth, chart-bar-square, puzzle-piece.

## Animations
Minimal and purposeful only:
- Subtle fade-in on scroll for sections (opacity transition)
- Hover state elevation on cards (shadow transition)
- Button hover states (built-in)
- No complex scroll-driven animations

## Accessibility
- Maintain WCAG AA contrast ratios
- Focus indicators on all interactive elements
- Semantic HTML structure
- Alt text for all images
- Consistent dark mode across all form inputs

## Quality Standards
- Every section is fully designed and purposeful
- 5-6 main sections for complete landing experience
- Multi-column layouts where appropriate (services, features)
- Consistent vertical rhythm throughout
- Professional imagery that reinforces expertise
- No floating elements or forced viewport heights except hero