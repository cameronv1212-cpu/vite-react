const bundles = [
  {
    "id": 1,
    "slug": "eurohop-paris-amsterdam-berlin",
    "title": "EuroHop",
    "route": [
      "Paris",
      "Amsterdam",
      "Berlin"
    ],
    "region": "Europe",
    "transports": [
      "Flight",
      "Train"
    ],
    "duration_days": 7,
    "price": 799,
    "image": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Arrive in Paris \u2014 evening walk along the Seine."
      },
      {
        "day": 3,
        "text": "Train to Amsterdam \u2014 canal tour."
      },
      {
        "day": 5,
        "text": "Train to Berlin \u2014 museums and nightlife."
      }
    ],
    "description": "Classic European city-hopper across Paris, Amsterdam, and Berlin."
  },
  {
    "id": 2,
    "slug": "pacific-path-la-sf-seattle",
    "title": "Pacific Path",
    "route": [
      "Los Angeles",
      "San Francisco",
      "Seattle"
    ],
    "region": "North America",
    "transports": [
      "Flight",
      "Bus"
    ],
    "duration_days": 6,
    "price": 599,
    "image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Sunset in LA \u2014 Venice Beach stroll."
      },
      {
        "day": 3,
        "text": "Bus up the coast to San Francisco \u2014 Golden Gate visit."
      },
      {
        "day": 5,
        "text": "Fly to Seattle \u2014 Pike Place Market."
      }
    ],
    "description": "West-coast highlights with coastal bus rides and short flights."
  },
  {
    "id": 3,
    "slug": "nomad-trail-bangkok-chiang-mai-hanoi",
    "title": "Nomad Trail",
    "route": [
      "Bangkok",
      "Chiang Mai",
      "Hanoi"
    ],
    "region": "Asia",
    "transports": [
      "Train",
      "Flight"
    ],
    "duration_days": 10,
    "price": 699,
    "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Street food tour in Bangkok."
      },
      {
        "day": 4,
        "text": "Train to Chiang Mai \u2014 temples and markets."
      },
      {
        "day": 8,
        "text": "Flight to Hanoi \u2014 Old Quarter exploration."
      }
    ],
    "description": "Southeast Asia mix of trains and flights."
  },
  {
    "id": 4,
    "slug": "andalucia-loop-seville-granada-malaga",
    "title": "Andaluc\u00eda Loop",
    "route": [
      "Seville",
      "Granada",
      "M\u00e1laga"
    ],
    "region": "Europe",
    "transports": [
      "Train",
      "Bus"
    ],
    "duration_days": 7,
    "price": 649,
    "image": "https://images.unsplash.com/photo-1505765056582-1b6c62b6d6f8?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Seville \u2014 flamenco and tapas."
      },
      {
        "day": 3,
        "text": "Train to Granada \u2014 Alhambra visit."
      },
      {
        "day": 6,
        "text": "Bus to M\u00e1laga \u2014 beaches and museums."
      }
    ],
    "description": "Warm southern Spain route with trains and scenic bus legs."
  },
  {
    "id": 5,
    "slug": "andes-adventure-lima-cusco-arequipa",
    "title": "Andes Adventure",
    "route": [
      "Lima",
      "Cusco",
      "Arequipa"
    ],
    "region": "South America",
    "transports": [
      "Flight",
      "Bus"
    ],
    "duration_days": 12,
    "price": 999,
    "image": "https://images.unsplash.com/photo-1505765056583-abcdef?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Lima food tour."
      },
      {
        "day": 3,
        "text": "Fly to Cusco \u2014 Sacred Valley trips."
      },
      {
        "day": 9,
        "text": "Bus to Arequipa \u2014 white city visits."
      }
    ],
    "description": "High-altitude adventure across Peru's best cities."
  },
  {
    "id": 6,
    "slug": "australia-coast-sydney-melbourne",
    "title": "Australia Coast",
    "route": [
      "Sydney",
      "Melbourne",
      "Great Ocean Road"
    ],
    "region": "Oceania",
    "transports": [
      "Flight",
      "Car"
    ],
    "duration_days": 9,
    "price": 1199,
    "image": "https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Sydney \u2014 harbor and Bondi."
      },
      {
        "day": 3,
        "text": "Fly to Melbourne \u2014 laneways & coffee."
      },
      {
        "day": 6,
        "text": "Drive the Great Ocean Road."
      }
    ],
    "description": "Iconic Australia coastal drive."
  },
  {
    "id": 7,
    "slug": "baltic-cities-riga-tallinn-helsinki",
    "title": "Baltic Cities",
    "route": [
      "Riga",
      "Tallinn",
      "Helsinki"
    ],
    "region": "Europe",
    "transports": [
      "Ferry",
      "Train"
    ],
    "duration_days": 8,
    "price": 749,
    "image": "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Explore Riga Old Town."
      },
      {
        "day": 3,
        "text": "Ferry to Tallinn \u2014 medieval streets."
      },
      {
        "day": 6,
        "text": "Ferry to Helsinki \u2014 Finnish design scene."
      }
    ],
    "description": "Charming Baltic capitals connected by ferries."
  },
  {
    "id": 8,
    "slug": "czech-week-prague-cesky-krumlov",
    "title": "Czech Week",
    "route": [
      "Prague",
      "Cesky Krumlov",
      "Ostrava"
    ],
    "region": "Europe",
    "transports": [
      "Train",
      "Bus"
    ],
    "duration_days": 6,
    "price": 529,
    "image": "https://images.unsplash.com/photo-1506905925346-21bda4d3d3f1?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Prague \u2014 castle and Charles Bridge."
      },
      {
        "day": 3,
        "text": "Bus to Cesky Krumlov \u2014 fairy-tale town."
      },
      {
        "day": 5,
        "text": "Train to Ostrava \u2014 local culture."
      }
    ],
    "description": "Affordable Czech Republic tour."
  },
  {
    "id": 9,
    "slug": "madeira-island-loop-funchal",
    "title": "Madeira Island Loop",
    "route": [
      "Funchal",
      "Ponta Delgada",
      "Porto Moniz"
    ],
    "region": "Europe",
    "transports": [
      "Car",
      "Ferry"
    ],
    "duration_days": 7,
    "price": 879,
    "image": "https://images.unsplash.com/photo-1505765056584-123456?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Funchal \u2014 botanical gardens."
      },
      {
        "day": 3,
        "text": "Drive to Porto Moniz \u2014 coastal pools."
      },
      {
        "day": 6,
        "text": "Ferry rides and coastal walks."
      }
    ],
    "description": "Island driving and ferry fun."
  },
  {
    "id": 10,
    "slug": "tokyo-kyoto-osaka",
    "title": "Japan City Loop",
    "route": [
      "Tokyo",
      "Kyoto",
      "Osaka"
    ],
    "region": "Asia",
    "transports": [
      "Train",
      "Flight"
    ],
    "duration_days": 9,
    "price": 1099,
    "image": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Tokyo \u2014 neon nights and ramen."
      },
      {
        "day": 4,
        "text": "Bullet train to Kyoto \u2014 temples."
      },
      {
        "day": 7,
        "text": "Osaka \u2014 food and nightlife."
      }
    ],
    "description": "Classic Japan trio."
  },
  {
    "id": 11,
    "slug": "scottish-highlands",
    "title": "Scottish Highlands",
    "route": [
      "Edinburgh",
      "Inverness",
      "Oban"
    ],
    "region": "Europe",
    "transports": [
      "Train",
      "Bus"
    ],
    "duration_days": 8,
    "price": 899,
    "image": "https://images.unsplash.com/photo-1501769214405-5e86f7a6a2a5?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Edinburgh \u2014 castle and Royal Mile."
      },
      {
        "day": 3,
        "text": "Train to Inverness \u2014 Loch Ness day trip."
      },
      {
        "day": 6,
        "text": "Bus to Oban \u2014 coast and seafood."
      }
    ],
    "description": "A nature-rich Scotland route."
  },
  {
    "id": 12,
    "slug": "brazil-essentials",
    "title": "Brazil Essentials",
    "route": [
      "Rio de Janeiro",
      "Iguassu Falls",
      "Salvador"
    ],
    "region": "South America",
    "transports": [
      "Flight",
      "Bus"
    ],
    "duration_days": 10,
    "price": 1099,
    "image": "https://images.unsplash.com/photo-1505765056585-789abc?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Rio \u2014 Christ the Redeemer and beaches."
      },
      {
        "day": 4,
        "text": "Fly to Iguassu \u2014 falls exploration."
      },
      {
        "day": 7,
        "text": "Fly to Salvador \u2014 Afro-Brazilian culture."
      }
    ],
    "description": "Iconic Brazil highlights."
  },
  {
    "id": 13,
    "slug": "cape-coast",
    "title": "Cape & Coast",
    "route": [
      "Cape Town",
      "Garden Route",
      "Knysna"
    ],
    "region": "Africa",
    "transports": [
      "Car",
      "Flight"
    ],
    "duration_days": 9,
    "price": 1199,
    "image": "https://images.unsplash.com/photo-1505765056586-abcdef?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Cape Town \u2014 Table Mountain."
      },
      {
        "day": 3,
        "text": "Drive the Garden Route."
      },
      {
        "day": 7,
        "text": "Knysna \u2014 lagoons and hikes."
      }
    ],
    "description": "South African coastal drive."
  },
  {
    "id": 14,
    "slug": "nz-explorer",
    "title": "NZ Explorer",
    "route": [
      "Auckland",
      "Rotorua",
      "Queenstown"
    ],
    "region": "Oceania",
    "transports": [
      "Flight",
      "Car"
    ],
    "duration_days": 12,
    "price": 1399,
    "image": "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Auckland \u2014 harbor sights."
      },
      {
        "day": 4,
        "text": "Rotorua \u2014 geothermal parks."
      },
      {
        "day": 8,
        "text": "Queenstown \u2014 adventure sports."
      }
    ],
    "description": "North-to-south New Zealand."
  },
  {
    "id": 15,
    "slug": "morocco-imperial",
    "title": "Imperial Morocco",
    "route": [
      "Marrakech",
      "Fes",
      "Rabat"
    ],
    "region": "Africa",
    "transports": [
      "Train",
      "Bus"
    ],
    "duration_days": 8,
    "price": 799,
    "image": "https://images.unsplash.com/photo-1505765056587-abcdef?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Marrakech souks and medina."
      },
      {
        "day": 3,
        "text": "Train to Fes \u2014 tanneries."
      },
      {
        "day": 6,
        "text": "Rabat \u2014 coastal calm."
      }
    ],
    "description": "Historic Moroccan cities."
  },
  {
    "id": 16,
    "slug": "scandi-capitals",
    "title": "Scandi Capitals",
    "route": [
      "Stockholm",
      "Oslo",
      "Copenhagen"
    ],
    "region": "Europe",
    "transports": [
      "Train",
      "Ferry"
    ],
    "duration_days": 10,
    "price": 1099,
    "image": "https://images.unsplash.com/photo-1505765056588-abcdef?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Stockholm archipelago and museums."
      },
      {
        "day": 4,
        "text": "Train to Oslo \u2014 fjord views."
      },
      {
        "day": 7,
        "text": "Ferry to Copenhagen \u2014 hygge & cycling."
      }
    ],
    "description": "Northern Europe capitals."
  },
  {
    "id": 17,
    "slug": "philippines-hop",
    "title": "Philippines Island Hop",
    "route": [
      "Manila",
      "Cebu",
      "Boracay"
    ],
    "region": "Asia",
    "transports": [
      "Flight",
      "Ferry"
    ],
    "duration_days": 10,
    "price": 899,
    "image": "https://images.unsplash.com/photo-1505765056590-abcdef?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Manila city life and markets."
      },
      {
        "day": 3,
        "text": "Fly to Cebu \u2014 beaches and diving."
      },
      {
        "day": 7,
        "text": "Ferry to Boracay \u2014 white sand sunsets."
      }
    ],
    "description": "Tropical islands and beach escapes."
  },
  {
    "id": 18,
    "slug": "scenic-canada",
    "title": "Scenic Canada",
    "route": [
      "Vancouver",
      "Victoria",
      "Banff"
    ],
    "region": "North America",
    "transports": [
      "Flight",
      "Car"
    ],
    "duration_days": 10,
    "price": 1299,
    "image": "https://images.unsplash.com/photo-1505765056591-abcdef?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Vancouver \u2014 city & mountains."
      },
      {
        "day": 3,
        "text": "Ferry to Victoria \u2014 gardens & charm."
      },
      {
        "day": 6,
        "text": "Fly to Calgary \u2014 road to Banff."
      }
    ],
    "description": "Canada west coast and mountains."
  },
  {
    "id": 19,
    "slug": "greek-islands",
    "title": "Greek Island HOP",
    "route": [
      "Athens",
      "Santorini",
      "Mykonos"
    ],
    "region": "Europe",
    "transports": [
      "Flight",
      "Ferry"
    ],
    "duration_days": 9,
    "price": 999,
    "image": "https://images.unsplash.com/photo-1505765056592-abcdef?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Athens \u2014 Acropolis & street food."
      },
      {
        "day": 3,
        "text": "Ferry to Santorini \u2014 cliff sunsets."
      },
      {
        "day": 6,
        "text": "Ferry to Mykonos \u2014 beaches & nightlife."
      }
    ],
    "description": "White-washed islands and ferry hops."
  },
  {
    "id": 20,
    "slug": "taiwan-urban-nature",
    "title": "Taiwan Urban & Nature",
    "route": [
      "Taipei",
      "Jiufen",
      "Sun Moon Lake"
    ],
    "region": "Asia",
    "transports": [
      "Train",
      "Bus"
    ],
    "duration_days": 7,
    "price": 799,
    "image": "https://images.unsplash.com/photo-1505765056622-abcdef?auto=format&fit=crop&w=1200&q=60",
    "itinerary": [
      {
        "day": 1,
        "text": "Taipei street food and night markets."
      },
      {
        "day": 3,
        "text": "Day trip to Jiufen \u2014 mountain streets."
      },
      {
        "day": 5,
        "text": "Sun Moon Lake \u2014 calm water and hikes."
      }
    ],
    "description": "City eats, mountain towns, and lake serenity."
  }
];

export default bundles;
