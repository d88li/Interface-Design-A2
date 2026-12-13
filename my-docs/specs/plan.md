# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit
- Mood words: none — the look is the Airbnb UI Kit Figma file

### Token intent

- Main action: the Figma colours already imported (colour plan `docs/plans/tokens.md`).
- Text: the Figma text styles already imported.
- Notes from the documents: none.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Navigation (change: the logo is a link, chosen in chat) | Home and Booking Confirmation: sticky navigation bar; the logo goes to / | Story 1, FR-004, FR-005, FR-011 |
| Text | Home: header "Inspiration for future getaways", destination names and subtext, "Show More", section titles and their "Show more" words, footer "Support", "Hosting", "Airbnb" and their lists (Link not used, chosen in chat) | Story 1, FR-003 |
| Tabs | Home: Hero underlined tabs | Story 1, FR-003, FR-008 |
| Card | Home: Last viewed and Homes near you (default cards), Explore experiences near you (sleep cards) | Story 1, FR-006, FR-007 |
| Breadcrumb (change: Figma look, node 409-5181, chosen in chat) | Booking Confirmation: link to previous pages "Home", "Listing Detail", "Booking Confirmation" | Story 2, FR-011, FR-013 |
| Callout (change: add tag and clock icons from Figma, chosen in chat) | Booking Confirmation: popular-find callout (clock icon); discount callout from its Figma part, node 409-5182 (chosen in chat) | Story 2, FR-010 |
| Payment step card (new part from Figma, chosen in chat) | Booking Confirmation: "1. Choose when to pay", "2. Add a payment method", "3. Review your reservation" cards; cards 2 and 3 have no shadow (chosen in chat) | Story 2, FR-010, FR-013 |
| RadioButton | Booking Confirmation: the two "Choose when to pay" options | Story 2, FR-012 |
| Button | Booking Confirmation: "Next" (no action) | Story 2, FR-013 |
| Card (reservation) | Booking Confirmation: Reservation Confirmation Card | Story 2, FR-010 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Inspiration for future getaways | showing stays you can book this weekend | Story 1, FR-001–FR-008 |
| BookingConfirmation | /BookingConfirmation | Confirm and pay | showing the booking details of a listing this is selected | Story 2, FR-009–FR-013 |

### Sections and copy

#### Home (/)

- Figma frame: https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=344-2462

| Section | Parts | Copy (exact words) |
|---|---|---|
| Navigation | Navigation | search box at the top of the page; sticky, stays in the same position |
| Header | Text | "Inspiration for future getaways" |
| Hero | Tabs (underlined) | "Popular" (selected), "Coastal", "Islands", "Lakes", "Mountains", "Outdoors", "Things to do" |
| Destination list | Text | destinations with small subtext beneath, 3 x 6 grid; last item: "Show More" as plain text (Link not used, chosen in chat). Destinations and subtext: Use the wording in the Home Figma frame (344-2462) (from: Voice and tone answer) |
| Last viewed list | Card (default) ×4 | picture, place, dates, price, rating, heart. Title: Use the wording in the Home Figma frame (344-2462) (from: Voice and tone answer) |
| Explore experiences near you list | Card (sleep) ×4 | picture, activity. Title and activities: Use the wording in the Home Figma frame (344-2462) (from: Voice and tone answer) |
| Homes near you | Card (default) ×4 | picture, place, dates, price, rating, heart. Title: Use the wording in the Home Figma frame (344-2462) (from: Voice and tone answer) |
| Footer | Text | "Support", "Hosting", "Airbnb" as plain text (Link not used, chosen in chat) in 3 separate columns, each on top of a list of text. List text: Use the wording in the Home Figma frame (344-2462) (from: Voice and tone answer) |

- Screen picture: `my-docs/inbox/Home.png` (from the inbox, 1440×2391).
- The picture shows a full navigation bar: logo, a search pill "Anywhere" / "Any week" / "Add guests" with a search button, "Become a Host", a globe, a menu and profile button. The search filter is left out (chosen in chat).
- The navigation logo goes to Home (/); "Become a Host", the globe, the menu and the profile button are static, just for show (chosen in chat).
- The picture shows a "Show more" link next to the "Last Viewed", "Explore experiences near you" and "Homes near you" titles. They have no action (chosen in chat).
- Items shown: Groveland, California · Oct 23 - 28 · $289 night · rating 4.91 · grey picture box as in Figma (one stay is fine; picture choice chosen in chat). Card sizes as in Figma: rows run past the right margin (chosen in chat).
- Layout rules: left and right page margin 128px; bottom page margin 128px; space between sections 64px; space between cards 16px; widest content 1440px; 4 cards in one row.

#### BookingConfirmation (/BookingConfirmation)

- Figma frame: https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=344-2500

| Section | Parts | Copy (exact words) |
|---|---|---|
| Link to previous pages | Breadcrumb | "Home", "Listing Detail", "Booking Confirmation" |
| Header | Text | "Confirm and pay" |
| Discount callout | Callout (tag icon) | bolded body text "Get $200 USD in Airbnb credit after your stay" |
| 1. Choose when to pay card | Payment step card, RadioButton, Link, Button | label "Pay $2,000 USD now", selected radio button, faint horizontal line, label "Pay in 4 payments with Klarna", small text "4 payments of $500 every 2 weeks for 6 weeks. Interest free.", "More Info" default small subtle link, unselected radio button, faint horizontal line, "Next" button |
| 2. Add a payment method card | Payment step card | as in the Figma frame (chosen in chat) |
| 3. Review your reservation card | Payment step card | as in the Figma frame (chosen in chat) |
| Callout | Callout (clock icon) | bolded small text "this is a popular find", "Hope’s place on Airbnb is being browsed by other guests." |
| Reservation Confirmation Card | Card (reservation) | entire cabin, picture, rating, superhost, aircover protection, price details, total |

- Screen picture: `my-docs/inbox/Booking Confirmation.png` (from the inbox, 1440×1024).
- The picture shows the same navigation bar at the top. Booking Confirmation has the same navigation bar as Home (chosen in chat).
- The picture shows the links to previous pages in pink with ">" between them; the kit's Breadcrumb part still has its starter look. Build the Breadcrumb look from its Figma part, node 409-5181 (chosen in chat).
- The picture shows the discount callout with a pink fill, no border and a smaller height; the Callout part is white with a grey border. Build the pink discount callout from its Figma part, node 409-5182 (chosen in chat).
- The picture shows cards 2 and 3 with a grey border and no shadow; the PaymentCard part has a shadow and no border. Cards 2 and 3 have no shadow (chosen in chat).
- Items shown: the Reservation Confirmation Card's details; the documents give no other items. Wording as in the Figma frame (from: Voice and tone answer).
- Layout rules: left and right page margin 192px (chosen in chat); bottom page margin 160px (chosen in chat); space between cards vertically 32px; space between cards horizontally: as in the Figma frame ("auto"); widest content 1440px; 2 cards in one row.

- Build order: Home first, then Booking Confirmation (chosen in chat).

### Data and actions

- Home and Booking Confirmation, navigation: the logo goes to /; the search pill, "Become a Host", globe, menu and profile have no action (chosen in chat).
- Home, Last viewed and Homes near you cards: links to /BookingConfirmation.
- Home, hearts: shown as they look, no action (toggle left out, chosen in chat).
- Home, Hero tabs, "Show More", the "Show more" links next to the section titles, Explore experiences cards, footer links: no action (left as is, chosen in chat).
- Booking Confirmation, "Home" link: goes to /.
- Booking Confirmation, radio buttons: a pair; selecting one unselects the other; demo only, not saved after the page reloads.
- Booking Confirmation, "Listing Detail" and "Booking Confirmation" links, "More Info", "Next", cards 2 and 3: no action (chosen in chat).
