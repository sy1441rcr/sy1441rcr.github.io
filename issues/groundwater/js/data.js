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

  { year: "2026", date: "28 Oct – 01 Nov 2026", type: "fact",
    title: "Tanker queues caught on video",
    text: "Residents record two videos at the site — one showing 3 tankers queued, another showing 8 — direct visual "
      + "evidence of how often and how much is being extracted. Watch both in the "
      + "<a href=\"#videos\">Video Evidence</a> section below." },

  { year: "2026", date: "26 Oct 2026", type: "fact",
    title: "Six complaints drafted",
    text: "Formal representations are drafted for the <strong>Central Ground Water Authority</strong>, the "
      + "<strong>Karnataka Ground Water Authority</strong>, the <strong>Senior Geologist (DMG Raichur)</strong>, the "
      + "<strong>Deputy Commissioner</strong>, the <strong>Raichur City Corporation</strong>, and the "
      + "<strong>Karnataka Lokayukta</strong> — seeking verification of permits, inspection, and enforcement.",
    doc: "letter-cgwa-central.pdf" },

  { year: "2026", date: "02 Nov 2026", type: "fact",
    title: "Hand-delivered to the District; Lokayukta visited in person",
    text: "Residents hand-deliver the complaints to the <strong>Senior Geologist (DMG Raichur)</strong> and the "
      + "<strong>Deputy Commissioner</strong>, and separately visit the <strong>Karnataka Lokayukta</strong>'s office "
      + "in person. The Lokayukta's office indicates that this particular complaint route does not apply here, since "
      + "its jurisdiction covers persons currently holding public office — a procedural/jurisdictional response, not "
      + "a finding on the facts. The underlying concerns remain on record with the other authorities above." },

  { year: "2026", date: "10 Nov 2026", type: "bad",
    title: "A second, bigger issue uncovered",
    text: "Residents establish that the unit does not even stand on an allotted plot — it occupies <strong>surplus "
      + "open space sitting between the two park areas</strong> of the sanctioned Survey No. 1441 layout. Fresh, "
      + "combined complaints (land encroachment + illegal extraction) are prepared for the Mahanagara Palike and the "
      + "Deputy Commissioner.",
    doc: "letter-mahanagara-palike-land-and-water.pdf" },

  { year: "2026", date: "Ongoing", type: "fact",
    title: "Awaiting submission, verification and action",
    text: "The CGWA and Karnataka Ground Water Authority letters, and both land-encroachment letters, are yet to be "
      + "sent by post. Residents are also awaiting an on-site inspection, measurement of extraction, verification of "
      + "permit/NOC status, and confirmation of the land's status from the authorities." },
];

const DOCUMENTS = [
  { cat: "central-state", icon: "fa-landmark", title: "Letter to CGWA (Central)",
    desc: "Complaint to the Central Ground Water Authority seeking verification of the NOC and enforcement under the Environment (Protection) Act, 1986.",
    file: "letter-cgwa-central.pdf", status: "pending" },
  { cat: "central-state", icon: "fa-building-columns", title: "Letter to Karnataka Ground Water Authority",
    desc: "Request for inspection and enforcement under the Karnataka Ground Water Act, 2011.",
    file: "letter-karnataka-groundwater-authority.pdf", status: "pending" },
  { cat: "district-local", icon: "fa-magnifying-glass-location", title: "Letter to Senior Geologist, DMG Raichur",
    desc: "Request for on-site inspection and measurement of daily extraction.",
    file: "letter-senior-geologist-dmg.pdf", status: "submitted" },
  { cat: "district-local", icon: "fa-user-tie", title: "Letter to Deputy Commissioner",
    desc: "Complaint seeking an impartial inquiry and coordinated enforcement action.",
    file: "letter-deputy-commissioner.pdf", status: "submitted" },
  { cat: "district-local", icon: "fa-city", title: "Letter to Raichur City Corporation",
    desc: "Complaint regarding misuse of a public water facility for private commercial sale.",
    file: "letter-raichur-city-corporation.pdf", status: "submitted" },
  { cat: "land-connection", icon: "fa-map-location-dot", title: "Letter to Mahanagara Palike — Land &amp; Water",
    desc: "Combined complaint: encroachment on civic-amenity open space between the two parks, plus illegal groundwater extraction.",
    file: "letter-mahanagara-palike-land-and-water.pdf", status: "submitted" },
  { cat: "land-connection", icon: "fa-map-location-dot", title: "Letter to Deputy Commissioner — Land &amp; Water",
    desc: "Same combined complaint (land encroachment + groundwater), seeking coordinated District Administration action.",
    file: "letter-deputy-commissioner-land-and-water.pdf", status: "pending" },
  { cat: "legal", icon: "fa-book", title: "Note on the Legal Framework",
    desc: "Plain-language summary of the Central and State groundwater laws, constitutional provisions, and the Public Trust Doctrine.",
    file: "legal-basis.pdf", status: "reference" },
];

const VIDEOS = [
  { date: "28 Oct 2026", title: "3 tankers queued",
    desc: "A short clip showing three tankers queued at the site to be filled.",
    src: "assets/videos/tankers-queued-28oct.mp4", poster: "assets/videos/tankers-queued-28oct-poster.jpg" },
  { date: "01 Nov 2026", title: "8 tankers queued",
    desc: "A later clip showing the queue grown to eight tankers in a single sitting.",
    src: "assets/videos/tankers-queued-01nov.mp4", poster: "assets/videos/tankers-queued-01nov-poster.jpg" },
];
