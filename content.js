// Built by tools/build_content.py from data/cards.xlsx and data/economy.xlsx. Do not edit by hand.
export const CONTENT = {
 "settings": {
  "energy_start": 30,
  "energy_regen_min": 3,
  "stamina_start": 6,
  "stamina_regen_min": 15,
  "battle_stamina": 1,
  "points_per_level": 3,
  "energy_per_point": 1,
  "stamina_per_point": 1,
  "xp_per_energy": 1,
  "xp_base": 20,
  "xp_growth": 9,
  "xp_power": 1.35,
  "level_cap": 100,
  "cost_cap_start": 20,
  "cost_cap_per_level": 2,
  "deck_size": 5,
  "type_bonus_pct": 20,
  "lose_coins_pct": 20,
  "scrap_per_level": 20,
  "crate_cost": 80,
  "mission_scrap": 5,
  "boss_scrap": 50,
  "boss_redrop_pct": 25,
  "job_rank_scrap": 15,
  "area_rank_scrap": 60,
  "job_ranks": 3,
  "same_name_mult": 2,
  "mk2_stat_pct": 110,
  "mk2_extra_levels": 10,
  "mk2_cost_add": 1,
  "defense_attacks_per_day": 6,
  "defense_win_scrap": 5,
  "defense_win_coins": 40,
  "start_coins": 500,
  "start_scrap": 100,
  "fast_clock": 20
 },
 "rarities": {
  "Rust": {
   "max_level": 10,
   "card_xp_per_level": 34,
   "fodder_xp": 10,
   "bolt_coins": 100,
   "growth_pct": 6,
   "ability_pct": 20,
   "crate_pct": 62,
   "mk2_coins": 2000
  },
  "Iron": {
   "max_level": 20,
   "card_xp_per_level": 50,
   "fodder_xp": 25,
   "bolt_coins": 250,
   "growth_pct": 5,
   "ability_pct": 25,
   "crate_pct": 27.4,
   "mk2_coins": 6000
  },
  "Steel": {
   "max_level": 30,
   "card_xp_per_level": 45,
   "fodder_xp": 60,
   "bolt_coins": 600,
   "growth_pct": 4.5,
   "ability_pct": 30,
   "crate_pct": 8,
   "mk2_coins": 15000
  },
  "Chrome": {
   "max_level": 40,
   "card_xp_per_level": 70,
   "fodder_xp": 150,
   "bolt_coins": 1200,
   "growth_pct": 4,
   "ability_pct": 35,
   "crate_pct": 2.2,
   "mk2_coins": 30000
  },
  "Gold": {
   "max_level": 50,
   "card_xp_per_level": 100,
   "fodder_xp": 400,
   "bolt_coins": 2500,
   "growth_pct": 3.5,
   "ability_pct": 40,
   "crate_pct": 0.35,
   "mk2_coins": 60000
  },
  "Prism": {
   "max_level": 60,
   "card_xp_per_level": 150,
   "fodder_xp": 1000,
   "bolt_coins": 5000,
   "growth_pct": 3,
   "ability_pct": 50,
   "crate_pct": 0.05,
   "mk2_coins": 120000
  }
 },
 "rarityOrder": [
  "Rust",
  "Iron",
  "Steel",
  "Chrome",
  "Gold",
  "Prism"
 ],
 "types": [
  "Brute",
  "Brain",
  "Bolt"
 ],
 "login": [
  {
   "day": 1,
   "reward": "coins",
   "amount": 500,
   "titan": null,
   "text": "A sack of coins"
  },
  {
   "day": 2,
   "reward": "scrap",
   "amount": 50,
   "titan": null,
   "text": "Half a crate of scrap tokens"
  },
  {
   "day": 3,
   "reward": "titan",
   "amount": 1,
   "titan": "dee",
   "text": "An Iron Titan: Dynamo Dee"
  },
  {
   "day": 4,
   "reward": "coins",
   "amount": 1500,
   "titan": null,
   "text": "A big sack of coins"
  },
  {
   "day": 5,
   "reward": "scrap",
   "amount": 100,
   "titan": null,
   "text": "A Junk Crate of scrap tokens"
  },
  {
   "day": 6,
   "reward": "titan",
   "amount": 1,
   "titan": "tilly",
   "text": "A Steel Titan: Turbo Tilly"
  },
  {
   "day": 7,
   "reward": "titan",
   "amount": 1,
   "titan": "maxine",
   "text": "A Gold Titan: Megawatt Maxine"
  }
 ],
 "parts": {
  "h01": {
   "slot": "head",
   "description": "Bucket head"
  },
  "h02": {
   "slot": "head",
   "description": "Dome head"
  },
  "h03": {
   "slot": "head",
   "description": "Box head with grille"
  },
  "h04": {
   "slot": "head",
   "description": "Single eye stalk"
  },
  "h05": {
   "slot": "head",
   "description": "Headlight head"
  },
  "h06": {
   "slot": "head",
   "description": "Radio head with antennae"
  },
  "h07": {
   "slot": "head",
   "description": "Welding mask"
  },
  "h08": {
   "slot": "head",
   "description": "Fishbowl brain"
  },
  "h09": {
   "slot": "head",
   "description": "Spiky helmet"
  },
  "h10": {
   "slot": "head",
   "description": "Satellite dish head"
  },
  "t01": {
   "slot": "torso",
   "description": "Oil drum"
  },
  "t02": {
   "slot": "torso",
   "description": "Fridge body"
  },
  "t03": {
   "slot": "torso",
   "description": "Boiler"
  },
  "t04": {
   "slot": "torso",
   "description": "Old TV"
  },
  "t05": {
   "slot": "torso",
   "description": "Washing machine"
  },
  "t06": {
   "slot": "torso",
   "description": "Battery pack"
  },
  "t07": {
   "slot": "torso",
   "description": "Engine block"
  },
  "t08": {
   "slot": "torso",
   "description": "Mailbox"
  },
  "t09": {
   "slot": "torso",
   "description": "Arcade cabinet"
  },
  "t10": {
   "slot": "torso",
   "description": "Crate with rivets"
  },
  "a01": {
   "slot": "arms",
   "description": "Pipe arms with clamps"
  },
  "a02": {
   "slot": "arms",
   "description": "Crane hook and claw"
  },
  "a03": {
   "slot": "arms",
   "description": "Big hydraulic fists"
  },
  "a04": {
   "slot": "arms",
   "description": "Spring arms"
  },
  "a05": {
   "slot": "arms",
   "description": "Wrench hands"
  },
  "a06": {
   "slot": "arms",
   "description": "Coil arms that spark"
  },
  "a07": {
   "slot": "arms",
   "description": "Drill and pincer"
  },
  "a08": {
   "slot": "arms",
   "description": "Hose arms"
  },
  "l01": {
   "slot": "legs",
   "description": "Tank treads"
  },
  "l02": {
   "slot": "legs",
   "description": "Pipe legs"
  },
  "l03": {
   "slot": "legs",
   "description": "Single wheel"
  },
  "l04": {
   "slot": "legs",
   "description": "Spring legs"
  },
  "l05": {
   "slot": "legs",
   "description": "Shopping-cart wheels"
  },
  "l06": {
   "slot": "legs",
   "description": "Heavy boots"
  },
  "l07": {
   "slot": "legs",
   "description": "Spider legs"
  },
  "l08": {
   "slot": "legs",
   "description": "Hover jets"
  },
  "x01": {
   "slot": "accent",
   "description": "Exhaust pipe"
  },
  "x02": {
   "slot": "accent",
   "description": "Lightning bolt"
  },
  "x03": {
   "slot": "accent",
   "description": "Gears"
  },
  "x04": {
   "slot": "accent",
   "description": "Rivet scar"
  },
  "x05": {
   "slot": "accent",
   "description": "Warning stripes"
  },
  "x06": {
   "slot": "accent",
   "description": "Light bulb"
  },
  "x07": {
   "slot": "accent",
   "description": "Spark plug"
  },
  "x08": {
   "slot": "accent",
   "description": "Chain"
  },
  "x09": {
   "slot": "accent",
   "description": "Horn"
  },
  "x10": {
   "slot": "accent",
   "description": "Flag"
  }
 },
 "titans": [
  {
   "id": "gramps",
   "name": "Gramps Tractor",
   "type": "Brute",
   "rarity": "Rust",
   "cost": 4,
   "attack": 380,
   "defense": 520,
   "line": "Slow, stubborn, never loses a pull.",
   "ability": {
    "name": "Dig In",
    "side": "defense",
    "effect": "boost",
    "target": "self",
    "pct": 30
   },
   "parts": {
    "head": "h01",
    "torso": "t01",
    "arms": "a03",
    "legs": "l01",
    "accent": "x01"
   }
  },
  {
   "id": "dumpster",
   "name": "Dumpster Dan",
   "type": "Brute",
   "rarity": "Rust",
   "cost": 5,
   "attack": 560,
   "defense": 390,
   "line": "Eats anything, fights everything.",
   "ability": {
    "name": "Big Appetite",
    "side": "attack",
    "effect": "boost",
    "target": "self",
    "pct": 30
   },
   "parts": {
    "head": "h03",
    "torso": "t03",
    "arms": "a01",
    "legs": "l06",
    "accent": "x08"
   }
  },
  {
   "id": "crank",
   "name": "Crank Bucket",
   "type": "Brute",
   "rarity": "Rust",
   "cost": 4,
   "attack": 450,
   "defense": 430,
   "line": "Rattles louder than it hits.",
   "ability": {
    "name": "Racket",
    "side": "attack",
    "effect": "weaken",
    "target": "enemy",
    "pct": 8
   },
   "parts": {
    "head": "h07",
    "torso": "t07",
    "arms": "a07",
    "legs": "l02",
    "accent": "x04"
   }
  },
  {
   "id": "hubcap",
   "name": "Hubcap Hal",
   "type": "Brute",
   "rarity": "Rust",
   "cost": 4,
   "attack": 400,
   "defense": 500,
   "line": "Uses a hubcap as a shield and a frisbee.",
   "ability": {
    "name": "Hubcap Toss",
    "side": "attack",
    "effect": "boost",
    "target": "Brute",
    "pct": 12
   },
   "parts": {
    "head": "h09",
    "torso": "t10",
    "arms": "a02",
    "legs": "l05",
    "accent": "x09"
   }
  },
  {
   "id": "bertha",
   "name": "Boiler Bertha",
   "type": "Brute",
   "rarity": "Rust",
   "cost": 5,
   "attack": 530,
   "defense": 450,
   "line": "Steams when she's angry. She's always steaming.",
   "ability": {
    "name": "Full Steam",
    "side": "attack",
    "effect": "boost",
    "target": "self",
    "pct": 35
   },
   "parts": {
    "head": "h05",
    "torso": "t02",
    "arms": "a05",
    "legs": "l01",
    "accent": "x05"
   }
  },
  {
   "id": "rebar",
   "name": "Rebar Rex",
   "type": "Brute",
   "rarity": "Rust",
   "cost": 5,
   "attack": 470,
   "defense": 540,
   "line": "Built from bridge leftovers, and just as hard to move.",
   "ability": {
    "name": "Reinforce",
    "side": "defense",
    "effect": "boost",
    "target": "Brute",
    "pct": 12
   },
   "parts": {
    "head": "h01",
    "torso": "t03",
    "arms": "a02",
    "legs": "l05",
    "accent": "x04"
   }
  },
  {
   "id": "anvil",
   "name": "Anvil Annie",
   "type": "Brute",
   "rarity": "Iron",
   "cost": 7,
   "attack": 920,
   "defense": 700,
   "line": "Hits like she was dropped from a cartoon.",
   "ability": {
    "name": "Drop Zone",
    "side": "attack",
    "effect": "boost",
    "target": "self",
    "pct": 40
   },
   "parts": {
    "head": "h03",
    "torso": "t07",
    "arms": "a05",
    "legs": "l01",
    "accent": "x09"
   }
  },
  {
   "id": "pylon",
   "name": "Pylon Pete",
   "type": "Brute",
   "rarity": "Iron",
   "cost": 6,
   "attack": 760,
   "defense": 820,
   "line": "Stands in the road and dares you.",
   "ability": {
    "name": "Roadblock",
    "side": "defense",
    "effect": "weaken",
    "target": "enemy",
    "pct": 10
   },
   "parts": {
    "head": "h07",
    "torso": "t10",
    "arms": "a03",
    "legs": "l06",
    "accent": "x05"
   }
  },
  {
   "id": "forklift",
   "name": "Forklift Fang",
   "type": "Brute",
   "rarity": "Iron",
   "cost": 7,
   "attack": 880,
   "defense": 760,
   "line": "Lifts first, asks where to put it later.",
   "ability": {
    "name": "Heavy Lift",
    "side": "attack",
    "effect": "boost",
    "target": "Brute",
    "pct": 15
   },
   "parts": {
    "head": "h09",
    "torso": "t02",
    "arms": "a01",
    "legs": "l02",
    "accent": "x01"
   }
  },
  {
   "id": "mangle",
   "name": "Mangle Mo",
   "type": "Brute",
   "rarity": "Iron",
   "cost": 7,
   "attack": 850,
   "defense": 800,
   "line": "Formerly a laundry mangle. Do not ask.",
   "ability": {
    "name": "Press",
    "side": "attack",
    "effect": "weaken",
    "target": "enemy",
    "pct": 10
   },
   "parts": {
    "head": "h05",
    "torso": "t01",
    "arms": "a07",
    "legs": "l05",
    "accent": "x08"
   }
  },
  {
   "id": "cinder",
   "name": "Cinderblock",
   "type": "Brute",
   "rarity": "Iron",
   "cost": 6,
   "attack": 700,
   "defense": 900,
   "line": "Says nothing. Moves for nobody.",
   "ability": {
    "name": "Foundation",
    "side": "defense",
    "effect": "boost",
    "target": "all",
    "pct": 10
   },
   "parts": {
    "head": "h01",
    "torso": "t07",
    "arms": "a01",
    "legs": "l02",
    "accent": "x05"
   }
  },
  {
   "id": "wrecking",
   "name": "Wrecking Belle",
   "type": "Brute",
   "rarity": "Steel",
   "cost": 9,
   "attack": 1450,
   "defense": 1150,
   "line": "Swings first, apologizes never.",
   "ability": {
    "name": "Wrecking Swing",
    "side": "attack",
    "effect": "boost",
    "target": "all",
    "pct": 12
   },
   "parts": {
    "head": "h03",
    "torso": "t10",
    "arms": "a07",
    "legs": "l05",
    "accent": "x01"
   }
  },
  {
   "id": "brutus",
   "name": "Bulldozer Brutus",
   "type": "Brute",
   "rarity": "Steel",
   "cost": 10,
   "attack": 1380,
   "defense": 1300,
   "line": "Pushes the whole gang forward, like it or not.",
   "ability": {
    "name": "Plow Ahead",
    "side": "attack",
    "effect": "boost",
    "target": "Brute",
    "pct": 20
   },
   "parts": {
    "head": "h07",
    "torso": "t02",
    "arms": "a02",
    "legs": "l01",
    "accent": "x08"
   }
  },
  {
   "id": "jules",
   "name": "Jackhammer Jules",
   "type": "Brute",
   "rarity": "Steel",
   "cost": 9,
   "attack": 1500,
   "defense": 1050,
   "line": "Never stops talking. Never stops hammering.",
   "ability": {
    "name": "Rattle Apart",
    "side": "attack",
    "effect": "weaken",
    "target": "enemy",
    "pct": 12
   },
   "parts": {
    "head": "h09",
    "torso": "t01",
    "arms": "a05",
    "legs": "l06",
    "accent": "x04"
   }
  },
  {
   "id": "girder",
   "name": "Girder Grim",
   "type": "Brute",
   "rarity": "Steel",
   "cost": 9,
   "attack": 1150,
   "defense": 1520,
   "line": "A skyscraper that got tired of standing still.",
   "ability": {
    "name": "Load Bearing",
    "side": "defense",
    "effect": "boost",
    "target": "all",
    "pct": 14
   },
   "parts": {
    "head": "h05",
    "torso": "t03",
    "arms": "a03",
    "legs": "l02",
    "accent": "x09"
   }
  },
  {
   "id": "piston",
   "name": "Piston King",
   "type": "Brute",
   "rarity": "Chrome",
   "cost": 12,
   "attack": 2350,
   "defense": 1900,
   "line": "Rules Tire Mountain from a throne of crankshafts.",
   "ability": {
    "name": "Royal Stroke",
    "side": "attack",
    "effect": "boost",
    "target": "Brute",
    "pct": 25
   },
   "parts": {
    "head": "h01",
    "torso": "t10",
    "arms": "a05",
    "legs": "l06",
    "accent": "x08"
   }
  },
  {
   "id": "carla",
   "name": "Crusher Carla",
   "type": "Brute",
   "rarity": "Chrome",
   "cost": 12,
   "attack": 2200,
   "defense": 2150,
   "line": "Has flattened three cars, two vans and one bad idea.",
   "ability": {
    "name": "Flatten",
    "side": "attack",
    "effect": "weaken",
    "target": "enemy",
    "pct": 15
   },
   "parts": {
    "head": "h03",
    "torso": "t02",
    "arms": "a03",
    "legs": "l02",
    "accent": "x04"
   }
  },
  {
   "id": "grader",
   "name": "Goliath Grader",
   "type": "Brute",
   "rarity": "Gold",
   "cost": 15,
   "attack": 3700,
   "defense": 3100,
   "line": "Levels hills. Levels gangs. Levels up.",
   "ability": {
    "name": "Grade the Field",
    "side": "attack",
    "effect": "boost",
    "target": "all",
    "pct": 20
   },
   "parts": {
    "head": "h07",
    "torso": "t01",
    "arms": "a01",
    "legs": "l05",
    "accent": "x09"
   }
  },
  {
   "id": "foreman",
   "name": "The Foreman",
   "type": "Brute",
   "rarity": "Gold",
   "cost": 15,
   "attack": 3300,
   "defense": 3600,
   "line": "Has a whistle, a clipboard and a wrecking crew.",
   "ability": {
    "name": "Shift Change",
    "side": "defense",
    "effect": "boost",
    "target": "all",
    "pct": 22
   },
   "parts": {
    "head": "h09",
    "torso": "t03",
    "arms": "a07",
    "legs": "l01",
    "accent": "x05"
   }
  },
  {
   "id": "thunderjaw",
   "name": "Old Thunderjaw",
   "type": "Brute",
   "rarity": "Prism",
   "cost": 19,
   "attack": 5800,
   "defense": 5000,
   "line": "The Heap's oldest legend, and still the hungriest.",
   "ability": {
    "name": "Legend of the Heap",
    "side": "attack",
    "effect": "boost",
    "target": "all",
    "pct": 30
   },
   "parts": {
    "head": "h05",
    "torso": "t07",
    "arms": "a02",
    "legs": "l06",
    "accent": "x01"
   }
  },
  {
   "id": "toaster",
   "name": "Toaster Tim",
   "type": "Brain",
   "rarity": "Rust",
   "cost": 4,
   "attack": 420,
   "defense": 460,
   "line": "Pops up with an idea every two minutes.",
   "ability": {
    "name": "Bright Idea",
    "side": "attack",
    "effect": "boost",
    "target": "Brain",
    "pct": 12
   },
   "parts": {
    "head": "h02",
    "torso": "t04",
    "arms": "a05",
    "legs": "l07",
    "accent": "x03"
   }
  },
  {
   "id": "calc",
   "name": "Calc-U-Later",
   "type": "Brain",
   "rarity": "Rust",
   "cost": 4,
   "attack": 380,
   "defense": 510,
   "line": "Will do the math. Eventually.",
   "ability": {
    "name": "Run the Numbers",
    "side": "defense",
    "effect": "boost",
    "target": "self",
    "pct": 30
   },
   "parts": {
    "head": "h08",
    "torso": "t09",
    "arms": "a04",
    "legs": "l02",
    "accent": "x04"
   }
  },
  {
   "id": "rita",
   "name": "Radio Rita",
   "type": "Brain",
   "rarity": "Rust",
   "cost": 5,
   "attack": 500,
   "defense": 470,
   "line": "Hears every gang's plans on the old band.",
   "ability": {
    "name": "Eavesdrop",
    "side": "attack",
    "effect": "weaken",
    "target": "enemy",
    "pct": 8
   },
   "parts": {
    "head": "h06",
    "torso": "t08",
    "arms": "a01",
    "legs": "l08",
    "accent": "x06"
   }
  },
  {
   "id": "dialup",
   "name": "Dial-Up Dot",
   "type": "Brain",
   "rarity": "Rust",
   "cost": 4,
   "attack": 440,
   "defense": 440,
   "line": "Screeches before every move.",
   "ability": {
    "name": "Handshake Screech",
    "side": "defense",
    "effect": "weaken",
    "target": "enemy",
    "pct": 8
   },
   "parts": {
    "head": "h10",
    "torso": "t05",
    "arms": "a07",
    "legs": "l04",
    "accent": "x07"
   }
  },
  {
   "id": "lumi",
   "name": "Desk Lamp Lumi",
   "type": "Brain",
   "rarity": "Rust",
   "cost": 4,
   "attack": 470,
   "defense": 420,
   "line": "Shines a light on weak spots.",
   "ability": {
    "name": "Spotlight",
    "side": "attack",
    "effect": "boost",
    "target": "self",
    "pct": 30
   },
   "parts": {
    "head": "h04",
    "torso": "t02",
    "arms": "a08",
    "legs": "l07",
    "accent": "x10"
   }
  },
  {
   "id": "cog",
   "name": "Clockwork Cog",
   "type": "Brain",
   "rarity": "Rust",
   "cost": 5,
   "attack": 460,
   "defense": 520,
   "line": "Always on time. Never early.",
   "ability": {
    "name": "Right on Time",
    "side": "defense",
    "effect": "boost",
    "target": "Brain",
    "pct": 12
   },
   "parts": {
    "head": "h02",
    "torso": "t09",
    "arms": "a07",
    "legs": "l04",
    "accent": "x06"
   }
  },
  {
   "id": "pipes",
   "name": "Professor Pipes",
   "type": "Brain",
   "rarity": "Iron",
   "cost": 7,
   "attack": 800,
   "defense": 860,
   "line": "Lectures in steam whistles.",
   "ability": {
    "name": "Pressure Lesson",
    "side": "attack",
    "effect": "boost",
    "target": "Brain",
    "pct": 15
   },
   "parts": {
    "head": "h08",
    "torso": "t08",
    "arms": "a08",
    "legs": "l07",
    "accent": "x07"
   }
  },
  {
   "id": "sprocket",
   "name": "Doc Sprocket",
   "type": "Brain",
   "rarity": "Iron",
   "cost": 6,
   "attack": 720,
   "defense": 880,
   "line": "Patches any Titan with a paperclip and a hum.",
   "ability": {
    "name": "Quick Patch",
    "side": "defense",
    "effect": "boost",
    "target": "all",
    "pct": 10
   },
   "parts": {
    "head": "h06",
    "torso": "t05",
    "arms": "a05",
    "legs": "l02",
    "accent": "x10"
   }
  },
  {
   "id": "sal",
   "name": "Satellite Sal",
   "type": "Brain",
   "rarity": "Iron",
   "cost": 7,
   "attack": 900,
   "defense": 740,
   "line": "Fell out of the sky and decided to stay.",
   "ability": {
    "name": "Orbital Scan",
    "side": "attack",
    "effect": "weaken",
    "target": "enemy",
    "pct": 10
   },
   "parts": {
    "head": "h10",
    "torso": "t02",
    "arms": "a04",
    "legs": "l08",
    "accent": "x03"
   }
  },
  {
   "id": "abe",
   "name": "Abacus Abe",
   "type": "Brain",
   "rarity": "Iron",
   "cost": 6,
   "attack": 760,
   "defense": 800,
   "line": "Counts every bolt, twice.",
   "ability": {
    "name": "Tally Up",
    "side": "attack",
    "effect": "boost",
    "target": "self",
    "pct": 40
   },
   "parts": {
    "head": "h04",
    "torso": "t04",
    "arms": "a01",
    "legs": "l04",
    "accent": "x04"
   }
  },
  {
   "id": "penny",
   "name": "Periscope Penny",
   "type": "Brain",
   "rarity": "Iron",
   "cost": 7,
   "attack": 840,
   "defense": 820,
   "line": "Sees you coming from three junk piles away.",
   "ability": {
    "name": "Early Warning",
    "side": "defense",
    "effect": "weaken",
    "target": "enemy",
    "pct": 10
   },
   "parts": {
    "head": "h02",
    "torso": "t08",
    "arms": "a04",
    "legs": "l08",
    "accent": "x10"
   }
  },
  {
   "id": "mae",
   "name": "Mainframe Mae",
   "type": "Brain",
   "rarity": "Steel",
   "cost": 10,
   "attack": 1350,
   "defense": 1350,
   "line": "Remembers every fight anyone ever lost to her.",
   "ability": {
    "name": "Database",
    "side": "attack",
    "effect": "boost",
    "target": "all",
    "pct": 12
   },
   "parts": {
    "head": "h08",
    "torso": "t05",
    "arms": "a01",
    "legs": "l04",
    "accent": "x03"
   }
  },
  {
   "id": "kip",
   "name": "Codebreaker Kip",
   "type": "Brain",
   "rarity": "Steel",
   "cost": 9,
   "attack": 1480,
   "defense": 1100,
   "line": "Cracks locks, codes and the odd joke.",
   "ability": {
    "name": "Crack the Code",
    "side": "attack",
    "effect": "weaken",
    "target": "enemy",
    "pct": 12
   },
   "parts": {
    "head": "h06",
    "torso": "t02",
    "arms": "a07",
    "legs": "l07",
    "accent": "x04"
   }
  },
  {
   "id": "gizmo",
   "name": "Gizmo Gearheart",
   "type": "Brain",
   "rarity": "Steel",
   "cost": 9,
   "attack": 1200,
   "defense": 1500,
   "line": "Has a gadget for that. And for that.",
   "ability": {
    "name": "Gadget Belt",
    "side": "defense",
    "effect": "boost",
    "target": "Brain",
    "pct": 20
   },
   "parts": {
    "head": "h10",
    "torso": "t04",
    "arms": "a08",
    "legs": "l02",
    "accent": "x06"
   }
  },
  {
   "id": "tinkerer",
   "name": "The Tinkerer",
   "type": "Brain",
   "rarity": "Chrome",
   "cost": 12,
   "attack": 2250,
   "defense": 2050,
   "line": "Built half the Titans in Fridge Canyon, and the other half are jealous.",
   "ability": {
    "name": "Tune-Up",
    "side": "attack",
    "effect": "boost",
    "target": "Brain",
    "pct": 25
   },
   "parts": {
    "head": "h04",
    "torso": "t09",
    "arms": "a05",
    "legs": "l08",
    "accent": "x07"
   }
  },
  {
   "id": "vex",
   "name": "Vector Vex",
   "type": "Brain",
   "rarity": "Chrome",
   "cost": 12,
   "attack": 2400,
   "defense": 1850,
   "line": "Draws the fight in straight lines, then wins it.",
   "ability": {
    "name": "Plot the Line",
    "side": "attack",
    "effect": "boost",
    "target": "all",
    "pct": 15
   },
   "parts": {
    "head": "h02",
    "torso": "t05",
    "arms": "a08",
    "legs": "l02",
    "accent": "x04"
   }
  },
  {
   "id": "monitor",
   "name": "Madame Monitor",
   "type": "Brain",
   "rarity": "Chrome",
   "cost": 11,
   "attack": 1950,
   "defense": 2300,
   "line": "Watches every channel at once.",
   "ability": {
    "name": "All Channels",
    "side": "defense",
    "effect": "weaken",
    "target": "enemy",
    "pct": 15
   },
   "parts": {
    "head": "h08",
    "torso": "t02",
    "arms": "a05",
    "legs": "l08",
    "accent": "x06"
   }
  },
  {
   "id": "chip",
   "name": "Chancellor Chip",
   "type": "Brain",
   "rarity": "Gold",
   "cost": 15,
   "attack": 3500,
   "defense": 3400,
   "line": "Runs the Heap council with a gavel made of a hard drive.",
   "ability": {
    "name": "Order in the Heap",
    "side": "attack",
    "effect": "weaken",
    "target": "enemy",
    "pct": 18
   },
   "parts": {
    "head": "h06",
    "torso": "t04",
    "arms": "a04",
    "legs": "l04",
    "accent": "x07"
   }
  },
  {
   "id": "odile",
   "name": "Archivist Odile",
   "type": "Brain",
   "rarity": "Gold",
   "cost": 14,
   "attack": 3200,
   "defense": 3700,
   "line": "Has read every manual ever thrown away.",
   "ability": {
    "name": "By the Book",
    "side": "defense",
    "effect": "boost",
    "target": "all",
    "pct": 22
   },
   "parts": {
    "head": "h10",
    "torso": "t09",
    "arms": "a01",
    "legs": "l07",
    "accent": "x10"
   }
  },
  {
   "id": "circuit",
   "name": "The Grand Circuit",
   "type": "Brain",
   "rarity": "Prism",
   "cost": 19,
   "attack": 5500,
   "defense": 5400,
   "line": "Thinks in a thousand colours at once.",
   "ability": {
    "name": "Total Recall",
    "side": "attack",
    "effect": "boost",
    "target": "all",
    "pct": 30
   },
   "parts": {
    "head": "h04",
    "torso": "t08",
    "arms": "a07",
    "legs": "l02",
    "accent": "x03"
   }
  },
  {
   "id": "sparky",
   "name": "Sparky Scooter",
   "type": "Bolt",
   "rarity": "Rust",
   "cost": 4,
   "attack": 520,
   "defense": 360,
   "line": "Zero to sixty, then falls over.",
   "ability": {
    "name": "Kick Start",
    "side": "attack",
    "effect": "boost",
    "target": "self",
    "pct": 35
   },
   "parts": {
    "head": "h05",
    "torso": "t06",
    "arms": "a06",
    "legs": "l03",
    "accent": "x02"
   }
  },
  {
   "id": "ziptie",
   "name": "Zip Tie",
   "type": "Bolt",
   "rarity": "Rust",
   "cost": 4,
   "attack": 460,
   "defense": 420,
   "line": "Small, fast, holds everything together.",
   "ability": {
    "name": "Cinch",
    "side": "defense",
    "effect": "boost",
    "target": "Bolt",
    "pct": 12
   },
   "parts": {
    "head": "h04",
    "torso": "t05",
    "arms": "a08",
    "legs": "l04",
    "accent": "x06"
   }
  },
  {
   "id": "blitz",
   "name": "Blender Blitz",
   "type": "Bolt",
   "rarity": "Rust",
   "cost": 5,
   "attack": 560,
   "defense": 400,
   "line": "Three speeds: fast, faster, puree.",
   "ability": {
    "name": "Puree",
    "side": "attack",
    "effect": "weaken",
    "target": "enemy",
    "pct": 8
   },
   "parts": {
    "head": "h06",
    "torso": "t08",
    "arms": "a03",
    "legs": "l08",
    "accent": "x07"
   }
  },
  {
   "id": "fern",
   "name": "Fan Belt Fern",
   "type": "Bolt",
   "rarity": "Rust",
   "cost": 4,
   "attack": 480,
   "defense": 440,
   "line": "Keeps the whole gang spinning.",
   "ability": {
    "name": "Spin Up",
    "side": "attack",
    "effect": "boost",
    "target": "Bolt",
    "pct": 12
   },
   "parts": {
    "head": "h09",
    "torso": "t04",
    "arms": "a04",
    "legs": "l05",
    "accent": "x05"
   }
  },
  {
   "id": "jax",
   "name": "Jumper Jax",
   "type": "Bolt",
   "rarity": "Rust",
   "cost": 5,
   "attack": 500,
   "defense": 480,
   "line": "Brings jumper cables to every fight.",
   "ability": {
    "name": "Jump Start",
    "side": "attack",
    "effect": "boost",
    "target": "all",
    "pct": 6
   },
   "parts": {
    "head": "h02",
    "torso": "t07",
    "arms": "a01",
    "legs": "l03",
    "accent": "x01"
   }
  },
  {
   "id": "vole",
   "name": "Volt Vole",
   "type": "Bolt",
   "rarity": "Rust",
   "cost": 4,
   "attack": 430,
   "defense": 470,
   "line": "Burrows through the junk at forty miles an hour.",
   "ability": {
    "name": "Tunnel Shock",
    "side": "defense",
    "effect": "weaken",
    "target": "enemy",
    "pct": 8
   },
   "parts": {
    "head": "h05",
    "torso": "t05",
    "arms": "a04",
    "legs": "l05",
    "accent": "x07"
   }
  },
  {
   "id": "dee",
   "name": "Dynamo Dee",
   "type": "Bolt",
   "rarity": "Iron",
   "cost": 7,
   "attack": 900,
   "defense": 720,
   "line": "Charges up by running in circles.",
   "ability": {
    "name": "Charge Up",
    "side": "attack",
    "effect": "boost",
    "target": "self",
    "pct": 40
   },
   "parts": {
    "head": "h04",
    "torso": "t08",
    "arms": "a01",
    "legs": "l03",
    "accent": "x05"
   }
  },
  {
   "id": "mack",
   "name": "Moped Mack",
   "type": "Bolt",
   "rarity": "Iron",
   "cost": 6,
   "attack": 820,
   "defense": 740,
   "line": "Two wheels, one dent, no brakes.",
   "ability": {
    "name": "No Brakes",
    "side": "attack",
    "effect": "boost",
    "target": "Bolt",
    "pct": 15
   },
   "parts": {
    "head": "h06",
    "torso": "t04",
    "arms": "a06",
    "legs": "l04",
    "accent": "x01"
   }
  },
  {
   "id": "cora",
   "name": "Coil Cora",
   "type": "Bolt",
   "rarity": "Iron",
   "cost": 7,
   "attack": 860,
   "defense": 820,
   "line": "Hums at a pitch that makes rivals itch.",
   "ability": {
    "name": "Static Field",
    "side": "defense",
    "effect": "weaken",
    "target": "enemy",
    "pct": 10
   },
   "parts": {
    "head": "h09",
    "torso": "t07",
    "arms": "a08",
    "legs": "l08",
    "accent": "x02"
   }
  },
  {
   "id": "stan",
   "name": "Static Stan",
   "type": "Bolt",
   "rarity": "Iron",
   "cost": 6,
   "attack": 780,
   "defense": 860,
   "line": "Gives everyone a small shock when he says hello.",
   "ability": {
    "name": "Hello Zap",
    "side": "defense",
    "effect": "boost",
    "target": "Bolt",
    "pct": 15
   },
   "parts": {
    "head": "h02",
    "torso": "t06",
    "arms": "a03",
    "legs": "l05",
    "accent": "x06"
   }
  },
  {
   "id": "lug",
   "name": "Lightning Lug",
   "type": "Bolt",
   "rarity": "Steel",
   "cost": 9,
   "attack": 1520,
   "defense": 1080,
   "line": "Strikes the same place twice, on purpose.",
   "ability": {
    "name": "Double Strike",
    "side": "attack",
    "effect": "boost",
    "target": "self",
    "pct": 45
   },
   "parts": {
    "head": "h05",
    "torso": "t08",
    "arms": "a08",
    "legs": "l08",
    "accent": "x01"
   }
  },
  {
   "id": "tilly",
   "name": "Turbo Tilly",
   "type": "Bolt",
   "rarity": "Steel",
   "cost": 9,
   "attack": 1400,
   "defense": 1200,
   "line": "Already finished before you said go.",
   "ability": {
    "name": "Turbo Boost",
    "side": "attack",
    "effect": "boost",
    "target": "Bolt",
    "pct": 20
   },
   "parts": {
    "head": "h04",
    "torso": "t04",
    "arms": "a03",
    "legs": "l05",
    "accent": "x02"
   }
  },
  {
   "id": "ace",
   "name": "Arc Welder Ace",
   "type": "Bolt",
   "rarity": "Steel",
   "cost": 10,
   "attack": 1350,
   "defense": 1380,
   "line": "Welds the gang together mid-fight.",
   "ability": {
    "name": "Weld Seam",
    "side": "defense",
    "effect": "boost",
    "target": "all",
    "pct": 14
   },
   "parts": {
    "head": "h06",
    "torso": "t07",
    "arms": "a04",
    "legs": "l03",
    "accent": "x06"
   }
  },
  {
   "id": "nix",
   "name": "Neon Nix",
   "type": "Bolt",
   "rarity": "Steel",
   "cost": 9,
   "attack": 1450,
   "defense": 1150,
   "line": "Glows so bright rivals forget their plans.",
   "ability": {
    "name": "Dazzle",
    "side": "attack",
    "effect": "weaken",
    "target": "enemy",
    "pct": 12
   },
   "parts": {
    "head": "h09",
    "torso": "t06",
    "arms": "a01",
    "legs": "l04",
    "accent": "x07"
   }
  },
  {
   "id": "quinn",
   "name": "Quicksilver Quinn",
   "type": "Bolt",
   "rarity": "Chrome",
   "cost": 12,
   "attack": 2400,
   "defense": 1800,
   "line": "A blur with a grin.",
   "ability": {
    "name": "Blur",
    "side": "attack",
    "effect": "boost",
    "target": "Bolt",
    "pct": 25
   },
   "parts": {
    "head": "h02",
    "torso": "t05",
    "arms": "a06",
    "legs": "l08",
    "accent": "x05"
   }
  },
  {
   "id": "ollie",
   "name": "Overdrive Ollie",
   "type": "Bolt",
   "rarity": "Chrome",
   "cost": 12,
   "attack": 2300,
   "defense": 2000,
   "line": "Has one setting: too much.",
   "ability": {
    "name": "Overdrive",
    "side": "attack",
    "effect": "boost",
    "target": "all",
    "pct": 15
   },
   "parts": {
    "head": "h05",
    "torso": "t04",
    "arms": "a01",
    "legs": "l04",
    "accent": "x06"
   }
  },
  {
   "id": "rotor",
   "name": "Storm Rotor",
   "type": "Bolt",
   "rarity": "Chrome",
   "cost": 11,
   "attack": 2000,
   "defense": 2250,
   "line": "A helicopter that forgot how to stop spinning.",
   "ability": {
    "name": "Downdraft",
    "side": "defense",
    "effect": "weaken",
    "target": "enemy",
    "pct": 15
   },
   "parts": {
    "head": "h04",
    "torso": "t07",
    "arms": "a06",
    "legs": "l08",
    "accent": "x07"
   }
  },
  {
   "id": "maxine",
   "name": "Megawatt Maxine",
   "type": "Bolt",
   "rarity": "Gold",
   "cost": 15,
   "attack": 3750,
   "defense": 3050,
   "line": "Lights up the whole Wire Marsh when she sneezes.",
   "ability": {
    "name": "Power Surge",
    "side": "attack",
    "effect": "boost",
    "target": "all",
    "pct": 20
   },
   "parts": {
    "head": "h06",
    "torso": "t06",
    "arms": "a08",
    "legs": "l05",
    "accent": "x05"
   }
  },
  {
   "id": "gus",
   "name": "Gale Force Gus",
   "type": "Bolt",
   "rarity": "Gold",
   "cost": 14,
   "attack": 3400,
   "defense": 3500,
   "line": "Blows the dust off old rivalries.",
   "ability": {
    "name": "Tailwind",
    "side": "attack",
    "effect": "boost",
    "target": "Bolt",
    "pct": 30
   },
   "parts": {
    "head": "h09",
    "torso": "t05",
    "arms": "a03",
    "legs": "l03",
    "accent": "x01"
   }
  },
  {
   "id": "aurora",
   "name": "Aurora Rail",
   "type": "Bolt",
   "rarity": "Prism",
   "cost": 19,
   "attack": 5900,
   "defense": 4900,
   "line": "A train-yard legend that runs on lightning.",
   "ability": {
    "name": "Northern Lights",
    "side": "attack",
    "effect": "boost",
    "target": "all",
    "pct": 30
   },
   "parts": {
    "head": "h02",
    "torso": "t08",
    "arms": "a04",
    "legs": "l04",
    "accent": "x02"
   }
  }
 ],
 "areas": [
  {
   "id": "tire",
   "name": "Tire Mountain",
   "blurb": "A mountain of worn-out tires, warm in the sun and full of tire rats.",
   "boss": "The Tread Beast",
   "bossType": "Brute",
   "bossDefense": 2600,
   "bossEnergy": 10,
   "bossTitan": "brutus",
   "jobs": [
    {
     "id": "tire1",
     "name": "Roll the loose tires",
     "energy": 1,
     "coins": 15,
     "progress": 25,
     "drop": "gramps",
     "dropPct": 12,
     "scrapPct": 10
    },
    {
     "id": "tire2",
     "name": "Patch the slope",
     "energy": 1,
     "coins": 15,
     "progress": 20,
     "drop": "sparky",
     "dropPct": 12,
     "scrapPct": 10
    },
    {
     "id": "tire3",
     "name": "Chase off the tire rats",
     "energy": 2,
     "coins": 30,
     "progress": 20,
     "drop": "toaster",
     "dropPct": 12,
     "scrapPct": 10
    },
    {
     "id": "tire4",
     "name": "Climb the Big Stack",
     "energy": 2,
     "coins": 30,
     "progress": 15,
     "drop": "dumpster",
     "dropPct": 12,
     "scrapPct": 10
    }
   ]
  },
  {
   "id": "fridge",
   "name": "Fridge Canyon",
   "blurb": "Rows of dead fridges stacked into cliffs. Something in there still hums.",
   "boss": "Frostbite Magnetron",
   "bossType": "Brain",
   "bossDefense": 7000,
   "bossEnergy": 14,
   "bossTitan": "tinkerer",
   "jobs": [
    {
     "id": "fridge1",
     "name": "Pry open the freezers",
     "energy": 2,
     "coins": 35,
     "progress": 15,
     "drop": "calc",
     "dropPct": 12,
     "scrapPct": 10
    },
    {
     "id": "fridge2",
     "name": "Sort the ice trays",
     "energy": 2,
     "coins": 35,
     "progress": 15,
     "drop": "jax",
     "dropPct": 12,
     "scrapPct": 10
    },
    {
     "id": "fridge3",
     "name": "Quiet the humming",
     "energy": 3,
     "coins": 50,
     "progress": 12,
     "drop": "rebar",
     "dropPct": 10,
     "scrapPct": 10
    },
    {
     "id": "fridge4",
     "name": "Cross the door bridge",
     "energy": 3,
     "coins": 50,
     "progress": 12,
     "drop": "abe",
     "dropPct": 6,
     "scrapPct": 12
    }
   ]
  },
  {
   "id": "marsh",
   "name": "The Wire Marsh",
   "blurb": "A swamp of tangled cable and copper bog. The reeds spark.",
   "boss": "The Coil Serpent",
   "bossType": "Bolt",
   "bossDefense": 10500,
   "bossEnergy": 18,
   "bossTitan": "quinn",
   "jobs": [
    {
     "id": "marsh1",
     "name": "Untangle the cables",
     "energy": 3,
     "coins": 60,
     "progress": 10,
     "drop": "vole",
     "dropPct": 10,
     "scrapPct": 10
    },
    {
     "id": "marsh2",
     "name": "Wade the copper bog",
     "energy": 3,
     "coins": 60,
     "progress": 10,
     "drop": "cog",
     "dropPct": 10,
     "scrapPct": 10
    },
    {
     "id": "marsh3",
     "name": "Dodge the sparking reeds",
     "energy": 4,
     "coins": 80,
     "progress": 8,
     "drop": "mack",
     "dropPct": 6,
     "scrapPct": 12
    },
    {
     "id": "marsh4",
     "name": "Climb the dead pylon",
     "energy": 4,
     "coins": 80,
     "progress": 8,
     "drop": "pylon",
     "dropPct": 6,
     "scrapPct": 12
    }
   ]
  }
 ],
 "gangs": [
  {
   "id": "lugnuts",
   "tier": 1,
   "name": "The Lugnuts",
   "motto": "Loose, loud and easy to knock off.",
   "coins": 60,
   "scrap": 4,
   "rank": 5,
   "members": [
    {
     "name": "Rusty Rhonda",
     "level": 1,
     "mk2": false,
     "deck": [
      "crank",
      "toaster",
      "ziptie"
     ]
    },
    {
     "name": "Two-Bolt Terry",
     "level": 3,
     "mk2": false,
     "deck": [
      "lumi",
      "gramps",
      "fern",
      "vole"
     ]
    },
    {
     "name": "Lugnut Lou (boss)",
     "level": 6,
     "mk2": false,
     "deck": [
      "hubcap",
      "dialup",
      "sparky",
      "blitz"
     ]
    }
   ]
  },
  {
   "id": "sockets",
   "tier": 2,
   "name": "Socket Sisters",
   "motto": "Every tool has a match. They are it.",
   "coins": 100,
   "scrap": 6,
   "rank": 8,
   "members": [
    {
     "name": "Ratchet Rae",
     "level": 5,
     "mk2": false,
     "deck": [
      "cog",
      "bertha",
      "jax",
      "calc",
      "ziptie"
     ]
    },
    {
     "name": "Hex Key Hattie",
     "level": 4,
     "mk2": false,
     "deck": [
      "fern",
      "rita",
      "cinder",
      "rebar"
     ]
    },
    {
     "name": "Big Sister Socket (boss)",
     "level": 4,
     "mk2": false,
     "deck": [
      "sprocket",
      "stan",
      "rebar",
      "gramps",
      "cog"
     ]
    }
   ]
  },
  {
   "id": "grease",
   "tier": 3,
   "name": "Grease Hounds",
   "motto": "Slippery, fast and always grinning.",
   "coins": 160,
   "scrap": 8,
   "rank": 12,
   "members": [
    {
     "name": "Slick Sid",
     "level": 6,
     "mk2": false,
     "deck": [
      "stan",
      "pylon",
      "dialup",
      "calc",
      "vole"
     ]
    },
    {
     "name": "Mudflap Molly",
     "level": 6,
     "mk2": false,
     "deck": [
      "cinder",
      "penny",
      "cora",
      "rebar"
     ]
    },
    {
     "name": "Top Dog Grease (boss)",
     "level": 7,
     "mk2": false,
     "deck": [
      "gizmo",
      "cora",
      "cinder",
      "sprocket"
     ]
    }
   ]
  },
  {
   "id": "chromedome",
   "tier": 4,
   "name": "The Chrome Domes",
   "motto": "Shiny heads, shinier Titans.",
   "coins": 240,
   "scrap": 10,
   "rank": 18,
   "members": [
    {
     "name": "Polish Pam",
     "level": 9,
     "mk2": false,
     "deck": [
      "girder",
      "penny",
      "ace",
      "cinder",
      "stan"
     ]
    },
    {
     "name": "Mirror Max",
     "level": 10,
     "mk2": false,
     "deck": [
      "ace",
      "gizmo",
      "cora",
      "sprocket"
     ]
    },
    {
     "name": "Dome Daddy (boss)",
     "level": 6,
     "mk2": false,
     "deck": [
      "monitor",
      "girder",
      "gizmo",
      "ace"
     ]
    }
   ]
  },
  {
   "id": "barons",
   "tier": 5,
   "name": "The Scrap Barons",
   "motto": "They own the best piles in the Heap and want yours.",
   "coins": 350,
   "scrap": 12,
   "rank": 25,
   "members": [
    {
     "name": "Baroness Bolt",
     "level": 12,
     "mk2": false,
     "deck": [
      "rotor",
      "monitor",
      "girder",
      "ace",
      "penny"
     ]
    },
    {
     "name": "Count Cogsworth",
     "level": 15,
     "mk2": false,
     "deck": [
      "foreman",
      "ace",
      "gizmo",
      "girder"
     ]
    },
    {
     "name": "The Scrap Baron (boss)",
     "level": 14,
     "mk2": false,
     "deck": [
      "odile",
      "rotor",
      "monitor",
      "foreman",
      "girder"
     ]
    }
   ]
  }
 ]
};
