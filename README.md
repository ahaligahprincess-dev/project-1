# Site Plan and Wireframe

## Wireframe Notes

### Home Page
- Header with logo and navigation
- Hero section with welcome message
- Featured work section with 2 cards
- Short about section
- Footer

### Projects / Work Page
- Header with navigation
- Page title and intro paragraph
- Grid of project cards
- Footer

### About / Contact Page
- Header with navigation
- About summary section
- Contact information and accessible contact form section
- Footer

## Color Palette
- Deep Navy: #0F172A
- Teal Accent: #2DD4BF (and Accessible Dark Teal: #0F766E)
- Warm Cream: #F8F3E8
- Charcoal: #334155

## Font Choices
- Headings: Playfair Display
- Body Text: Inter

## Accessibility Improvements
- Linked the shared stylesheet across all three pages and ensured sequential heading hierarchy (`h1` to `h2` to `h3`) with zero skipped heading levels.
- Replaced low-contrast bright teal (`#2DD4BF`) text links on light backgrounds with Deep Navy (`#0F172A`, 16.16:1) and Accessible Dark Teal (`#0F766E`, 5.05:1) to pass WCAG AA contrast standards.
- Removed redundant `aria-label` attributes on the LinkedIn and GitHub links in `about.html` so the visible link text matches the accessible name.
- Built an accessible contact form on the About/Contact page using semantic `<fieldset>`/`<legend>` groups, explicit `<label>` associations, and `aria-invalid` / `role="alert"` error messages.

## Visual Design & Gestalt Principles
- **Consistent Color Palette:** Defined CSS variables (`#0F172A`, `#2DD4BF`, `#0F766E`, `#F8F3E8`, `#334155`) and typography (`Playfair Display` and `Inter`) in a single shared stylesheet used across Home, Projects, and About/Contact.
- **Proximity:** I used proximity to group each project's title, description, and action link tightly inside its card (`8px` gap) while maintaining wider spacing (`24px` to `32px` gap) between separate project cards.
- **Figure-Ground:** I separated foreground project cards and the contact form using crisp white surfaces (`#FFFFFF`), subtle borders, and drop shadows against the Warm Cream (`#F8F3E8`) page background.
- **Similarity:** I styled all primary action buttons and navigation links with identical shapes, borders, and Deep Navy/Teal hover states to create predictable interactive patterns.