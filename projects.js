/* Your projects. Edit the text here, or add another { ... } block and the page builds itself.
   theme: page, panel, lines, text, soft text, accent, text on accent
   layout: "full" = one image per row, "two" = side by side, "split" = image beside text,
           "video" = a phone recording with captions, "steps" = a row of short steps, "cards" = image, title and text.
           "pixio-wall" and "pixio-mixer" are only for Project Pixio; their pictures are listed in pixio.js.
           "youtube" = an embedded YouTube video, "clip" = a wide looping screen recording.
           "prompt", "path", "pair" and "campaign" are for Shop the Squad: the case study question, a numbered path beside
           two pictures, two pictures side by side with the rest full width, and the campaign's five steps.
           "process", "tracks", "capture", "trio" and "feature" are for Legal Memory Agent: step cards, a two-row diagram,
           numbered steps with a picture or code, three short steps with small pictures, and a short flow with a row of labels.
           "field", "voices", "notes", "led", "folks", "scale", "words" and "phones" are for Badger Mart: the store map, quotes,
           sticky notes by theme, problems to ideas, personas, semantic differential scale, desirability words and app screens.
   Any layout can also have an "intro" under its title. "two" can have "below": true to put captions under the images */
const PROJECTS = [
  {
    "slug": "stocked",
    "title": "Stocked",
    "line": "A Grocery App That Remembers Your List and Your Diet",
    "thumb": "img/projects/thumb-stocked.webp",
    "theme": [
      "#0f3d2a",
      "#17543a",
      "#2f7a57",
      "#ffffff",
      "#c4e0d0",
      "#ffd766",
      "#2b2100"
    ],
    "tags": [
      "UX Research",
      "App Design",
      "Figma",
      "Prototyping"
    ],
    "text": [
      "For my human-computer interaction class, my team studied how college students shop for groceries. We watched three students do their real shopping, two in an app and one walking through the store, and asked questions as they went. Their lists lived in a notes app or in their heads, and one of them could only find out what he could eat by reading labels.",
      "We turned what we saw into two features: a shopping list built into the app, and a dietary filter you set once. We sketched them, built a Figma prototype, and tested it with three people.",
      "After the class ended, I took what we learned and designed Stocked, a new version of the app, in Figma, then built it so you can actually use it. It's a concept, and this version hasn't been tested with users yet."
    ],
    "facts": [
      [
        "Role",
        "UX Research & Design"
      ],
      [
        "Team",
        "Justin Buschke, Lochlainn Whale, and me"
      ],
      [
        "Year",
        "Fall 2026"
      ],
      [
        "Tools",
        "Figma, HTML, CSS, JavaScript"
      ]
    ],
    "live": "https://adamwilson24.github.io/stocked/",
    "parts": [
      {
        "layout": "video",
        "title": "See it work",
        "video": {
          "src": "img/projects/stocked-demo.mp4",
          "poster": "img/projects/stocked-demo-poster.webp",
          "w": 720,
          "h": 1566,
          "alt": "Screen recording of the Stocked app. Someone opens the shopping list, taps Noodles, turns on the gluten-free filter, adds rice noodles, and sees noodles checked off the list."
        },
        "steps": [
          [
            0,
            "Start from the list",
            "Tap an item to search for it."
          ],
          [
            4.4,
            "Filter once",
            "Turn on gluten-free, and only food that fits stays."
          ],
          [
            8.4,
            "It checks itself off",
            "Add the noodles, and the list and total update."
          ]
        ]
      },
      {
        "layout": "steps",
        "title": "How we got there",
        "steps": [
          [
            "Watch",
            "Three students, shopping for real"
          ],
          [
            "Sort",
            "Every observation, grouped by theme"
          ],
          [
            "Prioritize",
            "What matters most, in the center"
          ],
          [
            "Sketch",
            "Storyboards, then screens"
          ],
          [
            "Test",
            "Two tasks, three people"
          ],
          [
            "Redesign",
            "A new app in Figma and code"
          ]
        ]
      },
      {
        "layout": "two",
        "title": "Watch: contextual inquiry",
        "intro": "We watched three students do their real grocery shopping.",
        "images": [
          {
            "src": "img/projects/stocked-model-home.webp",
            "w": 1000,
            "h": 1000,
            "alt": "Hand-drawn floor plan of one shopper's apartment, showing the path from checking the fridge, to ordering on the couch, to picking up the delivery at the door",
            "cap": "One shopper's path through home"
          },
          {
            "src": "img/projects/stocked-model-pressures.webp",
            "w": 1000,
            "h": 1000,
            "alt": "Hand-drawn diagram of what shapes student shoppers: price, travel, time, store competition, and health",
            "cap": "What shapes the decisions"
          }
        ]
      },
      {
        "layout": "full",
        "title": "Sort: affinity diagram",
        "intro": "We grouped what we saw into eight themes.",
        "images": [
          {
            "src": "img/projects/stocked-affinity.webp",
            "w": 1800,
            "h": 1000,
            "alt": "Affinity diagram with eight themes: planning, browsing, dietary restrictions, budget, delivery, inventory, convenience, and opinions of apps. Notes are colored by shopper. Examples: no written list, restrictions caught only by checking the label, buys extra products to get free delivery",
            "cap": "A selection from our affinity diagram"
          }
        ]
      },
      {
        "layout": "full",
        "title": "Prioritize: bullseye diagram",
        "intro": "The closer to the center, the more it mattered.",
        "images": [
          {
            "src": "img/projects/stocked-bullseye.webp",
            "w": 1800,
            "h": 1330,
            "alt": "Bullseye diagram with three rings. Closest to the center: referring to a list on a phone, reordering past items, meal ideas from the shelf, payment presets, and tracking the pantry in his head. Kitchen size, store hours, and delivery errors sit in the outer ring",
            "cap": "A selection from our bullseye"
          }
        ]
      },
      {
        "layout": "two",
        "title": "Sketch: storyboards and screens",
        "intro": "We drew the problems first, then the screens.",
        "images": [
          {
            "src": "img/projects/stocked-storyboard-list.webp",
            "w": 1080,
            "h": 1080,
            "alt": "Four-panel storyboard: a student makes a list in his head at home, walks to the store, and forgets it in the aisles",
            "cap": "The list you forget"
          },
          {
            "src": "img/projects/stocked-storyboard-diet.webp",
            "w": 1080,
            "h": 1080,
            "alt": "Four-panel storyboard: a shopper scrolls to find a lactose-free dessert, turns on a lactose-free setting, and finds one right away",
            "cap": "The label you have to hunt for"
          }
        ]
      },
      {
        "layout": "full",
        "images": [
          {
            "src": "img/projects/stocked-sketch.webp",
            "w": 1620,
            "h": 1773,
            "alt": "Hand-drawn sketches of six app screens with arrows between them: main screen, dietary preferences, reorder, list, checkout, and order tracking",
            "cap": "Then the whole app, on paper"
          }
        ]
      },
      {
        "layout": "cards",
        "title": "Test: usability testing",
        "intro": "Three people tried our prototype. These are the fixes that came out of it.",
        "cards": [
          {
            "src": "img/projects/stocked-fix-list.webp",
            "w": 900,
            "h": 540,
            "alt": "Stocked shopping list with Avocado typed into the Add an item field",
            "title": "Add your own items",
            "text": "“How do I add to it?”"
          },
          {
            "src": "img/projects/stocked-fix-chip.webp",
            "w": 900,
            "h": 540,
            "alt": "Stocked home screen with two filters on, labeled Lactose-free and Almond-free",
            "title": "Clearer filter names",
            "text": "“Why is it filtering for almonds?”"
          },
          {
            "src": "img/projects/stocked-fix-row.webp",
            "w": 900,
            "h": 540,
            "alt": "Stocked dietary preferences with large rows for Lactose-free, Gluten-free, Vegan, and Nuts",
            "title": "Bigger tap targets",
            "text": "Testers tapped the name, not the checkbox."
          },
          {
            "src": "img/projects/stocked-fix-toast.webp",
            "w": 900,
            "h": 540,
            "alt": "Stocked message reading Rice noodles added and checked off your list, above the updated total",
            "title": "Feedback on every add",
            "text": "Nothing showed that an item was added."
          }
        ]
      },
      {
        "layout": "full",
        "title": "Redesign: Stocked in Figma",
        "intro": "The new app, designed as 25 connected screens.",
        "images": [
          {
            "src": "img/projects/stocked-figma.webp",
            "w": 2520,
            "h": 1551,
            "alt": "Figma board with 25 Stocked screens in three rows: finding noodles with the list, the list checking itself off, and reordering and checking out",
            "cap": "All 25 screens"
          },
          {
            "src": "img/projects/stocked-find.webp",
            "w": 1800,
            "h": 1270,
            "alt": "Three Stocked screens: Home, search results for noodles with the gluten-free filter on, and the shopping list with noodles checked off",
            "cap": "Find it, filter it, and it checks itself off"
          },
          {
            "src": "img/projects/stocked-checkout.webp",
            "w": 1800,
            "h": 1270,
            "alt": "Three Stocked screens: a cart warning that sourdough contains wheat, past orders to reorder, and the order confirmation",
            "cap": "A cart that knows your diet"
          }
        ]
      }
    ]
  },
  {
    "slug": "shop-the-squad",
    "title": "Shop the Squad",
    "line": "Turning Athlete Social Posts Into a Shoppable Page",
    "thumb": "img/projects/thumb-shop-the-squad.webp",
    "theme": [
      "#1b1238",
      "#2b1f55",
      "#40327a",
      "#ffffff",
      "#c9c0ea",
      "#ff7ab8",
      "#2a0a1c"
    ],
    "tags": [
      "Case Study Winner",
      "E-Commerce",
      "UI Design",
      "Under Armour"
    ],
    "text": [
      "During my summer 2026 internship at Under Armour, the interns split into teams for a case study competition: come up with one bold strategy to win the team sport athlete. My team's answer was a campaign called Her Game. Her Armour. It turns female college athletes from wearers into creators.",
      "We won. Out of all the intern teams, ours was chosen, and we had the opportunity to present the campaign to Under Armour's Executive Leadership Team. They gave us feedback and talked with us about bringing these ideas into the business.",
      "I was in charge of the e-commerce side of the campaign: Shop the Squad, a new UA.com page where every athlete post sits next to the products in it. I took it from a notebook sketch to a prototype."
    ],
    "facts": [
      [
        "Role",
        "E-Commerce Lead"
      ],
      [
        "Deliverable",
        "UA.com Page, Product Modal & Prototype"
      ],
      [
        "Year",
        "Summer 2026"
      ],
      [
        "Result",
        "Won, Presented to Executive Leadership"
      ]
    ],
    "parts": [
      {
        "layout": "prompt",
        "title": "The prompt",
        "quote": "What is one bold, differentiated strategy Under Armour should pursue to win the team sport athlete?",
        "answers": [
          [
            "Explain the strategy in simple, clear terms",
            "Turn female college athletes from wearers into creators"
          ],
          [
            "Name two key investments to make it happen",
            "A new page on UA.com and dedicated in-store space"
          ],
          [
            "Show it in at least two channels: e‑commerce, wholesale or owned retail",
            "E‑commerce and owned retail"
          ]
        ]
      },
      {
        "layout": "path",
        "title": "The problem",
        "intro": "Shoppers were seeing outfits they wanted in athlete posts, but nothing connected the post to the product. This was the path they had:",
        "images": [
          {
            "src": "img/projects/sts-phone-post.webp",
            "w": 900,
            "h": 1200,
            "alt": "Someone holding a phone that shows an athlete wearing an Under Armour outfit in a social media post",
            "cap": "The post"
          },
          {
            "src": "img/projects/sts-phone-ua.webp",
            "w": 900,
            "h": 1200,
            "alt": "The same person now on the Under Armour home page, with no sign of the outfit",
            "cap": "UA.com"
          }
        ],
        "steps": [
          "See an athlete’s post on Instagram or TikTok",
          "Like the outfit, but find no product details",
          "Leave the app and go to UA.com",
          "Search for what it might be called",
          "Guess at the style, color and name",
          "Give up. Most people do."
        ]
      },
      {
        "layout": "pair",
        "title": "From sketch to screen",
        "images": [
          {
            "src": "img/projects/sts-sketch.webp",
            "w": 1600,
            "h": 900,
            "alt": "Hand-drawn notebook sketch of the Shop the Squad page layout",
            "cap": "1. Notebook sketch"
          },
          {
            "src": "img/projects/sts-first-design.webp",
            "w": 1086,
            "h": 724,
            "alt": "First design of the Shop the Squad page, with upvotes, comments and shares beside each post",
            "cap": "2. First design, with votes and comments"
          },
          {
            "src": "img/projects/sts-landing.webp",
            "w": 1383,
            "h": 922,
            "alt": "Final Shop the Squad landing page: athlete posts with the products in each one listed beside them and a save button on every post",
            "cap": "3. Final landing page, with saved posts instead"
          },
          {
            "src": "img/projects/sts-product-modal.webp",
            "w": 1383,
            "h": 922,
            "alt": "Product modal opened from a post, with photos, color and size options, and Add to Bag",
            "cap": "4. Product modal, opened right from the post"
          }
        ]
      },
      {
        "layout": "clip",
        "title": "See it in motion",
        "video": {
          "src": "img/projects/sts-demo.mp4",
          "poster": "img/projects/sts-demo-poster.webp",
          "w": 1600,
          "h": 848,
          "alt": "Screen recording of the Shop the Squad prototype, scrolling through athlete posts with the matching products beside each one"
        }
      },
      {
        "layout": "two",
        "images": [
          {
            "src": "img/projects/sts-save-post.webp",
            "w": 1160,
            "h": 566,
            "alt": "Close-up of the save post button",
            "cap": "Save a post"
          },
          {
            "src": "img/projects/sts-saved-posts.webp",
            "w": 1160,
            "h": 566,
            "alt": "Close-up of the My Saved Posts link",
            "cap": "View saved"
          },
          {
            "src": "img/projects/sts-filter.webp",
            "w": 1160,
            "h": 566,
            "alt": "Close-up of the filter by sport menu",
            "cap": "Filter by sport"
          },
          {
            "src": "img/projects/sts-add-to-bag.webp",
            "w": 1160,
            "h": 566,
            "alt": "Close-up of size options and the Add to Bag button",
            "cap": "Add to bag"
          }
        ],
        "title": "Key interactions",
        "below": true
      },
      {
        "layout": "campaign",
        "title": "The campaign",
        "images": [
          {
            "src": "img/projects/sts-campaign.webp",
            "w": 1920,
            "h": 1080,
            "alt": "Title slide of our presentation: Under Armour, Her Game. Her Armour.",
            "cap": "The opening slide of our presentation"
          },
          {
            "src": "img/projects/sts-retail.webp",
            "w": 1448,
            "h": 1086,
            "alt": "Concept image of an Under Armour store display with an athlete spotlight, a wall of athlete posts and a QR code to shop online",
            "cap": "In-store spotlight concept"
          },
          {
            "src": "img/projects/sts-athlete.webp",
            "w": 561,
            "h": 701,
            "alt": "Concept image of a featured athlete in front of a wall that reads Her Game. Her Armour.",
            "cap": "Featured athlete concept"
          }
        ],
        "idea": "Celebrate the women already playing in Under Armour, and let them show the gear themselves.",
        "steps": [
          {
            "icon": "target",
            "title": "Define",
            "text": "Partner with college teams under one hashtag, #HerArmour."
          },
          {
            "icon": "mega",
            "title": "Launch",
            "text": "Athletes post their looks on Instagram and TikTok."
          },
          {
            "icon": "bag",
            "title": "Shop",
            "text": "Their posts become a shoppable page on UA.com.",
            "mine": "My part"
          },
          {
            "icon": "star",
            "title": "Select",
            "text": "One standout athlete is chosen and gets her own photo shoot."
          },
          {
            "icon": "shop",
            "title": "Activate",
            "text": "She is featured in an in-store spotlight."
          }
        ],
        "cycle": {
          "note": "The same five steps repeat every season:",
          "rows": [
            [
              "Summer",
              "Fall"
            ],
            [
              "Winter",
              "Spring"
            ]
          ]
        },
        "quote": [
          "This would make me feel seen, supported, and encouraged by a brand like UA.",
          "A UA team sport athlete, on our idea"
        ]
      },
      {
        "layout": "split",
        "title": "The result: we won",
        "images": [
          {
            "src": "img/projects/sts-team.webp",
            "w": 1200,
            "h": 1623,
            "alt": "Adam and his five case study teammates in front of the Under Armour logo",
            "cap": "Mia Hilton, Luca Sturm, Olivia Levitt, Audrey Devine, Elisabeth Eaddy, and me"
          }
        ],
        "note": "Our team won the case study competition over every other intern team. We then presented the campaign to the Executive Leadership Team, heard their feedback, and talked about how the ideas could be put to work in the business."
      }
    ]
  },
  {
    "slug": "project-pixio",
    "title": "Project Pixio",
    "line": "3D NFT Collection & Brand",
    "thumb": "img/projects/thumb-project-pixio.webp",
    "theme": [
      "#22255f",
      "#32367f",
      "#4a4fa6",
      "#ffffff",
      "#c6c9f0",
      "#ffc21a",
      "#2b2100"
    ],
    "tags": [
      "3D Design",
      "Web3",
      "Branding",
      "Community"
    ],
    "text": [
      "Project Pixio was an NFT project I conceived, designed, and built on my own over more than a year. I modeled every character and trait in 3D, rendered the full collection with metadata and rarity tiers for each item, built the website and its wallet connection, and grew a community around the brand — including collecting whitelist members ahead of launch.",
      "I never actually minted the collection. Everything was built and ready, but the mint itself never happened.",
      "What I got out of it was a huge jump in my design skills. Most of that year was spent in Blender: modeling, texturing, and lighting dozens of heads, hoodies, and accessories, then rendering them into one consistent collection. From logo design to tokenomics, every decision was mine."
    ],
    "facts": [
      [
        "Role",
        "Solo Creator"
      ],
      [
        "Tools",
        "Blender, Solidity, React, Ethers.js"
      ],
      [
        "Timeline",
        "1+ Year"
      ],
      [
        "Status",
        "Built, Never Minted"
      ]
    ],
    "live": "https://adamwilson24.github.io/projectpixio.github.io/",
    "parts": [
      {
        "layout": "pixio-wall",
        "title": "The collection"
      },
      {
        "layout": "pixio-mixer",
        "title": "Build a Pixio",
        "intro": "Mix the real traits from the collection. There are 4.9 million combinations."
      },
      {
        "layout": "full",
        "images": [
          {
            "src": "img/projects/pixio-blender.webp",
            "w": 1800,
            "h": 1107,
            "alt": "Blender workspace showing a gift-box-headed character model, the trait collections list, and the material node editor",
            "cap": "Modeling a character — trait collections on the right, materials below"
          }
        ],
        "title": "In Blender"
      },
      {
        "layout": "full",
        "images": [
          {
            "src": "img/projects/pixio-web.webp",
            "w": 1600,
            "h": 818,
            "alt": "Project Pixio minting website screenshot",
            "cap": "Website with wallet connection"
          }
        ],
        "title": "The website"
      },
      {
        "layout": "split",
        "title": "The logo",
        "images": [
          {
            "src": "img/projects/pixio-logo.webp",
            "w": 900,
            "h": 900,
            "alt": "Project Pixio logo: two mirrored letter Ps forming the sides of a black cube on a yellow background",
            "cap": ""
          }
        ],
        "note": "Two mirrored Ps, for Project Pixio, wrap around the corner to form the sides of a cube, the same shape as every character's head. The opening in each P doubles as an eye, so the logo also reads as a Pixio's face."
      }
    ]
  },
  {
    "slug": "badger-mart",
    "title": "Badger Mart Order-Ahead",
    "line": "Studying a Campus Market to Skip the Line",
    "thumb": "img/projects/thumb-badger-mart.webp",
    "theme": [
      "#f8ecdc",
      "#fffaf2",
      "#e3cfb8",
      "#2b1d1a",
      "#6b5650",
      "#b5152f",
      "#ffffff"
    ],
    "tags": [
      "UX Research",
      "Design Ethnography",
      "Personas",
      "App Design"
    ],
    "text": [
      "Badger Marts are small campus markets at UW–Madison, and between classes they get packed. For the second half of my human-computer interaction class, my team set out to understand why and design a better way to use them.",
      "We watched a market during its rush and its quiet time, interviewed three students, and sorted everything we learned to find the real problems. From there we built three personas, came up with six ideas, and let students tell us which one to design.",
      "The winner was the simplest idea: an app that shows how busy each market is and lets you order ahead. It's a concept, and it isn't connected to the real Badger Marts."
    ],
    "facts": [
      [
        "Role",
        "UX Research & Design"
      ],
      [
        "Team",
        "Justin Buschke, Lochlainn Whale, and me"
      ],
      [
        "Year",
        "Fall 2026"
      ],
      [
        "Methods",
        "Ethnography, Interviews, Personas, Desirability Testing"
      ]
    ],
    "parts": [
      {
        "layout": "clip",
        "title": "See how it plays out",
        "intro": "Our scenario follows Gavin, one of our personas. The scenes are AI-generated.",
        "video": {
          "src": "img/projects/bm-scenario.mp4",
          "poster": "img/projects/bm-scenario-poster.webp",
          "w": 1600,
          "h": 900,
          "alt": "Video scenario. Gavin has ten minutes between classes and finds a line out the door at the market. He checks how busy each market is in the app, reorders his usual club wrap, pays with his student account, sees it is ready at Shelf 3, walks past the line, picks it up, and makes it to class on time."
        }
      },
      {
        "layout": "field",
        "title": "Design ethnography",
        "intro": "We were flies on the wall. Each of us spent about an hour in the Ingraham Hall market, around noon and 1 p.m., watching and taking notes without stepping in.",
        "image": {
          "src": "img/projects/bm-fly-on-the-wall.webp",
          "w": 1800,
          "h": 999,
          "alt": "Photo from a table in the market: a customer waits against a wall with a bag of chips while others look through the drink fridges and a worker stands behind the counter. Faces are blurred.",
          "cap": "Fly on the wall observation"
        },
        "mapnote": "Where the store broke down",
        "stats": [
          [
            "50–75",
            "customers in one visit"
          ],
          [
            "3",
            "workers running the store"
          ],
          [
            "30 sec",
            "for each checkout"
          ],
          [
            "5 min",
            "wait for a toasted sandwich"
          ]
        ],
        "spots": [
          [
            "The checkout line blocks the snacks",
            "At busy times it ran alongside the shelves, so people waiting and people shopping needed the same spot."
          ],
          [
            "Nobody knows where to wait",
            "There was no marked spot for hot food orders, so people stood in front of the fridges."
          ],
          [
            "The fridges jam up",
            "Most people came for something cold, then stopped to read labels and look through the options."
          ],
          [
            "Restocking blocks pickup",
            "A supply cart sat right where people wait for their sandwiches."
          ],
          [
            "The tables are always taken",
            "As soon as someone left, someone else sat down. Most customers were alone."
          ],
          [
            "The second register goes unnoticed",
            "Staff opened it when the line got long, then had to tell people it was there."
          ]
        ]
      },
      {
        "layout": "voices",
        "title": "What students told us",
        "intro": "We also interviewed three students about how they use the markets.",
        "quotes": [
          [
            "If it's more than five to ten people, I usually would not wait",
            "On seeing a long line"
          ],
          [
            "There was a line to basically get in, and then there's a line for the cashier",
            "On going at lunchtime"
          ],
          [
            "Usually I only have like 10 minutes, 15 minutes tops",
            "On time between classes"
          ]
        ]
      },
      {
        "layout": "process",
        "title": "How we analyzed it",
        "steps": [
          {
            "icon": "target",
            "title": "Review",
            "text": "We went back through our field notes and interviews and marked what mattered."
          },
          {
            "icon": "grid",
            "title": "Group",
            "text": "We sorted 78 interview notes into seven themes on an affinity diagram."
          },
          {
            "icon": "map",
            "title": "Model",
            "text": "We mapped the space, the steps people take, and how people affect each other."
          },
          {
            "icon": "check",
            "title": "Decide",
            "text": "We picked the problems worth solving and turned them into ideas."
          }
        ]
      },
      {
        "layout": "notes",
        "title": "78 notes, seven themes",
        "intro": "Each square is one sticky note. The biggest group was about the space itself: crowded, not enough room by the coolers, and tables that are often full.",
        "themes": [
          [
            "Physical space",
            5,
            7,
            6
          ],
          [
            "Interactions",
            10,
            3,
            2
          ],
          [
            "Convenience",
            4,
            3,
            5
          ],
          [
            "Item options",
            5,
            2,
            2
          ],
          [
            "Budget",
            1,
            4,
            3
          ],
          [
            "Time of day",
            1,
            4,
            3
          ],
          [
            "Planning",
            0,
            6,
            2
          ]
        ],
        "key": [
          "Interview 1",
          "Interview 2",
          "Interview 3"
        ],
        "image": {
          "src": "img/projects/bm-affinity.webp",
          "w": 2600,
          "h": 844,
          "alt": "Our affinity diagram: 78 colored sticky notes sorted under Convenience, Budget, Hourly availability, Physical space, Planning, Item options and Interactions",
          "cap": "Our affinity diagram (click to read the notes)"
        }
      },
      {
        "layout": "led",
        "title": "From problems to ideas",
        "rows": [
          [
            "Long, slow lines and a wait for hot food",
            "An app to order ahead"
          ],
          [
            "Crowds around the fridges just to buy one drink",
            "A smart fridge or drink machine with no checkout"
          ],
          [
            "Students can't easily see their Wiscard balance",
            "Show the balance at the register"
          ]
        ]
      },
      {
        "layout": "folks",
        "title": "Three personas",
        "intro": "We turned the patterns in our research into three made-up students, so every idea had to work for someone specific.",
        "people": [
          {
            "face": "a",
            "name": "Alyssa",
            "who": "19, freshman in biology. Lives in the dorms and works on campus.",
            "quote": "With my busy schedule, sometimes there is no better option than a quick lunch at Badger Market.",
            "needs": "A meal between classes without being late.",
            "stops": "When the market is busy, it takes too long.",
            "full": {
              "quote": "With my busy schedule, sometimes there is no better option than a quick lunch at Badger Market. Convenience usually takes precedence over healthy or high-quality food.",
              "facts": [
                [
                  "Age",
                  "19"
                ],
                [
                  "Studies",
                  "Biology, freshman"
                ],
                [
                  "Lives",
                  "Student dorms"
                ],
                [
                  "Works",
                  "Part-time campus job"
                ],
                [
                  "Income",
                  "About $200 a week"
                ]
              ],
              "sections": [
                [
                  "Short bio",
                  "Alyssa balances a busy class schedule with her part-time job. She is an in-state student on scholarship."
                ],
                [
                  "Lifestyle and values",
                  "When not studying or working, she plays sports or spends time with friends. She works hard to keep her scholarship and afford school, and wants to go into nursing."
                ],
                [
                  "Technology",
                  "She grew up with the modern internet and is comfortable with technology. She likes wearing her headphones and often uses Siri during the day."
                ],
                [
                  "Goals",
                  [
                    "Get a meal between classes",
                    "Make it to class on time",
                    "Get into nursing school and graduate",
                    "Convenience and health come first"
                  ]
                ],
                [
                  "Barriers",
                  [
                    "Busy schedule and not many lunch options",
                    "Stress, and no time to prioritize health",
                    "Prepared food is often unhealthy",
                    "A busy market can take too long"
                  ]
                ],
                [
                  "Uses of the space",
                  "She shops alone and in a rush, usually for a cold meal, and rarely stays after ordering. She prefers not to interact with others and values speed."
                ]
              ]
            }
          },
          {
            "face": "g",
            "name": "Gavin",
            "who": "20, sophomore in biochemistry. Lives off campus and works part time.",
            "quote": "I don't go there for the food. I usually just go there because it's like a convenient spot to sit down.",
            "needs": "To eat and rest for 10 to 15 minutes without spending much.",
            "stops": "High prices, crowds and uncomfortable seats.",
            "full": {
              "quote": "I don't go there for the food. I usually just go there because it's like a convenient spot to sit down.",
              "facts": [
                [
                  "Age",
                  "20"
                ],
                [
                  "Studies",
                  "Biochemistry, sophomore"
                ],
                [
                  "Lives",
                  "Off-campus apartment"
                ],
                [
                  "Works",
                  "Part-time job"
                ],
                [
                  "Income",
                  "About $150 a week"
                ]
              ],
              "sections": [
                [
                  "Goals and needs",
                  [
                    "Eat and rest between classes",
                    "Get to class or work on time",
                    "Save money on food",
                    "Cheaper food and comfier seats"
                  ]
                ],
                [
                  "Typical day",
                  [
                    "Packs a peanut butter sandwich",
                    "Classes Tuesday and Thursday in the biochem building",
                    "10 to 15 minute lunch break at the Badger Mart",
                    "Then class or work"
                  ]
                ],
                [
                  "Frustrations",
                  [
                    "Food is overpriced",
                    "Seats are uncomfortable",
                    "The room is kind of dark",
                    "Setting up apps is annoying"
                  ]
                ],
                [
                  "Current solutions",
                  [
                    "Brings his own lunch",
                    "Uses the market just to sit",
                    "Sometimes buys the club wrap",
                    "Scrolls Reels or plays games"
                  ]
                ],
                [
                  "Likes and dislikes",
                  [
                    "Likes deals and quick stops",
                    "Dislikes high prices and crowds",
                    "Enjoys mobile games and hanging out with friends"
                  ]
                ],
                [
                  "Technology",
                  "On his phone a lot, mostly Instagram and Clash Royale. He heard about the Goody Bag app but never set it up."
                ]
              ]
            }
          },
          {
            "face": "j",
            "name": "Jordan",
            "who": "20, sophomore in kinesiology. Lives off campus and works at the Bakke gym.",
            "quote": "If I knew what was in stock and how long the line was, I'd be way more likely to stop in.",
            "needs": "A quick drink or snack, and to know if a stop is worth it.",
            "stops": "Long lines and empty shelves. If it looks bad, he leaves.",
            "full": {
              "quote": "If I knew what was in stock and how long the line was, I'd be way more likely to stop in.",
              "facts": [
                [
                  "Age",
                  "20"
                ],
                [
                  "Studies",
                  "Kinesiology, sophomore"
                ],
                [
                  "Lives",
                  "Off-campus apartment with roommates"
                ],
                [
                  "Works",
                  "Part time at the Bakke Recreation & Wellbeing Center"
                ],
                [
                  "Income",
                  "About $170 a week"
                ]
              ],
              "sections": [
                [
                  "At a glance",
                  "Jordan often stops at Badger Mart after workouts or between commitments. High prices, long lines and not knowing what is in stock affect whether he goes in."
                ],
                [
                  "Background and behaviors",
                  "He goes for convenience: a Gatorade, energy drink, protein bar or snack. If the line looks long or the shelves seem picked over, he often leaves."
                ],
                [
                  "Goals and needs",
                  [
                    "Get a drink or snack fast between commitments",
                    "Know whether a stop is worth the time",
                    "Find decent options without overspending"
                  ]
                ],
                [
                  "Frustrations",
                  [
                    "Prices feel high compared with other stores",
                    "Lines during rush times",
                    "Limited or inconsistent healthier options"
                  ]
                ],
                [
                  "Typical day",
                  [
                    "Morning class or lab",
                    "Workout or shift at Bakke in the afternoon",
                    "Short break before studying, class or work",
                    "Stops for a quick drink or snack"
                  ]
                ],
                [
                  "Current solutions",
                  [
                    "Brings snacks from home when possible",
                    "Chooses the closest location",
                    "Skips the stop if the line looks too long"
                  ]
                ],
                [
                  "Likes and dislikes",
                  [
                    "Likes quick stops, cold drinks and clear prices",
                    "Dislikes crowds, empty shelves and high prices",
                    "Enjoys lifting, intramurals and seeing friends"
                  ]
                ],
                [
                  "Technology and design opportunities",
                  [
                    "Uses apps, QR codes and mobile ordering",
                    "Would check stock, prices and busy times",
                    "Wants a simpler grab-and-go checkout"
                  ]
                ]
              ]
            }
          }
        ]
      },
      {
        "layout": "scale",
        "title": "Semantic differential scale",
        "intro": "We ran a speed dating session with three students. They read a short scenario for each of our six ideas, then rated it from −3 to 3 on five scales. Pick an idea to see its average ratings. The small dots are the other five.",
        "pairs": [
          [
            "Slow",
            "Fast"
          ],
          [
            "Confusing",
            "Easy to understand"
          ],
          [
            "Stressful",
            "Calming"
          ],
          [
            "Useless",
            "Useful"
          ],
          [
            "Would never use",
            "Would use every week"
          ]
        ],
        "ideas": [
          [
            "Order-ahead app",
            2.67,
            [
              3,
              3,
              2.33,
              3,
              2
            ]
          ],
          [
            "Grab & go smart fridge",
            2.27,
            [
              3,
              2.33,
              1.33,
              2.67,
              2
            ]
          ],
          [
            "Wiscard balance display",
            2.07,
            [
              0.67,
              3,
              2.33,
              2,
              2.33
            ]
          ],
          [
            "Drink vending machine",
            1.93,
            [
              2.67,
              1,
              1.33,
              2.67,
              2
            ]
          ],
          [
            "Tap-in kiosk app",
            1.8,
            [
              2.33,
              2.33,
              -0.67,
              3,
              2
            ]
          ],
          [
            "Social table alerts",
            1.4,
            [
              1.33,
              1.33,
              2,
              1.67,
              0.67
            ]
          ]
        ]
      },
      {
        "layout": "words",
        "title": "Desirability testing",
        "intro": "Next, each student picked five words for every idea from a list of 30, based on Microsoft's Product Reaction Cards. Each block is one word, and the most common ones are listed with it. Then they ranked all six ideas.",
        "key": [
          "Positive",
          "Neutral",
          "Negative"
        ],
        "ideas": [
          [
            "Order-ahead app",
            10,
            5,
            0,
            "Relevant, convenient, useful"
          ],
          [
            "Wiscard balance display",
            10,
            3,
            2,
            "Clear, convenient, easy to use"
          ],
          [
            "Tap-in kiosk app",
            9,
            2,
            4,
            "Time-saving, relevant"
          ],
          [
            "Grab & go smart fridge",
            8,
            3,
            4,
            "Intimidating, fast, time-saving"
          ],
          [
            "Social table alerts",
            8,
            2,
            5,
            "Comfortable, innovative"
          ],
          [
            "Drink vending machine",
            7,
            3,
            5,
            "Innovative, advanced"
          ]
        ],
        "learned": [
          [
            "Simple beat high-tech",
            "All three students ranked the order-ahead app first, and nobody picked a negative word for it."
          ],
          [
            "Fast isn't enough",
            "The smart fridge tied for fastest, but all three called it intimidating."
          ],
          [
            "Useful isn't always fast",
            "The balance display scored lowest for speed, but highest for \"would use every week.\""
          ]
        ]
      },
      {
        "layout": "phones",
        "title": "The order-ahead app",
        "screens": [
          {
            "image": {
              "src": "img/projects/bm-app-markets.webp",
              "w": 720,
              "h": 1530,
              "alt": "App screen listing three markets with their current wait: Biochem 9 minutes, Ingraham 5, Union South 1",
              "cap": "See the wait"
            },
            "title": "See the wait",
            "text": "Know how long the line is before you walk over."
          },
          {
            "image": {
              "src": "img/projects/bm-app-menu.webp",
              "w": 720,
              "h": 1530,
              "alt": "App screen with your usual order, a club wrap, at the top and a menu below",
              "cap": "Reorder the usual"
            },
            "title": "Reorder the usual",
            "text": "Your regular order is right at the top."
          },
          {
            "image": {
              "src": "img/projects/bm-app-pay.webp",
              "w": 720,
              "h": 1530,
              "alt": "App screen showing the order total and student account balance before and after",
              "cap": "Pay ahead"
            },
            "title": "Pay ahead",
            "text": "See your balance before and after you pay."
          },
          {
            "image": {
              "src": "img/projects/bm-app-ready.webp",
              "w": 720,
              "h": 1530,
              "alt": "App screen saying the order is ready to pick up at Shelf 3 with no checkout line",
              "cap": "Skip the line"
            },
            "title": "Skip the line",
            "text": "Go straight to a pickup shelf, away from checkout."
          }
        ]
      }
    ]
  },
  {
    "slug": "mathware",
    "title": "Mathware",
    "line": "Congressional App Challenge Winner · WI‑06",
    "thumb": "img/projects/thumb-mathware.webp",
    "theme": [
      "#173a3c",
      "#20494b",
      "#3b6b6c",
      "#ffffff",
      "#c3dcd8",
      "#f3c56e",
      "#2b1d05"
    ],
    "tags": [
      "App Challenge Winner",
      "Education",
      "JavaScript",
      "Web App"
    ],
    "text": [
      "I led a three-person team to design and develop Mathware, an educational math app that helps students strengthen their foundational skills through an interactive game format. As team leader and programmer, I organized the project, delegated tasks, and focused on the app's design and structure.",
      "Mathware was selected as the winning app for Wisconsin's 6th District in the Congressional App Challenge, and our team traveled to Washington, D.C. for #HouseOfCode. We presented it to congressional leaders and winning students from other districts across the nation. Teachers in our district went on to trial it in elementary classrooms.",
      "This was a fulfilling experience that taught me the value of project management, efficient programming, and public speaking, all while building an app with a real-world impact."
    ],
    "facts": [
      [
        "Role",
        "Team Leader & Front-End Developer"
      ],
      [
        "Stack",
        "HTML, CSS, JavaScript"
      ],
      [
        "Year",
        "2022–2023"
      ],
      [
        "Result",
        "Winner, WI-06"
      ]
    ],
    "live": "https://adamwilson24.github.io/congressional-app-challenge-2022/index.html",
    "parts": [
      {
        "layout": "youtube",
        "id": "zL6p8WKSIgY",
        "name": "Mathware - Congressional App Challenge 2022 (Winner)"
      },
      {
        "layout": "clip",
        "video": {
          "src": "img/projects/mathware-demo.mp4",
          "poster": "img/projects/mathware-demo-poster.webp",
          "w": 1600,
          "h": 900,
          "alt": "Screen recording of Mathware. From the home screen someone presses Play, opens Level 1, answers 7 + 5 correctly and moves up to 10 percent, then answers 5 + 3 wrong and drops back to 0 percent."
        }
      },
      {
        "layout": "full",
        "images": [
          {
            "src": "img/projects/mathware-house-of-code.webp",
            "w": 1600,
            "h": 1067,
            "alt": "Adam and his teammates presenting Mathware next to their poster at House of Code in Washington, D.C.",
            "cap": "Demoing Mathware at the Congressional App Challenge winners' conference"
          }
        ],
        "title": "House of Code — Washington, D.C."
      },
      {
        "layout": "split",
        "images": [
          {
            "src": "img/projects/congressional-app-challenge-logo.webp",
            "w": 1340,
            "h": 960,
            "alt": "Congressional App Challenge logo",
            "cap": "Congressional App Challenge"
          }
        ],
        "title": "The Congressional App Challenge",
        "note": "The U.S. House of Representatives' competition for getting high school students coding. Mathware was the winning app for Wisconsin's 6th District."
      }
    ]
  },
  {
    "slug": "legal-memory-agent",
    "title": "Legal Memory Agent",
    "line": "Engineering a Memory System Behind an AI Agent",
    "thumb": "img/projects/thumb-legal-memory-agent.webp",
    "theme": [
      "#111a2b",
      "#1f2d47",
      "#31446a",
      "#ffffff",
      "#b9c6de",
      "#5cc8ff",
      "#06283a"
    ],
    "tags": [
      "AI Agent",
      "Architecture",
      "Under Armour",
      "Automation"
    ],
    "text": [
      "This was one of my projects during my summer 2026 internship at Under Armour. The Legal team answered questions about the company's corporate entities by searching two spreadsheets by hand, and there was no fast or reliable way to find out what a value used to be.",
      "I took an AI agent through the full development process to fix that. I met with the Legal team and the person who would be using it, built an initial prototype, verified that its answers were accurate and repeatable, presented it back to the team, and helped them bring it into their workflow.",
      "The agent answers in seconds. Behind it, I engineered a change-tracking system that logs what changed each time a spreadsheet is saved, so the agent can answer questions about the past as well as the present. I designed it as a pattern that any team tracking changing data in a spreadsheet can reuse."
    ],
    "facts": [
      [
        "Role",
        "Developer & Architect"
      ],
      [
        "Stack",
        "Copilot Studio, Power Automate, Office Scripts"
      ],
      [
        "Year",
        "Summer 2026"
      ],
      [
        "Process",
        "First Meeting to Rollout"
      ]
    ],
    "parts": [
      {
        "layout": "path",
        "title": "The problem",
        "intro": "Legal could always find the current answer. It just took the same manual steps every time:",
        "images": [
          {
            "src": "img/projects/lma-spreadsheet.webp",
            "w": 1606,
            "h": 979,
            "alt": "Someone working in a large spreadsheet on a laptop",
            "cap": "Every answer started in a spreadsheet"
          }
        ],
        "steps": [
          "Get a question from someone at the company",
          "Open one or both spreadsheets",
          "Scroll to find the right entity",
          "Read the fields and check the second file",
          "Write out the answer by hand",
          "Asked what a value used to be? No reliable way to know."
        ]
      },
      {
        "layout": "process",
        "title": "The full process, start to finish",
        "steps": [
          {
            "icon": "talk",
            "title": "Meet",
            "text": "Sat down with the Legal team and the person who would use the tool."
          },
          {
            "icon": "build",
            "title": "Prototype",
            "text": "Built an initial version of the agent."
          },
          {
            "icon": "check",
            "title": "Verify",
            "text": "Tested that its answers were accurate and repeatable."
          },
          {
            "icon": "show",
            "title": "Present",
            "text": "Presented the tool back to the team."
          },
          {
            "icon": "plug",
            "title": "Implement",
            "text": "Helped them put it to work in their workflows."
          }
        ]
      },
      {
        "layout": "tracks",
        "title": "Giving the agent a memory",
        "intro": "The agent couldn't see past versions of a file, so I built it a history to read from. Legal keeps working in Excel exactly as before.",
        "tracks": [
          {
            "when": "When someone saves a spreadsheet",
            "boxes": [
              [
                [
                  "Excel",
                  "The file is saved"
                ]
              ],
              [
                [
                  "Power Automate",
                  "Runs my script"
                ]
              ],
              [
                [
                  "History log",
                  "Records what changed",
                  1
                ]
              ]
            ]
          },
          {
            "when": "When someone asks a question",
            "boxes": [
              [
                [
                  "Live spreadsheets",
                  "What is true now"
                ],
                [
                  "History log",
                  "What used to be true",
                  1
                ]
              ],
              [
                [
                  "Copilot agent",
                  "Reads both together"
                ]
              ],
              [
                [
                  "Answer",
                  "Current or historical"
                ]
              ]
            ]
          }
        ]
      },
      {
        "layout": "capture",
        "title": "How a change gets recorded",
        "rows": [
          {
            "side": true,
            "title": "1. Saving the file starts the flow",
            "text": "A Power Automate flow runs whenever a spreadsheet changes. If the script finds a difference, the flow adds a row for each one.",
            "image": {
              "src": "img/projects/lma-flow.webp",
              "w": 620,
              "h": 760,
              "alt": "Power Automate flow: when a file is created or modified, run script, then if the condition is true, add a row into a table for each change",
              "cap": "Power Automate flow"
            }
          },
          {
            "title": "2. The script finds what changed",
            "text": "An Office Script compares the sheet to its last snapshot. This is just part of the script I wrote:",
            "code": [
              "const snapshotRows = rawSnapshotRows.filter((row) => {",
              "    const id = String(row[ID_COLUMN_INDEX] ?? \"\").trim();",
              "    return id !== \"\" && id !== \"INIT\" && id !== \"PLACEHOLDER\";",
              "});",
              "const currentRealRows = currentRows.filter((row) => {",
              "    const id = String(row[ID_COLUMN_INDEX] ?? \"\").trim();",
              "    return id !== \"\" && id !== \"INIT\" && id !== \"PLACEHOLDER\";",
              "});",
              "",
              "const currentSig = currentRealRows",
              "    .map((row) => row.map((v) => String(v ?? \"\").trim()).join(\"¦\"))",
              "    .join(\"§\");"
            ]
          },
          {
            "title": "3. Each change becomes one row",
            "text": "When it happened, what changed, the old value and the new one. Shown here with test data.",
            "image": {
              "src": "img/projects/lma-history.webp",
              "w": 1503,
              "h": 451,
              "alt": "History spreadsheet with columns for timestamp, entity, field name, old value and new value",
              "cap": "History log"
            }
          }
        ]
      },
      {
        "layout": "trio",
        "title": "An answer in seconds",
        "steps": [
          {
            "title": "Ask",
            "text": "Someone asks a question in plain English.",
            "image": {
              "src": "img/projects/lma-question.webp",
              "w": 548,
              "h": 60,
              "alt": "Message to the agent: Tell me about the history of company code for Under Armour Japan",
              "cap": "Ask"
            }
          },
          {
            "title": "Connect",
            "text": "The agent asks permission to use their credentials, then looks through the files.",
            "image": {
              "src": "img/projects/lma-connect.webp",
              "w": 620,
              "h": 258,
              "alt": "The agent asks to connect: I will use your credentials to connect and to get the information you are looking for, with Allow and Cancel buttons",
              "cap": "Connect"
            }
          },
          {
            "title": "Get the full history",
            "text": "It answers with every change, the dates, and links to its sources. Shown here with test data.",
            "image": {
              "src": "img/projects/lma-answer.webp",
              "w": 610,
              "h": 484,
              "alt": "The agent answers with a dated list of every company code change, the current value, and links to its three sources",
              "cap": "Answer"
            }
          }
        ]
      },
      {
        "layout": "feature",
        "title": "A pattern any team can reuse",
        "intro": "Any team that tracks changing data in a spreadsheet could use the same setup.",
        "chain": [
          "Any spreadsheet",
          "Automatic history log",
          "Copilot agent",
          "Answers, past or present"
        ],
        "items": [
          "Finance",
          "HR",
          "Supply Chain",
          "Sourcing & Costing",
          "IT Asset Tracking"
        ]
      }
    ]
  }
];
