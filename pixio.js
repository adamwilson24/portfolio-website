/* Project Pixio: the characters and traits shown on its project page. Made from the real render files.
   Rarity: 0 common, 1 rare, 2 super rare, 3 legendary */
const PIXIO = {
  rarity: ["Common", "Rare", "Super rare", "Legendary"],
  /* the moving wall, one list per row: picture number (img/pixio/wall and img/pixio/full), description */
  wall: [
    [
      [103, "Pixio with a Multicolor Pixel head, blue hoodie and cute eyes"],
      [139, "Pixio with a Dice head, stone hoodie and cute eyes, firing a pink laser"],
      [117, "Pixio with a Cube Puzzle Mixed head, grey hoodie and cute eyes"],
      [132, "Pixio with a Cardboard Box head, red hoodie and blank eyes"],
      [118, "Pixio with an Explosive head, black hoodie and blank eyes"],
      [99, "Pixio with a Blue Pink Gift head, purple hoodie and spiral eyes"],
      [122, "Pixio with a Purple Basic head, white hoodie and cute eyes, firing a neon laser"],
      [156, "Pixio with a Black Yellow Gift head, stone hoodie and cute eyes"],
      [141, "Pixio with a Fresh Lawn head, black hoodie and blank eyes"],
      [149, "Pixio with a Neon Pixel head, ice hoodie and blank eyes, firing a blue laser"],
      [146, "Pixio with a Storm Cloud head, purple hoodie and spiral eyes"],
      [134, "Pixio with a Purple Basic head, green hoodie and blank eyes"]
    ],
    [
      [106, "Pixio with a Fresh Lawn head, black hoodie and cute eyes"],
      [126, "Pixio with a Storm Cloud head, red hoodie and pixel eyes"],
      [121, "Pixio with a Red Gold Gift head, grey hoodie and cute eyes"],
      [129, "Pixio with a Pink Purple Gift head, green hoodie and cute eyes"],
      [125, "Pixio with a Shipping Crate head, green hoodie and blank eyes"],
      [127, "Pixio with an Ice Cream Sandwich head, white hoodie and blank eyes"],
      [108, "Pixio with a Blue Basic head, grey hoodie and cute eyes, firing a pink laser"],
      [124, "Pixio with a Dark Wood head, white hoodie and spiral eyes"],
      [104, "Pixio with an Explosive head, purple hoodie and blank eyes"],
      [120, "Pixio with a Watermelon head, white hoodie and spiral eyes"],
      [116, "Pixio with a Cardboard Box head, red hoodie and cute eyes"],
      [107, "Pixio with a Cloud head, blue hoodie and blank eyes"]
    ],
    [
      [155, "Pixio with a White Pixel head, white hoodie and blank eyes"],
      [111, "Pixio with a Shipping Crate head, green hoodie and spiral eyes, firing a pink laser"],
      [168, "Pixio with a Cube Puzzle Mixed head, brown hoodie and spiral eyes"],
      [109, "Pixio with a Neon Pixel head, green hoodie and spiral eyes"],
      [143, "Pixio with an Explosive head, grey hoodie and spiral eyes"],
      [161, "Pixio with an Ice Cream Sandwich head, black hoodie and spiral eyes"],
      [114, "Pixio with an Orange Basic head, white hoodie and blank eyes"],
      [148, "Pixio with a Neon Pixel head, grey hoodie and blank eyes"],
      [153, "Pixio with a Fresh Lawn head, green hoodie and blank eyes"],
      [137, "Pixio with a Red Basic head, stone hoodie and spiral eyes"],
      [166, "Pixio with a Light Wood head, white hoodie and cute eyes"],
      [133, "Pixio with a Blue Gift head, black hoodie and spiral eyes"]
    ]
  ],
  /* Build a Pixio: name, rarity, picture (img/pixio/layers) or colour, place in thumbs.webp */
  traits: {
    head: [
      ["Cardboard Box", 3, "head-cardboard-box", 0],
      ["Storm Cloud", 3, "head-storm-cloud", 1],
      ["Cloud", 2, "head-cloud", 2],
      ["Cube Puzzle Mixed", 2, "head-cube-puzzle-mixed", 3],
      ["Explosive", 2, "head-explosive", 4],
      ["Fresh Lawn", 2, "head-fresh-lawn", 5],
      ["Shipping Crate", 2, "head-shipping-crate", 6],
      ["Black Pixel", 1, "head-black-pixel", 7],
      ["Black Yellow Gift", 1, "head-black-yellow-gift", 8],
      ["Blue Gift", 1, "head-blue-gift", 9],
      ["Blue Pink Gift", 1, "head-blue-pink-gift", 10],
      ["Blue Pixel", 1, "head-blue-pixel", 11],
      ["Cube Puzzle", 1, "head-cube-puzzle", 12],
      ["Dice", 1, "head-dice", 13],
      ["Ice Cream Sandwich", 1, "head-ice-cream-sandwich", 14],
      ["Ice Cube", 1, "head-ice-cube", 15],
      ["Multicolor Pixel", 1, "head-multicolor-pixel", 16],
      ["Neon Pixel", 1, "head-neon-pixel", 17],
      ["Orange Pixel", 1, "head-orange-pixel", 18],
      ["Pink Purple Gift", 1, "head-pink-purple-gift", 19],
      ["Red Gold Gift", 1, "head-red-gold-gift", 20],
      ["Red Pixel", 1, "head-red-pixel", 21],
      ["White Pixel", 1, "head-white-pixel", 22],
      ["Black Basic", 0, "head-black-basic", 23],
      ["Black Wood", 0, "head-black-wood", 24],
      ["Blue Basic", 0, "head-blue-basic", 25],
      ["Dark Wood", 0, "head-dark-wood", 26],
      ["Light Wood", 0, "head-light-wood", 27],
      ["Neon Basic", 0, "head-neon-basic", 28],
      ["Orange Basic", 0, "head-orange-basic", 29],
      ["Purple Basic", 0, "head-purple-basic", 30],
      ["Red Basic", 0, "head-red-basic", 31],
      ["Watermelon", 0, "head-watermelon", 32],
      ["White Basic", 0, "head-white-basic", 33]
    ],
    hoodie: [
      ["Black Hoodie", 0, "hoodie-black-hoodie", 34],
      ["Blue Hoodie", 0, "hoodie-blue-hoodie", 35],
      ["Brown Hoodie", 0, "hoodie-brown-hoodie", 36],
      ["Green Hoodie", 0, "hoodie-green-hoodie", 37],
      ["Grey Hoodie", 0, "hoodie-grey-hoodie", 38],
      ["Purple Hoodie", 0, "hoodie-purple-hoodie", 39],
      ["Red Hoodie", 0, "hoodie-red-hoodie", 40],
      ["White Hoodie", 0, "hoodie-white-hoodie", 41],
      ["Stone Hoodie", 2, "hoodie-stone-hoodie", 42],
      ["Ice Hoodie", 3, "hoodie-ice-hoodie", 43]
    ],
    bg: [
      ["Black", 0, "#111111"],
      ["Bright Maroon", 0, "#c9184a"],
      ["Desire", 0, "#e63946"],
      ["Fruit Salad", 0, "#4c956c"],
      ["Golden Fizz", 0, "#ffff3f"],
      ["Goldenrod", 0, "#ffd166"],
      ["Heliotrope", 0, "#d972ff"],
      ["Light Hot Pink", 0, "#ffb2e6"],
      ["Light Pink", 0, "#ffc9b9"],
      ["Malibu", 0, "#5bc0eb"],
      ["Mikado Yellow", 0, "#ffbe0b"],
      ["Mint", 0, "#88d498"],
      ["Purple", 0, "#8338ec"],
      ["Sky Blue", 0, "#c2dfe3"],
      ["Slate Blue", 0, "#7678ed"],
      ["Tin", 0, "#7f7f7f"],
      ["Ultramarine Blue", 0, "#3772ff"],
      ["Vibrant Orange", 0, "#ff521b"],
      ["Willpower Orange", 0, "#fb5607"],
      ["Wistful", 0, "#aaa1c8"]
    ],
    eyes: [
      ["Blank", 0, "eyes-blank", 44],
      ["Cute", 0, "eyes-cute", 45],
      ["Pixel", 1, "eyes-pixel", 46],
      ["Spiral", 1, "eyes-spiral", 47]
    ],
    brows: [
      ["Mad", 0, "brows-mad", 48],
      ["Sad", 0, "brows-sad", 49],
      ["Confused", 1, "brows-confused", 50],
      ["Surprised", 1, "brows-surprised", 51]
    ],
    mouth: [
      ["Frown", 0, "mouth-frown", 52],
      ["Smile", 0, "mouth-smile", 53],
      ["Straight", 2, "mouth-straight", 54]
    ],
    print: [
      ["ATMZ Studios Print", 1, "print-atmz-studios-print", 55],
      ["Project Pixio Print", 1, "print-project-pixio-print", 56]
    ],
    laser: [
      ["Blue Laser", 3, "laser-blue-laser", 57],
      ["Neon Laser", 3, "laser-neon-laser", 58],
      ["Pink Laser", 3, "laser-pink-laser", 59],
      ["Red Laser", 3, "laser-red-laser", 60]
    ]
  }
};
