export type StoryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Short label printed above the picture, for example "Map, first published 1945". */
  label: string;
};

export type StoryPair = {
  id: string;
  title: string;
  caption: string;
  source: StoryImage;
  game: StoryImage;
};

const image = (
  file: string,
  label: string,
  alt: string,
  width = 1280,
  height = 720,
): StoryImage => ({
  src: `/flight-sim/${file}.webp`,
  alt,
  width,
  height,
  label,
});

export const SPITFIRE = image(
  "spitfire",
  "",
  "In-game view from behind a camouflaged Spitfire banking over a patchwork of Kent fields, woods and ponds, with the sea on the left under broken cloud.",
  1400,
  787,
);

export const TAKEOFF = image(
  "takeoff",
  "",
  "In-game view from the Spitfire’s cockpit on the grass, looking up through the gunsight and windscreen at white cumulus clouds.",
);

export const CANTERBURY_EARLY = image(
  "canterbury-early",
  "Early build",
  "Canterbury in an early build of the game: a flat brown sheet with street lines and no houses.",
);

export const PAIRS = {
  dover: {
    id: "dover",
    title: "Dover harbour",
    caption:
      "The long breakwaters, the bent pier on the left, and the gaps between them come out in the same places. The game view looks across the harbour from 1,500 feet.",
    source: image(
      "dover-map",
      "Ordnance Survey map, first published 1945",
      "One-inch Ordnance Survey map of Dover, with the harbour enclosed by two piers and a detached breakwater, and the town packed into the valley behind it.",
      1280,
      721,
    ),
    game: image(
      "dover-game",
      "In the game",
      "In-game view over Dover harbour from the sea: the same piers and breakwater, with white cliffs running off to the right.",
    ),
  },
  canterbury: {
    id: "canterbury",
    title: "Canterbury",
    caption:
      "The dark blocks on the map tell the game where houses stood. The pale patch by the cathedral is ground burnt out in the raid of June 1, 1942, so the game leaves it bare.",
    source: image(
      "canterbury-map",
      "Ordnance Survey map, first published 1945",
      "One-inch Ordnance Survey map of Canterbury: a dense black town centre where red main roads meet, with orchards and railways around it.",
    ),
    game: image(
      "canterbury-game",
      "In the game",
      "In-game view over Canterbury from 1,000 feet: rows of brick houses and gardens leading to the cathedral, with a pale cleared area beside it.",
    ),
  },
  hawkinge: {
    id: "hawkinge",
    title: "RAF Hawkinge",
    caption:
      "The blank space southwest of Hawkinge village is a fighter station. The public map left it out. The game’s version has its grass field, perimeter track, camp and blast pens.",
    source: image(
      "hawkinge-map",
      "Ordnance Survey map, first published 1945",
      "One-inch Ordnance Survey map around Hawkinge in Kent. Between the village and Paddlesworth is a large empty white space with no label.",
      1280,
      719,
    ),
    game: image(
      "hawkinge-game",
      "In the game",
      "In-game view of RAF Hawkinge: a wide grass airfield with a pale track along its edge, blast pens in the foreground and huts to the left.",
    ),
  },
  beachyHead: {
    id: "beachy-head",
    title: "Beachy Head",
    caption:
      "The contour lines on the map bunch up where the chalk drops into the sea. The lighthouse stands off the foot of the cliff in both.",
    source: image(
      "beachy-head-map",
      "Ordnance Survey map, first published 1940",
      "One-inch Ordnance Survey map of Beachy Head: open downland, contour lines crowding toward the cliff edge, and a lighthouse symbol just offshore.",
    ),
    game: image(
      "beachy-head-game",
      "In the game",
      "In-game view along the white chalk cliffs of Beachy Head, with fields on top and the lighthouse standing in the sea.",
    ),
  },
  eastbourne: {
    id: "eastbourne",
    title: "Eastbourne",
    caption:
      "The pier marks the spot on both. The game view is from over the water, looking inland across the town to the downs.",
    source: image(
      "eastbourne-map",
      "Ordnance Survey map, first published 1940",
      "One-inch Ordnance Survey map of Eastbourne: a dense town along a diagonal shoreline, with the pier and the Wish Tower marked.",
    ),
    game: image(
      "eastbourne-game",
      "In the game",
      "In-game view over Eastbourne from the sea: a shingle beach, the domed pier in the foreground, and the town stretching back to the downs.",
    ),
  },
  ramsgate: {
    id: "ramsgate",
    title: "Ramsgate harbour",
    caption:
      "The one-inch map is too small for a harbour wall, so this one came from the Navy’s own chart. In the game you’re over the outer harbour, looking at the quay that divides it from the inner basin.",
    source: image(
      "ramsgate-plan",
      "Admiralty chart, 1943",
      "Admiralty plan of Ramsgate harbour from 1943: curved east and west piers around an outer harbour, a cross wall, and an inner basin, covered in depth figures.",
    ),
    game: image(
      "ramsgate-game",
      "In the game",
      "In-game view of Ramsgate harbour at low height: naval launches moored along the stone quay, with the inner basin and the town behind.",
    ),
  },
  camberwell: {
    id: "camberwell",
    title: "Camberwell, south London",
    caption:
      "At this scale a whole terrace is a thin dark sliver, and there are thousands of them. The game view looks north over Camberwell Green.",
    source: image(
      "camberwell-map",
      "Ordnance Survey map, first published 1945",
      "One-inch Ordnance Survey map of Camberwell: a solid mesh of dark building blocks cut by white side streets and red main roads.",
      1280,
      722,
    ),
    game: image(
      "camberwell-game",
      "In the game",
      "In-game view over Camberwell: brick terraces, shops and blocks of flats around a small green, with London reaching to the horizon.",
    ),
  },
  poplar: {
    id: "poplar",
    title: "Poplar, east London",
    caption:
      "The same few streets twice: the 1940 map on the left, and on the right the rows of houses the game’s tools worked out from it. This is a working picture, not a view from the game.",
    source: image(
      "poplar-map",
      "Ordnance Survey map, published 1940",
      "Enlarged piece of the 1940 one-inch map of Poplar: dark blocks of terraces between white streets, with a red main road.",
      880,
      800,
    ),
    game: image(
      "poplar-houses",
      "Houses read from it",
      "Plan of the same Poplar streets with small red rectangles for houses lining the edge of each block.",
      880,
      800,
    ),
  },
  cattistock: {
    id: "cattistock",
    title: "HMS Cattistock",
    caption:
      "A Hunt-class destroyer, photographed by the Royal Navy in 1941, and the game’s model of the type. The model is simple on purpose, since you mostly see it from the air.",
    source: image(
      "cattistock-photo",
      "Royal Navy photograph, 1941",
      "Black and white side view of the destroyer HMS Cattistock at anchor, with the number L35 on her bow.",
      800,
      316,
    ),
    game: image(
      "cattistock-model",
      "The game’s model",
      "Plain grey 3D model of a Hunt-class destroyer from the side, with the same funnel, bridge, mast and gun positions.",
      996,
      394,
    ),
  },
} satisfies Record<string, StoryPair>;

/** Notices the map data asks for wherever pictures made from it are shown. */
export const GAME_DATA_NOTICES = [
  {
    text: "Contains OS data © Crown copyright and database right 2026. © Environment Agency copyright and/or database right 2022. All rights reserved. © Historic England 2026. Licensed under the",
    link: "Open Government Licence v3.0",
    href: "https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/",
  },
  {
    text: "Land cover: © ESA WorldCover project / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium, reclassified and resampled. Licensed under",
    link: "CC BY 4.0",
    href: "https://creativecommons.org/licenses/by/4.0/",
  },
] as const;

export const GAME_ELEVATION_NOTICE =
  "Some terrain heights: produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved. The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30.";
