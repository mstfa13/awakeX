# AWAKE DESIGN SYSTEM - WEBSITE TEMPLATE PROMPT

Use this prompt template to instruct an AI agent to build websites following the exact design patterns, structure, typography, colors, and component styles of the Awake template.

---

## MASTER PROMPT FOR AI AGENT

```
You are a senior frontend developer tasked with building a modern, professional agency/portfolio website following the AWAKE design system exactly. The website must match the following specifications precisely.

===========================================
DESIGN SYSTEM SPECIFICATIONS
===========================================

### 1. TYPOGRAPHY

**Primary Font:** Inter (Google Fonts)
- Weights: 400 (Regular), 500 (Medium), 600 (Semi-Bold), 700 (Bold)
- Import: `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap`

**Secondary Font (for italics/emphasis):** Georgia, 'Times New Roman', serif
- Used for: Italicized accent words in headings

**Font Sizes:**
- Hero Title: 64px (desktop), 48px (tablet), 36px (mobile)
- Section Titles: 56px (desktop), 42px (tablet), 32px (mobile)
- Section Subtitles: 42px (desktop), 28px (mobile)
- Body Text: 16px
- Small Text: 14px
- Label Text: 12-13px
- Micro Text: 10-11px

**Line Heights:**
- Headings: 1.15-1.3
- Body: 1.6-1.7

---

### 2. COLOR PALETTE

**Primary Colors:**
- Black/Dark: #1a1a1a (primary text, buttons, backgrounds)
- White: #fff (backgrounds)
- Gray Text: #888 (secondary text, descriptions)
- Light Gray Text: #c0c0c0, #d0d0d0 (de-emphasized heading portions)
- Border Gray: #e5e5e5, #f0f0f0

**Accent Colors:**
- Purple: #8b5cf6 (primary accent, gradients)
- Indigo: #6366f1 (gradients, buttons)
- Pink/Magenta: #ec4899
- Blue: #3b82f6
- Green: #22c55e
- Orange: #f97316
- Yellow: #fef08a, #fde047 (highlights, pricing cards)
- Coral/Red: #f87171, #ef4444

**Background Tints (8% opacity for cards):**
- Purple tint: rgba(139, 92, 246, 0.08)
- Pink tint: rgba(236, 72, 153, 0.08)
- Orange tint: rgba(249, 115, 22, 0.08)
- Green tint: rgba(34, 197, 94, 0.08)
- Blue tint: rgba(59, 130, 246, 0.08)

**Solid Card Backgrounds:**
- Purple: #f3e8ff
- Pink: #fce7f3
- Blue: #e0f2fe
- Orange: #ffedd5
- Green: #dcfce7
- Yellow: #fef08a

---

### 3. SPACING SYSTEM

**Container:**
- Max-width: 1200px (content), 1400px (header)
- Horizontal padding: 40px (desktop), 20px (mobile)

**Section Padding:**
- Standard: 80px 40px 100px (desktop)
- Reduced: 60px 20px 80px (mobile)

**Component Spacing:**
- Gap between elements: 16px, 20px, 24px, 30px
- Large gaps: 40px, 60px, 80px

---

### 4. BORDER RADIUS

- Buttons/Pills: 50px (fully rounded)
- Cards: 16px, 20px, 24px
- Large cards: 32px
- Small elements: 8px, 12px
- Images: 20px

---

### 5. SHADOWS

- Subtle: 0 2px 8px rgba(0, 0, 0, 0.08)
- Medium: 0 4px 20px rgba(0, 0, 0, 0.08)
- Button Glow: 0 4px 20px rgba(139, 92, 246, 0.3)
- Button Hover: 0 6px 25px rgba(139, 92, 246, 0.4)
- Elevated: 0 20px 50px rgba(0, 0, 0, 0.15)

---

### 6. TRANSITIONS

- Standard: all 0.3s ease
- Transform: transform 0.3s ease

---

===========================================
REQUIRED SECTIONS (IN ORDER)
===========================================

### SECTION 1: HEADER
**Structure:**
- Fixed position with z-index: 100
- Logo (SVG icon + brand name) on left
- Navigation in center (pill-shaped container with pill-shaped links)
- CTA button on right

**Navigation Style:**
- Container: background #f5f5f5, border-radius 50px, padding 6px 8px
- Links: padding 10px 16px, font-size 14px, font-weight 500
- Active link: background #fff, box-shadow

**CTA Button Style:**
- Background: #1a1a1a
- Color: #fff
- Border-radius: 50px
- Padding: 14px 24px
- Arrow icon with circular background

---

### SECTION 2: HERO
**Structure:**
- Centered text layout
- Subtle gradient background (warm peachy tones, radial gradient)
- Small label above title
- Large headline with italic emphasis word
- Description paragraph
- CTA button + Trust section (avatars + stars + text)

**Hero Title Pattern:**
```
"[Main statement]
[italicized emphasis word]"
```

**Trust Section:**
- 5 overlapping circular avatars (40px, -12px margin)
- 5-star rating (★★★★★)
- "Trusted by [X]+ clients" text

**Primary Button Style:**
- Background: linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)
- Padding: 16px 24px
- Gap: 40px (between text and icon)
- Arrow icon with semi-transparent circular background

---

### SECTION 3: BRANDS/LOGOS BAR
**Structure:**
- Centered label with decorative lines on sides
- Row of brand logos with icons

**Label Style:**
- Pseudo-elements (::before, ::after) with 80px lines
- Color: #888

---

### SECTION 4: ABOUT/VALUE PROPOSITION
**Structure:**
- Large statement headline
- Colorful tag pills below

**Headline Pattern:**
```
"[Statement line 1]
[Statement line 2] <span class="text-light">[de-emphasized portion]</span>"
```

**Tags Style:**
- Pill-shaped with icon + text
- Background: 8% opacity of accent color
- Border: 1px solid 20% opacity of accent color
- Font: italic, serif font
- Colors: Orange, Purple, Coral

---

### SECTION 5: STATS
**Structure:**
- 3 statistics in a row with vertical dividers

**Stat Number Style:**
- Font-size: 140px (desktop)
- Font-weight: 400
- Superscript "+" symbol (font-size 40px, positioned top-right)

**Divider:**
- Width: 1px, Height: 120px
- Color: #e5e5e5

---

### SECTION 6: TAGLINE SECTION
**Structure:**
- Large centered statement
- Two-tone text (dark + light portions)
- Italic emphasis word

**Text Pattern:**
```
<span class="text-dark">Where</span> <span class="text-light">innovation</span>
<span class="text-dark">meets</span> <em class="text-light">aesthetics</em>
```

---

### SECTION 7: SERVICE CARDS
**Structure:**
- 5 cards in a horizontal row
- Each card: icon + title (with line break)

**Card Style:**
- Flex: 1, max-width: 200px
- Padding: 30px 24px
- Border-radius: 16px
- Min-height: 160px
- Pastel background colors (purple, pink, blue, orange, green)

---

### SECTION 8: CTA BANNER
**Structure:**
- Full-width dark banner
- Statement on left, two buttons on right

**Banner Style:**
- Background: #1a1a1a
- Border-radius: 20px
- Padding: 40px 50px

**Button Styles:**
- Outline: transparent bg, 1px solid #444, white text
- Solid: white bg, dark text

---

### SECTION 9: PORTFOLIO SECTION HEADER
**Structure:**
- Large centered statement (same pattern as Section 6)

---

### SECTION 10: PORTFOLIO GRID
**Structure:**
- 2-column grid
- Each item: image container + info (title + tags)

**Image Container:**
- Height: 400px
- Border-radius: 20px
- Custom mockup designs inside (optional: interactive elements)

**Portfolio Tags:**
- Pill-shaped
- Border: 1px solid #e5e5e5
- Background: #fff
- Font-size: 13px

---

### SECTION 11: TEAM SECTION
**Structure:**
- Centered headline (same pattern)
- 4-column grid of team members

**Team Photo Style:**
- Aspect-ratio: 1/1.15
- Border-radius: 200px (pill-shaped vertical)
- Colored ::before pseudo-element visible at top
- Colors: purple (#6366f1), orange (#fb923c), yellow (#fde047), blue (#38bdf8)

---

### SECTION 12: TESTIMONIALS
**Structure:**
- Centered headline
- 2-column grid (2fr main testimonial + 1fr stat card)

**Main Testimonial:**
- Dark background (#1a1a1a)
- Full-bleed image with gradient overlay
- Quote + author info at bottom

**Stat Card:**
- Yellow background (#fef08a)
- Large stat number (80px)
- Description text

---

### SECTION 13: PRICING
**Structure:**
- Centered headline
- 2-column grid of pricing cards

**Card Layout:**
- 2-column internal grid (info left, features right)
- Border-radius: 24px
- Padding: 40px

**Pricing Variations:**
- Starter: Yellow background (#fef08a), dark text
- Pro: Purple background (#6366f1), white text

**Features List:**
- Checkmark (✓) + feature text
- Gap: 14px between items

---

### SECTION 14: FAQ
**Structure:**
- Centered headline
- Accordion list

**Accordion Item:**
- Border: 1px solid #e5e5e5
- Border-radius: 16px
- Padding: 24px 28px
- Chevron icon that rotates on open

---

### SECTION 15: AWARDS
**Structure:**
- Centered headline
- 3-column grid of award cards

**Award Card:**
- Border: 1px solid #e5e5e5
- Border-radius: 20px
- Padding: 32px
- Layout: icon → content → year

---

### SECTION 16: FINAL CTA
**Structure:**
- Centered card with gradient blurs
- Headline + description + button

**Gradient Blurs:**
- Left: Blue tint radial gradient
- Right: Orange/peach tint radial gradient
- Position: absolute, overflowing card edges

---

### SECTION 17: FOOTER
**Structure:**
- 2-column layout (brand info left, link columns right)
- Bottom bar with copyright + links

**Link Columns:**
- 3 columns: Sitemap, Other Pages, Contact Details

**Social Icons:**
- 36px square, icon centered

---

===========================================
RESPONSIVE BREAKPOINTS
===========================================

**Desktop:** Default styles
**Tablet:** max-width: 1024px
**Mobile:** max-width: 768px

**Key Changes at Tablet:**
- Hide navigation
- Reduce title sizes to 42px
- Stack layouts to single column

**Key Changes at Mobile:**
- Reduce padding to 20px
- Title sizes to 28-36px
- Stack all grids to single column
- Hide decorative elements

---

===========================================
CONTENT PLACEHOLDERS
===========================================

Replace the following with provided content:
- [BRAND_NAME]: Company/brand name
- [HERO_TITLE]: Main headline
- [HERO_SUBTITLE]: Description paragraph
- [TAGLINE_1], [TAGLINE_2]: Section taglines
- [SERVICE_1] through [SERVICE_5]: Service names
- [STAT_1] through [STAT_3]: Statistics with labels
- [PORTFOLIO_1] through [PORTFOLIO_4]: Project names and tags
- [TEAM_1] through [TEAM_4]: Team member names and roles
- [TESTIMONIAL_QUOTE]: Customer quote
- [TESTIMONIAL_AUTHOR]: Customer name and title
- [PRICE_1], [PRICE_2]: Pricing amounts
- [FEATURES_1] through [FEATURES_6]: Feature list items
- [FAQ_1] through [FAQ_6]: FAQ questions
- [AWARD_1] through [AWARD_3]: Award names and descriptions
- [CONTACT_ADDRESS], [CONTACT_EMAIL], [CONTACT_PHONE]: Contact info

---

===========================================
SVG ICON PATTERNS
===========================================

**Arrow Icon (used in buttons):**
```svg
<svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

**Chevron Down (FAQ):**
```svg
<svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

---

===========================================
CODE STRUCTURE
===========================================

Generate two files:
1. `index.html` - Semantic HTML with proper class names
2. `styles.css` - Complete CSS with all responsive breakpoints

Use BEM-like naming convention:
- Section: `.section-name`
- Container: `.section-name-container`
- Elements: `.section-name-title`, `.section-name-item`
- Modifiers: `.card-purple`, `.btn-dark`

---

Now generate the complete website using the provided content below:

[INSERT CONTENT HERE]
```

---

## HOW TO USE THIS TEMPLATE

1. Copy the entire prompt above
2. Replace `[INSERT CONTENT HERE]` with the specific content for the new website
3. Provide the content in this format:

```
BRAND_NAME: [Your brand name]

HERO:
- Title: [Main headline]
- Subtitle: [Description]

SERVICES:
1. [Service 1 name]
2. [Service 2 name]
3. [Service 3 name]
4. [Service 4 name]
5. [Service 5 name]

STATS:
1. [Number] - [Label]
2. [Number] - [Label]
3. [Number] - [Label]

PORTFOLIO:
1. [Project name] - [Tag 1], [Tag 2]
2. [Project name] - [Tag 1], [Tag 2]
3. [Project name] - [Tag 1], [Tag 2]
4. [Project name] - [Tag 1], [Tag 2]

TEAM:
1. [Name] - [Role]
2. [Name] - [Role]
3. [Name] - [Role]
4. [Name] - [Role]

TESTIMONIAL:
- Quote: [Customer quote]
- Author: [Name]
- Title: [Position at Company]
- Stat: [Percentage or number] - [Description]

PRICING:
Plan 1:
- Name: [Plan name]
- Price: [Amount]
- Description: [Short description]
- Features: [Feature 1], [Feature 2], [Feature 3], [Feature 4], [Feature 5], [Feature 6]

Plan 2:
- Name: [Plan name]
- Price: [Amount]
- Description: [Short description]
- Features: [Feature 1], [Feature 2], [Feature 3], [Feature 4], [Feature 5], [Feature 6]

FAQ:
1. [Question]
2. [Question]
3. [Question]
4. [Question]
5. [Question]
6. [Question]

AWARDS:
1. [Award name] - [Description] - [Year]
2. [Award name] - [Description] - [Year]
3. [Award name] - [Description] - [Year]

CONTACT:
- Address: [Full address]
- Email: [Email address]
- Phone: [Phone number]

SOCIAL LINKS:
- [Platform 1 URL]
- [Platform 2 URL]
- [Platform 3 URL]
```

---

## EXAMPLE USAGE

```
BRAND_NAME: Nexus Studio

HERO:
- Title: Crafting digital experiences that inspire
- Subtitle: We transform innovative ideas into stunning digital products that captivate users and drive business growth.

SERVICES:
1. Product Strategy
2. UX Design
3. Development
4. Motion Design
5. Brand Identity

STATS:
1. 150 - Projects Delivered
2. 8 - Years Experience  
3. 25 - Team Members

[... continue with all sections ...]
```

The AI agent will generate a complete, pixel-perfect website matching the Awake design system with your custom content.
