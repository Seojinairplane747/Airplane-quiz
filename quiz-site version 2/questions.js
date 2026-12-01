// ============================================================
//  EDIT YOUR QUIZ HERE
// ============================================================
//  Every time you play, the quiz picks a NEW random set of questions,
//  in a new order, with shuffled answers. On the home page, players
//  can choose which planes and which question types they want.
//
//  There are two kinds of questions:
//
//  1) AUTOMATIC questions, made from the "planes" and "photos" lists,
//     and from the "airports" and "airportPhotos" lists.
//     To add a photo:
//       a) put the picture in the "images" folder (airports: "images/airports")
//       b) add one line to "photos" (or "airportPhotos") below
//       c) if it's a new kind of plane, also add it to "planes"
//          (a new airport: add it to "airports")
//
//  2) HAND-WRITTEN questions in the "questions" list (at the bottom).
//     - "type" is "spot" (Spot the difference), "fact" (Fun facts)
//       or "airportfact" (Airport fun facts).
//     - "category": "airliner" means it also shows up in
//       "Commercial airliners only" mode.
//     - "image" is the picture shown with the question (optional).
//     - "answer" is the number of the correct choice: 0 = first, 1 = second, ...
//     - A choice can be plain text, or { image: "images/...", reveal: "..." }
//       to make picture answers ("reveal" shows up after answering).
//     - "explain" is shown after answering (optional).
//     - "tag" is the little label above the question (optional).
//     - "credit" says who took the photo. If you use someone else's
//       photo from the internet, always give them credit!
// ============================================================

const QUIZ = {
  title: "Aircraft Spotter Quiz",
  subtitle: "Real planes, real airports, real photos. New questions every flight!",
  questionsPerRound: 12,     // starting choice for "Questions per flight"
  autoQuestions: true,       // false = only use the hand-written questions
  shuffleQuestions: true,    // true = random question order each time
  shuffleChoices: true,      // true = random A/B/C/D order each time
  footer: "Most photos are from Wikimedia Commons. Full credits are in images/CREDITS.md.",

  // ---------- facts about each kind of plane ----------
  //  category = "airliner" (commercial passenger/airline plane), "cargo", "military" or "small"
  //  maker    = the company that builds it
  //  engines  = how many engines it has
  //  aisles   = 1 (narrow-body) or 2 (wide-body), for airliners
  //  power    = "jet" or "propeller"
  //  group    = planes in the same group are used as tricky wrong answers
  //  clue     = a spotter tip, shown after answering
  //  skip     = question types this plane should NOT be used for (optional),
  //             e.g. when its name is painted on the side in the photo
  planes: {
    // --- big four-engine jets ---
    "Boeing 747":            { category: "airliner", maker: "Boeing", engines: 4, aisles: 2, power: "jet", group: "giant",
                               clue: "Spot the hump! Only the front part of the 747 has an upper deck. It's nicknamed the \"Queen of the Skies\"." },
    "Airbus A380":           { category: "airliner", maker: "Airbus", engines: 4, aisles: 2, power: "jet", group: "giant",
                               clue: "Two full rows of windows from nose to tail: the A380 is a double-decker all the way, the biggest passenger plane in the world." },
    "Antonov An-225 Mriya":  { category: "cargo", maker: "Antonov", engines: 6, power: "jet", group: "giant",
                               clue: "Six engines and a twin tail! \"Mriya\" means \"dream\" in Ukrainian. It was the heaviest plane ever built." },
    "Antonov An-124":        { category: "cargo", maker: "Antonov", engines: 4, power: "jet", group: "giant",
                               clue: "Like a smaller An-225 with a single tail and 4 engines. Its nose lifts up so cargo can drive in the front!" },

    // --- wide-body airliners (two aisles) ---
    "Boeing 787 Dreamliner": { category: "airliner", maker: "Boeing", engines: 2, aisles: 2, power: "jet", group: "widebody",
                               clue: "Wings that bend up like a bow, and zig-zag edges (chevrons) on the back of the engines that make it quieter." },
    "Airbus A350":           { category: "airliner", maker: "Airbus", engines: 2, aisles: 2, power: "jet", group: "widebody",
                               clue: "The black \"raccoon mask\" around the cockpit windows is the A350's trademark." },
    "Boeing 777":            { category: "airliner", maker: "Boeing", engines: 2, aisles: 2, power: "jet", group: "widebody",
                               clue: "Two giant engines and SIX wheels on each main landing gear. The 777-300ER's engines are almost as wide as a 737's body!" },
    "Boeing 767":            { category: "airliner", maker: "Boeing", engines: 2, aisles: 2, power: "jet", group: "widebody",
                               clue: "A twin-engine widebody, but slimmer than the 777, with only 4 wheels on each main landing gear." },
    "Airbus A330":           { category: "airliner", maker: "Airbus", engines: 2, aisles: 2, power: "jet", group: "widebody",
                               clue: "It has the same style of cockpit windows as the A320, but it's much bigger, with two aisles inside." },
    "Airbus A340":           { category: "airliner", maker: "Airbus", engines: 4, aisles: 2, power: "jet", group: "widebody",
                               clue: "Looks like an A330 but with FOUR engines. The A340-600 is one of the longest passenger planes ever built." },
    "McDonnell Douglas MD-11": { category: "airliner", maker: "McDonnell Douglas", engines: 3, aisles: 2, power: "jet", group: "widebody", skip: ["maker"],
                               clue: "Three engines: one under each wing and one in the tail! Three-engine jets like this are rare today." },

    // --- narrow-body airliners (one aisle) ---
    "Airbus A320":           { category: "airliner", maker: "Airbus", engines: 2, aisles: 1, power: "jet", group: "narrowbody",
                               clue: "A rounder, blunter nose than the 737. The A320 family is one of the most common airliners in the world." },
    "Airbus A321neo":        { category: "airliner", maker: "Airbus", engines: 2, aisles: 1, power: "jet", group: "narrowbody",
                               clue: "A stretched-out A320: same blunt nose, but a much longer body with extra doors over the wings. \"neo\" means \"new engine option\", and its huge new engines are quieter and use less fuel." },
    "Boeing 737":            { category: "airliner", maker: "Boeing", engines: 2, aisles: 1, power: "jet", group: "narrowbody",
                               clue: "A pointy nose and short landing gear, so its engines sit close to the ground. The 737 has been flying since 1967!" },
    "Boeing 757":            { category: "airliner", maker: "Boeing", engines: 2, aisles: 1, power: "jet", group: "narrowbody",
                               clue: "A long, skinny single-aisle jet with tall landing gear and big engines for its size." },
    "COMAC C919":            { category: "airliner", maker: "COMAC", engines: 2, aisles: 1, power: "jet", group: "narrowbody",
                               skip: ["identify", "picture", "truefalse", "maker"],
                               clue: "China's own airliner, built by COMAC. It started flying passengers with China Eastern in 2023." },

    // --- smaller regional airliners ---
    "Airbus A220":           { category: "airliner", maker: "Airbus", engines: 2, aisles: 1, power: "jet", group: "regional", skip: ["maker"],
                               clue: "A small jet with a rounded nose and engines that look big for its size. It started life in Canada as the Bombardier CSeries." },
    "Embraer E190":          { category: "airliner", maker: "Embraer", engines: 2, aisles: 1, power: "jet", group: "regional",
                               clue: "Embraer jets come from Brazil. The E190 carries about 100 passengers on shorter trips." },
    "Boeing 717":            { category: "airliner", maker: "Boeing", engines: 2, aisles: 1, power: "jet", group: "regional",
                               clue: "Two engines on the tail at the back, and a T-shaped tail. It's a small jet for short flights, first flown in 1998." },
    "Bombardier CRJ900":     { category: "airliner", maker: "Bombardier", engines: 2, aisles: 1, power: "jet", group: "regional",
                               clue: "A long, slim regional jet with its engines on the tail. CRJ stands for \"Canadair Regional Jet\"." },

    // --- propeller planes ---
    "ATR 72":                { category: "airliner", maker: "ATR", engines: 2, aisles: 1, power: "propeller", group: "propeller",
                               clue: "Propellers and a wing on TOP of the body. Its wheels fold into bumps on the side of the body. ATR planes are built in France and Italy." },
    "Dash 8 Q400":           { category: "airliner", maker: "De Havilland Canada", engines: 2, aisles: 1, power: "propeller", group: "propeller", skip: ["maker"],
                               clue: "A propeller airliner with a long, pointy nose. Its wheels fold up into the engine pods. The \"Q\" stands for quiet!" },
    "Lockheed C-130 Hercules": { category: "military", maker: "Lockheed", engines: 4, power: "propeller", group: "propeller",
                               clue: "Four propellers, a high wing, and a big ramp at the back for loading trucks. The C-130 first flew in 1954!" },
    "Airbus A400M Atlas":    { category: "military", maker: "Airbus", engines: 4, power: "propeller", group: "propeller",
                               clue: "Four big propellers with curved blades. On each wing, the two propellers spin in opposite directions!" },
    "Cessna 172":            { category: "small", maker: "Cessna", engines: 1, power: "propeller", group: "propeller",
                               clue: "One propeller and a wing on top. The Cessna 172 is the most-built airplane in history, and many pilots learn to fly in one." },
    "Supermarine Spitfire":  { category: "military", maker: "Supermarine", engines: 1, power: "propeller", group: "propeller",
                               clue: "A famous British fighter from World War II, with beautiful oval-shaped wings." },

    // --- special planes ---
    "Concorde":              { category: "airliner", maker: "Aérospatiale & BAC", engines: 4, aisles: 1, power: "jet", group: "special", skip: ["maker"],
                               lookalikes: ["Tupolev Tu-144"],
                               clue: "A needle nose and a big triangle-shaped (delta) wing. Concorde carried passengers at twice the speed of sound until 2003." },
    "Airbus BelugaXL":       { category: "cargo", maker: "Airbus", engines: 2, power: "jet", group: "special",
                               clue: "Named after the beluga whale (see the eyes and the smile?). It carries giant airplane parts between Airbus factories." },
    "Boeing 747 Dreamlifter": { category: "cargo", maker: "Boeing", engines: 4, power: "jet", group: "special", skip: ["identify", "picture", "truefalse"],
                               clue: "A 747 with a super-sized body for carrying 787 parts. Its whole tail swings open for loading!" }
  },

  // ---------- the photos (one line each) ----------
  //  "airline" and "country" are optional (used for the airline-country question)
  photos: [
    { plane: "Boeing 747",  image: "images/boeing-747.jpg",            airline: "Korean Air",         country: "South Korea",          credit: "Glenn Beltz · CC BY 4.0" },
    { plane: "Boeing 747",  image: "images/boeing-747-lufthansa.jpg",  airline: "Lufthansa",          country: "Germany",              credit: "kitmasterbloke · CC BY 2.0" },
    { plane: "Airbus A380", image: "images/airbus-a380.jpg",           airline: "Emirates",           country: "United Arab Emirates", credit: "Alf van Beem · Public domain" },
    { plane: "Airbus A380", image: "images/airbus-a380-asiana.jpg",    airline: "Asiana Airlines",    country: "South Korea",          credit: "Glenn Beltz · CC BY 2.0" },
    { plane: "Airbus A380", image: "images/airbus-a380-korean.jpg",    airline: "Korean Air",         country: "South Korea",          credit: "Anna Zvereva · CC BY-SA 2.0" },
    { plane: "Antonov An-225 Mriya", image: "images/antonov-an225.jpg", airline: "Antonov Airlines",  country: "Ukraine",              credit: "Zavryk · CC BY-SA 4.0" },
    { plane: "Antonov An-124", image: "images/antonov-an124.jpg",                                                                       credit: "Alex Polezhaev · CC BY 2.0" },

    { plane: "Boeing 787 Dreamliner", image: "images/boeing-787.jpg",     airline: "KLM",             country: "Netherlands",          credit: "Alf van Beem · Public domain" },
    { plane: "Boeing 787 Dreamliner", image: "images/boeing-787-jal.jpg", airline: "Japan Airlines",  country: "Japan",                credit: "4300streetcar · CC BY 4.0" },
    { plane: "Airbus A350", image: "images/airbus-a350.jpg",           airline: "Singapore Airlines", country: "Singapore",            credit: "BriYYZ · CC BY-SA 2.0" },
    { plane: "Airbus A350", image: "images/airbus-a350-asiana.jpg",    airline: "Asiana Airlines",    country: "South Korea",          credit: "ltdccba · CC BY 2.0" },
    { plane: "Boeing 777",  image: "images/boeing-777.jpg",            airline: "British Airways",    country: "United Kingdom",       credit: "JCSigma2000 · CC BY-SA 4.0" },
    { plane: "Boeing 777",  image: "images/boeing-777-korean.jpg",     airline: "Korean Air",         country: "South Korea",          credit: "4300streetcar · CC BY 4.0" },
    { plane: "Boeing 767",  image: "images/boeing-767.jpg",            airline: "ANA (All Nippon Airways)", country: "Japan",          credit: "Yamaguchi Yoshiaki · CC BY-SA 2.0" },
    { plane: "Boeing 767",  image: "images/boeing-767-asiana.jpg",     airline: "Asiana Airlines",    country: "South Korea",          credit: "Aeroprints.com · CC BY-SA 3.0" },
    { plane: "Airbus A330", image: "images/airbus-a330.jpg",           airline: "Delta Air Lines",    country: "United States",        credit: "Alf van Beem · Public domain" },
    { plane: "Airbus A330", image: "images/airbus-a330-korean.jpg",    airline: "Korean Air",         country: "South Korea",          credit: "4300streetcar · CC BY 4.0" },
    { plane: "Airbus A340", image: "images/airbus-a340.jpg",           airline: "Lufthansa",          country: "Germany",              credit: "Lasse Fuss · CC BY-SA 3.0" },
    { plane: "McDonnell Douglas MD-11", image: "images/md-11.jpg",     airline: "Lufthansa Cargo",    country: "Germany",              credit: "Faisal Akram · CC BY-SA 2.0" },

    { plane: "Airbus A320", image: "images/airbus-a320.jpg",           airline: "IndiGo",             country: "India",                credit: "Timothy A. Gonsalves · CC BY-SA 4.0" },
    { plane: "Airbus A320", image: "images/airbus-a320-lufthansa.jpg", airline: "Lufthansa",          country: "Germany",              credit: "Julian Herzog · CC BY 4.0" },
    { plane: "Airbus A321neo", image: "images/airbus-a321neo-cathay.jpg", airline: "Cathay Pacific",                                credit: "Windmemories · CC BY-SA 4.0" },
    { plane: "Boeing 737",  image: "images/boeing-737.jpg",           airline: "KLM",                country: "Netherlands",          credit: "Alf van Beem · Public domain" },
    { plane: "Boeing 737",  image: "images/boeing-737-max.jpg",        airline: "Alaska Airlines",    country: "United States",        credit: "Rene Hernandez2 · CC BY-SA 4.0" },
    { plane: "Boeing 757",  image: "images/boeing-757.jpg",            airline: "Delta Air Lines",    country: "United States",        credit: "formulanone · CC BY-SA 2.0" },
    { plane: "COMAC C919",  image: "images/comac-c919.jpg",            airline: "China Eastern Airlines", country: "China",            credit: "Liuboyoupeter · CC BY-SA 4.0" },

    { plane: "Airbus A220", image: "images/airbus-a220.jpg",           airline: "Korean Air",         country: "South Korea",          credit: "Melvin Loi · CC BY-SA 2.0" },
    { plane: "Embraer E190", image: "images/embraer-e190.jpg",         airline: "KLM Cityhopper",     country: "Netherlands",          credit: "Beata May · CC BY-SA 4.0" },
    { plane: "Boeing 717",  image: "images/boeing-717.jpg",            airline: "Delta Air Lines",    country: "United States",        credit: "formulanone · CC BY-SA 2.0" },
    { plane: "Bombardier CRJ900", image: "images/crj-900.jpg",         airline: "Delta Connection",   country: "United States",        credit: "formulanone · CC BY-SA 2.0" },

    { plane: "ATR 72",      image: "images/atr-72.jpg",                airline: "Aer Lingus Regional", country: "Ireland",             credit: "Adrian Pingstone · Public domain" },
    { plane: "Dash 8 Q400", image: "images/dash-8-q400.jpg",           airline: "Olympic Air",        country: "Greece",               credit: "Tetiana Weiss · CC BY-SA 4.0" },
    { plane: "Lockheed C-130 Hercules", image: "images/c-130.jpg",                                                                      credit: "U.S. Air Force · Public domain" },
    { plane: "Airbus A400M Atlas", image: "images/airbus-a400m.jpg",                                                                    credit: "Jakub Hałun · CC BY 4.0" },
    { plane: "Cessna 172",  image: "images/cessna-172.jpg",                                                                             credit: "KeckRomero · CC BY-SA 4.0" },
    { plane: "Supermarine Spitfire", image: "images/spitfire.jpg",                                                                      credit: "Julian Herzog · CC BY 4.0" },

    { plane: "Concorde",    image: "images/concorde.jpg",              airline: "British Airways",    country: "United Kingdom",       credit: "Ken Fielding · CC BY-SA 3.0" },
    { plane: "Airbus BelugaXL", image: "images/beluga-xl.jpg",                                                                          credit: "MarcelX42 · CC BY-SA 4.0" },
    { plane: "Boeing 747 Dreamlifter", image: "images/dreamlifter.jpg",                                                                 credit: "Ken Fielding · CC BY-SA 3.0" }
  ],

  // ---------- facts about each airport ----------
  //  code    = the 3-letter airport code (IATA code)
  //  city    = the city the airport is in
  //  region  = airports in the same region are used as tricky wrong answers
  //  clue    = a fun fact, shown after answering
  //  codeTip = explains the code, shown after a code question (optional)
  //  skip    = question types this airport should NOT be used for (optional)
  //  Airports without a photo are still used in the "Airport codes" questions.
  airports: {
    // --- Korea ---
    "Incheon International Airport": { code: "ICN", city: "Incheon", country: "South Korea", region: "korea",
      clue: "Seoul's main international airport, built on land made from the sea between two islands. It's often voted one of the best airports in the world!" },
    "Gimpo International Airport":   { code: "GMP", city: "Seoul", country: "South Korea", region: "korea",
      clue: "Seoul's older airport, close to the city center. Today it's mostly used for flights inside Korea, like Seoul to Jeju, and short trips to Japan, China and Taiwan." },
    "Jeju International Airport":    { code: "CJU", city: "Jeju", country: "South Korea", region: "korea",
      clue: "The flight between Seoul (Gimpo) and Jeju is one of the busiest air routes in the whole world!" },
    "Gimhae International Airport":  { code: "PUS", city: "Busan", country: "South Korea", region: "korea",
      codeTip: "PUS comes from \"Pusan\", the old way of spelling Busan in English." },

    // --- Asia ---
    "Changi Airport":                { code: "SIN", city: "Singapore", country: "Singapore", region: "asia",
      clue: "Changi's Jewel has the world's tallest indoor waterfall, the Rain Vortex. It's 40 meters tall, and a train glides right past it!" },
    "Haneda Airport":                { code: "HND", city: "Tokyo", country: "Japan", region: "asia",
      clue: "Tokyo's airport close to the city center, and one of the busiest airports in the world." },
    "Narita International Airport":  { code: "NRT", city: "Tokyo", country: "Japan", region: "asia" },
    "Fukuoka Airport":               { code: "FUK", city: "Fukuoka", country: "Japan", region: "asia",
      clue: "One of the closest big airports to a city center in the world: the subway reaches downtown Fukuoka in about 5 minutes, and planes fly low right over the city!" },
    "Kansai International Airport":  { code: "KIX", city: "Osaka", country: "Japan", region: "asia",
      clue: "It was built on an artificial island in Osaka Bay and opened in 1994. A long bridge connects it to the land." },
    "Hong Kong International Airport": { code: "HKG", city: "Hong Kong", country: "Hong Kong", region: "asia", skip: ["where"],
      clue: "It was built on Chek Lap Kok, a small island that was flattened and made much bigger. It's home to Cathay Pacific." },
    "Beijing Capital International Airport": { code: "PEK", city: "Beijing", country: "China", region: "asia",
      codeTip: "PEK comes from \"Peking\", the old English name for Beijing." },
    "Suvarnabhumi Airport":          { code: "BKK", city: "Bangkok", country: "Thailand", region: "asia",
      codeTip: "BKK was the code of Bangkok's old airport, and the new airport kept it." },
    "Velana International Airport (Maldives)": { code: "MLE", city: "Malé", country: "Maldives", region: "asia",
      clue: "The Maldives' main airport fills almost a whole island in the Indian Ocean. Many travellers hop straight onto seaplanes that land on the water at their island hotel!" },
    "Lukla Airport":                 { code: "LUA", city: "Lukla", country: "Nepal", region: "asia",
      clue: "High up in the Himalayas, Lukla's runway is very short and slopes uphill to help planes stop. It's the starting point for climbing Mount Everest." },

    // --- Middle East ---
    "Dubai International Airport":   { code: "DXB", city: "Dubai", country: "United Arab Emirates", region: "middleeast",
      clue: "The world's busiest airport for international passengers, and home to Emirates and its huge fleet of A380s." },
    "Hamad International Airport":   { code: "DOH", city: "Doha", country: "Qatar", region: "middleeast",
      clue: "Doha's airport and the home of Qatar Airways, whose purple-tailed planes fill the gates. A giant yellow teddy bear statue, the \"Lamp Bear\", sits inside the terminal!" },
    "Istanbul Airport":              { code: "IST", city: "Istanbul", country: "Türkiye", region: "middleeast" },

    // --- Europe ---
    "Heathrow Airport":              { code: "LHR", city: "London", country: "United Kingdom", region: "europe",
      clue: "Europe's busiest airport and the home of British Airways." },
    "Charles de Gaulle Airport":     { code: "CDG", city: "Paris", country: "France", region: "europe",
      clue: "Terminal 1 is round like a giant donut, and passengers ride escalators inside glass tubes across the middle!",
      codeTip: "CDG simply stands for Charles de Gaulle, a famous French president." },
    "Schiphol Airport":              { code: "AMS", city: "Amsterdam", country: "Netherlands", region: "europe",
      clue: "Schiphol is about 3 meters BELOW sea level. It was built on the bottom of a lake that was drained!" },
    "Frankfurt Airport":             { code: "FRA", city: "Frankfurt", country: "Germany", region: "europe" },
    "Manchester Airport":            { code: "MAN", city: "Manchester", country: "United Kingdom", region: "europe",
      clue: "The busiest airport in the UK outside London. Next to the runway there's a park for plane spotters, where you can even go inside a real Concorde!" },
    "Keflavík International Airport": { code: "KEF", city: "Keflavík", country: "Iceland", region: "europe",
      clue: "Iceland's main airport, about 50 km from the capital Reykjavík, sits on a windy lava field next to the ocean. It's the home of Icelandair." },
    "Gibraltar International Airport": { code: "GIB", city: "Gibraltar", country: "Gibraltar", region: "europe", skip: ["where"],
      clue: "Its runway crosses a busy road! When a plane comes, barriers close and everyone waits, like at a railway crossing." },
    "Barra Airport":                 { code: "BRR", city: "Barra", country: "United Kingdom", region: "europe", skip: ["where"],
      clue: "In Scotland, planes land on a sandy beach! At high tide the runway disappears under the sea." },

    // --- Americas ---
    "John F. Kennedy International Airport": { code: "JFK", city: "New York", country: "United States", region: "americas",
      clue: "Its famous TWA Flight Center, shaped like a bird spreading its wings, opened in 1962 and is now a hotel.",
      codeTip: "JFK stands for John F. Kennedy, a US president." },
    "Los Angeles International Airport": { code: "LAX", city: "Los Angeles", country: "United States", region: "americas",
      clue: "At night, giant glowing pillars at the entrance change color, and the Theme Building with its big white arches looks like a flying saucer!",
      codeTip: "Airports used to have 2-letter codes, like LA. When codes became 3 letters long, Los Angeles just added an X!" },
    "Hartsfield-Jackson Atlanta International Airport": { code: "ATL", city: "Atlanta", country: "United States", region: "americas",
      clue: "The busiest airport in the world: more than 100 million passengers a year! It's the home of Delta Air Lines." },
    "Denver International Airport":  { code: "DEN", city: "Denver", country: "United States", region: "americas",
      clue: "Its white tent roof has pointy peaks that look like the snowy Rocky Mountains behind it. It's the biggest airport in the USA by land area." },
    "Washington Dulles International Airport": { code: "IAD", city: "Washington", country: "United States", region: "americas",
      clue: "Its terminal roof swoops like a giant hammock between tall slanted columns. It was designed by Eero Saarinen, the same architect as JFK's TWA Flight Center!",
      codeTip: "IAD means \"International Airport Dulles\". Its first code was DIA, but that looked too much like DCA, Washington's other airport, so it was changed." },
    "Honolulu International Airport": { code: "HNL", city: "Honolulu", country: "United States", region: "americas",
      clue: "In Hawaii, in the middle of the Pacific Ocean. Its Reef Runway was built out into the sea on top of a coral reef! Today it's officially called Daniel K. Inouye International Airport." },
    "Toronto Pearson International Airport": { code: "YYZ", city: "Toronto", country: "Canada", region: "americas",
      codeTip: "Most Canadian airport codes start with a Y, like YYZ for Toronto and YVR for Vancouver!" },
    "Princess Juliana International Airport": { code: "SXM", city: "Sint Maarten", country: "Sint Maarten", region: "americas", skip: ["where"],
      clue: "On this Caribbean island, the runway starts right behind Maho Beach, so planes fly just above people's heads!" },

    // --- Oceania ---
    "Sydney Airport":                { code: "SYD", city: "Sydney", country: "Australia", region: "oceania",
      clue: "Two of its runways stick out into the sea in Botany Bay." }
  },

  // ---------- airport photos (one line each) ----------
  //  An airport can have several photos: each round picks one of them at random,
  //  and the same airport is only shown once per round.
  airportPhotos: [
    { airport: "Incheon International Airport",   image: "images/airports/incheon.jpg",      credit: "Bergmann · CC BY 3.0" },
    { airport: "Incheon International Airport",   image: "images/airports/incheon-2.jpg",    credit: "MNXANL · CC BY-SA 4.0" },
    { airport: "Incheon International Airport",   image: "images/airports/incheon-3.jpg" },   // Cathay Pacific 777 landing (your photo: add a credit here if it's someone else's)
    { airport: "Gimpo International Airport",     image: "images/airports/gimpo.jpg",        credit: "Ken Eckert · CC BY-SA 4.0" },
    { airport: "Gimpo International Airport",     image: "images/airports/gimpo-2.jpg",      credit: "Ken Eckert · CC BY-SA 4.0" },
    { airport: "Jeju International Airport",      image: "images/airports/jeju.jpg",         credit: "Kimhs5400 · CC BY 4.0" },
    { airport: "Jeju International Airport",      image: "images/airports/jeju-2.jpg",       credit: "螺钉 · CC BY-SA 3.0" },
    { airport: "Changi Airport",                  image: "images/airports/changi.jpg",       credit: "kallerna · CC BY-SA 4.0" },
    { airport: "Changi Airport",                  image: "images/airports/changi-2.jpg",     credit: "Matteo Morando · CC BY-SA 4.0" },
    { airport: "Haneda Airport",                  image: "images/airports/haneda.jpg",       credit: "Eric Salard · CC BY-SA 2.0" },
    { airport: "Haneda Airport",                  image: "images/airports/haneda-2.jpg",     credit: "BWard 1997 · CC BY 4.0" },
    { airport: "Kansai International Airport",    image: "images/airports/kansai.jpg",       credit: "Ankou1192 · CC BY-SA 4.0" },
    { airport: "Hong Kong International Airport", image: "images/airports/hong-kong.jpg",    credit: "Dinkun Chen · CC BY-SA 4.0" },
    { airport: "Hong Kong International Airport", image: "images/airports/hong-kong-2.jpg",  credit: "Wilfredor · CC0" },
    { airport: "Lukla Airport",                   image: "images/airports/lukla.jpg",        credit: "Icicles Adventure Treks · CC BY-SA 4.0" },
    { airport: "Lukla Airport",                   image: "images/airports/lukla-2.jpg",      credit: "Vyacheslav Argenberg · CC BY 4.0" },
    { airport: "Dubai International Airport",     image: "images/airports/dubai.jpg",        credit: "Umair Shaikh · CC BY-SA 2.0" },
    { airport: "Dubai International Airport",     image: "images/airports/dubai-2.jpg",      credit: "VtTN · CC BY-SA 3.0" },
    { airport: "Heathrow Airport",                image: "images/airports/heathrow.jpg",     credit: "Panhard · CC BY 2.5" },
    { airport: "Heathrow Airport",                image: "images/airports/heathrow-2.jpg",   credit: "KTo288 · CC BY-SA 3.0" },
    { airport: "Charles de Gaulle Airport",       image: "images/airports/paris-cdg.jpg",    credit: "Arne Müseler · CC BY-SA 3.0 DE" },
    { airport: "Charles de Gaulle Airport",       image: "images/airports/paris-cdg-2.jpg",  credit: "Eric Salard · CC BY-SA 2.0" },
    { airport: "Schiphol Airport",                image: "images/airports/schiphol.jpg",     credit: "Ad Meskens · CC BY-SA 4.0" },
    { airport: "Schiphol Airport",                image: "images/airports/schiphol-2.jpg",   credit: "Adenosine Triphosphate · CC BY-SA 4.0" },
    { airport: "Gibraltar International Airport", image: "images/airports/gibraltar.jpg",    credit: "Yamen · CC BY-SA 4.0" },
    { airport: "Gibraltar International Airport", image: "images/airports/gibraltar-crossing.jpg", credit: "Nathan Harig · CC BY-SA 3.0" },
    { airport: "Barra Airport",                   image: "images/airports/barra.jpg",        credit: "Steve Houldsworth · CC BY-SA 2.0" },
    { airport: "John F. Kennedy International Airport", image: "images/airports/jfk.jpg",    credit: "Epicgenius · CC BY-SA 4.0" },
    { airport: "John F. Kennedy International Airport", image: "images/airports/jfk-2.jpg",  credit: "Quintin Soloviev · CC BY 4.0" },
    { airport: "Hartsfield-Jackson Atlanta International Airport", image: "images/airports/atlanta.jpg",   credit: "formulanone · CC BY-SA 2.0" },
    { airport: "Hartsfield-Jackson Atlanta International Airport", image: "images/airports/atlanta-2.jpg", credit: "redlegsfan21 · CC BY-SA 2.0" },
    { airport: "Denver International Airport",    image: "images/airports/denver.jpg",       credit: "Denver International Airport · Attribution" },
    { airport: "Princess Juliana International Airport", image: "images/airports/maho-beach.jpg", credit: "Richie Diesterheft · CC BY-SA 2.0" },
    { airport: "Sydney Airport",                  image: "images/airports/sydney.jpg",       credit: "Andrew Harvey · CC BY 2.0" },
    { airport: "Sydney Airport",                  image: "images/airports/sydney-2.jpg",     credit: "Damien Aiello · CC BY-SA 4.0" },

    // --- your photos from the "AIRPORT IMAGE" folder (add a credit to each if you know who took it) ---
    // skip: ["airport"] = the airport's name is written in the photo, so it's not used for "Name that airport"
    { airport: "Jeju International Airport",      image: "images/airports/jeju-3.jpg", skip: ["airport"] },   // Jeju Air in the snow ("Welcome to JEJU" sign)
    { airport: "Jeju International Airport",      image: "images/airports/jeju-4.jpg" },                       // aerial with the ocean
    { airport: "Fukuoka Airport",                 image: "images/airports/fukuoka.jpg", skip: ["airport"] },
    { airport: "Fukuoka Airport",                 image: "images/airports/fukuoka-2.jpg" },
    { airport: "Hamad International Airport",     image: "images/airports/doha.jpg" },
    { airport: "Hamad International Airport",     image: "images/airports/doha-2.jpg" },
    { airport: "Honolulu International Airport",  image: "images/airports/honolulu.jpg" },
    { airport: "Honolulu International Airport",  image: "images/airports/honolulu-2.jpg" },
    { airport: "Honolulu International Airport",  image: "images/airports/honolulu-3.jpg" },
    { airport: "Washington Dulles International Airport", image: "images/airports/washington-dulles.jpg" },
    { airport: "Washington Dulles International Airport", image: "images/airports/washington-dulles-2.jpg" },
    { airport: "Keflavík International Airport",  image: "images/airports/keflavik.jpg" },
    { airport: "Keflavík International Airport",  image: "images/airports/keflavik-2.jpg" },
    { airport: "Keflavík International Airport",  image: "images/airports/keflavik-3.jpg" },
    { airport: "Los Angeles International Airport", image: "images/airports/lax.jpg", skip: ["airport"] },
    { airport: "Los Angeles International Airport", image: "images/airports/lax-2.jpg" },
    { airport: "Los Angeles International Airport", image: "images/airports/lax-3.jpg" },
    { airport: "Heathrow Airport",                image: "images/airports/heathrow-3.jpg" },
    { airport: "Manchester Airport",              image: "images/airports/manchester.jpg" },
    { airport: "Velana International Airport (Maldives)", image: "images/airports/maldives.jpg" },
    { airport: "Velana International Airport (Maldives)", image: "images/airports/maldives-2.jpg" }
  ],

  // ---------- hand-written questions ----------
  questions: [
    // --- Spot the difference ---
    {
      type: "spot", category: "airliner",
      question: "These two look alike. Which one is the Boeing 737?",
      choices: [
        { image: "images/airbus-a320.jpg", reveal: "Airbus A320", credit: "Timothy A. Gonsalves · CC BY-SA 4.0" },
        { image: "images/boeing-737.jpg",  reveal: "Boeing 737",  credit: "Alf van Beem · Public domain" }
      ],
      answer: 1,
      explain: "Check the nose. The Boeing 737 has a pointier nose, and the Airbus A320 has a rounder, blunter one. They're the two most common airliners in the world, so spotters learn this trick early!"
    },
    {
      type: "spot", category: "airliner",
      question: "Which one is a FULL double-decker?",
      choices: [
        { image: "images/boeing-747.jpg",  reveal: "Boeing 747",  credit: "Glenn Beltz · CC BY 4.0" },
        { image: "images/airbus-a380.jpg", reveal: "Airbus A380", credit: "Alf van Beem · Public domain" },
        { image: "images/boeing-777.jpg",  reveal: "Boeing 777",  credit: "JCSigma2000 · CC BY-SA 4.0" },
        { image: "images/airbus-a350.jpg", reveal: "Airbus A350", credit: "BriYYZ · CC BY-SA 2.0" }
      ],
      answer: 1,
      explain: "The A380 has two complete decks from nose to tail. The 747 only has a short upper deck at the front, and that's its hump!"
    },
    {
      type: "spot", category: "airliner",
      question: "Which plane has its engines on the TAIL instead of under the wings?",
      choices: [
        { image: "images/airbus-a320-lufthansa.jpg", reveal: "Airbus A320",           credit: "Julian Herzog · CC BY 4.0" },
        { image: "images/boeing-717.jpg",            reveal: "Boeing 717",            credit: "formulanone · CC BY-SA 2.0" },
        { image: "images/boeing-787-jal.jpg",        reveal: "Boeing 787 Dreamliner", credit: "4300streetcar · CC BY 4.0" },
        { image: "images/airbus-a330-korean.jpg",    reveal: "Airbus A330",           credit: "4300streetcar · CC BY 4.0" }
      ],
      answer: 1,
      explain: "The Boeing 717 has its two engines at the back, next to the tail. Most airliners hang their engines under the wings."
    },
    {
      type: "spot", category: "airliner",
      question: "Both of these have propellers. Which one is the Dash 8 Q400?",
      choices: [
        { image: "images/atr-72.jpg",      reveal: "ATR 72",      credit: "Adrian Pingstone · Public domain" },
        { image: "images/dash-8-q400.jpg", reveal: "Dash 8 Q400", credit: "Tetiana Weiss · CC BY-SA 4.0" }
      ],
      answer: 1,
      explain: "Look at the wheels and the nose. The Q400's wheels fold up into the engine pods and it has a long, pointy nose. The ATR 72's wheels fold into bumps on the side of the body."
    },

    // --- Fun facts ---
    {
      type: "fact", category: "airliner", tag: "⭐ Fun fact",
      question: "Concorde flew at twice the speed of sound. Why is its nose pointing down in this photo?",
      image: "images/concorde.jpg",
      credit: "Ken Fielding · CC BY-SA 3.0 · Wikimedia Commons",
      choices: ["To slow the plane down", "So the pilots can see the runway", "To catch more air for the engines", "Because it is broken"],
      answer: 1,
      explain: "Concorde landed with its nose high in the air, and its long pointy nose blocked the pilots' view. So the nose could \"droop\" down for takeoff and landing, then lift back up for supersonic flight."
    },
    {
      type: "fact", tag: "⭐ Fun fact",
      question: "Why does this Airbus have such a huge, bulging body?",
      image: "images/beluga-xl.jpg",
      credit: "MarcelX42 · CC BY-SA 4.0 · Wikimedia Commons",
      choices: ["To carry 1,000 passengers", "To carry giant airplane parts between factories", "To float on water like a whale", "To fly faster than sound"],
      answer: 1,
      explain: "It's the Airbus BelugaXL, named after the beluga whale (see the eyes and the smile?). It carries big parts like wings and body sections between Airbus factories in Europe."
    },
    {
      type: "fact", tag: "⭐ Fun fact",
      question: "This special Boeing 747 is called the Dreamlifter. What does it carry?",
      image: "images/dreamlifter.jpg",
      credit: "Ken Fielding · CC BY-SA 3.0 · Wikimedia Commons",
      choices: ["Parts for 787 Dreamliner planes", "Space shuttles", "Race cars for air shows", "Only letters and parcels"],
      answer: 0,
      explain: "It flies huge 787 parts, like wings and body sections, from factories around the world to Boeing. Its whole tail swings open to load them!"
    },
    {
      type: "fact", tag: "🚀 Space",
      question: "What is this Boeing 747 carrying on its back?",
      image: "images/shuttle-carrier.jpg",
      credit: "NASA · Public domain · Wikimedia Commons",
      choices: ["A space shuttle", "A giant fuel tank", "A fighter jet", "A rocket booster"],
      answer: 0,
      explain: "NASA turned two 747s into \"Shuttle Carrier Aircraft\" to fly space shuttles piggyback across the USA. This is the shuttle Enterprise during test flights in 1977."
    },
    {
      type: "fact", tag: "📜 History",
      question: "This photo shows the first powered airplane flight, in 1903. Who built and flew this plane?",
      image: "images/wright-flyer.jpg",
      credit: "John T. Daniels · Public domain · Wikimedia Commons",
      choices: ["The Wright brothers", "Amelia Earhart", "Charles Lindbergh", "Neil Armstrong"],
      answer: 0,
      explain: "Orville and Wilbur Wright flew it at Kitty Hawk, USA, on 17 December 1903. Orville is flying, and Wilbur is standing on the right. The first flight lasted just 12 seconds!"
    },
    {
      type: "fact", tag: "🏆 Record breaker",
      question: "The SR-71 Blackbird is the fastest jet plane ever. About how fast could it fly?",
      image: "images/sr-71.jpg",
      credit: "USAF / Judson Brohmer · Public domain · Wikimedia Commons",
      choices: ["About 3,500 km/h", "About 900 km/h", "About 300 km/h", "About 35,000 km/h"],
      answer: 0,
      explain: "In 1976 it set a record of 3,529 km/h, more than three times the speed of sound! A normal passenger jet cruises at about 900 km/h."
    },
    {
      type: "fact", category: "airliner", tag: "⭐ Fun fact",
      question: "This is a flight recorder, often called a \"black box\". What does it do?",
      image: "images/black-box.jpg",
      credit: "NTSB · Public domain · Wikimedia Commons",
      choices: ["Records what happens during the flight", "Keeps the pilots' lunch cold", "Controls the engines", "Stores the passengers' luggage"],
      answer: 0,
      explain: "It saves the flight's data and the pilots' voices so experts can learn from any problem. Even though it's called a \"black box\", it's painted bright orange so it's easy to find!"
    },
    {
      type: "fact", category: "airliner", tag: "🔬 Science",
      question: "What are the white lines this plane leaves in the sky?",
      image: "images/contrails.jpg",
      credit: "Nestek · CC BY-SA 4.0 · Wikimedia Commons",
      choices: ["Clouds of tiny ice crystals", "Smoke from burning engines", "Paint sprayed for fun", "Fuel leaking from the wings"],
      answer: 0,
      explain: "They're called contrails. Hot, wet engine exhaust freezes into tiny ice crystals in the very cold air high up, a bit like your breath on a cold day."
    },
    {
      type: "fact", category: "airliner", tag: "🇰🇷 Korea",
      question: "Every plane has a registration, like a car's license plate. Planes from South Korea start with which letters?",
      image: "images/airbus-a220.jpg",
      credit: "Melvin Loi · CC BY-SA 2.0 · Wikimedia Commons",
      choices: ["HL", "KR", "KO", "SK"],
      answer: 0,
      explain: "Korean planes start with HL, like HL8314 on this Korean Air A220. American planes start with N, and Japanese planes start with JA."
    },

    // --- Airport fun facts ---
    {
      type: "airportfact", tag: "🛫 Airport fact",
      question: "At Gibraltar's airport, what do cars and people have to do when a plane is coming?",
      image: "images/airports/gibraltar-crossing.jpg",
      credit: "Nathan Harig · CC BY-SA 3.0 · Wikimedia Commons",
      choices: ["Stop and wait, because the road crosses the runway", "Drive faster to get across first", "Honk to warn the pilot", "Nothing, cars and planes never meet"],
      answer: 0,
      explain: "The runway crosses a busy road! Barriers close like at a railway crossing until the plane has passed. Since 2023 a tunnel takes most cars under the runway, but people walking and cycling still wait at the barriers."
    },
    {
      type: "airportfact", tag: "🏝️ Airport fact",
      question: "On the Caribbean island of Sint Maarten, why do planes fly so low over the beach?",
      image: "images/airports/maho-beach.jpg",
      credit: "Richie Diesterheft · CC BY-SA 2.0 · Wikimedia Commons",
      choices: ["The runway starts right behind the beach", "The pilots are showing off", "The planes are about to land on the water", "The beach is part of the runway"],
      answer: 0,
      explain: "Princess Juliana Airport's runway begins just behind Maho Beach, so landing planes pass only a few meters above people's heads. It's one of the most famous places in the world for plane spotters!"
    },
    {
      type: "airportfact", tag: "🏖️ Airport fact",
      question: "At Barra Airport in Scotland, what do the planes land on?",
      image: "images/airports/barra.jpg",
      credit: "Steve Houldsworth · CC BY-SA 2.0 · Wikimedia Commons",
      choices: ["A sandy beach", "A frozen lake", "A grassy mountain top", "A floating platform"],
      answer: 0,
      explain: "Barra is the only airport in the world where regular passenger flights land on a beach. At high tide the runways are under the sea, so the flight times change with the tides!"
    },
    {
      type: "airportfact", tag: "🏔️ Airport fact",
      question: "Lukla Airport in Nepal is where people start the trek to which famous mountain?",
      image: "images/airports/lukla.jpg",
      credit: "Icicles Adventure Treks · CC BY-SA 4.0 · Wikimedia Commons",
      choices: ["Mount Everest", "Mount Fuji", "Kilimanjaro", "The Matterhorn"],
      answer: 0,
      explain: "Lukla is also called Tenzing-Hillary Airport, after the first two people to climb Everest in 1953. Its runway is very short and slopes uphill to help planes stop."
    },
    {
      type: "airportfact", tag: "🏝️ Airport fact",
      question: "What is special about where Kansai Airport in Japan was built?",
      image: "images/airports/kansai.jpg",
      credit: "Ankou1192 · CC BY-SA 4.0 · Wikimedia Commons",
      choices: ["On an artificial island in the sea", "On top of a mountain", "Under the ground", "Inside an old volcano"],
      answer: 0,
      explain: "Kansai Airport sits on an island made by people in Osaka Bay. It opened in 1994, and a long bridge connects it to the land."
    },
    {
      type: "airportfact", tag: "💦 Airport fact",
      question: "What can you find inside the Jewel at Singapore's Changi Airport?",
      image: "images/airports/changi.jpg",
      credit: "kallerna · CC BY-SA 4.0 · Wikimedia Commons",
      choices: ["The world's tallest indoor waterfall", "A real volcano", "A ski slope with real snow", "A shark aquarium"],
      answer: 0,
      explain: "The Rain Vortex is 40 meters tall and pours from a hole in the glass roof, surrounded by an indoor forest. A train even runs right past it!"
    },
    {
      type: "airportfact", tag: "🏔️ Airport fact",
      question: "Denver Airport's white roof has lots of pointy peaks. What do they look like?",
      image: "images/airports/denver.jpg",
      credit: "Denver International Airport · Attribution · Wikimedia Commons",
      choices: ["The snowy Rocky Mountains", "Ocean waves", "Birthday cakes", "Bird wings"],
      answer: 0,
      explain: "The tent-like fabric roof copies the snowy peaks of the Rocky Mountains you can see behind the airport. In the photo you can see both!"
    },
    {
      type: "airportfact", tag: "🏆 Record breaker",
      question: "Which is the busiest airport in the world, with more than 100 million passengers a year?",
      image: "images/airports/atlanta.jpg",
      credit: "formulanone · CC BY-SA 2.0 · Wikimedia Commons",
      choices: ["Hartsfield-Jackson Atlanta International Airport", "Heathrow Airport", "Incheon International Airport", "Sydney Airport"],
      answer: 0,
      explain: "Atlanta, in the USA, has been the world's busiest airport for many years. It's the home of Delta Air Lines, which you can see in the photo."
    },
    {
      type: "airportfact", tag: "🌊 Airport fact",
      question: "Amsterdam's Schiphol Airport is special because it is...",
      image: "images/airports/schiphol.jpg",
      credit: "Ad Meskens · CC BY-SA 4.0 · Wikimedia Commons",
      choices: ["Below sea level", "On top of a mountain", "Floating on a lake", "Underground"],
      answer: 0,
      explain: "Schiphol is about 3 meters below sea level! It was built on the bottom of a big lake that was pumped dry, and the Netherlands uses dikes and pumps to keep the water out."
    },
    {
      type: "airportfact", tag: "🇰🇷 Korea",
      question: "Incheon Airport, Korea's biggest airport, was built on...",
      image: "images/airports/incheon.jpg",
      credit: "Bergmann · CC BY 3.0 · Wikimedia Commons",
      choices: ["Land made from the sea, between two islands", "An old rice field in the middle of Seoul", "The top of a mountain", "A frozen river"],
      answer: 0,
      explain: "Workers filled in the shallow sea between Yeongjong and Yongyu islands to make room for the airport, which opened in 2001. You can see the sea all around it in the photo!"
    },
    {
      type: "airportfact", tag: "🏝️ Airport fact",
      question: "At the Maldives' main airport, many travellers reach their island hotel by...",
      image: "images/airports/maldives.jpg",
      choices: ["Seaplane, landing on the water", "Hot-air balloon", "Train under the sea", "Swimming"],
      answer: 0,
      explain: "The Maldives is made of more than a thousand small islands in the Indian Ocean. Seaplanes take off right next to the airport and land on the water beside the resorts!"
    },
    {
      type: "airportfact", tag: "🧭 Airport fact",
      question: "Runways have big numbers painted on them, like 09 or 27. What do the numbers tell pilots?",
      choices: ["Which compass direction the runway points", "How long the runway is", "How many planes landed today", "How old the runway is"],
      answer: 0,
      explain: "The number is the compass direction divided by 10. Runway 27 points to 270°, which is west, and the other end of the same runway is 09 (90°, east)."
    }
  ]
};
