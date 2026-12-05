export interface BrandSection {
  title: string;
  text?: string;
  items?: string[];
}

export interface BrandDetail {
  intro: string;
  sections: BrandSection[];
}

/**
 * Brand detail content.
 * Eaton and Mennekes follow siddhikabel.com/products_eaton.html and /products_mennekes.html.
 * Partex: About text from the brand. Lapp: add its section here when you have the page text; until then the
 * page lists their catalogue products from siddhiData.ts.
 */
export const BRAND_DETAILS: Record<string, BrandDetail> = {
  lapp: {
    // Exact text supplied by Siddhi (December 2026). Please confirm punctuation and capitalisation before publishing.
    intro:
      "LAPP India began operations in the year 1996, serving 12,000+ customers and having Manufacturing facility at Bengaluru, Bhopal and Dharuhera.\n\nProduct range: ÖLFLEX® control cables, UNITRONIC® data cables, ETHERLINE® Ethernet cables, SKINTOP® cable glands, EPIC® connectors and SILVYN® conduits.",
    sections: [],
  },

  eaton: {
    intro:
      "Eaton is a power management company doing business in more than 160 countries, with over 92,000 employees and a history that goes back to 1911. Its electrical business covers power distribution, power quality, control and automation, power monitoring and energy management products and services.\n\nProduct range: contacts and relays, MCCB, MPCB, ACB and VCB circuit breakers, Bussmann fuses and UPS systems for industrial and commercial applications, helping plants and panel builders protect, control and manage their electrical power.",
    sections: [
      {
        title: "RMQ 22.5 mm Pilot Devices",
        items: [
          "Pushbutton illuminated / non-illuminated / twin pushbutton",
          "Foot and palm switches, emergency stop switches, selector switches",
          "Pushbutton surface-mounting enclosures: 1 way, 2 way, 3 and 4 way",
          "RMQ 16 mm pilot devices: square pushbuttons with and without illumination",
          "SL signal towers and accessories",
        ],
      },
      {
        title: "LS Position / MCS Pressure Switches / Sensors",
        items: [
          "Safety door switches and safety position switches",
          "MCS pressure switches for monitoring fluid and gaseous media",
          "Sensors and proximity switches",
        ],
      },
      {
        title: "Cam Switches and Switch Disconnectors",
        items: [
          "On/off, safety, changeover, reversing and star-delta switches",
          "Cam switches, mini rotary switches, isolators",
          "Switches for ATEX Zone 22",
        ],
      },
      {
        title: "Contacts and Relays",
        items: [
          "Mini contactor relays, AC and DC contactor systems",
          "High-rated contactors up to 1600 A AC-3 and up to 2600 A AC-1",
          "UL/CSA approved contactors",
          "Star-delta combinations, CMD contactor monitoring devices",
          "Bimetal overload relays up to 630 A",
          "Electronic overload relays up to 1500 A",
          "EMT6 thermistor overload relay for machine protection",
        ],
      },
      {
        title: "Motor Protective Circuit Breakers",
        items: [
          "With pushbuttons up to 16 A",
          "With rotary handle up to 65 A",
          "Compact starters, high-capacity compact starters",
          "DC string circuit breakers and DC switch disconnectors up to 63 A",
          "Motor starter combinations up to 1400 A",
        ],
      },
      {
        title: "Measuring and Monitoring Relays, Soft Starters and Drives",
        items: [
          "Electronic measuring and monitoring relays",
          "Electronic timing relays",
          "Multi-functional relays with remote potentiometer",
          "DS6 two-phase controlled soft starter with internal bypass",
          "DS7 two-phase controlled soft starter with asymmetrical trigger",
          "DM4 three-phase controlled soft starter",
          "M-Max and H-Max frequency inverters",
        ],
      },
      {
        title: "Compact Circuit Breakers MCCB up to 1600 A",
        items: [
          "Door-coupling rotary handles for MCCB",
          "Compact switch disconnectors N, PN up to 1600 A",
          "NZM1 to NZM4 series, remote operators",
          "Easy500, Easy700, Easy800, MFD-Titan",
        ],
      },
      {
        title: "Miniature Circuit Breakers (MCB) & RCCB",
        items: [
          "FAZ miniature circuit breakers with UL/CSA",
          "Digital residual current devices",
          "Cylindrical fuse switch disconnectors",
          "Fuse switch disconnectors, photovoltaics",
        ],
      },
      {
        title: "Circuit Breakers IZM up to 6300 A",
        items: [
          "IZM basic devices",
          "High-availability withdrawable units",
          "Comprehensive fixed-mounted accessories",
          "ARMS, the worldwide novelty",
        ],
      },
    ],
  },

  partex: {
    intro:
      "Partex is a family-owned marking company that has led industrial marking systems for over 75 years. Founded in Sweden in 1948, it makes products for the identification of wires, cables, pipes and components, helping to raise efficiency and safety from the individual electrician to the world’s largest companies.\n\nProduct range: marking machines, labels, cable ties, tools and cable accessories, with Partex Marking Systems India based in Bengaluru since 2012 to support Indian industry.",
    sections: [],
  },

  mennekes: {
    intro:
      "MENNEKES is a family-owned German company, founded in 1935 and headquartered in Kirchhundem, with about 1,600 employees and customers in more than 90 countries. It is known for industrial plugs and sockets and for e-mobility charging solutions, built to transfer high currents safely and economically.\n\nProduct range: CEE industrial plugs, receptacles, connectors, interlocked units and panel-mounted inlets for demanding industrial environments.",
    sections: [
      {
        title: "Heat-resistant contact carriers",
        text: "Receptacles with highly heat-resistant contact carriers, nickel-plated contacts and high resistance to chemicals.",
      },
      {
        title: "Corrosion resistance",
        text: "Guaranteed resistance to corrosive environments: high humidity, salt or acidic air, corrosive gases and vapours.",
      },
      {
        title: "Grip and quick installation",
        text: "Best grip and improved impact resistance through a unique rubber coating and ergonomic design. Largely tool-free installation substantially reduces installation time, with stable and fast locking without screws.",
      },
      {
        title: "AMELAN",
        text: "A plastic that combines high mechanical, thermal and electrical properties with excellent dimensional stability and chemical resistance. Fit for chemical plants, refineries, the food processing industry and washdown areas. AMELAN resists fuels, oils and fats, dilute acids and alkalines, cleaning fluids, most aqueous salt solutions and a wide variety of chemicals including aliphatic hydrocarbons.",
      },
      {
        title: "cepex data port receptacles",
        text: "The right choice for control stations, storage areas, laboratories, airports, production lines and more. Operated with standard patch cables and can be combined with cepex CEE and/or SCHUKO receptacles.",
      },
      {
        title: "AMAXX",
        text: "Extensively configurable receptacle combinations in six different sizes, with an appealing and unique design in many variations for all applications.",
      },
      {
        title: "EverGUM",
        text: "A solid rubber alternative to enclosures in AMAPLAST, AMELAN and sheet steel. Suitable for the most diverse environments, especially where rough handling or aggressive cleaning agents are likely.",
      },
    ],
  },
};