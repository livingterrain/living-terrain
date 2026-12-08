import type { EvidenceClaim, EvidenceSource } from "./evidence";
import type { SkyBodyId } from "./sky";

const NASA = "Dr. David R. Williams, NASA Goddard Space Flight Center, planetary fact sheet.";

const SUN_SHEET: EvidenceSource = {
  id: "nasa-sun",
  label: "NASA Sun fact sheet",
  detail: `${NASA} Volumetric mean radius 695,700 km. Mass ratio to Earth 332,900. Sidereal rotation 609.12 hours at 16° latitude, varying with latitude. Mean distance from Earth 149.6 million km. Spectral type G2 V. Effective temperature 5,772 K. Sunspot cycle 11.4 years.`,
  href: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html",
};

const MOON_SHEET: EvidenceSource = {
  id: "nasa-moon",
  label: "NASA Moon fact sheet",
  detail: `${NASA} Volumetric mean radius 1,737.4 km. Semimajor axis 384,400 km. Revolution period 27.3217 days. Synodic period 29.53 days. Sidereal rotation 655.720 hours.`,
  href: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html",
};

const JUPITER_SHEET: EvidenceSource = {
  id: "nasa-jupiter",
  label: "NASA Jupiter fact sheet",
  detail: `${NASA} Equatorial radius at the 1-bar level 71,492 km. Sidereal orbit 11.862 years. Synodic period 398.88 days. Sidereal rotation 9.9250 hours in System III coordinates. A satellite system and a ring system are recorded.`,
  href: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html",
};

const SATURN_SHEET: EvidenceSource = {
  id: "nasa-saturn",
  label: "NASA Saturn fact sheet",
  detail: `${NASA} Equatorial radius at the 1-bar level 60,268 km. Sidereal orbit 29.447 years. Synodic period 378.09 days. Sidereal rotation 10.656 hours in System III coordinates. A ring system is recorded.`,
  href: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturnfact.html",
};

const PTOLEMY: EvidenceSource = {
  id: "ptolemy-i4",
  label: "Ptolemy, Tetrabiblos I.4",
  detail:
    "Claudius Ptolemy, Tetrabiblos, book I, chapter 4, on the powers of the planets. Second century. A symbolic attribution, kept apart from the measured longitude.",
};

const GALILEO: EvidenceSource = {
  id: "galileo-1610",
  label: "Galileo, Sidereus Nuncius, 1610",
  detail:
    "Galileo Galilei, Sidereus Nuncius (Venice, 1610). The report of four stars accompanying Jupiter and changing place from night to night.",
};

const HUYGENS: EvidenceSource = {
  id: "huygens-1659",
  label: "Huygens, Systema Saturnium, 1659",
  detail:
    "Christiaan Huygens, Systema Saturnium (The Hague, 1659). The changing appearance of Saturn explained as a thin ring inclined to the ecliptic and not touching the planet. Galileo’s 1610 letters had described handles, or a triple form.",
};

export interface BodyFolio {
  id: "Sun" | "Moon" | "Jupiter" | "Saturn";
  /** One sentence beside the calculated position. */
  summary: string;
  measured: EvidenceClaim[];
  interpreted: EvidenceClaim[];
}

const FOLIOS: Record<BodyFolio["id"], BodyFolio> = {
  Sun: {
    id: "Sun",
    summary: "The disc is a schematic sun, in the manner of an engraved plate, not a photograph of the photosphere.",
    measured: [
      {
        id: "sun-measure",
        kind: "astronomical-measure",
        title: "The Sun as a star",
        lead: "The Sun is a G2 V star. The fact sheet gives a volumetric mean radius of 695,700 km, a mass 332,900 times the Earth’s, and an effective temperature of 5,772 K. The mean distance from Earth is 149.6 million km, a light-time of about 499 seconds.",
        statement:
          "The radius, mass ratio, spectral type, temperature, and mean distance are the NASA fact sheet’s published figures, not a calculation from the selected date. The light-time follows from that mean distance at the speed of light. The plate’s longitude is a separate, calculated quantity.",
        sources: [SUN_SHEET],
      },
      {
        id: "sun-cycles",
        kind: "astronomical-measure",
        title: "Solar cycles named as means",
        lead: "The adopted sidereal rotation at 16° latitude is 609.12 hours, and the sheet notes that the rate varies with latitude. The sunspot cycle is given as 11.4 years. The seasonal cycle used on this instrument is the Sun’s ecliptic longitude, calculated for the selected instant.",
        statement:
          "Neither the 609.12 hours nor the 11.4 years is the interval from the selected date to a return. They are mean or adopted periods. Differential rotation is the reason a single “day” of the Sun is not one number.",
        sources: [SUN_SHEET],
      },
    ],
    interpreted: [
      {
        id: "sun-ptolemy",
        kind: "symbolic",
        title: "The Sun in the Tetrabiblos",
        lead: "Ptolemy treats the Sun as a power that heats and, moderately, dries. In that book the attribution belongs to interpretation. It is not the calculated longitude, and it is not the fact sheet’s temperature.",
        statement:
          "Tetrabiblos I.4 distinguishes the powers assigned to the planets from the geometry of their motion. The heating and drying named here are that assignment.",
        sources: [PTOLEMY],
      },
    ],
  },
  Moon: {
    id: "Moon",
    summary: "The disc follows the calculated phase. Light is drawn growing on the right from new. It is not the Moon’s orientation in the local sky.",
    measured: [
      {
        id: "moon-measure",
        kind: "astronomical-measure",
        title: "Distance, size, and a locked spin",
        lead: "The fact sheet gives a volumetric mean radius of 1,737.4 km and a semimajor axis of 384,400 km. The revolution period and the sidereal rotation are the same length, 27.3217 days, which is the synchronous spin that keeps one face toward Earth.",
        statement:
          "The rotation is listed as 655.720 hours, equal to the 27.3217-day revolution. These are mean elements. The distance at a particular instant is not calculated on this plate.",
        sources: [MOON_SHEET],
      },
      {
        id: "moon-cycles",
        kind: "astronomical-measure",
        title: "Two lunar months",
        lead: "The sidereal month on the fact sheet is 27.3217 days, a return against the stars. The synodic month is 29.53 days, a return from new to new. The phase angle and the illuminated fraction on this page are calculated for the selected instant. They are not a substitute for those mean months.",
        statement:
          "A particular lunation can differ from 29.53 days. This instrument shows the phase at the instant and does not solve the length of the current lunation.",
        sources: [MOON_SHEET],
      },
    ],
    interpreted: [
      {
        id: "moon-ptolemy",
        kind: "symbolic",
        title: "The Moon in the Tetrabiblos",
        lead: "Ptolemy treats the Moon as a power that moistens, and he gives its nearness to the Earth as the reason in that text. The moistening is his attribution. The phase angle beside it is a measurement.",
        statement:
          "Tetrabiblos I.4 places the Moon with the humidifying powers. Psalm 104:19, gathered with the other historical readings, is a different text and is not folded into this sentence.",
        sources: [PTOLEMY],
      },
    ],
  },
  Jupiter: {
    id: "Jupiter",
    summary: "The banded disc is a schematic engraving. The spot marks a long-lived storm only as a convention of the drawing. Satellite positions are not calculated.",
    measured: [
      {
        id: "jupiter-measure",
        kind: "astronomical-measure",
        title: "Jupiter’s size and year",
        lead: "At the 1-bar level the equatorial radius is 71,492 km. A sidereal orbit takes 11.862 years. The mean synodic period, from one alignment with the Sun to the next, is 398.88 days. The sidereal rotation is 9.9250 hours.",
        statement:
          "The radius is the fact sheet’s 1-bar equatorial radius, not a surface you could stand on. The year and the synodic period are means. The longitude on the plate is the calculated geocentric ecliptic longitude at the selected instant.",
        sources: [JUPITER_SHEET],
      },
    ],
    interpreted: [
      {
        id: "jupiter-ptolemy",
        kind: "symbolic",
        title: "Jupiter in the Tetrabiblos",
        lead: "Ptolemy calls Jupiter temperate, because in his order it moves between Saturn’s cold and Mars’s burning, and he assigns it both heating and humidifying. That is a quality in an interpretive book.",
        statement:
          "Tetrabiblos I.4 derives the temperament from the planet’s place in the ancient order, between Saturn and Mars. The derivation is part of the symbolic system. It is not a measurement of temperature.",
        sources: [PTOLEMY],
      },
      {
        id: "jupiter-galileo",
        kind: "historical",
        title: "Galileo’s four stars",
        lead: "In 1610 Galileo reported four stars that traveled with Jupiter and changed their places from night to night. They are the moons now called the Galilean satellites. Their positions are not drawn here.",
        statement:
          "Sidereus Nuncius is the published report. The fact sheet records a larger satellite system. The count of moons has grown since 1610 and is not fixed by this folio.",
        sources: [GALILEO, JUPITER_SHEET],
      },
    ],
  },
  Saturn: {
    id: "Saturn",
    summary: "The ring is a schematic. Its opening is not the opening on the selected date, which this instrument does not calculate.",
    measured: [
      {
        id: "saturn-measure",
        kind: "astronomical-measure",
        title: "Saturn’s size, year, and ring",
        lead: "At the 1-bar level the equatorial radius is 60,268 km. A sidereal orbit takes 29.447 years. The mean synodic period is 378.09 days, and the sidereal rotation is 10.656 hours. The fact sheet records a ring system.",
        statement:
          "The periods are means, not the time from the selected date until Saturn returns to this longitude. The drawing of a ring does not give the present tilt or the present opening.",
        sources: [SATURN_SHEET],
      },
    ],
    interpreted: [
      {
        id: "saturn-ptolemy",
        kind: "symbolic",
        title: "Saturn in the Tetrabiblos",
        lead: "Ptolemy assigns Saturn a power that chiefly cools and, moderately, dries. The assignment is symbolic. It is not a measured temperature of the planet.",
        statement:
          "Tetrabiblos I.4 places Saturn at the cold end of the planetary order used in that work. Uranus and Neptune are outside that list.",
        sources: [PTOLEMY],
      },
      {
        id: "saturn-huygens",
        kind: "historical",
        title: "From handles to a ring",
        lead: "Galileo in 1610 described Saturn as triple, or as having handles. In 1659 Huygens explained the changing shape as a thin ring around the planet, inclined to the ecliptic and not touching it.",
        statement:
          "Systema Saturnium is the published explanation. The ring’s changing opening through Saturn’s year is why a single drawing cannot stand for every date. This plate does not compute that opening.",
        sources: [HUYGENS],
      },
    ],
  },
};

export function getBodyFolio(id: SkyBodyId): BodyFolio | null {
  if (id === "Sun" || id === "Moon" || id === "Jupiter" || id === "Saturn") return FOLIOS[id];
  return null;
}
