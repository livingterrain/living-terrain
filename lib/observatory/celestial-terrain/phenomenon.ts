import type { EvidenceClaim, EvidenceKind } from "./evidence";
import { getBodyFolio } from "./folios";
import { formatHours, tropicalSector, type SkyBodyId, type SkyMoment } from "./sky";

export const LIGHT_AND_DARKNESS = {
  id: "light-and-darkness",
  title: "Light and darkness",
  question: "What follows when the length of the day changes, and what does not?",
} as const;

const STATIC_CLAIMS: EvidenceClaim[] = [
  {
    id: "photoperiod",
    kind: "established-mechanism",
    title: "Photoperiod in plants",
    lead: "Many plants use the relative length of day and night as a cue for flowering. Garner and Allard showed this experimentally in particular species, including Maryland Mammoth tobacco.",
    statement: "The mechanism belongs to those organisms. The selected date is not a description of a person’s body.",
    sources: [
      {
        id: "garner-allard-1920",
        label: "Garner and Allard, 1920",
        detail:
          "W. W. Garner and H. A. Allard, “Effect of the relative length of day and night and other factors of the environment on growth and reproduction in plants,” Journal of Agricultural Research 18 (1920): 553–606.",
      },
    ],
  },
  {
    id: "circadian",
    kind: "established-mechanism",
    title: "Circadian timekeeping",
    lead: "A molecular clock in many organisms, including humans, keeps roughly twenty-four-hour time and is shifted by light. That mechanism was identified in fruit flies and later recognized in other animals.",
    statement: "The existence of the clock does not report anyone’s mood, hormones, or health on a chosen date.",
    sources: [
      {
        id: "nobel-2017",
        label: "Nobel Prize, 2017",
        detail:
          "The 2017 Nobel Prize in Physiology or Medicine was awarded to Jeffrey C. Hall, Michael Rosbash, and Michael W. Young for discoveries of molecular mechanisms controlling the circadian rhythm.",
        href: "https://www.nobelprize.org/prizes/medicine/2017/summary/",
      },
    ],
    example: {
      kind: "emerging-research",
      title: "The Human Biological Night",
      lead: "A 2017 field study in Colorado found that human biological night, measured through the duration of melatonin secretion, was longer following exposure to natural winter light cycles than following summer light cycles. This suggests that human internal timing can respond to seasonal changes in environmental light.",
      statement:
        "The winter experiment involved five adults. Camping also changed activity, temperature and sleeping conditions, limiting the ability to isolate the effects of light alone. The study does not establish how every individual responds to winter.",
      sources: [
        {
          id: "stothard-2017",
          label: "Stothard et al., 2017",
          detail:
            "Stothard ER et al. (2017). Circadian Entrainment to the Natural Light-Dark Cycle across Seasons and the Weekend. Current Biology, 27(4), 508–513. DOI: 10.1016/j.cub.2016.12.041.",
          href: "https://doi.org/10.1016/j.cub.2016.12.041",
        },
      ],
    },
  },
  {
    id: "seasonal-mammals",
    kind: "established-mechanism",
    title: "Seasonal timing in some mammals",
    lead: "In a number of temperate mammals, day length times seasonal reproduction through the photoperiodic system.",
    statement: "The evidence is about those species. It is not a reading of an individual human life from the sky.",
    sources: [
      {
        id: "goldman-2001",
        label: "Goldman, 2001",
        detail:
          "B. D. Goldman, “Mammalian photoperiodic system: formal properties and neuroendocrine mechanisms of photoperiodic time measurement,” Journal of Biological Rhythms 16, no. 4 (2001): 283–301.",
      },
    ],
  },
  {
    id: "dormancy",
    kind: "established-mechanism",
    title: "Dormancy and return",
    lead: "Perennial plants in seasonal climates use environmental cues, including day length and temperature, in dormancy and its release.",
    statement: "An astronomical season and the weather at a place are different conditions. This instrument calculates the first and does not report the second.",
    sources: [
      {
        id: "rohde-2007",
        label: "Rohde and Bhalerao, 2007",
        detail:
          "A. Rohde and R. P. Bhalerao, “Plant dormancy in the perennial context,” Trends in Plant Science 12, no. 5 (2007): 217–223.",
      },
    ],
  },
  {
    id: "migration",
    kind: "established-mechanism",
    title: "Day length and migratory birds",
    lead: "William Rowan reported that juncos kept through a Canadian winter, and given an artificially lengthening day, showed gonadal recrudescence, while birds left on the shortening natural day were the comparison. He connected that change with the migratory and reproductive cycle of those birds.",
    statement: "The report is about those birds. It does not describe a human body, and a chosen date does not apply it to anyone.",
    sources: [
      {
        id: "rowan-1925",
        label: "Rowan, 1925",
        detail:
          "W. Rowan, “Relation of Light to Bird Migration and Developmental Changes,” Nature 115 (1925): 494–495. https://doi.org/10.1038/115494b0",
        href: "https://doi.org/10.1038/115494b0",
      },
      {
        id: "rowan-1927",
        label: "Rowan, 1927",
        detail:
          "W. Rowan, “Migration and Reproductive Rhythm in Birds,” Nature 119 (1927): 351–352. The letter describes the repeated junco experiment and refers to the 1925 account. https://doi.org/10.1038/119351c0",
        href: "https://doi.org/10.1038/119351c0",
      },
    ],
  },
  {
    id: "genesis-light",
    kind: "historical",
    title: "Light and darkness in Genesis 1",
    lead: "Genesis 1:1–5, in the passage already studied in The Text, speaks of light divided from darkness.",
    statement: "That is an attributed reading of a text. It is not a measurement of the Sun, and it is not a biological mechanism.",
    sources: [
      {
        id: "the-text-genesis",
        label: "The Text · Genesis 1:1–5",
        detail: "Hebrew Westminster Leningrad Codex, with the instrument’s existing citations.",
        href: "/observatory/the-text/genesis-1-1-5",
      },
    ],
  },
  {
    id: "babylonian-signs",
    kind: "historical",
    title: "Babylonian signs and constellations",
    lead: "Fifth-century BCE cuneiform diaries and horoscopes give planetary positions by zodiacal sign. Francesca Rochberg places the twelve equal signs, distinguished from the constellations whose names they kept and normed by fixed stars, in that century.",
    statement: "The sectors drawn on this plate are the later tropical count from the March equinox. The two conventions are not the same. Neither is a map of the stars, and neither is offered as a cause of events.",
    sources: [
      {
        id: "rochberg-2004",
        label: "Rochberg, 2004",
        detail:
          "Francesca Rochberg, The Heavenly Writing: Divination, Horoscopy, and Astronomy in Mesopotamian Culture (Cambridge University Press, 2004), 126–131.",
      },
      {
        id: "rochberg-1998",
        label: "Rochberg, 1998",
        detail:
          "Francesca Rochberg, Babylonian Horoscopes (American Philosophical Society, 1998). Early evidence includes fifth-century astronomical diaries and horoscopes dated 410 BCE.",
      },
    ],
  },
  {
    id: "hebrew-seasons",
    kind: "historical",
    title: "Hebrew seasons and appointed times",
    lead: "Psalm 104:19 says the Moon was made to mark the seasons, and that the Sun knows its time of setting. Leviticus 23 appoints festivals by a lunisolar calendar and by harvest.",
    statement: "These are attributed understandings of celestial and agricultural time. They are not a measurement of the selected date, and they are not a biological mechanism.",
    sources: [
      {
        id: "psalm-104",
        label: "Psalm 104:19",
        detail: "Hebrew Bible, Psalm 104:19. Attributed scriptural interpretation.",
      },
      {
        id: "leviticus-23",
        label: "Leviticus 23",
        detail: "Hebrew Bible, Leviticus 23. Appointed times tied to the lunisolar year and to harvest.",
      },
    ],
  },
  {
    id: "hesiod-pleiades",
    kind: "historical",
    title: "An agricultural stellar calendar",
    lead: "Hesiod’s Works and Days tells the farmer to harvest when the Pleiades rise and to plough when they set.",
    statement: "That is an agricultural use of a stellar calendar. This instrument does not calculate those risings, and the instruction is not a law of plant physiology.",
    sources: [
      {
        id: "hesiod",
        label: "Hesiod, Works and Days",
        detail:
          "Hesiod, Works and Days, the instruction on the Pleiades and the farmer’s year. Attributed ancient agricultural practice.",
      },
    ],
  },
  {
    id: "tropical-convention",
    kind: "symbolic",
    title: "A tropical coordinate convention",
    lead: "Counting twelve sectors of 30° from the March equinox is the tropical zodiac, a coordinate convention used by a long interpretive tradition. Ptolemy’s Tetrabiblos is one historical work in that tradition.",
    statement: "The sector named for the Sun on this date is that convention applied to the calculated longitude. It is not a demonstrated cause of character, health, or events.",
    sources: [
      {
        id: "ptolemy",
        label: "Ptolemy, Tetrabiblos",
        detail:
          "Claudius Ptolemy, Tetrabiblos, 2nd century. Attributed historical cosmology and interpretation, distinct from the measured ecliptic longitude.",
      },
    ],
  },
  {
    id: "planetary-qualities",
    kind: "symbolic",
    title: "Planetary qualities in the Tetrabiblos",
    lead: "Ptolemy’s Tetrabiblos treats the bodies known in his century — Saturn, Jupiter, Mars, the Sun, Venus, Mercury, and the Moon — as bearers of qualities used in interpretation.",
    statement: "Uranus and Neptune were not part of that tradition. A quality attributed by the text is not a measured effect of the calculated longitude. Where a study folio exists, that body’s chapter is given above this general account.",
    sources: [
      {
        id: "ptolemy-planets",
        label: "Ptolemy, Tetrabiblos",
        detail:
          "Claudius Ptolemy, Tetrabiblos, 2nd century. Symbolic attribution, kept apart from the geocentric longitudes on the plate.",
      },
    ],
  },
  {
    id: "return-question",
    kind: "exploratory-question",
    title: "What returns, and what does not",
    lead: "What in a living system changes when a similar day length comes again next year, and what does not return?",
    statement: "The question is open here. No answer is supplied.",
    sources: [],
  },
];

export function daylightClaim(sky: SkyMoment, locationName: string): EvidenceClaim {
  const duration =
    sky.daylight.hours === null
      ? sky.daylight.note
      : `At ${locationName}, the calculated daylight on ${sky.civilDate} is ${formatHours(sky.daylight.hours)}.`;
  return {
    id: "daylight",
    kind: "calculated",
    title: "Daylight at this location",
    lead: duration,
    statement: sky.daylight.note,
    sources: [
      {
        id: "astronomy-engine",
        label: "Astronomy Engine 2.1",
        detail:
          "Don Cross, Astronomy Engine (MIT). Rise and set from SearchRiseSet for the Sun. Positions use the library’s documented ephemeris. UT1 is approximated as UTC.",
        href: "https://github.com/cosinekitty/astronomy",
      },
    ],
  };
}

export function tropicalClaim(sky: SkyMoment): EvidenceClaim {
  const sector = tropicalSector(sky.sunLongitude);
  return {
    id: "sun-sector",
    kind: "symbolic",
    title: "Tropical sector of the Sun",
    lead: `The Sun’s calculated ecliptic longitude on this date falls in the tropical sector called ${sector}.`,
    statement: "The name is a coordinate label counted from the March equinox. It is not the boundary of a star constellation, and it is not a personal prediction.",
    sources: STATIC_CLAIMS.find((claim) => claim.id === "tropical-convention")!.sources,
  };
}

export function lightClaims(sky: SkyMoment, locationName: string): EvidenceClaim[] {
  return [daylightClaim(sky, locationName), ...STATIC_CLAIMS, tropicalClaim(sky)];
}

export function claimsForLayer(
  layer: "measured" | "living" | "interpreted",
  sky: SkyMoment,
  locationName: string,
  bodyId?: SkyBodyId,
): EvidenceClaim[] {
  const claims = lightClaims(sky, locationName);
  const kinds: Record<typeof layer, EvidenceKind[]> = {
    measured: ["calculated"],
    living: ["established-mechanism", "emerging-research", "exploratory-question"],
    interpreted: ["historical", "symbolic"],
  };
  const shared = claims.filter((claim) => kinds[layer].includes(claim.kind));
  const folio = bodyId ? getBodyFolio(bodyId) : null;
  if (!folio || layer === "living") return shared;
  return [...folio[layer], ...shared];
}

