import type { WebsiteMessagesShape } from './types';

export const enGB = {
  site: {
    title: 'Kumwe — open-source CMS and application platform',
    description:
      'Kumwe unifies governed content, business data, workflows and delivery surfaces in one extensible open-source platform.',
    socialDescription:
      'Build content-rich, workflow-driven applications on one secure and extensible foundation.',
  },
  accessibility: {
    skipToContent: 'Skip to main content',
    openMenu: 'Open navigation',
    closeMenu: 'Close navigation',
    externalLink: 'Opens in a new tab',
    orbitalScene:
      'Decorative orbital view of Earth with satellites travelling in inclined paths around the globe.',
    reducedMotionScene:
      'Decorative static orbital view of Earth. Animation is paused because reduced motion is enabled.',
  },
  navigation: {
    home: 'Home',
    platform: 'Platform',
    studio: 'Studio',
    extensions: 'Extensions',
    clients: 'Clients',
    packages: 'Packages',
    roadmap: 'Roadmap',
    'open-source': 'Open source',
    docs: 'Docs',
    github: 'GitHub',
  },
  theme: {
    label: 'Appearance',
    system: 'System',
    light: 'Light',
    dark: 'Dark',
    active: 'Current theme',
  },
  language: {
    label: 'Language',
    current: 'English (UK)',
    available: 'Available',
    planned: 'Planned',
    plannedDescription: 'This language is part of the base locale plan but is not translated yet.',
  },
  common: {
    learnMore: 'Learn more',
    viewRepository: 'View repository',
    readDocumentation: 'Read the documentation',
    projectStatus: 'Project status',
    plannedProject: 'Planned — repository available, public API not yet shipped',
  },
  homeExperience: {
    trustLine: 'Open source · Apache 2.0',
    ecosystemTitle: 'Built to move together.',
    products: [
      {
        id: 'platform',
        title: 'App Core',
        description: 'The secure foundation for content, data and workflows.',
        href: '/platform/',
      },
      {
        id: 'studio',
        title: 'Studio',
        description: 'Edit content and arrange blocks inside Kumwe App.',
        href: '/studio/',
      },
      {
        id: 'extensions',
        title: 'Extension SDK',
        description: 'Build powerful extensions that integrate seamlessly.',
        href: '/extensions/',
      },
      {
        id: 'clients',
        title: 'Dart SDK + Clients',
        description: 'Dart SDK in development. Native clients planned.',
        href: '/clients/',
      },
    ],
  },
  packageDirectory: {
    eyebrow: 'PACKAGE DIRECTORY',
    title: 'Find the package behind a feature.',
    body: 'Open a repository for its API, release history and compatibility requirements. Check the versions your application uses before upgrading.',
  },
  repositoryStages: {
    beta: 'Beta',
    'in-development': 'In development',
    published: 'Published',
    planned: 'Planned',
  },
  repositoryGroups: {
    core: 'Core platform',
    tooling: 'Tooling and SDKs',
    client: 'Client ecosystem',
    foundation: 'Foundation contracts',
    'business-runtime': 'Business runtime contracts',
    delivery: 'Delivery contracts',
  },
  repositories: {
    app: {
      title: 'Kumwe App',
      summary: 'The v2 beta combines content publishing, business records and workflows.',
    },
    studio: {
      title: 'Kumwe Studio',
      summary: 'Create and edit content, layout and reusable types inside the App editor.',
    },
    'extension-sdk': {
      title: 'Extension SDK',
      summary: 'Define contributions, read manifests and inspect extension packages.',
    },
    conversion: {
      title: 'Conversion',
      summary: 'Exact money and quantity values with exchange-rate and unit provider interfaces.',
    },
    producer: {
      title: 'Producer',
      summary: 'Validate Studio compositions and render HTML and design-token CSS in PHP.',
    },
    'dart-sdk': {
      title: 'Dart SDK',
      summary: 'A development build for typed access to Kumwe services from Dart.',
    },
    client: {
      title: 'Flutter client',
      summary: 'The design for native desktop and mobile clients.',
    },
    engine: {
      title: 'Kumwe Engine',
      summary: 'Native decimal arithmetic, formula evaluation and canonical encoding.',
    },
    'kumwe-engine': {
      title: 'PHP engine extension',
      summary: 'The PHP binding for the native Kumwe Engine.',
    },
    'content-model': {
      title: 'Content model',
      summary: 'Content, revisions, translations and editorial workflows.',
    },
    'canonical-json': {
      title: 'Canonical JSON',
      summary: 'Deterministic JSON representation and conformance examples.',
    },
    localization: {
      title: 'Localisation',
      summary: 'Locale resolution, message catalogue and override contracts.',
    },
    'secret-envelope': {
      title: 'Secret envelope',
      summary: 'Portable contracts for bounded encrypted values and key metadata.',
    },
    sequence: {
      title: 'Sequence',
      summary: 'Document numbering formats, reset rules and allocation.',
    },
    idempotency: {
      title: 'Idempotency',
      summary: 'Replay-safe mutation and result-recovery contracts.',
    },
    audit: {
      title: 'Audit',
      summary: 'Actor-attributed audit event contracts.',
    },
    approval: {
      title: 'Approval',
      summary: 'Maker-checker and high-impact action approval contracts.',
    },
    automation: {
      title: 'Automation',
      summary: 'Durable job, retry and schedule contracts.',
    },
    integration: {
      title: 'Integration',
      summary: 'Event catalogues, payload validation and integration contracts.',
    },
    'conversion-extension': {
      title: 'Conversion extension',
      summary: 'Extension declarations for currency and unit conversion providers.',
    },
    computation: {
      title: 'Computation',
      summary: 'Native computation and canonical encoding adapters.',
    },
    'business-policy': {
      title: 'Business policy',
      summary: 'Business record and field policy contracts.',
    },
    'access-control': {
      title: 'Access control',
      summary: 'Capability and policy-decision contracts.',
    },
    'access-context': {
      title: 'Access context',
      summary: 'Explicit actor and access context for each operation.',
    },
    contribution: {
      title: 'Contribution',
      summary: 'Typed, owner-aware extension contribution contracts.',
    },
    'interface-standard': {
      title: 'Interface standard',
      summary: 'Semantic and accessible interface conformance contracts.',
    },
    'business-definition': {
      title: 'Business definition',
      summary: 'Versioned entity, field, relationship, view and action contracts.',
    },
    'business-schema': {
      title: 'Business schema',
      summary: 'Portable relational schema planning contracts.',
    },
    'record-values': {
      title: 'Record values',
      summary: 'Exact numeric normalisation and date and time semantics for record fields.',
    },
    'record-model': {
      title: 'Record model',
      summary: 'Immutable records, revisions, replay outcomes and scopes.',
    },
    'record-query': {
      title: 'Record query',
      summary: 'Bounded filtering, sorting, projection and pagination contracts.',
    },
    reporting: {
      title: 'Reporting',
      summary: 'Report definitions and projection contracts.',
    },
    navigation: {
      title: 'Navigation',
      summary: 'Navigation trees, records and persistence contracts.',
    },
    'administrator-contract': {
      title: 'Administrator contract',
      summary: 'Administrator surface and contribution contracts.',
    },
    'portal-contract': {
      title: 'Portal contract',
      summary: 'Authenticated portal surface and contribution contracts.',
    },
    'business-surface-contract': {
      title: 'Business surface contract',
      summary: 'Custom business action, view and field presentation contracts.',
    },
    transaction: {
      title: 'Transaction',
      summary: 'Transaction ownership and boundary contracts.',
    },
  },
  pages: {
    home: {
      metaTitle: 'Kumwe — open-source CMS and application platform',
      metaDescription:
        'Build governed content and business applications on one secure, extensible open-source platform.',
      hero: {
        eyebrow: 'ONE CORE · EVERY SURFACE',
        status: 'App v2 beta · Studio beta',
        title: 'Publish your world. Run your business. Extend everything.',
        titleLines: ['Publish your world.', 'Run your business.', 'Extend everything.'],
        summary:
          'A secure, extensible CMS and application platform for content, business data, workflows, integrations and digital experiences.',
        primaryAction: { label: 'Explore the platform' },
        secondaryAction: {
          label: 'View on GitHub',
          accessibleLabel: 'View on GitHub — Kumwe',
        },
      },
      sections: [
        {
          eyebrow: 'ONE SET OF RULES',
          title: 'Content and operations, connected by design.',
          body: 'Kumwe is both a modern CMS and a business application platform. Each surface calls the same application services, so policy, validation, workflow and audit do not drift between interfaces.',
          items: [
            {
              eyebrow: 'CONTENT',
              title: 'Publish with structure',
              description:
                'Manage pages, media, navigation, revisions and governed publishing workflows from a graphical administrator.',
            },
            {
              eyebrow: 'BUSINESS',
              title: 'Model real operations',
              description:
                'Declare typed entities, relationships, views, actions, approvals and reports without forcing business records into page content.',
            },
            {
              eyebrow: 'DELIVERY',
              title: 'Reach every surface',
              description:
                'Reuse authorised behaviour across administrator, portal, REST and OpenAPI, CLI, MCP, workers and schedules.',
            },
          ],
        },
        {
          eyebrow: 'EXTENSIBLE BY CONTRACT',
          title: 'Add capability without breaking the core.',
          body: 'Use the Extension SDK to declare what your extension adds. Kumwe checks package signatures, compatibility and ownership before it activates contributions.',
          note: 'The package directory links to the contracts behind content, business records and delivery.',
        },
        {
          eyebrow: 'BUILT IN THE OPEN',
          title: 'Follow development on GitHub.',
          body: 'The App v2 beta includes Studio for content authoring. Explore the source, review releases and follow work on the Dart SDK and planned native clients.',
        },
      ],
      closing: {
        title: 'Start with the working platform.',
        body: 'Run the full App demonstration, inspect the architecture and join the work from the public repository.',
        action: { label: 'Open Kumwe App' },
      },
    },
    platform: {
      metaTitle: 'Platform — Kumwe',
      metaDescription:
        'Explore Kumwe’s shared CMS and business application platform, delivery surfaces and operational foundations.',
      hero: {
        eyebrow: 'KUMWE APP',
        status: 'App v2 beta',
        title: 'Content and business, governed together.',
        summary:
          'One application core serves managed content and typed business records, then carries the same authority, policy and audit decisions to every supported interface.',
        primaryAction: { label: 'Run the demonstration' },
        secondaryAction: { label: 'Read App documentation' },
      },
      sections: [
        {
          eyebrow: 'TWO PLATFORMS, ONE CORE',
          title: 'A CMS without a business-runtime blind spot.',
          body: 'Pages, media, navigation and publishing remain first-class content models. Typed entities, relationships and operational records remain parallel first-class business models. Neither is reduced to the other.',
          items: [
            {
              title: 'Governed content',
              description:
                'Revisions, workflow states, media, navigation and templates support structured publishing experiences.',
            },
            {
              title: 'Typed operations',
              description:
                'Business definitions drive exact values, relational storage, policies, approvals, actions and reports.',
            },
            {
              title: 'Shared application services',
              description:
                'Delivery adapters present authorised use cases; they do not duplicate domain rules.',
            },
          ],
        },
        {
          eyebrow: 'CONSISTENT DELIVERY',
          title: 'Graphical when people need it. Machine-readable when systems do.',
          body: 'Administrator and portal interfaces, REST and OpenAPI, CLI commands, MCP tools, workers and the scheduler share the same use-case boundaries. A refusal on one surface cannot quietly become permission on another.',
        },
        {
          eyebrow: 'OPERATIONS MATTER',
          title: 'Portable, testable and recoverable foundations.',
          body: 'Kumwe supports MariaDB, MySQL and PostgreSQL through a portable persistence boundary, with durable jobs, migrations, signed extension packages, backup and restore procedures, and deployment acceptance.',
          note: 'Engineering controls support strong deployments; they do not by themselves confer a regulatory certification.',
        },
      ],
      closing: {
        title: 'See the complete working system.',
        body: 'The public App repository includes the quick start, architecture and operational guides.',
        action: { label: 'Open the App repository' },
      },
    },
    studio: {
      metaTitle: 'Studio — Kumwe',
      metaDescription:
        'Create content in Kumwe App, edit fields and layouts in Studio, save reusable types and preview saved revisions.',
      hero: {
        eyebrow: 'CONTEXTUAL AUTHORING',
        status: 'Studio beta · Integrated in App v2',
        title: 'Author in context. Stay with the work.',
        summary:
          'Open Content in Kumwe App to create a page or edit an existing item. Studio brings the fields, values and layout for that item into one workspace.',
        primaryAction: { label: 'View Studio' },
        secondaryAction: { label: 'Read the App authoring guide' },
      },
      sections: [
        {
          eyebrow: 'GET STARTED',
          title: 'Start blank or reuse a content type.',
          body: 'Choose New in Content. Start with a blank canvas or pick a type available to you. When you edit an existing item, Studio opens with its saved values and layout.',
        },
        {
          eyebrow: 'EDIT',
          title: 'Arrange blocks and fill in the details.',
          body: 'Define fields in Model, enter values in Content and arrange blocks on the canvas. You can insert blocks with the keyboard and expand the editor without leaving the item.',
        },
        {
          eyebrow: 'SAVE',
          title: 'Choose what to reuse.',
          body: 'Save item keeps a custom layout with that item. Other items using the same type keep their layouts. To share the design, choose Save as new type or Save new type version. The reusable design excludes the item’s values.',
          note: 'Check the confirmation before saving a layout change on a published item. The new layout goes live when you save.',
        },
        {
          eyebrow: 'PREVIEW AND DELIVERY',
          title: 'Check the saved revision.',
          body: 'Preview shows the revision accepted by App. Save your changes first. App checks permissions and manages publication, while Producer validates Studio compositions and renders them in PHP.',
        },
      ],
      closing: {
        title: 'Explore the Studio beta.',
        body: 'The App authoring guide covers supported controls and current limitations. The Studio repository contains the editor, examples and integration contracts.',
        action: { label: 'Explore Studio on GitHub' },
      },
    },
    extensions: {
      metaTitle: 'Extensions — Kumwe',
      metaDescription:
        'Build signed, governed Kumwe extensions with published SDK contracts and a shared application-service boundary.',
      hero: {
        eyebrow: 'EXTENSION ECOSYSTEM',
        status: 'Extension SDK published',
        title: 'Extend the platform. Keep one set of rules.',
        summary:
          'Define contributions with the Extension SDK, inspect your package and install a signed release in Kumwe App.',
        primaryAction: { label: 'Open the Extension SDK' },
        secondaryAction: { label: 'Read extension documentation' },
      },
      sections: [
        {
          eyebrow: 'GOVERNED CONTRIBUTIONS',
          title: 'A component joins the platform without becoming the platform.',
          body: 'Extensions can add routes, workspaces, navigation, templates, capabilities and domain contributions under explicit ownership. Disablement or trust loss removes executable contributions while preserving owned data by default.',
        },
        {
          eyebrow: 'SIGNED DELIVERY',
          title: 'Inspect, verify, activate.',
          body: 'Package admission covers archive safety, strict manifests, signatures, compatibility and contribution ownership before a release enters the immutable runtime generation.',
        },
        {
          eyebrow: 'PUBLIC TOOLING',
          title: 'Choose the package for your task.',
          body: 'The SDK handles extension contracts. Separate packages provide conversion tools and the PHP renderer used by Studio.',
          items: [
            {
              title: 'Extension SDK',
              description: 'Declare extensions, parse manifests and inspect archives.',
            },
            {
              title: 'Conversion',
              description:
                'Work with exact money and quantity values through rate and unit providers.',
            },
            {
              title: 'Producer',
              description: 'Validate Studio compositions and render HTML and CSS in PHP.',
            },
          ],
        },
      ],
      closing: {
        title: 'Build against the published boundary.',
        body: 'Start with the Extension SDK, then verify App’s current integration before depending on a capability.',
        action: { label: 'View the Extension SDK' },
      },
    },
    clients: {
      metaTitle: 'Clients — Kumwe',
      metaDescription: 'Explore the Dart SDK in development and plans for a native Flutter client.',
      hero: {
        eyebrow: 'CLIENT ECOSYSTEM',
        status: 'Dart SDK in development · Flutter client planned',
        title: 'Native clients, designed from the contract out.',
        summary:
          'The Dart SDK is under development. A native Flutter client for desktop and mobile is planned.',
        primaryAction: { label: 'View the client plan' },
        secondaryAction: { label: 'Explore the Dart SDK' },
      },
      sections: [
        {
          eyebrow: 'DOCS FIRST',
          title: 'Define behaviour before wrapping endpoints.',
          body: 'Client work begins with authentication, site context, capabilities, errors, concurrency, idempotency, pagination and lifecycle behaviour written as stable contracts. Generated convenience must not hide security semantics.',
        },
        {
          eyebrow: 'DART SDK',
          title: 'Try the development build.',
          body: 'The repository includes typed business models, site-specific requests, session handling and tests. The API can still change before the first stable release.',
        },
        {
          eyebrow: 'FLUTTER CLIENT',
          title: 'A planned native experience.',
          body: 'The client plan covers native targets. Kumwe’s existing administrator and portal remain the web interfaces.',
        },
      ],
      closing: {
        title: 'Review the direction while it is still being shaped.',
        body: 'The client repository describes the planned experience. The SDK repository tracks implementation and tests.',
        action: { label: 'Open the client repository' },
      },
    },
    packages: {
      metaTitle: 'Packages — Kumwe',
      metaDescription:
        'Find the published packages behind Kumwe’s content editor, business records, permissions and delivery surfaces.',
      hero: {
        eyebrow: 'MODULAR FOUNDATIONS',
        status: 'Published packages',
        title: 'Small contracts. One coherent platform.',
        summary:
          'Kumwe App uses versioned packages for content, permissions, exact record values and more. Each repository documents the part it provides.',
        primaryAction: { label: 'Browse Kumwe repositories' },
        secondaryAction: { label: 'See the roadmap' },
      },
      sections: [
        {
          eyebrow: 'FOUNDATION',
          title: 'Reusable behaviour below the application surface.',
          body: 'Content Model defines revisions, translations and editorial workflows. Other packages handle numbering, approvals, transactions, audit records and integrations. The PHP engine extension connects App to native computation.',
        },
        {
          eyebrow: 'BUSINESS RUNTIME',
          title: 'Typed records without turning core into an ERP.',
          body: 'Business Definition describes entities and fields. Record Values normalises exact numbers and dates. Record Model tracks revisions, while Record Query defines how callers filter and select data.',
        },
        {
          eyebrow: 'DELIVERY',
          title: 'Keep every surface aligned.',
          body: 'Shared contracts describe navigation, administrator and portal contributions, actions and views. App applies permissions when it presents each surface.',
        },
      ],
      closing: {
        title: 'Find more projects.',
        body: 'Explore the App, Studio, Producer, Extension SDK and native engine repositories alongside these packages.',
        action: { label: 'Browse all repositories' },
      },
    },
    roadmap: {
      metaTitle: 'Roadmap — Kumwe',
      metaDescription:
        'Track the App v2 beta, Studio authoring, published packages and plans for native clients and business modules.',
      hero: {
        eyebrow: 'PROJECT TRAJECTORY',
        status: 'App v2 beta · Stable release pending',
        title: 'Build the foundation before the modules.',
        summary:
          'App v2 is in beta. It combines content editing, business records and signed extensions. Follow the release notes for downloadable builds and the App status ledger for changes on the development branch.',
        primaryAction: { label: 'Read live App status' },
        secondaryAction: { label: 'View releases' },
      },
      sections: [
        {
          eyebrow: 'NOW',
          title: 'Test the App v2 beta.',
          body: 'Try the demonstration with your own workflows. The path to a stable release includes checking upgrades, recovery, database compatibility and consistent access decisions across the administrator, portal and APIs.',
        },
        {
          eyebrow: 'AUTHORING',
          title: 'Refine the editor inside App.',
          body: 'Studio already supports blank and reusable starts, editing existing items, saving layouts and previewing saved revisions. Work continues on canvas feedback, field controls and testing the full editing workflow in App.',
        },
        {
          eyebrow: 'CLIENTS',
          title: 'Test the Dart SDK before shipping native clients.',
          body: 'The Dart SDK has a development build with typed models and tests. The native Flutter client remains at the planning stage.',
        },
        {
          eyebrow: 'BUSINESS MODULES',
          title: 'Build on published packages.',
          body: 'The native engine and packages for definitions, record values, queries, approvals and reporting are available. Developers can use these foundations with the Extension SDK to build business modules.',
          note: 'Accounting, inventory, CRM and payroll are separate module projects outside the shared App runtime.',
        },
      ],
      closing: {
        title: 'Check the latest release evidence.',
        body: 'The App ledger tracks implementation and tests. Consult the release notes for the exact features and limitations of a published build.',
        action: { label: 'Open the App status ledger' },
      },
    },
    'open-source': {
      metaTitle: 'Open source — Kumwe',
      metaDescription:
        'Learn how Kumwe’s Apache 2.0 code, public development process and separate brand rights support an open ecosystem.',
      hero: {
        eyebrow: 'OPEN BY FOUNDATION',
        status: 'Apache License 2.0',
        title: 'Open foundations. Clear boundaries.',
        summary:
          'Kumwe code is free and open-source software under Apache 2.0. Use it, modify it and build open or proprietary extensions — with the licence, notices and separate brand rights kept clear.',
        primaryAction: { label: 'Explore the source' },
        secondaryAction: { label: 'Contribute to Kumwe' },
      },
      sections: [
        {
          eyebrow: 'PERMISSIVE CODE LICENCE',
          title: 'Build without a copyleft requirement.',
          body: 'Apache 2.0 permits use, modification and distribution in open or closed products, subject to its notice, attribution and other licence terms. Proprietary extensions are welcome.',
        },
        {
          eyebrow: 'PUBLIC ENGINEERING',
          title: 'Inspect the decisions and the evidence.',
          body: 'Source, issues, discussions, release status and ecosystem proposals live in public repositories. Status language distinguishes implemented behaviour from incomplete integration, proposals and plans.',
        },
        {
          eyebrow: 'BRAND AND WARRANTY',
          title: 'Open code does not transfer the name or logos.',
          body: 'The software is provided as-is under the licence. The Kumwe name and logos are not included in the code licence and remain subject to their separate rights.',
        },
        {
          eyebrow: 'STEWARDSHIP',
          title: 'Developed by Vast Development Method.',
          body: 'Kumwe is owned and developed by Vast Development Method Trading Pty Ltd, with contributions welcomed through the project’s public workflow.',
        },
      ],
      closing: {
        title: 'Read the repository licence before distributing.',
        body: 'The licence and notice files in each repository are the authoritative terms for that project’s code.',
        action: { label: 'View Kumwe on GitHub' },
      },
    },
  },
  footer: {
    summary: 'Open-source CMS and business application platform.',
    projectLinks: 'Project',
    legalLinks: 'Legal',
    copyright: '© 2022–2026 Vast Development Method Trading Pty Ltd.',
    licence: 'Code licensed under Apache 2.0.',
    trademark: 'The Kumwe name and logos are not part of the code licence.',
    madeWithLove: 'Made with love by Vast Development Method.',
  },
} as const satisfies WebsiteMessagesShape;

export type EnglishMessages = typeof enGB;
