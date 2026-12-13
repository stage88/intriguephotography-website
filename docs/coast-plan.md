# Coast homepage and search plan

Keep the original logo and brand in the Coast design. Nina takes bookings
and receives clients in Meringo. The NSW South Coast comes first, Canberra
second. The physical gallery has closed.

## Phase 1 - eight permanent pages

Keep the eight current URLs. A visitor landing directly on a service page
should be able to judge the work, understand what to ask and contact Nina
without visiting the homepage first.

| URL | Visitor's question | Page content |
| --- | --- | --- |
| `/` | Who photographs families on the NSW South Coast? | Open with the beach photograph from Coast. Provide all five collection links, a short introduction to Nina and an enquiry link. |
| `/photography/family/` | Where should we have our family portraits taken? | Show the differences between shoreline and bush settings. Cover group size, what to wear and what to include in an enquiry. Link to Children and Newborn. |
| `/photography/newborn/` | When do we get in touch and can we be in the photos? | Show details and family portraits. Explain how to enquire with a due date, sibling ages and any questions about timing. Link to Maternity and Family. |
| `/photography/maternity/` | What could a pregnancy portrait look like? | Contrast coastal and underwater work from the existing portfolio. Explain how to discuss style, timing and who will be photographed. Link to Newborn. |
| `/photography/children/` | Should we book a child portrait or a family session? | Show individual portraits and siblings at play. Cover interests, familiar places and what to bring. Link to Family. |
| `/photography/weddings/` | Can Nina photograph our day? | Show a short sequence from preparations to celebrations. Ask for date, venue and coverage needs. Keep Weddings last. |
| `/about/` | Who is Nina Lange? | Use her existing qualifications, location and work. Introduce her personal approach. |
| `/contact/` | How do we enquire or visit? | Keep the Meringo address and map. Give direct phone and email actions, directions and the two confirmed social links. |

### Experience

- Place the header above the full-width photograph and the caption below
  it. Keep the opening photograph free of text. Preserve the family group on narrow
  screens. Start the homepage slideshow automatically with a six-second
  interval. Keep the arrows and pause/play control below the photograph.
  Hold the current collection while its photograph or caption link has
  focus. Resume on blur only if the visitor has not paused playback.
  The carousel must never be the only route to a collection.
- Offer System, Light and Dark beside Enquire. Default to System and
  follow device changes. Remember manual choices and apply them before
  the first paint. Use a white header in Light and warm charcoal with
  a light logo in Dark. Apply the theme throughout the site, including
  the photo viewer. Keep the photographs' original colours.
- Link the image, caption and navigation to real service URLs. Let viewers
  enlarge images within a service page, move through photographs and return
  to their place by closing the viewer. Preserve keyboard focus and support
  Escape. Start the viewer paused on the selected photograph. Play loops
  through the collection until paused or closed.
- Lead each collection with a deliberate selection. Keep every original
  file accessible. Six of the 35 Children JPEGs are exact duplicate copies
  by SHA-256. Show each photograph once. Keep the previously unused PNG
  out of the selection unless Nina chooses it.
- Use the evidence in the existing work and biography. Leave out prices,
  packages, testimonials, guaranteed availability, delivery times and
  location claims that Nina has not supplied. Use direct enquiries for
  individual quotes.

### Search and measurement

- Render headings, copy, related links and descriptive image text in the
  static HTML. Give each page a distinct title, description, self-canonical
  URL and social preview. Preserve original image URLs. Size images for
  phones and desktops and reserve their actual proportions before loading.
- Describe the photography business at its confirmed location and add
  breadcrumbs on inner pages. Include only public canonical pages in the
  sitemap and link it from robots.txt. Exclude error pages.
- Measure email and phone taps separately, without sending contact details.
  Compare Google traffic to actual enquiries and bookings. A tap alone
  does not establish that a customer made contact.

### Checks before and after launch

1. Build and lint. Inspect all eight exported pages and the sitemap. Verify
   link destinations, metadata, structured data, image variants and error
   pages. Check the site with JavaScript disabled for core navigation.
2. Inspect the homepage at desktop and phone widths. Check faces, keyboard
   navigation, viewer controls, focus return and enquiry links. Compare
   transferred image sizes with the current pages.
3. After an approved release, verify one GA4 page view on load and one per
   route change, check contact events and inspect representative URLs in
   Search Console. Check indexing and compare 28-day periods once data is
   available. Separate branded searches, non-brand queries and image results.
4. Track Facebook's broken www destination, a www redirect and Google
   Business Profile ownership separately. See [search research](search-research.md).

### Local build and photo changes

Use `npm start` to work locally. Run `npm run lint`, `npm run build` and
`npm run check:export` to check the release files in `bin/`. Use
`npm run preview` to inspect that export.

Keep original JPEGs in `public/images/photography/<category>/`. Add each
distinct photograph to `src/lib/photos.json` using its filename without
the extension and a description of what is visible. The first six appear
before the expandable section. The next three form a preview strip above
the contrasting button showing the remaining count. Check the cover,
portrait and social preview choices when reordering. Restart the dev
server after changing photographs.
Start and build generate the image manifest and responsive WebP files.
The export check compares the selection with the original files by SHA-256.

## Later content

Keep a short answer on the page where a visitor needs it. Give a topic a
separate URL when the answer warrants a full guide. Link in both directions.
Use the existing static build and local Markdown for longer pieces when
the first one is ready. Keep drafts out of navigation and the sitemap.

| Stage | Candidate URLs | What makes them worth publishing |
| --- | --- | --- |
| 2 - Guides | `/guides/what-to-wear-family-photos/`, `/guides/best-beaches-for-family-photos-south-coast/`, `/guides/when-to-book-newborn-photography/`, `/guides/preparing-for-newborn-photos/`, `/guides/best-time-for-maternity-photos/`, `/guides/family-photography-with-young-children/` | Start with real questions Nina hears. Illustrate her answers with relevant, cleared work. Link the guide to the appropriate session and enquiry. |
| 2 - Locations | `/locations/moruya/`, `/locations/batemans-bay/`, `/locations/narooma/`, `/locations/broulee/`, `/locations/meringo/`, `/locations/canberra/` | Prioritise using search data and actual coverage. Require distinct examples and local advice. Keep Meringo details on Contact unless a standalone page adds value. |
| 3 - Stories | `/stories/<session-slug>/` | One real session, permission for that use and an accurate account. Link to its service and location when available. |
| 4 - Review | Existing pages first | Use search queries, enquiries and bookings to choose the next improvement. Recheck local and web results separately. |

For example, a parent could find the clothing guide, compare the photographs
on Family and enquire with their preferred month and the ages of their
children. Keep the five service links in the main navigation. Add Guides
and Locations in the footer once there is useful content to browse.
