---
kind: page
site: Home
revision: 1
status: approved
source_ref: my-docs/specs/plan.md; my-docs/specs/spec.md; https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=344-2462 (my-website/figma/Home.png, saved 2026-12-13); https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=344-2500 (my-website/figma/BookingConfirmation.png, saved 2026-12-13)
facts_complete: true
open_questions: 0
---

# Website assembly plan: Home (stay-booking site demo)

Specs: `my-docs/specs/` (0 open questions, 2026-12-13). Figma screens saved by `pnpm web:figma` 2026-12-13; the saved pictures are for comparison only, never page pictures. Words not in the specs come from the Figma frames (specs: "Use the wording in the Home Figma frame"), read from the student's `my-docs/inbox/Home.png` and `Booking Confirmation.png`.

```page-spec
{
  "title": "Home",
  "locale": "en",
  "catalog": {
    "Navigation": {
      "codeHash": "72c7ac03e13242074e5ebeec326241263e9a9bde6d154974677a21d5b4e01a05",
      "cssHash": "083e2d505164322344d4664a6863da57447fc6941876dfb0eb57153d4a33de40",
      "dependencyHash": "2611252ccf63d660f41907dd2d034c933d46beccc607b4e827d6e02fe043e9e5",
      "tokensHash": "20d85a3118b01de0a8805672bc1930fa670f318921fe672add14c8bf959b6671"
    },
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "20d85a3118b01de0a8805672bc1930fa670f318921fe672add14c8bf959b6671"
    },
    "Tabs": {
      "codeHash": "17af55844dab84a292b5a4b3ea3587668bca8655d20a3e1cb3856d96a4963ba4",
      "cssHash": "e8a4aeb98ea66fcc7dccceb7b2851a1087603daedf9bc84d2b371403b31af797",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "20d85a3118b01de0a8805672bc1930fa670f318921fe672add14c8bf959b6671"
    },
    "Card": {
      "codeHash": "9ce694c42ca46d9528a752795aa4f04f045d88e84f20193740b00d30087b52d2",
      "cssHash": "6c872a2c1d909eaed0cfb9fc87bef4cdae43207db48ee4910226ef08f86cda16",
      "dependencyHash": "2611252ccf63d660f41907dd2d034c933d46beccc607b4e827d6e02fe043e9e5",
      "tokensHash": "20d85a3118b01de0a8805672bc1930fa670f318921fe672add14c8bf959b6671"
    },
    "BreadcrumbTrail": {
      "codeHash": "06d9bfc52d733aaa4a3263a2319712218061f6b6346607f0110cec57146e0291",
      "cssHash": "8cf0c3e9d0cb1a7997b8224bb764c3b3a104b1d5718def15b3c063bc9448cf61",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "20d85a3118b01de0a8805672bc1930fa670f318921fe672add14c8bf959b6671"
    },
    "DiscountCallout": {
      "codeHash": "af2705699d69e295ce1083ce886ca0d37f3737d534b89a387af7afeed3085074",
      "cssHash": "db8b61ad95d65e2216b284cc525faf351609bc6dc39b385b930d674920d93367",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "20d85a3118b01de0a8805672bc1930fa670f318921fe672add14c8bf959b6671"
    },
    "PaymentCard": {
      "codeHash": "3bcedeb036253651f02861f9e1618ee29d49a8c6dbcfc257ff4b9d7b4d811913",
      "cssHash": "7a13e7d1acfb95a05f8935042621172db43191a0b4e4534b93a4442c76d6fdc7",
      "dependencyHash": "647e4b3504396d2199ca0ab86c8d5e9e8c8c3a1b751c3d03cf9e7c678d684a28",
      "tokensHash": "20d85a3118b01de0a8805672bc1930fa670f318921fe672add14c8bf959b6671"
    },
    "Callout": {
      "codeHash": "c12b36d2aca92a4b284c5a3a4d7cc0273bbe37d382f57d0e2a4a166c38c9c90e",
      "cssHash": "86247e1c1b6ed362aa51f60a7122732fbfdbfd125f60376407aa18dd397a5f9a",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "20d85a3118b01de0a8805672bc1930fa670f318921fe672add14c8bf959b6671"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Inspiration for future getaways",
      "evidence": "Figma frame 344:2462 (my-website/figma/Home.png, Home.layers.xml, saved 2026-12-13); words from my-docs/inbox/Home.png and the Home frame (specs: Voice and tone answer); my-docs/specs/spec.md Story 1, FR-001–FR-008; plan.md Home",
      "responsive": "Figma draws one 1440px desktop frame; no breakpoints given. Content is at most 1440 wide and centred; card rows keep Figma's card sizes and run past the right margin (chosen in chat).",
      "sections": [
        {
          "id": "navigation",
          "tag": "div",
          "items": [
            {
              "id": "navigation-bar",
              "component": "Navigation",
              "props": {
                "logoHref": "/",
                "sticky": true
              },
              "states": [
                "default",
                "hover",
                "focus"
              ]
            }
          ]
        },
        {
          "id": "header",
          "items": [
            {
              "id": "page-title",
              "component": "Text",
              "props": {
                "as": "h1",
                "variant": "title"
              },
              "children": [
                "Inspiration for future getaways"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "categories",
          "items": [
            {
              "id": "category-tabs",
              "component": "Tabs",
              "props": {
                "variant": "line",
                "size": "md",
                "orientation": "horizontal",
                "defaultTab": "popular",
                "items": [
                  {
                    "id": "popular",
                    "label": "Popular",
                    "content": ""
                  },
                  {
                    "id": "coastal",
                    "label": "Coastal",
                    "content": ""
                  },
                  {
                    "id": "islands",
                    "label": "Islands",
                    "content": ""
                  },
                  {
                    "id": "lakes",
                    "label": "Lakes",
                    "content": ""
                  },
                  {
                    "id": "mountains",
                    "label": "Mountains",
                    "content": ""
                  },
                  {
                    "id": "outdoors",
                    "label": "Outdoors",
                    "content": ""
                  },
                  {
                    "id": "things-to-do",
                    "label": "Things to do",
                    "content": ""
                  }
                ]
              },
              "states": [
                "default",
                "hover",
                "active",
                "focus"
              ]
            }
          ]
        },
        {
          "id": "destinations-1",
          "items": [
            {
              "id": "dest-rome",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Rome"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-whistler",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Whistler"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-vancouver-island",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Vancouver Island"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-shinjuku",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Shinjuku"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-london",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "London"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-pickering",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Pickering"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-rome-type",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "Vacation Rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-whistler-type",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "Vacation Rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-vancouver-island-type",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "Vacation Rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-shinjuku-type",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "Villa rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-london-type",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "Monthly Rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-pickering-type",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "Pet-friendly rentals"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "destinations-2",
          "items": [
            {
              "id": "dest-new-york-city",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "New York City"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-bracebridge",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Bracebridge"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-ajax",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Ajax"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-barcelona",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Barcelona"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-fernie",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Fernie"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-saint-john",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Saint John"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-new-york-city-type",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "Monthly Rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-bracebridge-type",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "Vacation Rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-ajax-type",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "Pet-friendly Rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-barcelona-type",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "Condo Rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-fernie-type",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "Monthly Rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-saint-john-type",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "Apartment Rentals"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "destinations-3",
          "items": [
            {
              "id": "dest-boston",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Boston"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-tokyo",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Tokyo"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-regina",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Regina"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-los-angeles",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Los Angeles"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-las-vegas",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Las Vegas"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-show-more",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Show More"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-boston-type",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "Pet-friendly Rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-tokyo-type",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "Vacation Rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-regina-type",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "Vacation Rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-los-angeles-type",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "Apartment rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-las-vegas-type",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "Villa Rentals"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "last-viewed-head",
          "items": [
            {
              "id": "last-viewed-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Last Viewed"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "last-viewed-more",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "last-viewed-cards",
          "items": [
            {
              "id": "last-viewed-card-1",
              "component": "Card",
              "props": {
                "cardType": "default",
                "title": "Groveland, California",
                "subtitle": "Yosemite National Park",
                "dates": "Oct 23 - 28",
                "price": "$289",
                "priceUnit": "night",
                "rating": "4.91",
                "href": "/BookingConfirmation"
              },
              "states": [
                "default",
                "focus"
              ]
            },
            {
              "id": "last-viewed-card-2",
              "component": "Card",
              "props": {
                "cardType": "default",
                "title": "Groveland, California",
                "subtitle": "Yosemite National Park",
                "dates": "Oct 23 - 28",
                "price": "$289",
                "priceUnit": "night",
                "rating": "4.91",
                "href": "/BookingConfirmation"
              },
              "states": [
                "default",
                "focus"
              ]
            },
            {
              "id": "last-viewed-card-3",
              "component": "Card",
              "props": {
                "cardType": "default",
                "title": "Groveland, California",
                "subtitle": "Yosemite National Park",
                "dates": "Oct 23 - 28",
                "price": "$289",
                "priceUnit": "night",
                "rating": "4.91",
                "href": "/BookingConfirmation"
              },
              "states": [
                "default",
                "focus"
              ]
            },
            {
              "id": "last-viewed-card-4",
              "component": "Card",
              "props": {
                "cardType": "default",
                "title": "Groveland, California",
                "subtitle": "Yosemite National Park",
                "dates": "Oct 23 - 28",
                "price": "$289",
                "priceUnit": "night",
                "rating": "4.91",
                "href": "/BookingConfirmation"
              },
              "states": [
                "default",
                "focus"
              ]
            }
          ]
        },
        {
          "id": "explore-head",
          "items": [
            {
              "id": "explore-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Explore experiences near you"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "explore-more",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "explore-cards",
          "items": [
            {
              "id": "explore-card-1",
              "component": "Card",
              "props": {
                "cardType": "sleep",
                "title": "Outdoors",
                "description": "2 single beds"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "explore-card-2",
              "component": "Card",
              "props": {
                "cardType": "sleep",
                "title": "Cultural tours",
                "description": "2 single beds"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "explore-card-3",
              "component": "Card",
              "props": {
                "cardType": "sleep",
                "title": "Art Workshops",
                "description": "2 single beds"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "explore-card-4",
              "component": "Card",
              "props": {
                "cardType": "sleep",
                "title": "Food tours",
                "description": "2 single beds"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "homes-head",
          "items": [
            {
              "id": "homes-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Homes near you"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "homes-more",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "homes-cards",
          "items": [
            {
              "id": "homes-card-1",
              "component": "Card",
              "props": {
                "cardType": "default",
                "title": "Groveland, California",
                "subtitle": "Yosemite National Park",
                "dates": "Oct 23 - 28",
                "price": "$289",
                "priceUnit": "night",
                "rating": "4.91",
                "href": "/BookingConfirmation"
              },
              "states": [
                "default",
                "focus"
              ]
            },
            {
              "id": "homes-card-2",
              "component": "Card",
              "props": {
                "cardType": "default",
                "title": "Groveland, California",
                "subtitle": "Yosemite National Park",
                "dates": "Oct 23 - 28",
                "price": "$289",
                "priceUnit": "night",
                "rating": "4.91",
                "href": "/BookingConfirmation"
              },
              "states": [
                "default",
                "focus"
              ]
            },
            {
              "id": "homes-card-3",
              "component": "Card",
              "props": {
                "cardType": "default",
                "title": "Groveland, California",
                "subtitle": "Yosemite National Park",
                "dates": "Oct 23 - 28",
                "price": "$289",
                "priceUnit": "night",
                "rating": "4.91",
                "href": "/BookingConfirmation"
              },
              "states": [
                "default",
                "focus"
              ]
            },
            {
              "id": "homes-card-4",
              "component": "Card",
              "props": {
                "cardType": "default",
                "title": "Groveland, California",
                "subtitle": "Yosemite National Park",
                "dates": "Oct 23 - 28",
                "price": "$289",
                "priceUnit": "night",
                "rating": "4.91",
                "href": "/BookingConfirmation"
              },
              "states": [
                "default",
                "focus"
              ]
            }
          ]
        },
        {
          "id": "footer-support",
          "items": [
            {
              "id": "footer-support-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "body-sm"
              },
              "children": [
                "Support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-1",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Help Centre"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-2",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Get help with a safety issue"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-3",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "AirCover"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-4",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Anti-discrimination"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-5",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Disability support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-6",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Cancellation options"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-7",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Report neighbourhood concern"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer-hosting",
          "items": [
            {
              "id": "footer-hosting-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "body-sm"
              },
              "children": [
                "Hosting"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-1",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Airbnb your home"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-2",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Airbnb your hotel"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-3",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Airbnb your experience"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-4",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Airbnb your service"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-5",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "AirCover for Hosts"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-6",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Hosting resources"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-7",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Community Centre"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-8",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Hosting responsibly"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-9",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Join a free hosting class"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer-airbnb",
          "items": [
            {
              "id": "footer-airbnb-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "body-sm"
              },
              "children": [
                "Airbnb"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-1",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "2026 Summer Release"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-2",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Newsroom"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-3",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Careers"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-4",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Investors"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-5",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Gift cards"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-6",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Refer a friend to try experiences"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-7",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Refer a friend to try services"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-8",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Airbnb.org emergency stays"
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "flex",
          "flex-wrap": "wrap",
          "align-items": "flex-start",
          "max-width": "calc(var(--spacing) * 360)",
          "margin-inline": "auto",
          "padding-block": "0 calc(var(--spacing) * 32)",
          "overflow": "clip"
        },
        "navigation": {
          "display": "contents"
        },
        "header": {
          "width": "calc(100% - calc(var(--spacing) * 64))",
          "margin-inline": "calc(var(--spacing) * 32)",
          "margin-block": "calc(var(--spacing) * 16) 0"
        },
        "categories": {
          "width": "calc(100% - calc(var(--spacing) * 64))",
          "margin-inline": "calc(var(--spacing) * 32)",
          "margin-block": "calc(var(--spacing) * 6) 0"
        },
        "destinations-1": {
          "width": "calc(100% - calc(var(--spacing) * 64))",
          "margin-inline": "calc(var(--spacing) * 32)",
          "margin-block": "calc(var(--spacing) * 8) 0",
          "display": "grid",
          "grid-template-columns": "repeat(6, calc(var(--spacing) * 32.75))",
          "column-gap": "calc(var(--spacing) * 16)",
          "row-gap": "calc(var(--spacing) * 1)"
        },
        "destinations-2": {
          "width": "calc(100% - calc(var(--spacing) * 64))",
          "margin-inline": "calc(var(--spacing) * 32)",
          "margin-block": "calc(var(--spacing) * 6) 0",
          "display": "grid",
          "grid-template-columns": "repeat(6, calc(var(--spacing) * 32.75))",
          "column-gap": "calc(var(--spacing) * 16)",
          "row-gap": "calc(var(--spacing) * 1)"
        },
        "destinations-3": {
          "width": "calc(100% - calc(var(--spacing) * 64))",
          "margin-inline": "calc(var(--spacing) * 32)",
          "margin-block": "calc(var(--spacing) * 6) 0",
          "display": "grid",
          "grid-template-columns": "repeat(6, calc(var(--spacing) * 32.75))",
          "column-gap": "calc(var(--spacing) * 16)",
          "row-gap": "calc(var(--spacing) * 1)"
        },
        "last-viewed-head": {
          "width": "calc(100% - calc(var(--spacing) * 64))",
          "margin-inline": "calc(var(--spacing) * 32)",
          "margin-block": "calc(var(--spacing) * 16) 0",
          "display": "flex",
          "justify-content": "space-between",
          "align-items": "center"
        },
        "last-viewed-cards": {
          "width": "calc(100% - calc(var(--spacing) * 64))",
          "margin-inline": "calc(var(--spacing) * 32)",
          "margin-block": "calc(var(--spacing) * 6) 0",
          "display": "grid",
          "grid-template-columns": "repeat(4, calc(var(--spacing) * 75.75))",
          "gap": "calc(var(--spacing) * 4)"
        },
        "explore-head": {
          "width": "calc(100% - calc(var(--spacing) * 64))",
          "margin-inline": "calc(var(--spacing) * 32)",
          "margin-block": "calc(var(--spacing) * 16) 0",
          "display": "flex",
          "justify-content": "space-between",
          "align-items": "center"
        },
        "explore-cards": {
          "width": "calc(100% - calc(var(--spacing) * 64))",
          "margin-inline": "calc(var(--spacing) * 32)",
          "margin-block": "calc(var(--spacing) * 6) 0",
          "display": "grid",
          "grid-template-columns": "repeat(4, calc(var(--spacing) * 79.75))",
          "gap": "calc(var(--spacing) * 4)"
        },
        "homes-head": {
          "width": "calc(100% - calc(var(--spacing) * 64))",
          "margin-inline": "calc(var(--spacing) * 32)",
          "margin-block": "calc(var(--spacing) * 16) 0",
          "display": "flex",
          "justify-content": "space-between",
          "align-items": "center"
        },
        "homes-cards": {
          "width": "calc(100% - calc(var(--spacing) * 64))",
          "margin-inline": "calc(var(--spacing) * 32)",
          "margin-block": "calc(var(--spacing) * 6) 0",
          "display": "grid",
          "grid-template-columns": "repeat(4, calc(var(--spacing) * 75.75))",
          "gap": "calc(var(--spacing) * 4)"
        },
        "footer-support": {
          "width": "calc(var(--spacing) * 49)",
          "margin-inline": "calc(var(--spacing) * 32) 0",
          "margin-block": "calc(var(--spacing) * 16) 0",
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 6)"
        },
        "footer-hosting": {
          "width": "calc(var(--spacing) * 37.25)",
          "margin-inline": "calc(var(--spacing) * 79.75) 0",
          "margin-block": "calc(var(--spacing) * 16) 0",
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 6)"
        },
        "footer-airbnb": {
          "width": "calc(var(--spacing) * 50.25)",
          "margin-inline": "calc(var(--spacing) * 79.75) 0",
          "margin-block": "calc(var(--spacing) * 16) 0",
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 6)"
        }
      },
      "media": []
    },
    {
      "name": "BookingConfirmation",
      "path": "/BookingConfirmation",
      "title": "Confirm and pay",
      "evidence": "Figma frame 344:2500 (my-website/figma/BookingConfirmation.png, BookingConfirmation.layers.xml, saved 2026-12-13); words from my-docs/inbox/Booking Confirmation.png and the specs; my-docs/specs/spec.md Story 2, FR-009–FR-013; plan.md BookingConfirmation",
      "responsive": "Figma draws one 1440px desktop frame; no breakpoints given. Content is at most 1440 wide and centred.",
      "sections": [
        {
          "id": "navigation",
          "tag": "div",
          "items": [
            {
              "id": "navigation-bar",
              "component": "Navigation",
              "props": {
                "logoHref": "/",
                "sticky": true
              },
              "states": [
                "default",
                "hover",
                "focus"
              ]
            }
          ]
        },
        {
          "id": "trail",
          "items": [
            {
              "id": "page-trail",
              "component": "BreadcrumbTrail",
              "props": {
                "items": [
                  {
                    "label": "Home",
                    "href": "/"
                  },
                  {
                    "label": "Listing Detail"
                  },
                  {
                    "label": "Booking Confirmation"
                  }
                ]
              },
              "states": [
                "default",
                "focus"
              ]
            }
          ]
        },
        {
          "id": "header",
          "items": [
            {
              "id": "page-title",
              "component": "Text",
              "props": {
                "as": "h1",
                "variant": "title"
              },
              "children": [
                "Confirm and pay"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "left",
          "items": [
            {
              "id": "discount-callout",
              "component": "DiscountCallout",
              "props": {},
              "children": [
                "Get $200 USD in Airbnb credit after your stay"
              ],
              "states": [
                "default",
                "static"
              ]
            },
            {
              "id": "pay-card-1",
              "component": "PaymentCard",
              "props": {
                "appearance": "raised",
                "step": 1,
                "title": "Choose when to pay",
                "options": [
                  {
                    "value": "now",
                    "label": "Pay $2,000 USD now"
                  },
                  {
                    "value": "klarna",
                    "label": "Pay in 4 payments with Klarna",
                    "description": "4 payments of $500 every 2 weeks for 6 weeks. Interest free.",
                    "linkLabel": "More Info"
                  }
                ],
                "defaultSelected": "now",
                "actionLabel": "Next"
              },
              "states": [
                "default",
                "static"
              ]
            },
            {
              "id": "pay-card-2",
              "component": "PaymentCard",
              "props": {
                "appearance": "outlined",
                "step": 2,
                "title": "Add a payment method"
              },
              "states": [
                "default",
                "static"
              ]
            },
            {
              "id": "pay-card-3",
              "component": "PaymentCard",
              "props": {
                "appearance": "outlined",
                "step": 3,
                "title": "Review your reservation"
              },
              "states": [
                "default",
                "static"
              ]
            }
          ]
        },
        {
          "id": "side",
          "items": [
            {
              "id": "popular-callout",
              "component": "Callout",
              "props": {
                "icon": "clock",
                "title": "this is a popular find"
              },
              "children": [
                "Hope’s place on Airbnb is being browsed by other guests."
              ],
              "states": [
                "default",
                "static"
              ]
            },
            {
              "id": "reservation-card",
              "component": "Card",
              "props": {
                "cardType": "reservation",
                "listingType": "Entire cabin",
                "title": "Glacier Pines Cabin (New Hot Tub Installed!)",
                "rating": "4.66",
                "reviewCount": "(110 reviews)",
                "superhost": true,
                "priceLines": [
                  {
                    "label": "500 x 5 nights",
                    "amount": "$2,500"
                  },
                  {
                    "label": "Long stay discount",
                    "amount": "$2,500"
                  },
                  {
                    "label": "Cleaning fee",
                    "amount": "$200"
                  },
                  {
                    "label": "Service fee",
                    "amount": "$0"
                  }
                ],
                "totalLabel": "Total (USD)",
                "total": "$2,400"
              },
              "states": [
                "default",
                "focus"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "flex",
          "flex-wrap": "wrap",
          "align-items": "flex-start",
          "max-width": "calc(var(--spacing) * 360)",
          "margin-inline": "auto",
          "padding-block": "0 calc(var(--spacing) * 40)"
        },
        "navigation": {
          "display": "contents"
        },
        "trail": {
          "width": "calc(100% - calc(var(--spacing) * 96))",
          "margin-inline": "calc(var(--spacing) * 48)",
          "margin-block": "calc(var(--spacing) * 13) 0"
        },
        "header": {
          "width": "calc(100% - calc(var(--spacing) * 96))",
          "margin-inline": "calc(var(--spacing) * 48)",
          "margin-block": "calc(var(--spacing) * 4) 0"
        },
        "left": {
          "width": "calc(var(--spacing) * 112.75)",
          "margin-inline": "calc(var(--spacing) * 48) 0",
          "margin-block": "calc(var(--spacing) * 12) 0",
          "display": "grid",
          "grid-template-rows": "calc(var(--spacing) * 14) auto auto auto",
          "row-gap": "calc(var(--spacing) * 6)",
          "align-items": "start"
        },
        "side": {
          "width": "calc(var(--spacing) * 119.25)",
          "margin-inline": "calc(var(--spacing) * 32) 0",
          "margin-block": "calc(var(--spacing) * 12) 0",
          "display": "flex",
          "flex-direction": "column",
          "align-items": "flex-start",
          "gap": "calc(var(--spacing) * 8)"
        }
      },
      "media": []
    }
  ]
}
```

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy, data and optional matching images | Home (344:2462): navigation, "Inspiration for future getaways", 7 tabs, 17 destinations + "Show More", Last Viewed / Explore experiences near you / Homes near you (4 cards each, "Show more" beside each title), footer Support / Hosting / Airbnb. Booking Confirmation (344:2500): navigation, trail, "Confirm and pay", discount callout, 3 payment cards, popular-find callout, reservation card. One stay: Groveland, California · Yosemite National Park · Oct 23 - 28 · $289 night · 4.91 | Destinations are laid out as 3 rows; each row shows the 6 names, then the 6 types under them. "Show More" sits in the names line of row 3 | No pictures: cards keep the grey picture box as in Figma (chosen in chat). Callout lead stays lower case "this is a popular find" (chosen in chat) |
| Parts, public props, eligible scope and versions | Catalog 2026-12-13: Navigation, Tabs, Card, BreadcrumbTrail, DiscountCallout, PaymentCard, Callout are student-reviewed (approved_scope); Text is an unchanged starter part. Link not used (chosen in chat) | Headings use Text `h1`/`h2` with the `title` variant; small words use `body-sm`, types use `tone="secondary"`. Text has no semibold preset, so bold Figma words show in the Text preset weight | Navigation re-reviewed by the student after revision 6 (scope `sticky` false/true, 2026-12-13); catalog hashes above are current |
| Routes, events, and real/demo outcomes | `/` and `/BookingConfirmation`. Logo → `/` (both pages). Last Viewed and Homes near you cards → `/BookingConfirmation`. Trail "Home" → `/`. Radios work as a pair (PaymentCard's own behaviour), not saved | No page bindings needed: every action is a part's own link or behaviour. Hearts, tabs, search pill, Host, globe, menu, "Listing Detail", "More Info", "Next", Explore cards, footer words: no action (chosen in chat). Tabs still switch the selected tab look (Tabs behaviour); every tab panel is empty | Heart toggle left out (chosen in chat) |
| Layout tokens, viewports and responsive behavior | Home: margins 128, bottom 128, sections 64, cards 16 apart, 4 per row, widest 1440 (specs); Figma card sizes 303 (default) and 319 (sleep), destination columns 131 / 64 apart, title→tabs 24, tabs→list 32, rows 24 apart, footer columns at 128 / 643 / 1111 with 24 between lines. Booking Confirmation: Figma spacing (chosen in chat): nav→trail 52, trail→title 16, title→content 48 (Figma 47), callout→card 1 32, cards 24 apart, columns 451 and 477 with 128 between, side callout→card 32; margins 192, bottom 160 | Both roots: one wrapping flex row, at most 1440 wide and centred; the navigation section uses `display: contents` so the Navigation part's own sticky works. Home root clips the Explore row that runs off the page (as in Figma). No breakpoints (none in the sources) | Card rows keep Figma sizes and run past the right margin (chosen in chat). Sticky bar: Navigation revision 6 (approved) |

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-01 | Card pictures: grey box as in Figma, or a Card change to show Groveland California.jpg | Q → A: keep the grey picture box (chosen in chat) | answered |
| Q-02 | Home card rows wider than the margins: keep Figma sizes or shrink | Q → A: keep Figma sizes (chosen in chat) | answered |
| Q-03 | Booking Confirmation spacing: Figma values or 32 everywhere | Q → A: Figma values; 47 → 48 (chosen in chat) | answered |
| Q-04 | Sticky bar without a layer is covered by cards while scrolling | Q → A: Navigation revision 6 adds a sticky setting ("Approve revision 6", chosen in chat) | answered |

Verification after generation: `pnpm ai:check-page Home`, `pnpm ai:check-page BookingConfirmation`, `pnpm typecheck`, `pnpm ds:guard`, `pnpm web:build`, `pnpm web:compare`; browser: direct entry and refresh on both routes, logo/card/trail links, back/forward, radios, sticky bar while scrolling. A static pass is READY_FOR_REVIEW.
