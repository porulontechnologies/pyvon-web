// Default content shown when database has no entry yet.
// Admin can override any field via the CMS panel.

export const defaultContent = {
  home: {
    hero: {
      badge: 'Launched June 2026',
      title: 'Intelligent Battery Management for the Future',
      subtitle:
        'Pyvon Tech delivers cutting-edge Battery Management Systems (BMS) that maximize performance, extend lifespan, and ensure safety for EV, industrial, and renewable energy applications.',
      cta_primary: 'Explore Solutions',
      cta_secondary: 'Get a Free Consultation',
    },
    stats: [
      { value: '99.8%', label: 'System Uptime' },
      { value: '40%', label: 'Longer Battery Life' },
      { value: '24/7', label: 'Real-time Monitoring' },
      { value: '50+', label: 'Industry Partners' },
    ],
    services_heading: 'What We Offer',
    services_subheading:
      'Comprehensive battery intelligence from cell-level monitoring to fleet-wide analytics.',
    services: [
      {
        icon: 'Battery',
        title: 'BMS Hardware',
        desc: 'Custom-designed PCBs with precision cell balancing, state-of-charge estimation, and fault protection for lithium-ion and LiFePO4 packs.',
      },
      {
        icon: 'Activity',
        title: 'Real-time Monitoring',
        desc: 'Cloud-connected dashboards with live voltage, current, temperature, and SOH data streamed from every cell in your pack.',
      },
      {
        icon: 'Zap',
        title: 'Predictive Analytics',
        desc: 'ML-driven remaining useful life prediction and anomaly detection that prevents failures before they happen.',
      },
      {
        icon: 'Shield',
        title: 'Safety & Compliance',
        desc: 'IEC 62619, UN 38.3, and UL 2580 compliance support with integrated thermal runaway detection and circuit protection.',
      },
      {
        icon: 'Settings',
        title: 'Fleet Management',
        desc: 'Centralized control for EV fleets, ESS installations, and industrial battery banks with OTA firmware updates.',
      },
      {
        icon: 'Wifi',
        title: 'IoT Integration',
        desc: 'Seamless integration with SCADA, ERP, and third-party platforms via MQTT, Modbus, CAN bus, and REST APIs.',
      },
    ],
    why_heading: 'Why Pyvon Tech?',
    why_points: [
      { title: 'Born Digital', desc: 'Cloud-native from day one — no legacy baggage, just modern architecture.' },
      { title: 'Precision Engineering', desc: 'Sub-millivolt accuracy with ±1% SOC estimation across all temperatures.' },
      { title: 'Scalable Architecture', desc: 'From a 10-cell prototype to a 10 MWh grid-scale ESS without re-engineering.' },
      { title: 'Expert Support', desc: 'Dedicated BMS engineers available from design through deployment.' },
    ],
    cta_heading: 'Ready to Optimize Your Battery Systems?',
    cta_subheading: "Join the companies already saving on battery replacement costs and extending their assets' operational life.",
    cta_button: 'Start Your Project',
  },

  about: {
    hero: {
      title: 'About Pyvon Tech',
      subtitle:
        'We are a team of electrochemists, firmware engineers, and data scientists united by a single mission: making batteries smarter, safer, and longer-lasting.',
    },
    story: {
      heading: 'Our Story',
      body: 'Pyvon Tech was founded in May 2026 by engineers who spent years in the EV and grid-storage industries watching batteries fail earlier than they should—not because of chemistry, but because of poor management. We set out to build the most capable, accessible BMS platform in the market. In our first month, we have already partnered with three EV startups and two renewable energy integrators.',
    },
    mission: {
      heading: 'Mission',
      body: 'To eliminate preventable battery failures through intelligent monitoring, predictive analytics, and world-class engineering support.',
    },
    vision: {
      heading: 'Vision',
      body: 'A world where every battery pack operates at its full designed potential from day one to end of life.',
    },
    values: [
      { title: 'Precision', desc: 'We obsess over data accuracy and engineering correctness.' },
      { title: 'Transparency', desc: 'Open communication with customers, partners, and within our team.' },
      { title: 'Sustainability', desc: 'Extending battery life is inherently sustainable—we take that seriously.' },
      { title: 'Innovation', desc: 'We ship meaningful improvements, not just marketing updates.' },
    ],
    team_heading: 'Meet the Team',
    team: [
      { name: 'Arjun Mehta', role: 'Co-founder & CEO', bio: '12 years in EV powertrain engineering at tier-1 OEMs.' },
      { name: 'Priya Nair', role: 'Co-founder & CTO', bio: 'PhD in Electrochemical Engineering; former battery R&D lead.' },
      { name: 'Carlos Reyes', role: 'Head of Firmware', bio: 'Embedded systems specialist with 8 years in industrial IoT.' },
      { name: 'Li Wei', role: 'Head of Data Science', bio: 'ML engineer focused on time-series anomaly detection for energy systems.' },
    ],
  },

  services: {
    hero: {
      title: 'Our Solutions',
      subtitle:
        'End-to-end Battery Management Systems engineered for electric vehicles, energy storage, and industrial applications.',
    },
    products: [
      {
        title: 'Pyvon Tech Micro',
        tag: 'Up to 24 cells',
        price: 'From $299',
        features: [
          'Active/passive cell balancing',
          'SOC & SOH estimation',
          'CAN bus + UART interfaces',
          'IP54 enclosure',
          'Cloud dashboard included',
        ],
        highlight: false,
      },
      {
        title: 'Pyvon Tech Pro',
        tag: 'Up to 144 cells',
        price: 'From $899',
        features: [
          'Everything in Micro',
          'Redundant protection circuits',
          'Thermal management control',
          'OTA firmware updates',
          'Predictive analytics suite',
          'Dedicated support engineer',
        ],
        highlight: true,
      },
      {
        title: 'Pyvon Tech Enterprise',
        tag: 'Unlimited scale',
        price: 'Custom pricing',
        features: [
          'Everything in Pro',
          'Multi-rack / fleet management',
          'Custom protocol integration',
          'White-label option',
          'SLA guarantee',
          'On-site commissioning',
        ],
        highlight: false,
      },
    ],
    addons_heading: 'Add-on Services',
    addons: [
      { title: 'BMS Design Consultation', desc: 'Expert review of your pack architecture and BMS selection.' },
      { title: 'Compliance Testing Support', desc: 'Guidance through IEC, UL, and UN certification processes.' },
      { title: 'Custom Firmware Development', desc: 'Tailored BMS firmware for unique chemistries or topologies.' },
      { title: 'Training & Workshops', desc: 'Hands-on BMS training for your engineering team.' },
    ],
  },

  technology: {
    hero: {
      title: 'Our Technology',
      subtitle:
        'A deep look at the hardware, firmware, and cloud intelligence that powers Pyvon Tech BMS platforms.',
    },
    pillars: [
      {
        heading: 'Precision Hardware',
        body: 'Our custom ASICs measure cell voltages with ±0.5 mV accuracy and temperatures to ±0.1 °C. Every board undergoes 100% in-circuit testing before shipment.',
        icon: 'Cpu',
      },
      {
        heading: 'Adaptive Firmware',
        body: 'RTOS-based firmware with deterministic scheduling ensures protection reactions under 2 ms. State estimation uses extended Kalman filters tuned per chemistry.',
        icon: 'Code2',
      },
      {
        heading: 'Cloud Intelligence',
        body: 'Supabase-powered data pipeline ingests millions of telemetry points per day. Dashboards refresh in real time; ML models retrain weekly on new fleet data.',
        icon: 'Cloud',
      },
      {
        heading: 'Security by Design',
        body: 'TLS 1.3 for all cloud communication, signed firmware bundles for OTA, and hardware secure elements for device identity—built in, not bolted on.',
        icon: 'Lock',
      },
    ],
    specs_heading: 'Platform Specifications',
    specs: [
      { key: 'Cell Voltage Accuracy', value: '±0.5 mV' },
      { key: 'Current Measurement', value: '±0.1% FS' },
      { key: 'Temperature Range', value: '-40 °C to +85 °C' },
      { key: 'Protection Response Time', value: '<2 ms' },
      { key: 'SOC Estimation Error', value: '<1%' },
      { key: 'Communication Interfaces', value: 'CAN, UART, I²C, MQTT, Modbus' },
      { key: 'Certifications', value: 'IEC 62619, UN 38.3 (in progress)' },
      { key: 'Cloud Uptime SLA', value: '99.9%' },
    ],
  },

  contact: {
    hero: {
      title: 'Get in Touch',
      subtitle:
        'Have a project in mind or want to learn more? Our engineering team responds within one business day.',
    },
    info: {
      email: 'hello@pyvontech.io',
      phone: '+1 (555) 012-3456',
      address: '123 Innovation Drive, Suite 400\nSan Jose, CA 95110',
      hours: 'Mon – Fri, 9 AM – 6 PM PST',
    },
  },
};
