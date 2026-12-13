# Spec: Home

## User stories

### Story 1 — Browse stays on the Home page (Priority: P1)

As a visitor (users and their goal left out for now), I want to use the Home page so that I see stays I can book this weekend (from: page-1-home.md "For: showing stays you can book this weekend").

Why P1: Home is the first page in the documents (`page-1-home.md`).

Acceptance scenarios:

1. Given a visitor scrolls down the Home page, When the page moves, Then the navigation search box stays at the top in the same position.
2. Given a visitor sees a Last viewed card or a Homes near you card, When they click the card, Then they go to /BookingConfirmation.

### Story 2 — See the Booking Confirmation page (Priority: P1)

Why P1: both pages need to be built; Booking Confirmation is built after Home (chosen in chat).

As a visitor, I want to open the Booking Confirmation page so that I see the booking details of the listing I selected (from: page-2-bookingconfirmation.md "For: showing the booking details of a listing this is selected").

Acceptance scenarios:

1. Given a visitor clicks a Last viewed card or a Homes near you card on Home, When the page opens, Then the Booking Confirmation page shows at /BookingConfirmation.
2. Given a visitor is on the Booking Confirmation page, When they click the "Home" link at the top, Then they go to /.
3. Given "Pay $2,000 USD now" is selected, When the visitor clicks the "Pay in 4 payments with Klarna" radio button, Then it is selected and "Pay $2,000 USD now" is not. The choice is not saved after the page reloads.

## Edge cases

- Cards show the grey picture box, as in Figma; the Card part cannot show a picture from my-assets (chosen in chat).

## Functional requirements

- FR-001: The site MUST have a Home page at the address "/" with the tab title "Inspiration for future getaways".
- FR-002: The Home page MUST show the sections of its Figma frame: https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=344-2462
- FR-003: The Home page MUST have, top to bottom: Navigation (sticky search box), Header, Hero tabs, Destination list, Last viewed list, Explore experiences near you list, Homes near you, Footer.
- FR-004: The navigation search box MUST stay at the top of the page in the same position (sticky).
- FR-005: The navigation search box has no search action; the filter is left out (chosen in chat). The navigation logo MUST go to /; "Become a Host", the globe, the menu and the profile button have no action (chosen in chat).
- FR-006: Clicking a Last viewed card or a Homes near you card MUST go to /BookingConfirmation.
- FR-007: The heart on the cards stays as it looks and has no action; the full/empty toggle is left out because neither Figma nor the Card part has a full heart (chosen in chat).
- FR-008: The Hero tabs, the "Show More" link, the "Show more" links next to the section titles, the Explore experiences cards and the footer "Support", "Hosting", "Airbnb" words MUST stay as they are, with no action. "Show More", the "Show more" words and the footer words are plain text, not links (chosen in chat).
- FR-010: The Booking Confirmation page MUST have the tab title "Confirm and pay" and, top to bottom: Link to previous pages, Header, Discount callout, "1. Choose when to pay" card, "2. Add a payment method" card, "3. Review your reservation" card, Callout, Reservation Confirmation Card.
- FR-011: The "Home" link at the top of Booking Confirmation MUST go to /. Booking Confirmation MUST have the same navigation bar at the top as Home (chosen in chat).
- FR-012: The two "Choose when to pay" radio buttons MUST work as a pair: selecting one unselects the other. Not saved after the page reloads.
- FR-013: The "Listing Detail" and "Booking Confirmation" links, the "More Info" link, the "Next" button and the "2. Add a payment method" and "3. Review your reservation" cards MUST have no action (chosen in chat).
- FR-009: The site MUST have a Booking Confirmation page at the address "/BookingConfirmation" that shows the sections of its Figma frame: https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=344-2500

## Key entities

- Stay: place, dates, price per night, rating, picture. The documents give one stay: Groveland, California · Oct 23 - 28 · $289 night · rating 4.91 · grey picture box as in Figma. One stay for the card lists is fine (chosen in chat).

## Success criteria

- SC-001: Each page matches its Figma frame.
- SC-002: Every action in the specs works in the browser.

## Clarifications

### Session 2026-12-13

- Q: What is the website's name? → A: Home (chosen in chat)
- Q: What is the website, in one sentence? → A: A stay-booking site demo (chosen in chat)
- Q: Who are the main users? → A: Left out for now (chosen in chat)
- Q: What do users want to do on the website? → A: Left out for now (chosen in chat)
- Q: Which rules should every page follow? → A: Match Figma, kit rules only (chosen in chat)
- Q: How should the website sound (voice and tone)? → A: Use the Figma wording (chosen in chat)
- Q: Which three mood words describe the look? → A: Like the Airbnb UI Kit (chosen in chat)
- Q: Is there anything the website will not do (out of scope)? → A: No real bookings or payments (chosen in chat)
- Q: The picture name "Groveland Califonia.jpg" did not match the file → A: Fixed to "Groveland California.jpg" so it loads (chosen in chat)
- Q: Is the search box part of the Hero tabs? → A: No. The navigation search box goes at the top of the page and is a sticky element that stays in the same position (chosen in chat)
- Q: The card address "/Booking Confirmation" has a space → A: Changed to "/BookingConfirmation" (chosen in chat)
- Q: There is only one stay item for 12 cards, and no items for the experience cards → A: That's fine (chosen in chat)
- Q: The Hero tabs, "Show More" link, experience cards and footer links have no action → A: Fine, leave as is (chosen in chat)
- Q: Left and right page margin "192" on Booking Confirmation has no unit → A: 192px (chosen in chat)
- Q: The radio buttons "turn checked or unchecked" → A: Keep the pair logic: selecting one unselects the other (chosen in chat)
- Q: The "Listing Detail" link, "More Info" link and "Next" button have no action → A: Leave them without an action (chosen in chat)
- Q: What do the "2. Add a payment method" and "3. Review your reservation" cards contain? → A: Leave them as they are in Figma; they are not clickable, only look like it (chosen in chat)
- Q: The Callout part has only the diamond icon; the tag and clock icons need a Callout change → A: Yes, change the Callout part from Figma (chosen in chat)
- Q: No kit part for the "Choose when to pay" card → A: Build the part from Figma (chosen in chat)
- Q: Keep the lower-case wording "this is a popular find"? → A: Yes, keep the wording the same (chosen in chat)
- Q: How important is the Booking Confirmation page: must have (P1) or later (P2)? → A: Both need to be built; build Booking Confirmation after Home (chosen in chat)
- Q: What should the Home page show when a list is empty or a picture is missing? → A: Show the Groveland California.jpg picture (chosen in chat)
- Q: How will you know the website works? → A: Each page matches its Figma frame and every action in the specs works (chosen in chat)
- Q: Is "Listing Detail" (Figma: none) a page you are building now? → A: Leave out Listing Detail (chosen in chat)
- Q: The bottom page margin 158 is not a multiple of 4: use 156px, 160px or 158 anyway? → A: 160px (chosen in chat)
- Q: The navigation search pill has no box to type in. How should the search filter work? → A: Leave the search filter out (chosen in chat)
- Q: What do the other navigation items (logo, "Become a Host", globe, menu and profile) do? → A: The logo goes to Home; everything else is static, just for show (chosen in chat)
- Q: What do the "Show more" links next to the section titles do? → A: No action (chosen in chat)
- Q: The logo goes to Home, but the Navigation logo is only a picture → A: Change Navigation so the logo is a link to / (chosen in chat)
- Q: The heart turns full or empty, but neither Figma nor the Card part has a full heart → A: Drop the toggle; the heart stays as it looks, with no action (chosen in chat)
- Q: The Card part cannot show Groveland California.jpg; keep the grey picture box or change Card? → A: Keep the grey picture box, as in Figma (chosen in chat)
- Q: Figma's 303px cards make each Home row wider than the 128px margins; keep or shrink? → A: Keep Figma's card sizes; rows run past the right margin as in Figma (chosen in chat)
- Q: Booking Confirmation spacing: specs say 32px, Figma has 32 / 24 / 16 / 47 → A: Use Figma's spacing; 47 becomes 48 on the 4px grid (chosen in chat)
- Q: The kit cannot use the Link part on pages (its props are not readable by the catalog) → A: Do not use Link; "Show More", "Show more" and the footer words are plain text (chosen in chat)
- Q: Should Booking Confirmation have the same navigation bar at the top as Home? → A: Yes (chosen in chat)
- Q: Breadcrumb look: build it from its Figma part, or use the kit Breadcrumb as it is? → A: Build it from its Figma part, node 409-5181 (chosen in chat)
- Q: Discount callout look: build the pink callout from its Figma part, or use the Callout (tag icon) as it is? → A: Build it from its Figma part, node 409-5182 (chosen in chat)
- Q: Cards 2 and 3: border and no shadow, or keep the shadow? → A: Cards 2 and 3 have no shadow (chosen in chat)
