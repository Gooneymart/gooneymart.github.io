export type Language = 'en' | 'zh';
export type SoftwareStackId = 'gooney-emu' | 'gooney-ringzero';
export type EditionType = 'community' | 'enterprise';
export type RoadmapTrack = 'all' | 'ip' | 'software' | 'services';
export type NewsCategory = 'all' | 'silicon' | 'software' | 'sabah';

export interface ContractServiceItem {
  id: string;
  index: string;
  title: string;
  duration: string;
  tooling: string;
  description: string;
  actionLabel: string;
}

export interface IpHygieneItem {
  title: string;
  description: string;
}

export interface SubsystemSpec {
  id: string;
  index: string;
  name: string;
  summary: string;
  details: string;
  metrics: { label: string; value: string }[];
  coDesignHook: string;
}

export interface EditionFeatureRow {
  capability: string;
  community: string;
  enterprise: string;
}

export interface StackDetail {
  id: SoftwareStackId;
  name: string;
  tagline: string;
  description: string;
  architectureFocus: string;
  cliPreview: string[];
  communityHighlights: string[];
  enterpriseHighlights: string[];
  matrix: EditionFeatureRow[];
}

export interface ValidationDiscipline {
  index: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface EngagementTrack {
  id: string;
  index: string;
  name: string;
  audience: string;
  description: string;
  cadence: string;
  actionLabel: string;
}

export interface RoadmapMilestone {
  id: string;
  quarter: string;
  track: Exclude<RoadmapTrack, 'all'>;
  trackLabel: string;
  title: string;
  description: string;
  statusLabel: string;
  deliverable: string;
}

export interface NewsArticle {
  id: string;
  date: string;
  category: Exclude<NewsCategory, 'all'>;
  categoryLabel: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
  location: string;
}

export interface SiteCopy {
  brand: {
    headerWordmark: string;
    legalName: string;
    regNo: string;
    secondaryName: string;
    location: string;
    email: string;
    githubUrl: string;
    githubLabel: string;
  };
  nav: {
    albatross: string;
    software: string;
    services: string;
    roadmap: string;
    news: string;
    cta: string;
  };
  hero: {
    originLine: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    imageCaption: string;
    kpis: { value: string; label: string; context: string }[];
  };
  albatross: {
    sectionIndex: string;
    title: string;
    subtitle: string;
    leadText: string;
    packageCaption: string;
    diagramTitle: string;
    diagramSubtitle: string;
    subsystemsLabel: string;
    coDesignLabel: string;
    subsystems: SubsystemSpec[];
  };
  software: {
    sectionIndex: string;
    title: string;
    subtitle: string;
    communityLabel: string;
    enterpriseLabel: string;
    communityLicenseNote: string;
    enterpriseLicenseNote: string;
    selectCommunityCta: string;
    selectEnterpriseCta: string;
    matrixHeaders: {
      capability: string;
      community: string;
      enterprise: string;
    };
    stacks: Record<SoftwareStackId, StackDetail>;
  };
  services: {
    sectionIndex: string;
    title: string;
    subtitle: string;
    contractHeading: string;
    contractLead: string;
    contractCtaLabel: string;
    contractServices: ContractServiceItem[];
    ipHygieneHeading: string;
    ipHygieneItems: IpHygieneItem[];
    scopeNoticeTitle: string;
    scopeNoticeBody: string;
    validationHeading: string;
    validationLead: string;
    labCaption: string;
    benchCaption: string;
    disciplines: ValidationDiscipline[];
    engagementHeading: string;
    engagementStatusNote: string;
    engagementLead: string;
    coherenceTitle: string;
    coherenceBody: string;
    engagementTracks: EngagementTrack[];
  };
  roadmap: {
    sectionIndex: string;
    title: string;
    subtitle: string;
    tracks: { id: RoadmapTrack; label: string }[];
    milestones: RoadmapMilestone[];
  };
  news: {
    sectionIndex: string;
    title: string;
    subtitle: string;
    readMoreLabel: string;
    closeLabel: string;
    categories: { id: NewsCategory; label: string }[];
    articles: NewsArticle[];
  };
  contact: {
    sectionIndex: string;
    title: string;
    subtitle: string;
    companyBadge: string;
    addressTitle: string;
    addressLines: string[];
    scopeCallCta: string;
    githubCta: string;
    directNote: string;
    sendEmailFallback: string;
    fields: {
      name: string;
      namePlaceholder: string;
      organization: string;
      organizationPlaceholder: string;
      email: string;
      emailPlaceholder: string;
      product: string;
      edition: string;
      notes: string;
      notesPlaceholder: string;
    };
    productOptions: { value: string; label: string }[];
    editionOptions: { value: EditionType | 'validation-sla'; label: string }[];
    submitLabel: string;
    validationErrors: {
      nameRequired: string;
      orgRequired: string;
      emailInvalid: string;
    };
    confirmation: {
      title: string;
      message: string;
      referenceLabel: string;
      resetLabel: string;
    };
  };
  footer: {
    tagline: string;
    copyright: string;
    linksTitle: string;
    presenceTitle: string;
  };
}

export const SITE_COPY: Record<Language, SiteCopy> = {
  en: {
    brand: {
      headerWordmark: 'Gooneymart Silicon',
      legalName: 'Gooneymart Silicon Sdn. Bhd.',
      regNo: '1708274-M',
      secondaryName: '天翁硅坊',
      location: 'Kota Kinabalu, Sabah, Malaysia',
      email: 'gooneymart@gmail.com',
      githubUrl: 'https://github.com/gooneymart',
      githubLabel: 'github.com/gooneymart',
    },
    nav: {
      albatross: 'IP & Architecture',
      software: 'Software',
      services: 'Contract Services',
      roadmap: 'Roadmap',
      news: 'News',
      cta: 'Scope Call',
    },
    hero: {
      originLine: 'Gooneymart Silicon Sdn. Bhd. (1708274-M) · 天翁硅坊 · Sabah, Malaysia',
      headline: 'Verifiable RISC-V IP and Hardware-Software Co-Design.',
      subheadline:
        'From Kota Kinabalu, we deliver fixed-scope RISC-V & Linux bring-up contract services built on Gooney RingZero (gooney-r0) and our Rust/Linux/Veryl co-design stack—alongside our internal R&D track featuring Albatross Xzxt, Deomedea, and gooney-emu.',
      primaryCta: 'Request a Scope Call',
      secondaryCta: 'Explore IP & Architecture',
      imageCaption:
        'Conceptual silicon die visualization · Focused on RISC-V RTL IP, emulation, and verification (TRL 4)',
      kpis: [
        {
          value: 'RV64 + Xzxt',
          label: 'Modular Processor IP',
          context: 'Flagship Albatross Xzxt extension architecture under TRL 4 RTL validation',
        },
        {
          value: 'Co-Design',
          label: 'gooney-emu & ringzero',
          context: 'Instruction decoder checks and bare-metal runtime developed alongside RTL',
        },
        {
          value: 'Scoped Checks',
          label: 'RTL-to-Emu Verification',
          context: 'Targeted decoder, CSR, and bus co-simulation tests rather than unverified claims',
        },
        {
          value: 'TRL 4 -> FPGA',
          label: 'Lab-to-Bitstream Path',
          context: 'Active progression from simulation testbenches to reproducible FPGA targets',
        },
      ],
    },
    albatross: {
      sectionIndex: '01. IP & Architecture',
      title: 'Flagship Architecture: Albatross Xzxt',
      subtitle:
        'An example of our modular RV64-based semiconductor IP design—combining deterministic execution pipelines with explicit co-simulation hooks for low-level software.',
      leadText:
        'Gooneymart Silicon designs synthesizable processor IP blocks and verification harnesses rather than operating fabrication or packaging facilities. Albatross Xzxt serves as our flagship architecture demonstrating how custom ISA extensions, memory protection, and gooney-emu trace inspection can be engineered in lockstep at TRL 4.',
      packageCaption:
        'Conceptual architecture visual · Gooneymart Silicon develops RTL IP, emulation, and verification suites—not wafer fab or packaging.',
      diagramTitle: 'Albatross Xzxt Co-Design Topology (TRL 4)',
      diagramSubtitle: 'Select a subsystem block to inspect RTL interfaces and co-simulation bindings.',
      subsystemsLabel: 'Subsystem Inspector',
      coDesignLabel: 'Software Co-Design Binding',
      subsystems: [
        {
          id: 'compute',
          index: '01',
          name: 'RV64 + Xzxt Compute Core',
          summary:
            'Modular in-order 64-bit RISC-V scalar pipeline extended with Albatross Xzxt deterministic control instructions.',
          details:
            'Built in clean, parameterized SystemVerilog for predictable execution and straightforward integration. Instruction decode and retirement paths are cross-checked against gooney-emu test vectors during each RTL iteration.',
          metrics: [
            { label: 'Base ISA', value: 'RV64 + Xzxt' },
            { label: 'Maturity Stage', value: 'TRL 4 Lab RTL' },
            { label: 'Decoder Parity', value: 'Co-Sim Checked' },
          ],
          coDesignHook:
            'Shares identical instruction encoding tables and CSR definitions with gooney-emu and gooney-ringzero.',
        },
        {
          id: 'interconnect',
          index: '02',
          name: 'Modular Bus & Arbitration Bridge',
          summary:
            'AXI-compatible master/slave RTL wrapper separating control register traffic from burst DMA transactions.',
          details:
            'Designed so SoC integrators can attach custom memory controllers or peripheral IP without altering core pipeline timing. Bus transactions are logged in simulation testbenches for repeatable latency profiling.',
          metrics: [
            { label: 'Interface Standard', value: 'AXI-Compatible' },
            { label: 'Arbitration Mode', value: 'Priority Lanes' },
            { label: 'Verification Scope', value: 'Bus Testbench' },
          ],
          coDesignHook:
            'Mapped to deterministic MMIO address ranges in gooney-ringzero device driver stubs.',
        },
        {
          id: 'rot',
          index: '03',
          name: 'Memory Isolation & Boot Control',
          summary:
            'Hardware-enforced Physical Memory Protection (PMP) regions and structured reset-to-firmware boot handoff.',
          details:
            'Enforces privilege boundaries between boot initialization code, ring-0 drivers, and unprivileged tasks. Currently validated through targeted privilege-transition and fault-trap simulation suites.',
          metrics: [
            { label: 'Protection Model', value: 'RISC-V PMP' },
            { label: 'Privilege Rings', value: 'M / S / U Modes' },
            { label: 'Verification Scope', value: 'Trap & CSR Tests' },
          ],
          coDesignHook:
            'Privilege trap vectors align directly with gooney-ringzero boot monitor expectations.',
        },
        {
          id: 'telemetry',
          index: '04',
          name: 'Co-Simulation Trace & Debug Hooks',
          summary:
            'Structured instruction commit and CSR telemetry port built for Verilator/DPI-C lockstep comparison.',
          details:
            'Outputs cycle-indexed architectural retirement events so discrepancies between RTL simulation and gooney-emu software runs are isolated to the exact instruction and register.',
          metrics: [
            { label: 'Trace Interface', value: 'Commit + CSR Log' },
            { label: 'Debug Protocol', value: 'GDB / Sim Stub' },
            { label: 'Current Target', value: 'RTL & FPGA Prep' },
          ],
          coDesignHook:
            'Drives automated RTL-vs-gooney-emu regression diffs in our continuous verification suite.',
        },
      ],
    },
    software: {
      sectionIndex: '02. Co-Designed Software Stacks',
      title: 'gooney-emu & gooney-ringzero',
      subtitle:
        'Our software stacks are engineered alongside our processor IP—currently supporting TRL 4 simulation, decoder checks, and bare-metal bring-up in Community and Enterprise editions.',
      communityLabel: 'Community Edition',
      enterpriseLabel: 'Enterprise Edition',
      communityLicenseNote: 'Open-source & academic evaluation · Upstream gooney-r0: MPL-2.0 · Community issue tracker',
      enterpriseLicenseNote: 'Client SOWs govern bespoke adapters, NDA fixtures, and milestone SLAs',
      selectCommunityCta: 'Request Community Package',
      selectEnterpriseCta: 'Request Scope Call',
      matrixHeaders: {
        capability: 'Engineering Capability',
        community: 'Community Edition',
        enterprise: 'Enterprise Edition',
      },
      stacks: {
        'gooney-emu': {
          id: 'gooney-emu',
          name: 'gooney-emu',
          tagline: 'Architectural Emulator & RTL Co-Simulation Harness',
          description:
            'Develop and test bare-metal firmware, boot routines, and Albatross Xzxt extension instructions before FPGA synthesis. gooney-emu provides fast architectural simulation paired with scoped RTL comparison hooks.',
          architectureFocus: 'Host: Linux x86_64 / ARM64 · GDB remote stub · Scoped RTL decoder & CSR diffing',
          cliPreview: [
            '$ gooney-emu run --target rv64-xzxt --stage trl4-cosim \\',
            '    --firmware ./build/ringzero_boot.elf --check-decoder \\',
            '    --trace-out ./out/xzxt_commit.log',
            '[gooney-emu] Loaded RV64 + Albatross Xzxt testbench profile (TRL 4)',
            '[gooney-emu] Decoder & CSR parity checks passed (412 vectors)',
          ],
          communityHighlights: [
            'Single-core RV64 + Albatross Xzxt functional instruction simulation',
            'Reference virtual UART, timer, and interrupt controller peripherals',
            'GDB remote debug stub and headless CLI runner for test automation',
            'Open core for university labs, technical reviewers, and independent researchers',
          ],
          enterpriseHighlights: [
            'Verilator / DPI-C lockstep bridge for targeted RTL-vs-emulator regression checks',
            'Configurable bus contention and fault-injection test scripts',
            'Custom peripheral register map integration for partner SoC evaluations',
            'Direct co-engineering collaboration with Gooneymart Silicon architects',
          ],
          matrix: [
            {
              capability: 'Processor & Extension Model',
              community: 'Single-core RV64 + Xzxt functional',
              enterprise: 'Multi-hart config + DPI-C RTL harness',
            },
            {
              capability: 'Peripheral & Bus Modeling',
              community: 'Core I/O (UART, CLINT, PLIC)',
              enterprise: 'Custom MMIO peripheral & bus hooks',
            },
            {
              capability: 'Verification & Trace Output',
              community: 'Commit trace log & GDB stub',
              enterprise: 'Automated RTL diffing & VCD hooks',
            },
            {
              capability: 'Fault & Edge-Case Testing',
              community: 'Manual CSR & memory inspection',
              enterprise: 'Scripted trap & fault-injection suites',
            },
            {
              capability: 'Support & Maintenance',
              community: 'Public repository & release notes',
              enterprise: 'Scoped engineering SOW & patch drops',
            },
          ],
        },
        'gooney-ringzero': {
          id: 'gooney-ringzero',
          name: 'gooney-ringzero',
          tagline: 'Gooney RingZero (gooney-r0) · Rust/Linux/Veryl Co-Design Stack',
          description:
            'Built for both internal RV64 co-design and fixed-scope client bring-up: includes r0-kernel (Linux config auditing), r0-driver-gen (register-map to C/DKMS scaffolding), r0-sim, and r0-core (Verilator FFI co-simulation).',
          architectureFocus: 'Upstream license: MPL-2.0 · Crates: r0-kernel · r0-driver-gen · r0-sim · r0-core',
          cliPreview: [
            '$ r0-driver-gen --spec ./mmio_map.toml --out ./dkms-stub',
            '$ r0-kernel audit --config ./target/linux.config --report md',
            '$ r0-sim wire --core r0-core --backend verilator',
            '[gooney-r0] Generated starter C driver + DKMS layout (MPL-2.0 upstream)',
            '[gooney-r0] Co-sim regression boundaries exported -> ./out/cosim.md',
          ],
          communityHighlights: [
            'Upstream gooney-r0 tooling under MPL-2.0 license',
            'r0-kernel config checker for Linux .config flags and DKMS prerequisites',
            'r0-driver-gen starter scaffolding from CSR/MMIO register specifications',
            'r0-sim and r0-core reference hooks for bring-up prototyping',
          ],
          enterpriseHighlights: [
            'Bespoke SOW-governed adapters, NDA test fixtures, and remediation sprints',
            'Custom Verilator ↔ driver co-simulation wiring with pass/fail documentation',
            'Spec-first delivery using register maps—no raw client HDL dump required',
            'Clean IP separation from internal Albatross Xzxt & Deomedea R&D',
          ],
          matrix: [
            {
              capability: 'Kernel & DKMS Audit',
              community: 'r0-kernel open CLI checks',
              enterprise: '1–2 week fixed audit & remediation notes',
            },
            {
              capability: 'Driver Scaffolding',
              community: 'Reference CSR/MMIO examples',
              enterprise: '2–3 week starter C/DKMS + smoke harness',
            },
            {
              capability: 'Co-Sim Integration',
              community: 'r0-sim & r0-core API reference',
              enterprise: '2–4 week Verilator ↔ driver FFI wiring',
            },
            {
              capability: 'Licensing & IP Boundary',
              community: 'MPL-2.0 upstream tooling',
              enterprise: 'Client SOW for bespoke adapters & NDA fixtures',
            },
            {
              capability: 'Delivery Scope',
              community: 'Prototyping & self-guided evaluation',
              enterprise: 'Bring-up & verification milestones (non-safety)',
            },
          ],
        },
      },
    },
    services: {
      sectionIndex: '03. Contract Services & Verification',
      title: 'RISC-V & Linux Bring-Up Contract Services',
      subtitle:
        'Fixed-scope engineering around Gooney RingZero (gooney-r0) and our Rust/Linux/Veryl co-design stack—helping FPGA, RISC-V, and embedded teams audit kernels, scaffold DKMS drivers, and wire pre-silicon co-simulation without handing over raw RTL.',
      contractHeading: 'Contract Services (Built on gooney-r0)',
      contractLead:
        'Three fixed-scope engagements designed to unblock FPGA, RISC-V, and embedded bring-up teams quickly with clean IP hygiene.',
      contractCtaLabel: 'Request a Scope Call',
      contractServices: [
        {
          id: 'kernel-audit',
          index: '01',
          title: 'Kernel & DKMS Bring-Up Audit',
          duration: '1–2 week fixed sprint',
          tooling: 'r0-kernel',
          description:
            'Audit target Linux .config flags, module build prerequisites, and actionable remediation notes using r0-kernel.',
          actionLabel: 'Scope Kernel Audit',
        },
        {
          id: 'driver-scaffold',
          index: '02',
          title: 'Register-Map Driver Scaffolding',
          duration: '2–3 week milestone engagement',
          tooling: 'r0-driver-gen',
          description:
            'Turn CSR/MMIO specs into starter C drivers, DKMS layouts, and reproducible smoke harnesses using r0-driver-gen.',
          actionLabel: 'Scope Driver Sprint',
        },
        {
          id: 'cosim-wiring',
          index: '03',
          title: 'Verilator ↔ Driver Co-Sim Wiring',
          duration: '2–4 week integration',
          tooling: 'r0-sim & r0-core',
          description:
            'Wire pre-silicon co-simulation via r0-sim and r0-core FFI bindings with reproducible regression steps and documented pass/fail boundaries.',
          actionLabel: 'Scope Co-Sim Wiring',
        },
      ],
      ipHygieneHeading: 'How We Work Without Exposing Your RTL',
      ipHygieneItems: [
        {
          title: 'Spec-first engagements',
          description:
            'We work from register maps, interrupt notes, and DMA layouts instead of full HDL dumps.',
        },
        {
          title: 'Clean licensing boundary',
          description:
            'Upstream gooney-r0 tooling remains MPL-2.0; client SOWs govern bespoke adapters, NDA fixtures, and SLAs.',
        },
        {
          title: 'Internal R&D track',
          description:
            'Flagship Albatross Xzxt (TRL-4 -> TRL-5/6) and Deomedea stay cleanly separated from client deliverables.',
        },
      ],
      scopeNoticeTitle: 'Scope Notice',
      scopeNoticeBody:
        'Generated drivers, audits, and co-simulation harnesses are intended for bring-up, verification, and engineering prototyping—not safety-certified production deployments or tapeout sign-off.',
      validationHeading: 'RTL Verification & FPGA Readiness Scope (TRL 4)',
      validationLead:
        'For our internal IP track and co-design pilots, we scope verification explicitly around decoder tests, bus protocol checks, and deterministic hardware-software co-simulation as we progress toward FPGA prototyping.',
      labCaption: 'Hardware & Co-Design Engineering Desk · Kota Kinabalu, Sabah, Malaysia',
      benchCaption: 'FPGA Prototyping & Benchtop Bring-Up Preparation',
      disciplines: [
        {
          index: '01',
          title: 'Decoder & ISA Co-Simulation Tests',
          description:
            'Targeted instruction-by-instruction comparison between Albatross Xzxt RTL simulation and gooney-emu architectural execution across base RV64 and custom opcodes.',
          deliverable: 'Deliverable: Co-sim regression logs & ISA test vectors',
        },
        {
          index: '02',
          title: 'Assertion & Protocol Verification',
          description:
            'SystemVerilog assertions covering pipeline hazards, reset sequences, CSR privilege transitions, and AXI-compatible bus handshakes.',
          deliverable: 'Deliverable: Assertion suite & simulation coverage summary',
        },
        {
          index: '03',
          title: 'FPGA Prototyping Preparation (TRL 4 -> 5)',
          description:
            'Synthesis linting, clock-gating cleanup, and resource utilization benchmarking to transition validated RTL modules onto FPGA development platforms.',
          deliverable: 'Deliverable: Synthesizable RTL package & FPGA target notes',
        },
        {
          index: '04',
          title: 'Low-Level Firmware Co-Design',
          description:
            'Aligning gooney-ringzero startup sequences, interrupt dispatch, and driver interfaces directly with RTL register behavior prior to board bring-up.',
          deliverable: 'Deliverable: Reference HAL & co-verified test firmware',
        },
      ],
      engagementHeading: 'Evaluation & Co-Design Engagements (TRL 6 Stack Model)',
      engagementStatusNote:
        'Current stage: TRL 4 (lab simulation & decoder co-verification). The engagement structure below defines our target TRL 6 operating model once Albatross Xzxt, gooney-emu, and gooney-ringzero reach full integrated maturity.',
      engagementLead:
        'Structured around a mature Albatross Xzxt, gooney-emu, and gooney-ringzero stack demonstrated in a relevant environment. Designed for a lean engineering house—focused on clear technical deliverables and milestone checkpoints rather than bloated support overhead or 24/7 global support promises.',
      coherenceTitle: 'End-to-End Stack Coherence at TRL 6',
      coherenceBody:
        'Instead of stitching together a separate emulator, bare-metal harness, and ISA extension from scratch, external teams will be able to run translation and extension workloads across gooney-emu, exercise privileged ring-zero behavior in gooney-ringzero, and inspect RTL behavior on a target/FPGA environment.',
      engagementTracks: [
        {
          id: 'academic',
          index: '01',
          name: 'Academic & Open Research',
          audience: 'Universities, researchers & technical reviewers',
          description:
            'Evaluation of Albatross Xzxt + gooney-emu + gooney-ringzero architecture concepts, verification/benchmark methodology, and reproducible co-design workflows.',
          cadence: 'Asynchronous / scheduled review cadence',
          actionLabel: 'Request Technical Overview',
        },
        {
          id: 'pilot',
          index: '02',
          name: 'Architecture & Co-Design Pilots',
          audience: 'Hardware & systems engineering teams',
          description:
            'Hands-on technical evaluation across gooney-emu, gooney-ringzero, and target/FPGA prototypes—testing translation rules, ring-zero interactions, and integration fit.',
          cadence: 'Milestone-based check-ins, shared test suites & scoped deliverables',
          actionLabel: 'Discuss Pilot Scope',
        },
        {
          id: 'custom',
          index: '03',
          name: 'Custom IP & Integration',
          audience: 'Partners needing tailored extension adaptation',
          description:
            'Targeted extension tuning, integration guidance, and commercial/licensing discussions once pilot fit is proven.',
          cadence: 'Governed by defined engineering milestones & contract terms',
          actionLabel: 'Contact Engineering',
        },
      ],
    },
    roadmap: {
      sectionIndex: '04. Engineering Roadmap',
      title: 'TRL 4 to FPGA & IP Progression',
      subtitle:
        'A realistic quarterly progression from our current TRL 4 lab validation toward FPGA hardware bring-up and partner-ready IP evaluation kits.',
      tracks: [
        { id: 'all', label: 'All Tracks' },
        { id: 'ip', label: 'Processor IP' },
        { id: 'software', label: 'Software Stacks' },
        { id: 'services', label: 'Verification & FPGA' },
      ],
      milestones: [
        {
          id: 'm1',
          quarter: '2026 Q1',
          track: 'ip',
          trackLabel: 'Processor IP',
          title: 'RV64 + Albatross Xzxt Extension ISA Baseline',
          description:
            'Completed initial instruction encoding specification and modular RTL decode/execute pipeline in lab simulation (TRL 3 -> TRL 4).',
          statusLabel: 'Completed',
          deliverable: 'ISA Spec Draft & Lab RTL Baseline',
        },
        {
          id: 'm2',
          quarter: '2026 Q2',
          track: 'software',
          trackLabel: 'Software Stacks',
          title: 'gooney-emu & gooney-ringzero Co-Simulation Harness',
          description:
            'Implemented decoder parity tests and bare-metal boot/trap verification routines running against gooney-emu.',
          statusLabel: 'Active (TRL 4)',
          deliverable: 'Community Core & Co-Sim Testbench',
        },
        {
          id: 'm3',
          quarter: '2026 Q4',
          track: 'services',
          trackLabel: 'Verification & FPGA',
          title: 'Scoped RTL Assertion & Benchmark Suite',
          description:
            'Expanding Verilator regression coverage, CSR privilege checks, and deterministic timing benchmarks for core IP blocks.',
          statusLabel: 'In Progress',
          deliverable: 'Verification Suite & Benchmark Notes',
        },
        {
          id: 'm4',
          quarter: '2027 Q1',
          track: 'services',
          trackLabel: 'Verification & FPGA',
          title: 'FPGA Bitstream Synthesis & Board Bring-Up (TRL 5)',
          description:
            'Synthesizing validated RV64 + Albatross Xzxt RTL and booting gooney-ringzero on target FPGA evaluation hardware.',
          statusLabel: 'Planned',
          deliverable: 'FPGA Bitstream & Hardware Demo',
        },
        {
          id: 'm5',
          quarter: '2027 Q2',
          track: 'ip',
          trackLabel: 'Processor IP',
          title: 'Partner IP Evaluation Package & Technical Briefs',
          description:
            'Packaging synthesizable RTL modules, gooney-emu integration harnesses, and verification reports for early design partners.',
          statusLabel: 'Planned',
          deliverable: 'Partner Evaluation Kit (TRL 5/6)',
        },
      ],
    },
    news: {
      sectionIndex: '05. News & Dispatches',
      title: 'Engineering Updates from Sabah',
      subtitle:
        'Technical notes, TRL 4 progress updates, and corporate milestones from Gooneymart Silicon Sdn Bhd (天翁硅坊).',
      readMoreLabel: 'Read Dispatch',
      closeLabel: 'Close Article',
      categories: [
        { id: 'all', label: 'All Updates' },
        { id: 'silicon', label: 'Processor IP' },
        { id: 'software', label: 'Software Stacks' },
        { id: 'sabah', label: 'Sabah & Corporate' },
      ],
      articles: [
        {
          id: 'news-1',
          date: 'November 18, 2026',
          category: 'silicon',
          categoryLabel: 'Processor IP',
          readTime: '4 min read',
          location: 'Kota Kinabalu, Sabah',
          title: 'Albatross Xzxt Advances Through TRL 4 Decoder & Co-Simulation Checks',
          excerpt:
            'Our modular RV64 extension core completes targeted RTL-to-emulator instruction and CSR verification checks ahead of FPGA synthesis.',
          body: [
            'Gooneymart Silicon Sdn Bhd (天翁硅坊) has completed a new round of TRL 4 co-simulation verification for its flagship processor IP architecture, Albatross Xzxt, at our engineering office in Kota Kinabalu.',
            'Rather than treating RTL design and firmware enablement as separate phases, our team runs targeted instruction-decoder, privilege-trap, and CSR state checks between SystemVerilog RTL and gooney-emu on every commit.',
            'With core instruction parity established in lab simulation, engineering focus is shifting toward synthesis cleanup and resource benchmarking in preparation for TRL 5 FPGA bitstream bring-up.',
          ],
        },
        {
          id: 'news-2',
          date: 'October 04, 2026',
          category: 'software',
          categoryLabel: 'Software Stacks',
          readTime: '3 min read',
          location: 'Kota Kinabalu, Sabah',
          title: 'Structuring gooney-emu and gooney-ringzero into Community & Enterprise Tracks',
          excerpt:
            'Open evaluation access for Malaysian researchers paired with scoped co-design harnesses for commercial hardware teams.',
          body: [
            'Gooneymart Silicon has formalized a two-tier roadmap for our companion software stacks, gooney-emu and gooney-ringzero, designed to match how engineering teams evaluate RISC-V IP.',
            'The Community Edition provides researchers, students, and independent developers with open evaluation access (with upstream gooney-r0 under MPL-2.0) to simulation profiles, basic virtual peripherals, and reference bring-up code.',
            'The Enterprise Edition focuses on Verilator/DPI-C co-simulation bridges, custom peripheral modeling, and direct collaboration with our Sabah engineering team during partner evaluations.',
          ],
        },
        {
          id: 'news-3',
          date: 'August 22, 2026',
          category: 'sabah',
          categoryLabel: 'Sabah & Corporate',
          readTime: '3 min read',
          location: 'Kota Kinabalu, Sabah',
          title: 'Building Verifiable RISC-V IP Engineering Capability in Sabah',
          excerpt:
            'Under the Gooneymart Silicon and 天翁硅坊 dual-brand strategy, our Kota Kinabalu team connects East Malaysian engineering talent with global semiconductor IP.',
          body: [
            'Operating from Kota Kinabalu, Sabah, Gooneymart Silicon Sdn Bhd (天翁硅坊) is focused on a clear niche in the semiconductor value chain: verifiable processor IP, hardware emulation, and low-level system software.',
            'By concentrating on digital RTL IP, co-design tooling, and structured verification rather than capital-heavy fabrication, our lean team collaborates directly with regional research groups and embedded hardware teams.',
            'Technical briefs and collaboration inquiries are available in both English and Chinese as we prepare our upcoming FPGA validation milestones.',
          ],
        },
      ],
    },
    contact: {
      sectionIndex: '06. SOW & Technical Inquiry',
      title: 'Request a Scope Call or Technical Brief',
      subtitle:
        'Connect directly with Gooneymart Silicon Sdn. Bhd. (1708274-M) in Sabah for fixed-scope gooney-r0 bring-up sprints, IP technical briefs, or co-design pilot scoping.',
      companyBadge: 'Gooneymart Silicon Sdn. Bhd. (1708274-M) · 天翁硅坊',
      addressTitle: 'Engineering Office',
      addressLines: [
        'Gooneymart Silicon Sdn. Bhd. (1708274-M)',
        'Kota Kinabalu, Sabah, Malaysia',
        'RISC-V & Linux Bring-Up · Co-Design Software · Processor IP',
      ],
      scopeCallCta: 'Email gooneymart@gmail.com',
      githubCta: 'View GitHub',
      directNote:
        'Spec-first inquiries welcome: share register maps, Linux targets, or integration milestones—no raw HDL dump required.',
      sendEmailFallback: 'Open Pre-Filled Email to gooneymart@gmail.com',
      fields: {
        name: 'Full Name',
        namePlaceholder: 'e.g. Daniel Tan',
        organization: 'Organization / Institution',
        organizationPlaceholder: 'e.g. Borneo Systems / University Lab',
        email: 'Work Email',
        emailPlaceholder: 'name@company.com',
        product: 'Service or Topic',
        edition: 'Engagement Scope',
        notes: 'Technical Context & Questions',
        notesPlaceholder:
          'Describe your Linux kernel target, register-map spec, Verilator co-sim needs, or RISC-V evaluation timeline...',
      },
      productOptions: [
        { value: 'kernel-audit', label: 'Kernel & DKMS Bring-Up Audit (1–2 wk · r0-kernel)' },
        { value: 'driver-scaffold', label: 'Register-Map Driver Scaffolding (2–3 wk · r0-driver-gen)' },
        { value: 'cosim-wiring', label: 'Verilator ↔ Driver Co-Sim Wiring (2–4 wk · r0-sim / r0-core)' },
        { value: 'albatross-xzxt', label: 'RV64 + Albatross Xzxt IP Technical Brief' },
        { value: 'gooney-emu', label: 'gooney-emu Architectural Emulator' },
        { value: 'gooney-ringzero', label: 'Gooney RingZero (gooney-r0) Stack' },
        { value: 'validation-sla', label: 'Evaluation & Co-Design Engagements' },
      ],
      editionOptions: [
        { value: 'enterprise', label: 'Fixed-Scope Contract SOW / Pilot' },
        { value: 'community', label: 'Academic & Open Research (MPL-2.0 Upstream)' },
        { value: 'validation-sla', label: 'Custom IP & Verification Scope' },
      ],
      submitLabel: 'Prepare Scope Call Request',
      validationErrors: {
        nameRequired: 'Please enter your name.',
        orgRequired: 'Please enter your organization or institution.',
        emailInvalid: 'Please enter a valid email address.',
      },
      confirmation: {
        title: 'Scope Inquiry Ready',
        message:
          'Your inquiry summary has been prepared locally. Because this is a static site, click below to send it directly to gooneymart@gmail.com.',
        referenceLabel: 'Request Reference',
        resetLabel: 'Start Another Inquiry',
      },
    },
    footer: {
      tagline: 'RISC-V & Linux Bring-Up Contract Services · Verifiable Processor IP · Sabah, Malaysia',
      copyright: '© 2026 Gooneymart Silicon Sdn. Bhd. (1708274-M) · 天翁硅坊. All rights reserved.',
      linksTitle: 'Architecture & Services',
      presenceTitle: 'Sabah Engineering Base',
    },
  },
  zh: {
    brand: {
      headerWordmark: '天翁硅坊',
      legalName: 'Gooneymart Silicon Sdn. Bhd.',
      regNo: '1708274-M',
      secondaryName: '天翁硅坊',
      location: '马来西亚沙巴州亚庇（Kota Kinabalu, Sabah）',
      email: 'gooneymart@gmail.com',
      githubUrl: 'https://github.com/gooneymart',
      githubLabel: 'github.com/gooneymart',
    },
    nav: {
      albatross: '架构与 IP',
      software: '软件栈',
      services: '合同工程服务',
      roadmap: '路线图',
      news: '新闻动态',
      cta: '预约沟通',
    },
    hero: {
      originLine: '天翁硅坊 · Gooneymart Silicon Sdn. Bhd. (1708274-M) · 马来西亚沙巴',
      headline: '可验证 RISC-V 处理器 IP 与软硬件协同设计。',
      subheadline:
        '立足马来西亚沙巴州亚庇，我们基于 Gooney RingZero（gooney-r0）及 Rust/Linux/Veryl 协同设计栈，提供固定范围的 RISC-V 与 Linux 点亮合同服务——同时独立推进 Albatross Xzxt、Deomedea 与 gooney-emu 等内部研发项目。',
      primaryCta: '预约需求范围沟通',
      secondaryCta: '探索架构与 IP',
      imageCaption: '处理器硅片概念渲染 · 专注于 RISC-V RTL IP、仿真与验证技术（TRL 4）',
      kpis: [
        {
          value: 'RV64 + Xzxt',
          label: '模块化处理器 IP',
          context: '以 Albatross Xzxt 扩展架构为代表，当前处于 TRL 4 RTL 实验室验证阶段',
        },
        {
          value: 'Co-Design',
          label: 'gooney-emu 与 ringzero',
          context: '指令译码校验与裸机底层运行时随 RTL 架构同步演进',
        },
        {
          value: 'Scoped Checks',
          label: '定向 RTL 仿真对比',
          context: '针对指令译码、CSR 寄存器与总线交互的精确协同验证，杜绝空泛宣传',
        },
        {
          value: 'TRL 4 -> FPGA',
          label: '实验室向 FPGA 演进',
          context: '稳步推进从仿真测试平台向可复现 FPGA 原型比特流的工程转化',
        },
      ],
    },
    albatross: {
      sectionIndex: '01. 架构与 IP',
      title: '旗舰架构示例：Albatross Xzxt',
      subtitle:
        '基于 RV64 的模块化半导体 IP 设计范例——将确定性执行流水线与面向底层软件的显式协同仿真接口融为一体。',
      leadText:
        '天翁硅坊专注于可综合处理器 IP 模块与协同验证平台研发，而非晶圆制造或封装厂业务。Albatross Xzxt 作为旗舰架构示例，展示了如何在 TRL 4 阶段将自定义指令扩展、内存保护机制与 gooney-emu 追踪检查同步落地。',
      packageCaption:
        '架构概念视觉图 · 天翁硅坊核心业务为数字 RTL IP、仿真与验证工具链，不涉及晶圆代工或封装生产。',
      diagramTitle: 'Albatross Xzxt 协同架构拓扑（TRL 4）',
      diagramSubtitle: '点击下方子系统模块，查看 RTL 接口定义与协同仿真绑定机制。',
      subsystemsLabel: '子系统检视',
      coDesignLabel: '软件协同绑定',
      subsystems: [
        {
          id: 'compute',
          index: '01',
          name: 'RV64 + Xzxt 计算核心',
          summary: '集成 Albatross Xzxt 确定性控制扩展指令的模块化顺序 64 位 RISC-V 标量流水线。',
          details:
            '采用参数化 SystemVerilog 编写，确保执行可预测性与便捷集成。每次 RTL 迭代均通过 gooney-emu 测试向量对指令译码与提交阶段进行对比检查。',
          metrics: [
            { label: '基础指令集', value: 'RV64 + Xzxt' },
            { label: '当前成熟度', value: 'TRL 4 实验室 RTL' },
            { label: '译码一致性', value: '协同仿真校验' },
          ],
          coDesignHook: '与 gooney-emu 及 gooney-ringzero 共享同一套指令编码表与 CSR 定义。',
        },
        {
          id: 'interconnect',
          index: '02',
          name: '模块化总线与仲裁桥',
          summary: '兼容 AXI 的主从 RTL 封装桥，分离控制寄存器访问与突发 DMA 数据传输。',
          details:
            '使 SoC 集成团队无需改动核心流水线时序即可挂载定制存储控制器或外设 IP，并在仿真测试台中记录总线事务以分析延迟分布。',
          metrics: [
            { label: '接口规范', value: 'AXI 兼容总线' },
            { label: '仲裁机制', value: '优先级通道' },
            { label: '验证范围', value: '总线测试平台' },
          ],
          coDesignHook: '在 gooney-ringzero 驱动模板中映射为确定性 MMIO 地址区间。',
        },
        {
          id: 'rot',
          index: '03',
          name: '内存隔离与启动控制',
          summary: '基于物理内存保护（PMP）的硬件权限隔离与结构化复位启动移交机制。',
          details:
            '在引导初始化代码、零环驱动与非特权任务之间建立硬件边界，当前通过定向特权级切换与异常陷入（Trap）仿真套件持续验证。',
          metrics: [
            { label: '保护机制', value: 'RISC-V PMP' },
            { label: '特权模式', value: 'M / S / U 模式' },
            { label: '验证范围', value: 'Trap 与 CSR 测试' },
          ],
          coDesignHook: '异常向量布局与 gooney-ringzero 引导监控程序严格对齐。',
        },
        {
          id: 'telemetry',
          index: '04',
          name: '协同仿真追踪与调试端口',
          summary: '面向 Verilator / DPI-C 锁步比对的结构化指令提交与 CSR 状态导出接口。',
          details:
            '输出按周期索引的架构提交事件，使 RTL 仿真与 gooney-emu 软件运行之间的任何偏差均可精确锁定至具体指令与寄存器。',
          metrics: [
            { label: '追踪接口', value: 'Commit + CSR 日志' },
            { label: '调试协议', value: 'GDB / 仿真桩' },
            { label: '当前目标', value: 'RTL 与 FPGA 预备' },
          ],
          coDesignHook: '驱动持续验证流程中的 RTL 与 gooney-emu 自动比对检查。',
        },
      ],
    },
    software: {
      sectionIndex: '02. 协同软件栈',
      title: 'gooney-emu 与 gooney-ringzero',
      subtitle:
        '软件栈与处理器 IP 同步开发——当前服务于 TRL 4 阶段仿真、指令译码校验与裸机底层启动测试，提供社区版与企业版。',
      communityLabel: '社区版 (Community)',
      enterpriseLabel: '企业版 (Enterprise)',
      communityLicenseNote: '开源与高校研究评估 · 上游 gooney-r0 协议：MPL-2.0 · 社区议题追踪',
      enterpriseLicenseNote: '定制适配器、NDA 测试夹具与 SLA 由客户 SOW 合同单独约定',
      selectCommunityCta: '申请社区版资源包',
      selectEnterpriseCta: '预约需求沟通',
      matrixHeaders: {
        capability: '工程能力项',
        community: '社区版 (Community)',
        enterprise: '企业版 (Enterprise)',
      },
      stacks: {
        'gooney-emu': {
          id: 'gooney-emu',
          name: 'gooney-emu',
          tagline: '架构级仿真器与 RTL 协同验证测试平台',
          description:
            '在进入 FPGA 综合前即可开发并测试裸机固件、启动例程与 Albatross Xzxt 扩展指令。gooney-emu 提供快速架构仿真以及定向 RTL 比对接口。',
          architectureFocus: '宿主机：Linux x86_64 / ARM64 · GDB 远程调试桩 · 定向 RTL 译码与 CSR 比对',
          cliPreview: [
            '$ gooney-emu run --target rv64-xzxt --stage trl4-cosim \\',
            '    --firmware ./build/ringzero_boot.elf --check-decoder \\',
            '    --trace-out ./out/xzxt_commit.log',
            '[gooney-emu] 已加载 RV64 + Albatross Xzxt 测试台配置 (TRL 4)',
            '[gooney-emu] 译码与 CSR 一致性校验通过 (412 条测试向量)',
          ],
          communityHighlights: [
            '单核 RV64 + Albatross Xzxt 功能级指令仿真模型',
            '标准虚拟 UART、定时器与中断控制器外设',
            '支持 GDB 远程调试与无头 CLI 自动化回归脚本',
            '面向高校实验室、技术评审与独立研究者开放评估',
          ],
          enterpriseHighlights: [
            '面向定向 RTL 回归比对的 Verilator / DPI-C 锁步桥接接口',
            '可配置总线竞争与故障注入测试脚本套件',
            '面向合作方 SoC 评估的定制外设寄存器映射集成',
            '与天翁硅坊架构师直接开展联合工程对接',
          ],
          matrix: [
            {
              capability: '处理器与扩展模型',
              community: '单核 RV64 + Xzxt 功能仿真',
              enterprise: '多核配置 + DPI-C RTL 测试台桥接',
            },
            {
              capability: '外设与总线建模',
              community: '基础 I/O（UART、CLINT、PLIC）',
              enterprise: '定制 MMIO 外设与总线接口',
            },
            {
              capability: '验证与追踪输出',
              community: '指令提交日志与 GDB 调试桩',
              enterprise: 'RTL 自动比对与 VCD 波形钩子',
            },
            {
              capability: '故障与边界测试',
              community: '手动 CSR 与内存状态检查',
              enterprise: '脚本化 Trap 与故障注入测试集',
            },
            {
              capability: '技术支持与维护',
              community: '公开代码仓库与版本说明',
              enterprise: '阶段性工程 SOW 与补丁交付',
            },
          ],
        },
        'gooney-ringzero': {
          id: 'gooney-ringzero',
          name: 'gooney-ringzero',
          tagline: 'Gooney RingZero (gooney-r0) · Rust/Linux/Veryl 协同设计栈',
          description:
            '同时服务于内部 RV64 协同设计与固定范围客户点亮项目：包含 r0-kernel（Linux 配置审计）、r0-driver-gen（寄存器表转 C/DKMS 驱动框架）、r0-sim 与 r0-core（Verilator FFI 协同仿真）。',
          architectureFocus: '上游协议：MPL-2.0 · 核心组件：r0-kernel · r0-driver-gen · r0-sim · r0-core',
          cliPreview: [
            '$ r0-driver-gen --spec ./mmio_map.toml --out ./dkms-stub',
            '$ r0-kernel audit --config ./target/linux.config --report md',
            '$ r0-sim wire --core r0-core --backend verilator',
            '[gooney-r0] 已生成 C 驱动起步代码与 DKMS 目录 (MPL-2.0 上游)',
            '[gooney-r0] 协同仿真回归边界已导出 -> ./out/cosim.md',
          ],
          communityHighlights: [
            '上游 gooney-r0 工具链采用 MPL-2.0 开源协议',
            'r0-kernel：审计 Linux .config 编译标志与 DKMS 前置条件',
            'r0-driver-gen：基于 CSR/MMIO 寄存器规范生成起步代码框架',
            'r0-sim 与 r0-core：面向点亮与原型验证的参考接口',
          ],
          enterpriseHighlights: [
            '受客户 SOW 约束的定制适配器、NDA 测试夹具与整改冲刺',
            'Verilator ↔ 驱动协同仿真连线，附带明确通过/失败边界文档',
            '规范优先交付：仅需寄存器映射与中断说明，无需移交原始 HDL',
            '与内部 Albatross Xzxt 及 Deomedea 研发轨道保持清晰隔离',
          ],
          matrix: [
            {
              capability: '内核与 DKMS 审计',
              community: 'r0-kernel 开放 CLI 检查',
              enterprise: '1–2 周固定范围审计与整改报告',
            },
            {
              capability: '驱动框架生成',
              community: 'CSR/MMIO 参考示例',
              enterprise: '2–3 周 C/DKMS 起步代码与冒烟测试',
            },
            {
              capability: '协同仿真连线',
              community: 'r0-sim 与 r0-core 接口参考',
              enterprise: '2–4 周 Verilator ↔ 驱动 FFI 集成',
            },
            {
              capability: '许可与 IP 边界',
              community: 'MPL-2.0 上游开源工具链',
              enterprise: '定制适配器与 NDA 夹具由 SOW 约束',
            },
            {
              capability: '交付定位',
              community: '原型评估与自助学习',
              enterprise: '点亮与验证里程碑（非安全认证量产）',
            },
          ],
        },
      },
    },
    services: {
      sectionIndex: '03. 合同工程服务与验证',
      title: 'RISC-V 与 Linux 点亮合同服务',
      subtitle:
        '围绕 Gooney RingZero（gooney-r0）及 Rust/Linux/Veryl 协同设计栈提供固定范围工程服务——协助 FPGA、RISC-V 与嵌入式团队完成内核审计、DKMS 驱动脚手架生成及流片前协同仿真连线，无需移交原始 RTL。',
      contractHeading: '固定范围合同服务（基于 gooney-r0）',
      contractLead:
        '三项清晰界定周期与交付物的专项工程服务，在严守客户 IP 边界的前提下加速硬件与 Linux 点亮。',
      contractCtaLabel: '预约需求范围沟通',
      contractServices: [
        {
          id: 'kernel-audit',
          index: '01',
          title: '内核与 DKMS 点亮审计',
          duration: '1–2 周固定冲刺',
          tooling: 'r0-kernel',
          description:
            '使用 r0-kernel 审计目标 Linux .config 编译选项、内核模块构建前置条件，并输出可执行整改建议。',
          actionLabel: '咨询内核审计',
        },
        {
          id: 'driver-scaffold',
          index: '02',
          title: '寄存器映射驱动脚手架',
          duration: '2–3 周里程碑合作',
          tooling: 'r0-driver-gen',
          description:
            '使用 r0-driver-gen 将 CSR/MMIO 规范转化为起步 C 驱动、DKMS 目录结构及可复现冒烟测试框架。',
          actionLabel: '咨询驱动脚手架',
        },
        {
          id: 'cosim-wiring',
          index: '03',
          title: 'Verilator ↔ 驱动协同仿真连线',
          duration: '2–4 周集成交付',
          tooling: 'r0-sim & r0-core',
          description:
            '基于 r0-sim 与 r0-core FFI 绑定完成协同仿真接入，提供可复现回归步骤与清晰的通过/失败边界文档。',
          actionLabel: '咨询仿真连线',
        },
      ],
      ipHygieneHeading: '无需暴露客户 RTL 的协作方式',
      ipHygieneItems: [
        {
          title: '规范优先合作',
          description: '仅基于寄存器映射、中断说明与 DMA 布局开展工作，无需移交完整 HDL 源码。',
        },
        {
          title: '清晰授权边界',
          description: '上游 gooney-r0 工具链保持 MPL-2.0 协议；定制适配器、NDA 夹具与 SLA 由客户 SOW 明确约定。',
        },
        {
          title: '内部研发隔离',
          description: '旗舰 Albatross Xzxt（TRL-4 -> TRL-5/6）与 Deomedea 研发轨道与客户交付物严格分离。',
        },
      ],
      scopeNoticeTitle: '范围声明',
      scopeNoticeBody:
        '所生成的驱动、审计报告及协同仿真框架仅用于硬件点亮、验证与工程原型开发——不构成安全认证量产部署或流片签核交付。',
      validationHeading: 'RTL 验证与 FPGA 就绪范围（TRL 4）',
      validationLead:
        '针对内部 IP 研发与协同设计试点，我们将验证工作明确聚焦于译码测试、总线协议检查与确定性软硬件协同仿真，稳步推进 FPGA 原型落地。',
      labCaption: '硬件与软硬协同工程研发中心 · 马来西亚沙巴州亚庇',
      benchCaption: 'FPGA 原型验证与台架点亮准备环境',
      disciplines: [
        {
          index: '01',
          title: '译码器与指令集协同仿真测试',
          description:
            '在基础 RV64 与 Albatross Xzxt 扩展操作码上，逐指令比对 RTL 仿真行为与 gooney-emu 架构执行结果。',
          deliverable: '交付物：协同仿真回归日志与指令测试向量',
        },
        {
          index: '02',
          title: '断言检查与总线协议验证',
          description:
            '编写覆盖流水线冒险、复位时序、CSR 特权切换以及 AXI 兼容总线握手的 SystemVerilog 断言集。',
          deliverable: '交付物：断言验证套件与仿真覆盖率摘要',
        },
        {
          index: '03',
          title: 'FPGA 原型综合准备（TRL 4 -> 5）',
          description:
            '开展可综合性检查、时钟门控清理与逻辑资源评估，将验证通过的 RTL 模块导入 FPGA 开发板。',
          deliverable: '交付物：可综合 RTL 包与 FPGA 移植说明',
        },
        {
          index: '04',
          title: '底层固件协同设计对齐',
          description:
            '在硬件点亮前，将 gooney-ringzero 启动序列、中断分发与驱动接口直接与 RTL 寄存器行为对齐。',
          deliverable: '交付物：参考硬件抽象层与协同验证测试固件',
        },
      ],
      engagementHeading: '技术评估与协同设计合作（TRL 6 栈目标模式）',
      engagementStatusNote:
        '当前阶段：TRL 4（实验室仿真与译码协同验证）。以下合作结构展示了当 Albatross Xzxt、gooney-emu 与 gooney-ringzero 全面成熟后，我们计划在 TRL 6 阶段采用的目标协作模式。',
      engagementLead:
        '围绕已在相关环境中验证的成熟 Albatross Xzxt、gooney-emu 与 gooney-ringzero 全栈构建。专为精干的芯片设计团队打造——聚焦清晰的技术交付物与里程碑检查点，杜绝臃肿的服务层级或虚假的 24/7 全球支持承诺。',
      coherenceTitle: 'TRL 6 阶段的全栈协同优势',
      coherenceBody:
        '外部团队无需从零拼凑第三方仿真器、裸机测试框架与指令集扩展——可在 gooney-emu 上运行指令转译与扩展负载，在 gooney-ringzero 中验证零环特权行为，并在目标 FPGA 环境中同步检视 RTL 硬件表现。',
      engagementTracks: [
        {
          id: 'academic',
          index: '01',
          name: '学术与开放研究评估',
          audience: '高校实验室、科研人员与技术评审',
          description:
            '面向 Albatross Xzxt + gooney-emu + gooney-ringzero 架构理念、验证/基准测试方法及可复现协同设计流程的评估。',
          cadence: '异步反馈 / 定期评审节奏',
          actionLabel: '索取技术概览',
        },
        {
          id: 'pilot',
          index: '02',
          name: '架构与协同设计试点',
          audience: '硬件与系统工程研发团队',
          description:
            '横跨 gooney-emu、gooney-ringzero 与目标 FPGA 原型的实操技术评估——测试指令规则、零环交互与系统集成适配度。',
          cadence: '基于里程碑的同步检查点、共享测试集与明确交付物',
          actionLabel: '探讨试点范围',
        },
        {
          id: 'custom',
          index: '03',
          name: '定制 IP 与集成合作',
          audience: '验证试点匹配后需要定制适配的合作方',
          description:
            '面向特定场景的指令扩展调优、集成指导以及正式授权与商业合作洽谈。',
          cadence: '依据明确的工程里程碑与合约条款推进',
          actionLabel: '联系工程团队',
        },
      ],
    },
    roadmap: {
      sectionIndex: '04. 工程路线图',
      title: '从 TRL 4 迈向 FPGA 与 IP 交付',
      subtitle:
        '清晰透明的季度推进节奏：从当前 TRL 4 实验室仿真验证迈向 FPGA 原型点亮与合作方评估套件。',
      tracks: [
        { id: 'all', label: '全部轨道' },
        { id: 'ip', label: '处理器 IP' },
        { id: 'software', label: '软件栈' },
        { id: 'services', label: '验证与 FPGA' },
      ],
      milestones: [
        {
          id: 'm1',
          quarter: '2026 Q1',
          track: 'ip',
          trackLabel: '处理器 IP',
          title: 'RV64 + Albatross Xzxt 扩展指令与 RTL 基线',
          description:
            '在实验室仿真环境中完成初始指令编码规范与模块化 RTL 译码/执行流水线搭建（TRL 3 -> TRL 4）。',
          statusLabel: '已完成',
          deliverable: '指令规范草案与实验室 RTL 基线',
        },
        {
          id: 'm2',
          quarter: '2026 Q2',
          track: 'software',
          trackLabel: '软件栈',
          title: 'gooney-emu 与 gooney-ringzero 协同仿真测试台',
          description:
            '完成译码一致性校验脚本与基于 gooney-emu 运行的裸机启动/异常测试例程。',
          statusLabel: '运行中 (TRL 4)',
          deliverable: '社区版核心与协同测试台',
        },
        {
          id: 'm3',
          quarter: '2026 Q4',
          track: 'services',
          trackLabel: '验证与 FPGA',
          title: '定向 RTL 断言与基准测试套件扩展',
          description:
            '扩充 Verilator 回归测试用例、CSR 特权检查以及核心 IP 模块的确定性执行基准。',
          statusLabel: '推进中',
          deliverable: '验证套件与基准测试报告',
        },
        {
          id: 'm4',
          quarter: '2027 Q1',
          track: 'services',
          trackLabel: '验证与 FPGA',
          title: 'FPGA 比特流综合与板级点亮（TRL 5）',
          description:
            '将验证通过的 RV64 + Albatross Xzxt RTL 综合至目标 FPGA 开发板并启动 gooney-ringzero。',
          statusLabel: '规划中',
          deliverable: 'FPGA 比特流与硬件演示工程',
        },
        {
          id: 'm5',
          quarter: '2027 Q2',
          track: 'ip',
          trackLabel: '处理器 IP',
          title: '合作方 IP 评估套件与技术简报打包',
          description:
            '向早期设计合作伙伴提供可综合 RTL 模块、gooney-emu 集成测试台与验证文档。',
          statusLabel: '规划中',
          deliverable: '合作评估套件 (TRL 5/6)',
        },
      ],
    },
    news: {
      sectionIndex: '05. 新闻与技术简报',
      title: '来自沙巴的工程动态',
      subtitle:
        'Gooneymart Silicon Sdn Bhd（天翁硅坊）TRL 4 研发进展、软件发布及沙巴团队动态。',
      readMoreLabel: '阅读全文',
      closeLabel: '关闭文章',
      categories: [
        { id: 'all', label: '全部动态' },
        { id: 'silicon', label: '处理器 IP' },
        { id: 'software', label: '软件栈' },
        { id: 'sabah', label: '沙巴与公司动态' },
      ],
      articles: [
        {
          id: 'news-1',
          date: '2026年11月18日',
          category: 'silicon',
          categoryLabel: '处理器 IP',
          readTime: '阅读约 4 分钟',
          location: '马来西亚沙巴州亚庇',
          title: 'Albatross Xzxt 通过 TRL 4 指令译码与协同仿真校验阶段',
          excerpt:
            '模块化 RV64 扩展核心完成定向 RTL 与仿真器指令/CSR 比对测试，稳步迈向 FPGA 原型综合。',
          body: [
            'Gooneymart Silicon Sdn Bhd（天翁硅坊）近日在沙巴州亚庇研发中心完成了旗舰处理器 IP 架构 Albatross Xzxt 的新一轮 TRL 4 协同仿真验证。',
            '不同于将 RTL 设计与固件开发割裂进行的传统方式，团队在每次代码提交时均使用 gooney-emu 对 SystemVerilog RTL 的指令译码、特权异常陷入及 CSR 寄存器状态进行定向比对。',
            '随着核心指令集一致性在实验室仿真中确立，工程重心正转向可综合清理与资源基准评估，为下一步 TRL 5 FPGA 比特流点亮做好准备。',
          ],
        },
        {
          id: 'news-2',
          date: '2026年10月04日',
          category: 'software',
          categoryLabel: '软件栈',
          readTime: '阅读约 3 分钟',
          location: '马来西亚沙巴州亚庇',
          title: 'gooney-emu 与 gooney-ringzero 推出社区版与企业版双轨定位',
          excerpt:
            '面向马来西亚高校科研提供开放评估版本，同时为商业硬件团队提供定向协同仿真接口。',
          body: [
            '天翁硅坊正式梳理了配套软件栈 gooney-emu 与 gooney-ringzero 的双版本发布策略，贴合不同工程团队评估 RISC-V IP 的实际需求。',
            '社区版面向高校研究者与独立开发者开放评估（上游 gooney-r0 工具链采用 MPL-2.0 协议），涵盖仿真模型、基础虚拟外设与点亮参考代码。',
            '企业版则聚焦 Verilator / DPI-C 协同仿真桥接、定制外设建模以及合作评估期间与沙巴工程团队的直接联合调试支持。',
          ],
        },
        {
          id: 'news-3',
          date: '2026年08月22日',
          category: 'sabah',
          categoryLabel: '沙巴与公司动态',
          readTime: '阅读约 3 分钟',
          location: '马来西亚沙巴州亚庇',
          title: '立足沙巴构建可验证 RISC-V IP 研发能力',
          excerpt:
            '依托 Gooneymart Silicon 与天翁硅坊双品牌战略，将东马本土硬件软件人才融入全球芯片 IP 生态。',
          body: [
            '立足马来西亚沙巴州亚庇，Gooneymart Silicon Sdn Bhd（天翁硅坊）专注于半导体产业链中高度聚焦的技术环节：可验证处理器 IP、硬件仿真与底层系统软件。',
            '通过深耕数字 RTL IP、协同设计工具链与结构化验证，我们的精干工程团队得以避开重资产晶圆厂模式，直接与区域高校研究组及嵌入式硬件伙伴开展紧密合作。',
            '随着 FPGA 验证里程碑的推进，我们以英文与中文双语同步提供技术简报与合作对接。',
          ],
        },
      ],
    },
    contact: {
      sectionIndex: '06. SOW 与技术咨询',
      title: '预约需求范围沟通或索取技术简报',
      subtitle:
        '直接联系马来西亚沙巴州 Gooneymart Silicon Sdn. Bhd. (1708274-M)，咨询固定范围 gooney-r0 点亮冲刺、IP 技术简报或协同设计试点。',
      companyBadge: 'Gooneymart Silicon Sdn. Bhd. (1708274-M) · 天翁硅坊',
      addressTitle: '研发办公室',
      addressLines: [
        'Gooneymart Silicon Sdn. Bhd. (1708274-M)（天翁硅坊）',
        '马来西亚沙巴州亚庇（Kota Kinabalu, Sabah, Malaysia）',
        'RISC-V 与 Linux 点亮 · 协同软件栈 · 处理器 IP',
      ],
      scopeCallCta: '发送邮件至 gooneymart@gmail.com',
      githubCta: '访问 GitHub',
      directNote:
        '欢迎采用规范优先方式沟通：提供寄存器映射表、Linux 目标或集成里程碑即可，无需移交原始 HDL。',
      sendEmailFallback: '使用预填邮件发送至 gooneymart@gmail.com',
      fields: {
        name: '您的姓名',
        namePlaceholder: '例如：陈志明',
        organization: '所属机构 / 公司',
        organizationPlaceholder: '例如：沙巴微电子系统 / 高校实验室',
        email: '工作邮箱',
        emailPlaceholder: 'name@company.com',
        product: '服务或咨询主题',
        edition: '合作或版本范围',
        notes: '技术背景与关注问题',
        notesPlaceholder: '请简述您的 Linux 内核目标、寄存器规范、Verilator 协同仿真需求或评估节点...',
      },
      productOptions: [
        { value: 'kernel-audit', label: '内核与 DKMS 点亮审计（1–2 周 · r0-kernel）' },
        { value: 'driver-scaffold', label: '寄存器映射驱动脚手架（2–3 周 · r0-driver-gen）' },
        { value: 'cosim-wiring', label: 'Verilator ↔ 驱动协同仿真连线（2–4 周 · r0-sim / r0-core）' },
        { value: 'albatross-xzxt', label: 'RV64 + Albatross Xzxt IP 技术简报' },
        { value: 'gooney-emu', label: 'gooney-emu 架构仿真器' },
        { value: 'gooney-ringzero', label: 'Gooney RingZero (gooney-r0) 软件栈' },
        { value: 'validation-sla', label: '技术评估与协同设计合作' },
      ],
      editionOptions: [
        { value: 'enterprise', label: '固定范围合同 SOW / 试点' },
        { value: 'community', label: '学术与开放研究（MPL-2.0 上游）' },
        { value: 'validation-sla', label: '定制 IP 与验证专项范围' },
      ],
      submitLabel: '生成需求沟通邮件',
      validationErrors: {
        nameRequired: '请填写您的姓名。',
        orgRequired: '请填写所属机构或公司名称。',
        emailInvalid: '请输入有效的邮箱地址。',
      },
      confirmation: {
        title: '需求摘要已生成',
        message:
          '由于本站点为纯静态部署，请在下方点击按钮直接将预填内容发送至 gooneymart@gmail.com。',
        referenceLabel: '申请参考编号',
        resetLabel: '重新填写',
      },
    },
    footer: {
      tagline: 'RISC-V 与 Linux 点亮合同服务 · 可验证处理器 IP · 马来西亚沙巴',
      copyright: '© 2026 Gooneymart Silicon Sdn. Bhd. (1708274-M) · 天翁硅坊. 保留所有权利。',
      linksTitle: '架构与服务导航',
      presenceTitle: '沙巴研发基地',
    },
  },
};
