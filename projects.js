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
            "cap": "A selection from our affinity diagram, redrawn"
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
            "cap": "A selection from our bullseye, redrawn"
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
      "Mathware was built for the Congressional App Challenge, a nationwide competition run by the U.S. House of Representatives where high school students design and code an original app. Each congressional district picks its own winner, and winners are invited to Washington, D.C. to show their apps at #HouseOfCode.",
      "We won the challenge for Wisconsin's 6th District, which earned us a trip to D.C. to demo Mathware at House of Code — talking through the app with members of Congress, their staff, and other winners from around the country.",
      "Mathware is a web app, built with HTML, CSS, and JavaScript, that makes math practice feel more like a game. Students start with simple questions and work their way up in difficulty, unlocking each new level only after they've mastered the one before it."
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
        "2022"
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
    "slug": "business-owner",
    "title": "Business Owner",
    "line": "Sunnyside Scrubbers & Lawn Care",
    "thumb": "img/projects/thumb-business-owner.webp",
    "theme": [
      "#f6fafd",
      "#e4eff8",
      "#cbdfee",
      "#14283a",
      "#51677a",
      "#ffc93f",
      "#2e2300"
    ],
    "tags": [
      "Entrepreneurship",
      "Sales",
      "Branding",
      "Design"
    ],
    "text": [
      "In 2024 my partner and I started Sunnyside Scrubbers, a window cleaning business. I already had a lawn care business with a steady group of customers, and I wanted to build something new on top of it to grow that customer base.",
      "We went door to door around Cedarburg with flyers I designed: before-and-after photos on the front and an instant quote on the back, with a discount for anyone who kept the flyer. I also made the logo, the branded polos, and the quote sheets we filled out at each house.",
      "It taught me a lot about selling: walking up to a stranger's door, explaining what we do, and turning that into a quote and a booked job."
    ],
    "facts": [
      [
        "Role",
        "Founder & Owner"
      ],
      [
        "Businesses",
        "Lawn Care (2019) · Sunnyside Scrubbers (2024)"
      ],
      [
        "Location",
        "Cedarburg, WI"
      ],
      [
        "Growth",
        "+25% Clients per Year"
      ]
    ],
    "parts": [
      {
        "layout": "full",
        "images": [
          {
            "src": "img/projects/biz-sunnyside-flyer.webp",
            "w": 1000,
            "h": 773,
            "alt": "Sunnyside Scrubbers flyer: front with logo, services and before-and-after photos; back with an instant quote checklist",
            "cap": "Front and back of the flyer we handed out door to door"
          }
        ],
        "title": "Sunnyside Scrubbers — the flyer"
      },
      {
        "layout": "two",
        "images": [
          {
            "src": "img/projects/biz-sunnyside-window.webp",
            "w": 886,
            "h": 886,
            "alt": "Adam on a ladder cleaning a second-floor window",
            "cap": "Second-floor windows"
          },
          {
            "src": "img/projects/biz-sunnyside-quote.webp",
            "w": 697,
            "h": 672,
            "alt": "Adam in a Sunnyside Scrubbers polo giving a thumbs up with a completed service quote",
            "cap": "Another quote booked"
          }
        ],
        "title": "On the job"
      },
      {
        "layout": "split",
        "images": [
          {
            "src": "img/projects/biz-sunnyside-polo.webp",
            "w": 900,
            "h": 854,
            "alt": "White polo with the embroidered Sunnyside Scrubbers sun logo",
            "cap": "Sunnyside Scrubbers polo"
          }
        ],
        "title": "The brand",
        "note": "I designed the sun logo and put it on everything: the flyers, the quote sheets, and the polos we wore to each job."
      },
      {
        "layout": "split",
        "images": [
          {
            "src": "img/projects/biz-lawn-stripes.webp",
            "w": 700,
            "h": 875,
            "alt": "A freshly mowed lawn with clean stripes and an edged mulch bed",
            "cap": "A finished lawn"
          }
        ],
        "title": "Where it started — lawn care, since 2019",
        "note": "I started my lawn care business in 2019, and it grew into a steady base of customers: mowing, cleanups, mulch, and general yard work. That base is what Sunnyside Scrubbers was built on."
      },
      {
        "layout": "two",
        "images": [
          {
            "src": "img/projects/biz-lawn-flyer-2019.webp",
            "w": 730,
            "h": 1076,
            "alt": "Adam's Lawn Service flyer from 2019 listing services and a phone number",
            "cap": "2019 — my very first flyer, made at 14"
          },
          {
            "src": "img/projects/biz-business-cards.webp",
            "w": 1400,
            "h": 1050,
            "alt": "Blue and white Adam Wilson Yard Care business cards with a lawn mower logo",
            "cap": "Later — the Yard Care business cards I designed"
          }
        ],
        "title": "Then vs. now"
      }
    ]
  }
];
