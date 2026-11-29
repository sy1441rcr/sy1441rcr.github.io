/* ==========================================================================
   SBH Colony Public Park — content data
   Edit this file to update the timeline or the documents library.
   Every entry should be traceable to a real document in /documents.
   ========================================================================== */

const TIMELINE = [
  { year: "1963", date: "15 Oct 1963", type: "fact",
    title: "Land use changes",
    text: "Survey No. 1441 is officially converted from agricultural to non-agricultural (residential) land by the Deputy Commissioner, Raichur." },

  { year: "1976", date: "6 Feb 1976", type: "win",
    title: "A park is promised",
    text: "The Director of Town Planning, Bangalore approves the colony's layout. A large central plot is deliberately set aside as a <strong>public park and nursery</strong> — kept apart from the plots being sold." ,
    doc: "1976-original-approved-layout.pdf" },

  { year: "1976", date: "8 May 1976", type: "fact",
    title: "Garden reserved for public use",
    text: "A further order formally sets apart the garden space for the common use of residents and the public." },

  { year: "1977", date: "Nov 1977", type: "fact",
    title: "32 plots sold — park kept aside",
    text: "The landowners sell 32 residential plots to the State Bank of Hyderabad Employees' Co-operative Housing Society. The reserved park and open space are deliberately excluded from the sale.",
    doc: "1977-sale-deed.pdf" },

  { year: "1983", date: "Oct–Nov 1983", type: "fact",
    title: "Authorities order possession",
    text: "The Planning Authority resolves, and the Member-Secretary formally directs the Municipality, to take possession of the open space and park area as per the sanctioned layout." },

  { year: "1984", date: "1984", type: "fact",
    title: "Handed over to the Municipality",
    text: "The open space, park area and proposed roads are stated to have been handed over to the City Municipal Council, Raichur." },

  { year: "1991", date: "1991", type: "bad",
    title: "The park starts disappearing",
    text: "The sanctioned layout is quietly \u201cmodified\u201d — part of the reserved park is redrawn as saleable residential plots. Alarmed residents turn to the courts.",
    doc: "modified-layout-blueprint.pdf" },

  { year: "1998", date: "24 Jul 1998", type: "win",
    title: "Residents win in the High Court",
    text: "In <strong>W.P. No. 27772/1991</strong>, the High Court of Karnataka records the Government's own admission: the modified layout must be <strong>withdrawn</strong>, and the park restored exactly as per the original 1976 plan. The petition is disposed on that basis.",
    doc: "1998-high-court-order.pdf" },

  { year: "2011", date: "c. 2011", type: "bad",
    title: "A second, quieter change",
    text: "The layout owner's son obtains fresh RDA approval for a \u201cmodified residential layout\u201d — officially to correct road widths to the Master Plan. The park is again redrawn into two smaller sections.",
    doc: "2011-certified-modified-layout-order.pdf" },

  { year: "2012", date: "2012", type: "fact",
    title: "Compound wall dispute dismissed",
    text: "Writ petitions over a compound wall on the disputed land are dismissed as infructuous after the wall is demolished by the Municipality; parties are left to approach a civil court." },

  { year: "2013", date: "25 Apr 2013", type: "bad",
    title: "A new ownership claim is filed",
    text: "Two individuals — who were not party to the 1991/1998 case — file a fresh civil suit (<strong>O.S. No. 77/2013</strong>) claiming absolute ownership of 12 plots carved from the park area, against the Deputy Commissioner, the Municipality and RDA." },

  { year: "2016", date: "1 Oct 2016", type: "bad",
    title: "A troubling decree",
    text: "The government defendants file no evidence and do not produce the original 1976 plan, the 1983 possession orders, or the 1998 High Court order. The civil court declares the two claimants <strong>absolute owners</strong> and permanently restrains the authorities from interfering. Residents were not party to this suit.",
    doc: "2016-civil-court-judgment.pdf" },

  { year: "2018", date: "2018", type: "fact",
    title: "Residents keep pressing",
    text: "Fresh representations to the District Collector and local press coverage keep the issue of the vanishing park in the public eye." },

  { year: "2019", date: "28 Jun 2019", type: "fact",
    title: "A formal warning is sent",
    text: "Residents send a registered legal notice to the two claimants: the land is a public garden under the sanctioned layout, and any further sale would be illegal.",
    doc: "2019-legal-notice.pdf" },

  { year: "2024", date: "6 Aug 2024", type: "fact",
    title: "Back to the authorities",
    text: "Residents formally ask the Raichur Development Authority to cancel an unauthorised borewell dug on the garden land and to finally develop the space — nearly fifty years after it was first promised." },

  { year: "2024", date: "17 Dec 2024", type: "fact",
    title: "RDA asks for the paperwork",
    text: "RDA Notice No. 2024-25/1040 asks residents to submit the survey number, the original layout map and supporting documents within 7 days, \u201cafter which further action would be taken.\u201d",
    doc: "2024-rda-notice.pdf" },

  { year: "2025", date: "Jan 2025", type: "fact",
    title: "Everything is submitted",
    text: "Residents promptly submit the sale deed with mutation, the 1998 High Court judgment, the original blueprint and the full correspondence history to RDA.",
    doc: "2025-response-to-rda.pdf" },

  { year: "2025", date: "18 Apr 2025", type: "bad",
    title: "Construction begins — alarm raised",
    text: "With no visible action from RDA, foundation work is spotted on the park land. Residents send an urgent, photographed follow-up demanding the construction be stopped.",
    doc: "2025-rda-followup.pdf" },

  { year: "2026", date: "Early 2026", type: "crisis",
    title: "A building rises on the park",
    text: "A <strong>four-storey building is completed</strong> on part of the long-reserved park land — while the 1998 High Court order restoring that very land to the public has never been withdrawn, overturned, or implemented." },

  { year: "2026", date: "2026", type: "win",
    title: "The fight continues",
    text: "Residents obtain the certified current layout on record and continue to press RDA and the Mahanagara Palike to demarcate, fence and develop whatever open space still remains — before it disappears too.",
    doc: "mohiuddin-colony-numbered-map.pdf" },
];

const DOCUMENTS = [
  // Court & legal orders
  { cat: "court", icon: "fa-gavel", title: "High Court Order — 24 Jul 1998",
    desc: "W.P. No. 27772/1991: Government directed to withdraw the modified layout and restore the park per the original 1976 plan.",
    file: "1998-high-court-order.pdf" },
  { cat: "court", icon: "fa-scale-balanced", title: "Civil Court Judgment — 1 Oct 2016",
    desc: "O.S. No. 77/2013: declares two claimants absolute owners of 12 plots carved from the park; residents were not party to this suit.",
    file: "2016-civil-court-judgment.pdf" },

  // Land & layout records
  { cat: "land", icon: "fa-map", title: "Original Approved Layout (1976)",
    desc: "The sanctioned blueprint showing the central PARK and nursery, as approved by the Director of Town Planning.",
    file: "1976-original-approved-layout.pdf" },
  { cat: "land", icon: "fa-file-signature", title: "Sale Deed (1977)",
    desc: "Registered sale deed for 32 plots from the original landowners to the SBH Employees' Housing Society.",
    file: "1977-sale-deed.pdf" },
  { cat: "land", icon: "fa-stamp", title: "Mutation &amp; Title Report (1977)",
    desc: "Municipal mutation of the 32 plots, with the advocate's title-scrutiny report confirming clear title.",
    file: "1977-mutation-title-report.pdf" },
  { cat: "land", icon: "fa-map-location-dot", title: "Modified Layout Blueprint",
    desc: "The re-drawn layout (court exhibit) showing the park replaced by residential plots.",
    file: "modified-layout-blueprint.pdf" },
  { cat: "land", icon: "fa-certificate", title: "Certified Modified Layout Order (2011)",
    desc: "RDA's own certified order approving a further modified layout, with the conditions of approval.",
    file: "2011-certified-modified-layout-order.pdf" },
  { cat: "land", icon: "fa-draw-polygon", title: "Mohiuddin Colony — Numbered Plot Map",
    desc: "An annotated, legible redrawing of the layout showing every plot number and the two remaining park sections.",
    file: "mohiuddin-colony-numbered-map.pdf" },

  // Notices & correspondence
  { cat: "corr", icon: "fa-envelope", title: "Legal Notice to Claimants (2019)",
    desc: "Registered legal notice warning that the land is a reserved public garden and any further sale is illegal.",
    file: "2019-legal-notice.pdf" },
  { cat: "corr", icon: "fa-receipt", title: "Postal Receipt (2019)",
    desc: "Proof of registered dispatch (RPAD) of the 2019 legal notice.",
    file: "2019-notice-postal-receipt.pdf" },
  { cat: "corr", icon: "fa-bell", title: "RDA Notice No. 2024-25/1040",
    desc: "The Raichur Development Authority's notice asking residents to submit documents on the garden land.",
    file: "2024-rda-notice.pdf" },
  { cat: "corr", icon: "fa-file-arrow-up", title: "Residents' Response to RDA (2025)",
    desc: "Document submission in response to the RDA notice, with a timeline of events.",
    file: "2025-response-to-rda.pdf" },
  { cat: "corr", icon: "fa-triangle-exclamation", title: "Residents' Follow-up to RDA (2025)",
    desc: "Urgent follow-up reporting unauthorised construction on the park land, with photographs.",
    file: "2025-rda-followup.pdf" },

  // Petitions & press
  { cat: "press", icon: "fa-scroll", title: "Residents' Petition to the Collector",
    desc: "A Kannada-language petition asking the District Collector to develop and protect the garden per the original map.",
    file: "residents-petition-to-collector-kannada.pdf" },
  { cat: "press", icon: "fa-newspaper", title: "Prajavani News Report",
    desc: "Local press coverage of the decades-long fight to save the colony's public garden.",
    file: "prajavani-news-article.pdf" },
  { cat: "press", icon: "fa-book-open", title: "Case Explainer",
    desc: "A single, illustrated document summarising the entire case from 1963 to today.",
    file: "case-explainer.pdf" },
];
