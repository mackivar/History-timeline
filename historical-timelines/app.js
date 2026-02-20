const START_YEAR = 1500;
const END_YEAR = new Date().getFullYear();

const CATEGORY_COLORS = {
  Composer: "#7c3aed",
  Artist: "#db2777",
  Scientist: "#0ea5e9",
  Engineer: "#ea580c",
  Writer: "#475569",
  Leader: "#15803d",
};

const RELATIONSHIPS_RAW = [
  ["Johann Sebastian Bach", "George Frideric Handel", "Contemporaries from the same generation of Baroque music."],
  ["Johann Sebastian Bach", "Carl Philipp Emanuel Bach", "Parent-child relationship and direct musical training."],
  ["Wolfgang Amadeus Mozart", "Joseph Haydn", "Close professional friendship with strong mutual influence."],
  ["Wolfgang Amadeus Mozart", "Ludwig van Beethoven", "Beethoven developed in Mozart's legacy and style."],
  ["Ludwig van Beethoven", "Franz Schubert", "Schubert admired Beethoven and attended his funeral."],
  ["Franz Liszt", "Richard Wagner", "Family and artistic collaboration through the Wagner circle."],
  ["Claude Debussy", "Maurice Ravel", "Peers and rivals in modern French composition."],
  ["Dmitri Shostakovich", "Sergei Prokofiev", "Parallel Soviet-era composers with overlapping circles."],
  ["George Gershwin", "Aaron Copland", "Major U.S. composers in overlapping 20th-century circles."],
  ["Leonard Bernstein", "Aaron Copland", "Mentor relationship and collaboration."],
  ["John Cage", "Merce Cunningham", "Long creative partnership across music and dance."],
  ["Claude Monet", "Pierre-Auguste Renoir", "Collaborated within the Impressionist movement."],
  ["Claude Monet", "Edgar Degas", "Exhibited in shared Impressionist circles."],
  ["Claude Monet", "Paul Cezanne", "Shared role in late 19th-century painting transitions."],
  ["Pablo Picasso", "Henri Matisse", "Rivals and peers who influenced modern art."],
  ["Pablo Picasso", "Georges Braque", "Co-developed Cubism."],
  ["Pablo Picasso", "Igor Stravinsky", "Moved in overlapping Paris avant-garde circles."],
  ["Frida Kahlo", "Diego Rivera", "Married artists with sustained creative exchange."],
  ["Salvador Dali", "Rene Magritte", "Linked by surrealist art networks."],
  ["Andy Warhol", "Jean-Michel Basquiat", "Collaborative work in 1980s New York."],
  ["Jackson Pollock", "Mark Rothko", "Peers in Abstract Expressionism."],
  ["Albert Einstein", "Niels Bohr", "Major debates on the interpretation of quantum mechanics."],
  ["Albert Einstein", "Max Planck", "Planck supported Einstein's early scientific rise."],
  ["Albert Einstein", "Marie Curie", "Peers in early 20th-century physics communities."],
  ["Albert Einstein", "Werner Heisenberg", "Connected through major quantum-era physics dialogue."],
  ["Albert Einstein", "Erwin Schrodinger", "Shared engagement with foundations of modern physics."],
  ["Marie Curie", "Ernest Rutherford", "Both central to early radioactivity research networks."],
  ["Niels Bohr", "Werner Heisenberg", "Direct mentor-colleague relationship in quantum theory."],
  ["Max Planck", "Werner Heisenberg", "Planck backed early quantum developments."],
  ["James Watson", "Francis Crick", "Co-developed the DNA double-helix model."],
  ["James Watson", "Rosalind Franklin", "Franklin's X-ray work informed DNA structure modeling."],
  ["Francis Crick", "Rosalind Franklin", "Franklin's data was pivotal to DNA model work."],
  ["Jennifer Doudna", "Emmanuelle Charpentier", "Co-developed CRISPR gene-editing methods."],
  ["Geoffrey Hinton", "Yann LeCun", "Both shaped modern deep-learning research."],
  ["Fei-Fei Li", "Geoffrey Hinton", "Connected through the modern AI research ecosystem."],
  ["Demis Hassabis", "Geoffrey Hinton", "Connected in modern AI research leadership."],
  ["Nikola Tesla", "Thomas Edison", "Worked in adjacent electrical innovation networks and rivalry."],
  ["Nikola Tesla", "George Westinghouse", "Collaboration around AC power systems."],
  ["Orville Wright", "Wilbur Wright", "Brothers and direct collaborators in early aviation."],
  ["Steve Jobs", "Steve Wozniak", "Co-founded Apple and built early Apple computers together."],
  ["Steve Jobs", "Bill Gates", "Long-running collaboration and rivalry in personal computing."],
  ["Bill Gates", "Paul Allen", "Co-founded Microsoft."],
  ["Larry Page", "Sergey Brin", "Co-founded Google."],
  ["Vint Cerf", "Bob Kahn", "Co-designed TCP/IP."],
  ["Tim Berners-Lee", "Vint Cerf", "Both foundational to global internet infrastructure."],
  ["Linus Torvalds", "Richard Stallman", "Linux and GNU ecosystems developed in close alignment."],
  ["Guido van Rossum", "Bjarne Stroustrup", "Programming-language architects in overlapping eras."],
  ["Martin Luther King Jr.", "Rosa Parks", "Connected through key U.S. civil rights campaigns."],
  ["Martin Luther King Jr.", "Malcolm X", "Parallel civil rights leadership during same era."],
  ["Nelson Mandela", "Desmond Tutu", "Major anti-apartheid leadership relationship."],
  ["Mahatma Gandhi", "Jawaharlal Nehru", "Worked together in Indian independence leadership."],
  ["Mahatma Gandhi", "Martin Luther King Jr.", "Gandhi's nonviolent strategy influenced King's movement."],
  ["John F. Kennedy", "Martin Luther King Jr.", "Interacted around U.S. civil rights policy moments."],
  ["Winston Churchill", "Franklin D. Roosevelt", "Strategic wartime alliance in World War II."],
  ["Franklin D. Roosevelt", "Joseph Stalin", "WWII allied leadership coordination."],
  ["Joe Biden", "Barack Obama", "Two-term U.S. executive partnership."],
  ["Angela Merkel", "Barack Obama", "Frequent diplomatic coordination in 2009-2016 period."],
  ["Mao Zedong", "Deng Xiaoping", "Major leaders of modern PRC across successive eras."],
  ["Sally Ride", "Mae Jemison", "Linked U.S. astronaut generations and STEM advocacy."],
  ["Yuri Gagarin", "Neil Armstrong", "Space-race era pioneers from rival programs."],
  ["Valentina Tereshkova", "Yuri Gagarin", "Early Soviet spaceflight cohort."],
  ["Vaslav Nijinsky", "Igor Stravinsky", "Collaborated through Ballets Russes productions."],
  ["Hayao Miyazaki", "Akira Kurosawa", "Mutual admiration across Japanese film generations."],
  ["Christopher Nolan", "Stanley Kubrick", "Nolan cites Kubrick as a major influence."],
  ["Bob Dylan", "Joan Baez", "Close artistic collaboration in the 1960s folk movement."],
  ["Thelonious Monk", "John Coltrane", "Performed together and shaped modern jazz language."],
  ["Miles Davis", "John Coltrane", "Collaborative period in influential jazz recordings."],
];

const EVENT_DETAILS = {
  "1517|Protestant Reformation begins": {
    description: "Martin Luther's theses challenged church authority and transformed European religion, politics, and education.",
    people: ["Martin Luther"],
  },
  "1543|Copernicus publishes heliocentric model": {
    description: "Copernicus argued Earth orbits the Sun, launching a major shift in scientific worldview.",
    people: ["Nicolaus Copernicus"],
  },
  "1609|Galileo telescopic observations": {
    description: "Galileo's telescope work on moons, phases, and lunar surface strengthened heliocentric arguments.",
    people: ["Galileo Galilei", "Johannes Kepler"],
  },
  "1687|Newton's Principia": {
    description: "Newton unified celestial and terrestrial mechanics with laws of motion and gravity.",
    people: ["Isaac Newton"],
  },
  "1712|Newcomen steam engine": {
    description: "Early practical steam engine for pumping water from mines; key precursor to industrial mechanization.",
    people: ["James Watt"],
  },
  "1760|Industrial Revolution (traditional start)": {
    description: "Mechanized production, fossil-fuel energy, and factory systems reshaped labor and global trade.",
    people: ["James Watt", "George Stephenson", "Isambard Kingdom Brunel"],
  },
  "1776|U.S. Declaration of Independence": {
    description: "Foundational political statement of U.S. nationhood and rights theory.",
    people: ["Thomas Jefferson", "George Washington", "Benjamin Franklin"],
  },
  "1789|French Revolution begins": {
    description: "Revolutionary upheaval transformed France and spread modern citizenship politics across Europe.",
    people: ["Napoleon Bonaparte"],
  },
  "1804|First steam locomotive": {
    description: "Rail-based steam power opened a new era of rapid overland transport.",
    people: ["George Stephenson"],
  },
  "1837|Telegraph patented": {
    description: "Long-distance electronic signaling accelerated communication and finance.",
    people: ["Samuel Morse"],
  },
  "1859|Darwin publishes On the Origin of Species": {
    description: "Darwin formalized natural selection and transformed biological science.",
    people: ["Charles Darwin"],
  },
  "1869|Periodic table published": {
    description: "Elements were organized into a predictive chemical framework.",
    people: ["Dmitri Mendeleev"],
  },
  "1876|Telephone patented": {
    description: "Voice communication over wires enabled real-time distance conversation.",
    people: ["Alexander Graham Bell"],
  },
  "1879|Practical incandescent lamp": {
    description: "Electric lighting became viable for widespread commercial and household use.",
    people: ["Thomas Edison", "Nikola Tesla"],
  },
  "1903|First powered flight": {
    description: "Sustained powered human flight marked the birth of modern aviation.",
    people: ["Orville Wright", "Wilbur Wright"],
  },
  "1914|World War I begins": {
    description: "Industrialized total war reshaped states, empires, and international order.",
    people: ["Winston Churchill"],
  },
  "1917|Russian Revolution": {
    description: "Revolution ended imperial rule and created the Soviet state.",
    people: ["Vladimir Lenin", "Joseph Stalin"],
  },
  "1928|Penicillin discovered": {
    description: "Antibiotics era begins with discovery of penicillin's antibacterial effects.",
    people: ["Alexander Fleming"],
  },
  "1929|Great Depression begins": {
    description: "Global economic collapse drove policy experimentation and political realignment.",
    people: ["Franklin D. Roosevelt"],
  },
  "1939|World War II begins": {
    description: "Second global war transformed geopolitics, technology, and institutions.",
    people: ["Winston Churchill", "Franklin D. Roosevelt", "Joseph Stalin"],
  },
  "1945|United Nations founded": {
    description: "Multilateral institution formed to reduce conflict and coordinate global governance.",
    people: ["Kofi Annan", "Antonio Guterres"],
  },
  "1947|Transistor invented": {
    description: "Semiconductor switching replaced bulky vacuum tubes and enabled modern electronics.",
    people: ["John Bardeen", "Robert Noyce", "Jack Kilby"],
  },
  "1953|DNA structure described": {
    description: "Double-helix model established molecular basis of heredity.",
    people: ["James Watson", "Francis Crick", "Rosalind Franklin"],
  },
  "1957|Sputnik launch": {
    description: "First artificial satellite began the space age and intensified space-race R&D.",
    people: ["Yuri Gagarin", "Sergei Korolev"],
  },
  "1961|First human in space": {
    description: "Human orbital flight demonstrated major achievements in rocket engineering.",
    people: ["Yuri Gagarin"],
  },
  "1969|Moon landing": {
    description: "Apollo 11 made the first crewed lunar landing.",
    people: ["Neil Armstrong", "Katherine Johnson"],
  },
  "1969|ARPANET goes live": {
    description: "Packet-switched networking milestone that seeded the modern internet.",
    people: ["Vint Cerf", "Bob Kahn"],
  },
  "1971|Microprocessor introduced": {
    description: "Single-chip CPUs accelerated the personal computing revolution.",
    people: ["Gordon Moore", "Robert Noyce"],
  },
  "1989|World Wide Web proposed": {
    description: "Hypertext over internet protocols proposed as a universal information system.",
    people: ["Tim Berners-Lee"],
  },
  "1991|World Wide Web publicly available": {
    description: "The web moved from proposal to public infrastructure and mass adoption began.",
    people: ["Tim Berners-Lee", "Vint Cerf"],
  },
  "2001|Human genome draft published": {
    description: "Large-scale sequencing transformed genomics and biomedical research pathways.",
    people: ["Jennifer Doudna"],
  },
  "2007|Smartphone era accelerates": {
    description: "Touch-first mobile computing became mainstream and shifted software ecosystems.",
    people: ["Steve Jobs"],
  },
  "2008|Bitcoin whitepaper": {
    description: "Cryptographic digital-cash design proposed decentralized consensus for monetary networks.",
    people: ["Satoshi Nakamoto"],
  },
  "2012|CRISPR editing breakthrough": {
    description: "Programmable gene-editing methods became practical for laboratory use.",
    people: ["Jennifer Doudna", "Emmanuelle Charpentier"],
  },
  "2020|Global COVID-19 pandemic": {
    description: "Worldwide public-health emergency accelerated vaccine, biotech, and remote-work transitions.",
    people: ["Katalin Kariko"],
  },
  "2022|Generative AI mainstream breakout": {
    description: "Large-model AI tools reached broad public and enterprise adoption.",
    people: ["Geoffrey Hinton", "Yann LeCun", "Sam Altman", "Fei-Fei Li"],
  },
};

const CENTURY_COLOR = {
  1500: { h: 28, s: 30 },
  1600: { h: 210, s: 28 },
  1700: { h: 40, s: 34 },
  1800: { h: 126, s: 28 },
  1900: { h: 200, s: 22 },
  2000: { h: 272, s: 16 },
};

const timelineEl = document.getElementById("timeline");
const axisEl = document.getElementById("axis");
const filtersEl = document.getElementById("filters");
const searchInput = document.getElementById("searchInput");

const zoomLabel = document.getElementById("zoomLabel");
const zoomInBtn = document.getElementById("zoomIn");
const zoomOutBtn = document.getElementById("zoomOut");

const detailName = document.getElementById("detailName");
const detailYears = document.getElementById("detailYears");
const detailMeta = document.getElementById("detailMeta");
const detailText = document.getElementById("detailText");
const detailRelationships = document.getElementById("detailRelationships");
const detailImage = document.getElementById("detailImage");
const detailImageLink = document.getElementById("detailImageLink");
const detailExpanded = document.getElementById("detailExpanded");
const detailExpandedText = document.getElementById("detailExpandedText");
const detailWikiLink = document.getElementById("detailWikiLink");
const detailPersonLink = document.getElementById("detailPersonLink");
const detailEventTitle = document.getElementById("detailEventTitle");
const detailEventText = document.getElementById("detailEventText");

const LABEL_WIDTH = 210;
const YEAR_SPAN = END_YEAR - START_YEAR;

let pixelsPerYear = 3;
let activeCategories = new Set(Object.keys(CATEGORY_COLORS));
let selectedFigureId = null;
let selectedEventKey = null;

const PERSON_IMAGE_OVERRIDES = {
  "vincent-van-gogh": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Vincent_van_Gogh_-_De_sternehemel_-_Google_Art_Project.jpg/640px-Vincent_van_Gogh_-_De_sternehemel_-_Google_Art_Project.jpg",
    page: "https://en.wikipedia.org/wiki/The_Starry_Night",
    alt: "The Starry Night by Vincent van Gogh",
  },
  "claude-monet": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Claude_Monet_-_Impression%2C_Soleil_Levante.jpg/640px-Claude_Monet_-_Impression%2C_Soleil_Levante.jpg",
    page: "https://en.wikipedia.org/wiki/Impression,_Sunrise",
    alt: "Impression, Sunrise by Claude Monet",
  },
  "pablo-picasso": {
    src: "https://upload.wikimedia.org/wikipedia/en/thumb/7/74/PicassoGuernica.jpg/640px-PicassoGuernica.jpg",
    page: "https://en.wikipedia.org/wiki/Guernica_(Picasso)",
    alt: "Guernica by Pablo Picasso",
  },
  "frida-kahlo": {
    src: "https://upload.wikimedia.org/wikipedia/en/thumb/1/1f/Frida_Kahlo_%28self_portrait%29.jpg/512px-Frida_Kahlo_%28self_portrait%29.jpg",
    page: "https://en.wikipedia.org/wiki/Self-Portrait_with_Thorn_Necklace_and_Hummingbird",
    alt: "Self-Portrait by Frida Kahlo",
  },
  "edvard-munch": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/The_Scream.jpg/512px-The_Scream.jpg",
    page: "https://en.wikipedia.org/wiki/The_Scream",
    alt: "The Scream by Edvard Munch",
  },
};

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function normalizePeople() {
  const sourcePeople = PEOPLE.concat(Array.isArray(EXTRA_PEOPLE) ? EXTRA_PEOPLE : []);
  const withinRange = sourcePeople
    .map(([name, birth, death, category, info]) => ({
      id: slugify(name),
      name,
      birth,
      death,
      category,
      info,
    }))
    .filter(
      (p) =>
        p.birth >= START_YEAR &&
        p.birth <= END_YEAR &&
        p.death >= p.birth &&
        CATEGORY_COLORS[p.category],
    );

  const deduped = [];
  const seen = new Set();
  for (const p of withinRange) {
    if (seen.has(p.id)) continue;
    seen.add(p.id);
    deduped.push(p);
  }

  deduped.sort((a, b) => a.birth - b.birth || a.name.localeCompare(b.name));
  return deduped;
}

const allPeople = normalizePeople();
const peopleById = new Map(allPeople.map((person) => [person.id, person]));
const categories = ["All", ...Object.keys(CATEGORY_COLORS)];

function getEventKey(eventObj) {
  return `${eventObj.year}|${eventObj.label}`;
}

const enrichedEvents = EVENTS.map(([year, label, type]) => {
  const key = `${year}|${label}`;
  const extra = EVENT_DETAILS[key] || {};
  return {
    year,
    label,
    type,
    description: extra.description || "Historical milestone in this timeline.",
    people: extra.people || [],
  };
});

const eventsByKey = new Map(enrichedEvents.map((eventObj) => [getEventKey(eventObj), eventObj]));

function buildRelationshipGraph() {
  const graph = new Map();

  function addEdge(fromId, toId, summary) {
    if (!graph.has(fromId)) {
      graph.set(fromId, []);
    }

    const existing = graph
      .get(fromId)
      .find((entry) => entry.otherId === toId && entry.summary === summary);
    if (!existing) {
      graph.get(fromId).push({ otherId: toId, summary });
    }
  }

  for (const [leftName, rightName, summary] of RELATIONSHIPS_RAW) {
    const leftId = slugify(leftName);
    const rightId = slugify(rightName);

    if (!peopleById.has(leftId) || !peopleById.has(rightId)) continue;

    addEdge(leftId, rightId, summary);
    addEdge(rightId, leftId, summary);
  }

  return graph;
}

const relationshipGraph = buildRelationshipGraph();

function getConnections(personId) {
  return relationshipGraph.get(personId) || [];
}

function makeFilterButtons() {
  filtersEl.innerHTML = "";
  for (const category of categories) {
    const count =
      category === "All"
        ? allPeople.length
        : allPeople.filter((p) => p.category === category).length;

    const btn = document.createElement("button");
    const isActive =
      category === "All"
        ? activeCategories.size === Object.keys(CATEGORY_COLORS).length
        : activeCategories.has(category);

    btn.className = `filter-btn${isActive ? " active" : ""}`;
    btn.type = "button";
    btn.textContent = `${category} (${count})`;
    btn.addEventListener("click", () => {
      if (category === "All") {
        activeCategories = new Set(Object.keys(CATEGORY_COLORS));
      } else if (activeCategories.has(category)) {
        if (activeCategories.size > 1) {
          activeCategories.delete(category);
        }
      } else {
        activeCategories.add(category);
      }
      makeFilterButtons();
      renderTimeline();
    });
    filtersEl.appendChild(btn);
  }
}

function filteredPeople() {
  const term = searchInput.value.trim().toLowerCase();
  return allPeople.filter((p) => {
    const catMatch = activeCategories.has(p.category);
    const searchMatch = term.length === 0 || p.name.toLowerCase().includes(term);
    return catMatch && searchMatch;
  });
}

function pickTickStep() {
  if (pixelsPerYear >= 8) return 10;
  if (pixelsPerYear >= 4.5) return 20;
  if (pixelsPerYear >= 2.2) return 50;
  return 100;
}

function xForYear(year) {
  return LABEL_WIDTH + (year - START_YEAR) * pixelsPerYear;
}

function shortenNameForWidth(fullName, widthPx) {
  const words = fullName.trim().split(/\s+/);
  if (words.length === 0) return fullName;

  const approxMaxChars = Math.max(4, Math.floor((widthPx - 10) / 6.4));
  if (fullName.length <= approxMaxChars) return fullName;

  if (words.length >= 2) {
    const lastName = words[words.length - 1];
    const forenameInitials = words
      .slice(0, -1)
      .map((part) => part[0] || "")
      .join("");
    const initialVersion = `${forenameInitials} ${lastName}`.trim();

    if (initialVersion.length <= approxMaxChars) return initialVersion;

    if (lastName.length >= 2) {
      const availableLast = Math.max(1, approxMaxChars - (forenameInitials.length + 2));
      if (availableLast >= 2) {
        return `${forenameInitials} ${lastName.slice(0, availableLast)}.`.trim();
      }
    }
  }

  return `${fullName.slice(0, Math.max(1, approxMaxChars - 1))}.`;
}

function formatBarLabel(person, widthPx) {
  const years = `${person.birth}-${person.death}`;
  const withYears = `${person.name} ${years}`;
  const approxMaxChars = Math.max(4, Math.floor((widthPx - 10) / 6.4));

  if (withYears.length <= approxMaxChars) return withYears;

  const reservedForYears = years.length + 1;
  const nameRoom = Math.max(1, approxMaxChars - reservedForYears);
  const shortName = shortenNameForWidth(person.name, nameRoom * 6.4 + 10);
  return `${shortName} ${years}`;
}

function getDecadeColor(decadeStart) {
  const centuryStart = Math.floor(decadeStart / 100) * 100;
  const base = CENTURY_COLOR[centuryStart] || { h: 210, s: 12 };
  const decadeIndex = Math.max(0, Math.min(9, Math.floor((decadeStart - centuryStart) / 10)));
  const lightness = 78 + decadeIndex * 1.35;
  return `hsl(${base.h} ${base.s}% ${lightness}%)`;
}

function renderDecadeBands(totalHeight) {
  const layer = document.createElement("div");
  layer.className = "decade-bands";
  layer.style.height = `${totalHeight}px`;

  for (let decade = START_YEAR; decade <= END_YEAR; decade += 10) {
    const band = document.createElement("div");
    band.className = "decade-band";
    band.style.left = `${xForYear(decade)}px`;
    band.style.width = `${Math.max(pixelsPerYear * 10, 1)}px`;
    band.style.background = getDecadeColor(decade);
    band.style.opacity = "0.38";
    layer.appendChild(band);
  }

  timelineEl.appendChild(layer);
}

function renderAxis(contentWidth) {
  axisEl.innerHTML = "";
  axisEl.style.minWidth = `${contentWidth}px`;

  const step = pickTickStep();
  for (let year = START_YEAR; year <= END_YEAR; year += step) {
    const tick = document.createElement("div");
    tick.className = "tick";
    tick.style.left = `${xForYear(year)}px`;
    tick.textContent = String(year);
    axisEl.appendChild(tick);
  }

  for (const eventObj of enrichedEvents) {
    if (eventObj.year < START_YEAR || eventObj.year > END_YEAR) continue;

    const key = getEventKey(eventObj);
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `event-chip${selectedEventKey === key ? " active" : ""}`;
    chip.style.left = `${xForYear(eventObj.year)}px`;
    chip.textContent = String(eventObj.year);
    chip.title = `${eventObj.year} ${eventObj.label}`;
    chip.addEventListener("click", () => {
      if (selectedEventKey === key) {
        selectedEventKey = null;
        renderEventDetails(null);
      } else {
        selectedEventKey = key;
        renderEventDetails(eventObj);
      }
      renderTimeline();
    });
    axisEl.appendChild(chip);
  }
}

function computeOverlaps(figure) {
  return allPeople
    .filter((p) => p.id !== figure.id)
    .filter((p) => !(p.death < figure.birth || p.birth > figure.death));
}

function renderRelationshipInfo(figure) {
  const connections = getConnections(figure.id)
    .map((entry) => ({ ...entry, other: peopleById.get(entry.otherId) }))
    .filter((entry) => entry.other)
    .sort((a, b) => a.other.name.localeCompare(b.other.name));

  if (connections.length === 0) {
    detailRelationships.textContent = "";
    return;
  }

  const lines = connections.slice(0, 18).map((entry) => `- ${entry.other.name}: ${entry.summary}`).join("\n");
  detailRelationships.textContent = `Known relationships (${connections.length}):\n${lines}`;
}

function getCentralInfo(figure) {
  if (typeof figure.info === "string" && figure.info.trim().length > 0) {
    return figure.info.trim();
  }

  return `${figure.name} was a ${figure.category.toLowerCase()} active in the ${figure.birth}s-${figure.death}s period.`;
}

function getWikipediaUrl(name) {
  return `https://en.wikipedia.org/wiki/${encodeURIComponent(name.replace(/\s+/g, "_"))}`;
}

function setPersonImage(figure) {
  if (!figure) {
    detailImageLink.classList.add("is-hidden");
    detailImage.removeAttribute("src");
    detailImage.alt = "";
    return;
  }

  const override = PERSON_IMAGE_OVERRIDES[figure.id];
  if (override) {
    detailImage.src = override.src;
    detailImage.alt = override.alt;
    detailImageLink.href = override.page;
    detailImageLink.classList.remove("is-hidden");
    return;
  }

  const wikiPage = getWikipediaUrl(figure.name);
  const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
    figure.name.replace(/\s+/g, "_"),
  )}`;
  const currentFigureId = figure.id;

  fetch(summaryUrl)
    .then((response) => (response.ok ? response.json() : null))
    .then((data) => {
      if (selectedFigureId !== currentFigureId) return;
      if (!data || !data.thumbnail || !data.thumbnail.source) {
        detailImageLink.classList.add("is-hidden");
        return;
      }
      detailImage.src = data.thumbnail.source;
      detailImage.alt = `${figure.name}`;
      detailImageLink.href = data.content_urls?.desktop?.page || wikiPage;
      detailImageLink.classList.remove("is-hidden");
    })
    .catch(() => {
      if (selectedFigureId !== currentFigureId) return;
      detailImageLink.classList.add("is-hidden");
    });
}

function buildExpandedPersonInfo(figure) {
  const relationCount = getConnections(figure.id).length;
  const relatedFacts = enrichedEvents
    .filter((eventObj) => eventObj.people.some((name) => slugify(name) === figure.id))
    .slice(0, 8)
    .map((eventObj) => `${eventObj.year}: ${eventObj.label}`);

  const parts = [];
  if (relationCount > 0) {
    parts.push(`Known relationship links: ${relationCount}.`);
  }
  if (relatedFacts.length > 0) {
    parts.push(`Linked historical facts: ${relatedFacts.join("; ")}.`);
  }
  return parts.join(" ");
}

function scrollToSelectedPersonRow() {
  if (!selectedFigureId) return;
  const row = document.getElementById(`person-row-${selectedFigureId}`);
  if (!row) return;
  row.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
}

function renderExpandedPersonSection(figure) {
  if (!figure) {
    detailExpandedText.textContent = "";
    return;
  }

  const expandedInfo = buildExpandedPersonInfo(figure);
  detailExpandedText.textContent = expandedInfo;
  detailExpandedText.classList.toggle("is-hidden", expandedInfo.length === 0);
  detailWikiLink.href = getWikipediaUrl(figure.name);
}

function renderEventDetails(eventObj) {
  if (!eventObj) {
    detailEventTitle.textContent = "Click a fact on top of the timeline.";
    detailEventText.textContent = "";
    return;
  }

  const relatedPeople = eventObj.people
    .map((name) => peopleById.get(slugify(name)))
    .filter(Boolean);

  const relatedNames = relatedPeople.length > 0 ? relatedPeople.map((person) => person.name).join(", ") : "No linked figure recorded.";

  let selectedLinkText = "";
  if (selectedFigureId) {
    const selectedFigure = peopleById.get(selectedFigureId);
    const relatedIds = new Set(relatedPeople.map((person) => person.id));
    const directMatch = relatedIds.has(selectedFigureId);
    const indirectMatch = getConnections(selectedFigureId).some((entry) => relatedIds.has(entry.otherId));

    if (directMatch) {
      selectedLinkText = `${selectedFigure.name} is directly linked to this event.`;
    } else if (indirectMatch) {
      selectedLinkText = `${selectedFigure.name} is indirectly linked through known relationships.`;
    } else {
      selectedLinkText = `${selectedFigure.name} has no marked link to this event in the current relationship data.`;
    }
  }

  detailEventTitle.textContent = `${eventObj.year} - ${eventObj.label} (${eventObj.type})`;
  detailEventText.textContent = `${eventObj.description} Related figures: ${relatedNames}.${selectedLinkText ? ` ${selectedLinkText}` : ""}`;
}

function selectFigure(figure) {
  selectedFigureId = figure.id;

  detailName.textContent = figure.name;
  detailYears.textContent = `${figure.birth} - ${figure.death}`;
  detailMeta.textContent = "";
  detailText.textContent = getCentralInfo(figure);
  setPersonImage(figure);
  renderExpandedPersonSection(figure);

  renderRelationshipInfo(figure);
  renderEventDetails(eventsByKey.get(selectedEventKey));
  renderTimeline();
}

function renderEventMarkerLines(markersLayer, totalHeight) {
  for (const eventObj of enrichedEvents) {
    if (eventObj.year < START_YEAR || eventObj.year > END_YEAR) continue;

    const line = document.createElement("div");
    line.className = "marker-line";
    line.style.left = `${xForYear(eventObj.year)}px`;

    if (selectedEventKey === getEventKey(eventObj)) {
      line.style.width = "2px";
      line.style.background = "rgba(15, 118, 110, 0.5)";
    }

    markersLayer.appendChild(line);
  }

  markersLayer.style.height = `${totalHeight}px`;
}

function renderTimeline() {
  timelineEl.innerHTML = "";
  const people = filteredPeople();
  const contentWidth = LABEL_WIDTH + YEAR_SPAN * pixelsPerYear + 80;
  const totalHeight = Math.max(people.length * 34, 34);

  timelineEl.style.minWidth = `${contentWidth}px`;

  renderDecadeBands(totalHeight);

  const connectedToSelected = new Set(getConnections(selectedFigureId).map((entry) => entry.otherId));

  for (const person of people) {
    const row = document.createElement("div");
    row.className = "row";
    row.id = `person-row-${person.id}`;
    row.setAttribute("role", "listitem");

    const name = document.createElement("div");
    name.className = "name";
    name.textContent = person.name;

    const bar = document.createElement("button");
    bar.className = "bar";
    bar.type = "button";
    bar.style.background = CATEGORY_COLORS[person.category] || "#334155";

    const left = xForYear(person.birth);
    const width = Math.max((person.death - person.birth) * pixelsPerYear, 7);
    bar.style.left = `${left}px`;
    bar.style.width = `${width}px`;
    bar.textContent = formatBarLabel(person, width);
    bar.title = `${person.name} (${person.birth} - ${person.death})`;

    const shouldShowRelationshipIcon =
      width >= 34 &&
      selectedFigureId &&
      (person.id === selectedFigureId || connectedToSelected.has(person.id));

    if (shouldShowRelationshipIcon) {
      bar.classList.add("with-connection");
      const icon = document.createElement("span");
      icon.className = "friend-icon";
      icon.textContent = "🤝";
      icon.title = "Relationship linked with selected figure";
      bar.appendChild(icon);
    }

    if (selectedFigureId && selectedFigureId === person.id) {
      bar.style.boxShadow = "0 0 0 3px rgba(14, 116, 144, 0.45)";
    } else if (connectedToSelected.has(person.id)) {
      bar.classList.add("connected-to-selected");
    }

    bar.addEventListener("click", () => selectFigure(person));

    row.appendChild(name);
    row.appendChild(bar);
    timelineEl.appendChild(row);
  }

  const markersLayer = document.createElement("div");
  markersLayer.className = "markers";
  renderEventMarkerLines(markersLayer, totalHeight);
  timelineEl.appendChild(markersLayer);

  renderAxis(contentWidth);
  zoomLabel.textContent = `${Math.round((pixelsPerYear / 3) * 100)}%`;
}

zoomInBtn.addEventListener("click", () => {
  pixelsPerYear = Math.min(pixelsPerYear * 1.25, 16);
  renderTimeline();
});

zoomOutBtn.addEventListener("click", () => {
  pixelsPerYear = Math.max(pixelsPerYear / 1.25, 0.75);
  renderTimeline();
});

searchInput.addEventListener("input", () => {
  renderTimeline();
});

detailPersonLink.addEventListener("click", (event) => {
  event.preventDefault();
  scrollToSelectedPersonRow();
});

makeFilterButtons();
renderTimeline();
renderEventDetails(null);

const einstein = allPeople.find((p) => p.name === "Albert Einstein");
if (einstein) {
  selectFigure(einstein);
}
