/* ==========================================================================
   Groundwater Complaint — Survey No. 1441, SBH Colony, Raichur
   Content data. Edit this file to update the timeline or documents.
   ========================================================================== */

const TIMELINE = [
  { year: "2026", date: "Before Oct 2026", type: "bad",
    title: "A private water business takes root",
    text: "A unit operating as <strong>\"Sri Tirumala\"</strong> is set up at Survey No. 1441, SBH Colony. Alongside a "
      + "public RO drinking-water point (Rs. 5/can, which residents do not object to), the same unit draws groundwater "
      + "from its own borewell and fills tankers for commercial sale to other areas." },

  { year: "2026", date: "26 Oct 2026", type: "fact",
    title: "Evidence documented",
    text: "Residents photograph a tanker being filled at the site, with GPS location and timestamp — the first hard "
      + "evidence of the scale of extraction." },

  { year: "2026", date: "26 Oct 2026", type: "fact",
    title: "Six complaints filed",
    text: "Formal representations are sent to the <strong>Central Ground Water Authority</strong>, the "
      + "<strong>Karnataka Ground Water Authority</strong>, the <strong>Senior Geologist (DMG Raichur)</strong>, the "
      + "<strong>Deputy Commissioner</strong>, the <strong>Raichur City Corporation</strong>, and the "
      + "<strong>Karnataka Lokayukta</strong> — seeking verification of permits, inspection, and enforcement.",
    doc: "letter-cgwa-central.pdf" },

  { year: "2026", date: "10 Nov 2026", type: "bad",
    title: "A second, bigger issue uncovered",
    text: "Residents establish that the unit does not even stand on an allotted plot — it occupies <strong>surplus "
      + "open space sitting between the two park areas</strong> of the sanctioned Survey No. 1441 layout. Fresh, "
      + "combined complaints (land encroachment + illegal extraction) are filed with the Mahanagara Palike and the "
      + "Deputy Commissioner.",
    doc: "letter-mahanagara-palike-land-and-water.pdf" },

  { year: "2026", date: "Ongoing", type: "fact",
    title: "Awaiting verification and action",
    text: "Residents are awaiting an on-site inspection, measurement of extraction, verification of permit/NOC "
      + "status, and confirmation of the land's status from the authorities." },
];

const DOCUMENTS = [
  { cat: "central-state", icon: "fa-landmark", title: "Letter to CGWA (Central)",
    desc: "Complaint to the Central Ground Water Authority seeking verification of the NOC and enforcement under the Environment (Protection) Act, 1986.",
    file: "letter-cgwa-central.pdf" },
  { cat: "central-state", icon: "fa-building-columns", title: "Letter to Karnataka Ground Water Authority",
    desc: "Request for inspection and enforcement under the Karnataka Ground Water Act, 2011.",
    file: "letter-karnataka-groundwater-authority.pdf" },
  { cat: "central-state", icon: "fa-scale-balanced", title: "Letter to Karnataka Lokayukta",
    desc: "Complaint seeking inquiry into alleged misuse of public office and inaction by the local body.",
    file: "letter-karnataka-lokayukta.pdf" },
  { cat: "district-local", icon: "fa-magnifying-glass-location", title: "Letter to Senior Geologist, DMG Raichur",
    desc: "Request for on-site inspection and measurement of daily extraction.",
    file: "letter-senior-geologist-dmg.pdf" },
  { cat: "district-local", icon: "fa-user-tie", title: "Letter to Deputy Commissioner",
    desc: "Complaint seeking an impartial inquiry and coordinated enforcement action.",
    file: "letter-deputy-commissioner.pdf" },
  { cat: "district-local", icon: "fa-city", title: "Letter to Raichur City Corporation",
    desc: "Complaint regarding misuse of a public water facility for private commercial sale.",
    file: "letter-raichur-city-corporation.pdf" },
  { cat: "land-connection", icon: "fa-map-location-dot", title: "Letter to Mahanagara Palike — Land &amp; Water",
    desc: "Combined complaint: encroachment on civic-amenity open space between the two parks, plus illegal groundwater extraction.",
    file: "letter-mahanagara-palike-land-and-water.pdf" },
  { cat: "land-connection", icon: "fa-map-location-dot", title: "Letter to Deputy Commissioner — Land &amp; Water",
    desc: "Same combined complaint (land encroachment + groundwater), seeking coordinated District Administration action.",
    file: "letter-deputy-commissioner-land-and-water.pdf" },
  { cat: "legal", icon: "fa-book", title: "Note on the Legal Framework",
    desc: "Plain-language summary of the Central and State groundwater laws, constitutional provisions, and the Public Trust Doctrine.",
    file: "legal-basis.pdf" },
];
