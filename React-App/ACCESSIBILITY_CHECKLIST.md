# Accessibility Audit Checklist (WCAG 2.1 Level AA)

Complete this checklist to ensure the Digital Marketplace meets accessibility standards.

## Perceivable

### 1.1 – Text Alternatives
- [ ] All images have descriptive `alt` text
- [ ] Decorative images have empty `alt=""` attributes  
- [ ] Product images alt text includes product name and key features
- [ ] Icons have aria-labels or titles
- [ ] Buttons with only icons have aria-labels
- [ ] CSS-generated content doesn't convey information
- [ ] Video embeds have captions and transcripts

**Test:** Use Axe DevTools extension or WAVE

### 1.3 – Adaptable
- [ ] Information is not conveyed by color alone
- [ ] (Example: "Free" badge has both color and text)
- [ ] Page structure uses semantic HTML (no divs for layout)
- [ ] Heading hierarchy is logical (H1 → H2 → H3)
- [ ] Lists use `<ul>`, `<ol>`, `<li>` elements
- [ ] Form fields use `<label>` or aria-label
- [ ] Tables have `<thead>`, `<tbody>`, headers with `scope`
- [ ] Content can be reordered (responsive doesn't break meaning)

**Test:** Disable CSS in DevTools, verify content is still logical

### 1.4 – Distinguishable
- [ ] Text contrast is >= 4.5:1 for normal text
- [ ] Text contrast is >= 3:1 for large text (18pt+)
- [ ] Focus indicators are visible (not just hover)
- [ ] No content relies on color alone
- [ ] Audio/video controls have adjustable volume
- [ ] Resize text to 200% – no content is cut off
- [ ] No flickering/flashing (< 3 times per second)
- [ ] Dark mode works and has sufficient contrast

**Test:** 
```
- Use Axe DevTools color contrast checker
- Use Lighthouse in Chrome DevTools
- Test with zoom to 200%
```

---

## Operable

### 2.1 – Keyboard Accessible
- [ ] All functionality is keyboard accessible (no mouse-only features)
- [ ] Tab order is logical (left to right, top to bottom)
- [ ] Tab/Shift+Tab navigation works in modals
- [ ] No keyboard traps (user can tab out of sections)
- [ ] Skip link to main content is provided (or can be hidden)
- [ ] Focus is visible on all interactive elements
- [ ] Enter/Space work on buttons
- [ ] Arrow keys work in dropdowns/carousels (if applicable)
- [ ] Escape key closes modals

**Test:**
```
Tab key – Navigate through page
Shift+Tab – Navigate backwards
Enter – Activate buttons/links
Escape – Close modals
Focus visible – Check browser DevTools outline
```

### 2.2 – Enough Time
- [ ] No auto-play of audio/video (mute by default if needed)
- [ ] Session timers have clear warnings
- [ ] Content doesn't auto-scroll
- [ ] No time limits on reading content
- [ ] Forms don't auto-submit

**Test:** Load page, observe if any auto-play occurs

### 2.3 – Seizures
- [ ] No content flashes more than 3 times per second
- [ ] No patterns that could trigger photosensitive seizures

**Test:** Use PEAT tool by TRACE Center

### 2.4 – Navigable
- [ ] Page `<title>` is descriptive and unique
- [ ] Page purpose is clear (H1 present)
- [ ] Navigation is consistent across pages
- [ ] Links have descriptive text (not "click here")
- [ ] Current page is indicated in navigation
- [ ] Multiple ways to find pages (search, breadcrumbs, sitemap)
- [ ] Focus visible on all links

**Test:**
```
- Check page titles in browser tab
- Use keyboard to navigate
- Use screen reader to check link text
```

---

## Understandable

### 3.1 – Readable
- [ ] Page language is declared(`<html lang="en">`)
- [ ] Content is written in clear language
- [ ] Acronyms are defined first occurrence ("WCAG = Web Content Accessibility Guidelines")
- [ ] No unusual words without definitions
- [ ] Reading level is appropriate (avoid jargon)

**Test:**
```
- Use Hemingway Editor tool
- Check page source for <html lang="...">
```

### 3.2 – Predictable
- [ ] Navigation is consistent across all pages
- [ ] Buttons/links behave predictably (no unexpected page changes)
- [ ] Form validation errors are clear and recoverable
- [ ] Links open in same window (unless clearly labeled "opens in new tab")
- [ ] Auto-submit doesn't occur without user action
- [ ] Focus changes don't cause unexpected context switches

**Test:**
```
- Click through pages
- Check form validation messages
- Observe focus behavior
```

### 3.3 – Input Assistance
- [ ] Form labels are associated with inputs (`<label for="...">`)
- [ ] Error messages are visible and descriptive
- [ ] Errors identify which field caused the problem
- [ ] Suggestions for correction are provided
- [ ] Required fields are marked and announced
- [ ] Error messages use color + text (not color alone)
- [ ] Form submission can be undone or confirmed

**Test:**
```
- Test form submission with invalid data
- Check error message clarity
- Use screen reader to check label association
```

---

## Robust

### 4.1 – Compatible
- [ ] HTML is valid (no duplicate IDs, properly nested tags)
- [ ] ARIA roles & attributes are used correctly
- [ ] Role, name, state/value for all components are correct
- [ ] No empty links or buttons
- [ ] Attributes are not duplicated
- [ ] Form inputs have unique names/IDs

**Test:**
```bash
# Validate HTML
- Use W3C Validator: https://validator.w3.org/
- Check ARIA (no role on already semantic element)
```

---

## ARIA Attributes Checklist

### Common ARIA Attributes
- [ ] `aria-label` – Provides accessible name for elements without visible text
- [ ] `aria-labelledby` – Links element to heading or title
- [ ] `aria-describedby` – Links element to description or error text
- [ ] `aria-required` – Marks form fields as required
- [ ] `aria-invalid` – Marks form fields with errors (true/false)
- [ ] `aria-live` – Announces dynamic content changes (polite/assertive)
- [ ] `aria-hidden` – Hides element from screen readers (true/false)
- [ ] `aria-expanded` – Indicates if collapsible content is expanded
- [ ] `aria-current` – Marks current page in navigation (page/step/date/time/location/true)
- [ ] `role` – Assigns semantic role (button, dialog, alert, status, etc.)

### Examples Used in Marketplace

```jsx
// Rating stars
<div aria-label="4.5 out of 5 stars">★★★★☆</div>

// Modal
<div role="dialog" aria-modal="true" aria-labelledby="modal-title">
  <h2 id="modal-title">Confirm Purchase</h2>
</div>

// Required form field with error
<input 
  aria-required="true" 
  aria-invalid={hasError}
  aria-describedby={hasError ? "email-error" : undefined}
/>
<p id="email-error">Invalid email format</p>

// Shopping cart link with count
<a href="/cart" aria-label="Shopping cart with 3 items">
  🛒 <span aria-hidden="true">3</span>
</a>

// Skip to main content
<a href="#main-content" className="sr-only">Skip to main content</a>

// Navigation current page
<a href="/products" aria-current="page">Products</a>
```

---

## Semantic HTML Elements

Use these instead of generic `<div>`:

```html
<!-- Structure -->
<header>   <!-- Page header/nav -->
<nav>      <!-- Navigation links -->
<main>     <!-- Main content (one per page) -->
<section>  <!-- Thematic grouping -->
<article>  <!-- Standalone content -->
<aside>    <!-- Sidebar, related -->
<footer>   <!-- Footer -->

<!-- Forms -->
<form>     <!-- Form container -->
<fieldset>  <!-- Group related fields -->
<legend>    <!-- Fieldset title -->
<label>     <!-- Form label -->
<input>     /* With correct type: text, email, password, search, number, etc. */

<!-- Lists -->
<ul>        <!-- Unordered list -->
<ol>        <!-- Ordered list -->
<li>        <!-- List item -->
<dl>        <!-- Definition list -->
<dt>        <!-- Term -->
<dd>        <!-- Definition -->

<!-- Text -->
<h1> - <h6>  <!-- Headings (logical hierarchy) -->
<p>           <!-- Paragraph -->
<strong>      <!-- Strong importance (bold) -->
<em>          <!-- Emphasis (italic) -->
<blockquote>  <!-- Quoted text -->

<!-- Media -->
<img alt="">      <!-- Always include alt -->
<picture>         <!-- Responsive images -->
<video>           <!-- With captions, controls -->
<audio>           <!-- With controls -->
<figure>          <!-- Illustration/diagram -->
<figcaption>      <!-- Caption for figure -->
```

---

## Responsive & Mobile Accessibility

- [ ] Viewport meta tag present: `<meta name="viewport" content="width=device-width, initial-scale=1">`
- [ ] Text resizes to 200% without horizontal scrolling
- [ ] Touch targets are >= 44x44 pixels
- [ ] No reliance on device orientation (portrait/landscape)
- [ ] Mobile navigation is keyboard accessible
- [ ] Touch gestures are not the only way (have buttons too)
- [ ] Mobile zoom is not disabled

**Test:**
```
- Browser DevTools > Device Emulation
- Test with zoom at 200%
- Test with virtual keyboard on mobile
```

---

## Screen Reader Testing

### Devices to Test
- [ ] **NVDA** – Windows (free, open-source)
- [ ] **JAWS** – Windows (commercial)
- [ ] **VoiceOver** – macOS/iOS (built-in)
- [ ] **TalkBack** – Android (built-in)

### Key Points to Test
- [ ] Page title is announced first
- [ ] Heading hierarchy is correct
- [ ] Form labels are announced with inputs
- [ ] Buttons and links have descriptive text
- [ ] Images have meaningful alt text
- [ ] Errors are announced clearly
- [ ] Dynamic content updates are announced
- [ ] Focus order is logical

**Quick Test (NVDA on Windows):**
```
1. Download NVDA: https://www.nvaccess.org/
2. Start NVDA (Ctrl+Alt+N)
3. Tab through page
4. Listen for announcements
5. Check if page is navigable
```

---

## Tools & Resources

### Automated Testing
- **Axe DevTools** – Browser extension, checks for accessibility issues
- **WAVE** – WebAIM tool, visual feedback on accessibility
- **Lighthouse** – Chrome DevTools built-in audit
- **PEAT** – Photosensitive Epilepsy Analysis Tool

### Manual Testing
- **NVDA** – Screen reader for Windows
- **JAWS** – Premium screen reader
- **VoiceOver** – macOS/iOS screen reader
- **Keyboard Navigation** – Tab key, arrow keys, Enter, Escape

### References
- **WCAG 2.1 Guidelines** – https://www.w3.org/WAI/WCAG21/quickref/
- **ARIA Authoring Practices** – https://www.w3.org/WAI/ARIA/apg/
- **WebAIM Resources** – https://webaim.org/

---

## Accessibility Audit Results

| Category | Status | Notes |
|----------|--------|-------|
| Perceivable | ✅/❌ | |
| Operable | ✅/❌ | |
| Understandable | ✅/❌ | |
| Robust | ✅/❌ | |
| **Overall** | **✅/❌** | |

**Audited Date:** ___________  
**Auditor:** ___________  
**Action Items:** ___________

---

## Continuous Accessibility

- [ ] Add accessibility checks to CI/CD pipeline (automated tests)
- [ ] Include accessibility in code reviews
- [ ] Train team on WCAG guidelines
- [ ] Monitor with tools like axe-core
- [ ] Conduct yearly manual accessibility audits
- [ ] Gather feedback from users with disabilities
- [ ] Create accessibility policy/statement on website

---

**Reference:** This checklist is based on WCAG 2.1 Level AA standards.  
**More info:** https://www.w3.org/WAI/WCAG21/quickref/
