export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image?: string;
  tech: string[];
  highlights: string[];
  github?: string;
  demo?: string;
  year: string;
  isPrivate?: boolean;
  /** Shown as a featured case study, in this order. */
  featured?: number;
  /** One-line proof points shown on the featured card. */
  metrics?: string[];
  problem?: string;
  role?: string;
  decisions?: string[];
  outcome?: string;
}

const allProjects: Project[] = [
    {
      id: 'nordcipher',
      title: 'NordCipher.se & NordCipher IDE',
      tagline: 'My side-business site plus an AI orchestration IDE: draw multi-agent workflows, run them on free LLM tiers with automatic fallback and watch every step live.',
      description:
        'NordCipher is the name I use for projects on the side. NordCipher.se is a bilingual (Swedish/English) static site in HTML, CSS and GSAP on Cloudflare Pages, with a separate project-spec form app. The main build is NordCipher IDE, a tool for building AI agents visually. You drag agents, tools, conditions and human approvals onto a React Flow canvas, and the graph is compiled to LangGraph and run on the FastAPI backend, with every event streamed to the editor over WebSocket. A provider router chains the free tiers of Groq, Gemini, OpenRouter and Cloudflare Workers AI, so when one quota runs out the next provider carries on. Each run has a live trace, a Gantt timeline, logs, metrics and a debugger for graph state. Workflows can also be edited as YAML. It ships as a Windows desktop app with accounts, teams, admin, MCP servers as tools, local models through Ollama, a terminal and a Git panel.',
      image: '/nordcipher-ide.jpg',
      tech: ['LangGraph', 'FastAPI', 'Python', 'Next.js 15', 'React Flow', 'TypeScript', 'SQLAlchemy', 'WebSockets', 'Ollama', 'MCP', 'Cloudflare Pages', 'GSAP'],
      highlights: [
        'Visual editor with Start, Agent, Tool, Condition, Human-in-the-loop and End nodes, undo/redo and a Monaco YAML view',
        'Graph compiled to LangGraph: parallel branches, joins, conditions, loops, interrupt() for human approval and checkpointing',
        'Provider router with fallback chain, proactive rate-limit checks, cooldown on 429 and self-healing when free models are retired',
        'Live run trace, Gantt timeline, logs, latency/TTFT/token metrics and a graph-state debugger',
        'Evals (contains, regex, LLM-as-judge), versioned snapshots and encrypted API keys',
        'Accounts (scrypt + httpOnly sessions, Google sign-in), teams, roles and an AI usage console for admins',
        'External MCP servers become tool nodes; Gmail automation drafts replies through a workflow',
        'Windows desktop app; 97 backend tests',
        'NordCipher.se: bilingual static site with hreflang, sitemap and GSAP animations on Cloudflare Pages',
      ],
      demo: 'https://nordcipher.se',
      year: '2026',
      isPrivate: true,
      featured: 3,
      metrics: ['LangGraph + FastAPI', 'Free-tier LLM fallback', '97 backend tests'],
      problem:
        'Building and debugging multi-agent LLM workflows usually means writing glue code, paying per token and guessing what each agent actually did.',
      role: 'Solo project: the NordCipher.se site and the IDE end to end, from React Flow editor and FastAPI/LangGraph engine to provider router and Windows app.',
      decisions: [
        'The canvas compiles to a LangGraph graph rather than a custom runner, which gives parallel branches, loops, checkpointing and interrupt() for human approval.',
        'A provider router chains four free tiers, checks rate limits before calling and cools down on 429, so a run keeps going when one quota runs out.',
        'SQLite by default with Postgres through DATABASE_URL, and own scrypt + session auth, so it starts with no Docker and no third-party accounts.',
      ],
      outcome:
        'The demo goes from a blank workflow to a sourced report in about a minute: two agents, a live trace, 6,137 tokens and $0 in API fees. Ships as a Windows app with 97 backend tests.',
    },
    {
      id: 'vanirix-orbital-command',
      title: 'Vanirix Orbital Command',
      tagline: 'Tools platform for SEO, analytics and business intelligence, built as Full-Stack Developer & CTO at Vanirix.',
      description:
        'Vanirix Orbital Command is the tools platform of Vanirix, an early-stage startup where I am Full-Stack Developer and CTO. It gathers more than 25 tools in one place: SEO Intelligence, Site Intelligence, Keyword Explorer, BI Studio, Visitor Lab, Conversion Lab, Lead Intelligence, Competitor Radar, CrUX Pulse and more. BI Studio lets you import datasets, profile their columns and build dashboards from configurable chart tiles. Plans are sold through a built-in store, and access is controlled by a role-based permission matrix stored in the database, so every tool has its own permission and every page, API route and socket checks it. Teams get their own workspaces with calendars, tasks, notes, projects and video meetings next to the tools. Built with Next.js 15, React 19 and TypeScript on PostgreSQL with Drizzle, with AI features on the Anthropic API.',
      image: '/vanirix-orbital-command.jpg',
      tech: ['Next.js 15', 'React 19', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Tailwind CSS', 'WebSockets', 'Anthropic API', 'GSAP', 'Vitest', 'Railway'],
      highlights: [
        '25+ tools for SEO, analytics, BI, conversion and sales leads in one platform',
        'BI Studio: dataset import, column profiler and a configurable dashboard grid',
        'Role-based permission matrix in the database, enforced on every page, API route and socket',
        'Store with plans and tool kits, plus usage tracking for staff',
        'Team workspaces with calendars, tasks, notes, projects and video meetings',
        'AI features built on the Anthropic API',
        '60+ Vitest test files covering auth, billing, BI and the tools',
        'Deployed on Railway with schema migrations and health checks on start',
      ],
      demo: 'https://vanirix.com',
      year: '2026',
      featured: 1,
      metrics: ['25+ tools', '60+ test files', 'Role-based access'],
      problem:
        'Bring SEO, site analytics, BI and lead tracking into one product, so a team works from one login and one set of data instead of a stack of separate tools.',
      role: 'Full-Stack Developer & CTO. I lead development: architecture, data model, permissions, UI, tests and deployment.',
      decisions: [
        'Permissions live in the database as a matrix, one permission per tool, so roles change without code changes and every page, API route and socket checks the same source of truth.',
        'Next.js with server-side checks on every route rather than client-side guards, so hiding a button is never the only protection.',
        'Schema migrations and health checks run on start, so a broken deploy fails fast on Railway instead of serving errors.',
      ],
      outcome:
        '25+ tools in one platform with team workspaces, a store with plans and AI features on the Anthropic API, covered by 60+ Vitest test files.',
      isPrivate: true,
    },
    {
      id: 'kulor-ruta',
      title: 'Kulör & Ruta',
      tagline: 'A video editor with node-based colour grading and a game-style screen recorder, two desktop apps built around FFmpeg.',
      description:
        'Two companion Windows desktop apps covering capture and post-production. Ruta is a screen recorder in C# on .NET 10: it captures the desktop through DXGI Desktop Duplication and WASAPI, then encodes with NVENC through FFmpeg. It has a click-through FPS overlay, global hotkeys, screenshots, frame time benchmarks and an instant replay buffer that keeps the last minutes in a ring of segments on disk. Kulör is a video editor built with Electron, React and WebGL2, with a multi-track timeline, keyframes, titles, a serial colour node chain with curves, qualifiers and masks, video scopes, an audio mixer and export to H.264, H.265, ProRes and DNxHR. The core design decision in Kulör is one compositor: preview and export draw through the same shader, so a grade looks the same in the file as on screen, and the end-to-end test proves it by comparing exported frames with the preview. Both apps were profiled on an older 8-core CPU, where moving colour conversion out of FFmpeg took Kulör\'s 1080p export from 7.5 to about 28 fps and let Ruta record and buffer replay at the same time without dropped frames.',
      image: '/kulor-ruta.jpg',
      tech: ['C#', '.NET 10', 'Desktop Duplication', 'WASAPI', 'NVENC', 'FFmpeg', 'TypeScript', 'React', 'Electron', 'WebGL2', 'GLSL', 'Vitest'],
      highlights: [
        'Kulör: one WebGL2 compositor for preview and export, in 16-bit float so a grade can recover values past white',
        'Serial node grading with lift, gamma, gain, curves, HSL qualifier and power windows, plus waveform, parade, vectorscope and histogram',
        'Timeline with linked audio, trim, split, ripple delete, snapping, keyframes, dissolves and undo, written as pure functions',
        'Titles with presets, outline, shadow and entrance animations, drawn sharp at any export resolution',
        'Automatic proxies for formats the preview engine cannot play, while export always uses the original file',
        'Ruta: constant frame rate capture with reference-counted frames, so a slow encoder never drifts video against audio',
        'Records to MKV and remuxes to MP4, so a crash mid-recording does not lose the file',
        '48 unit tests and 62 end-to-end checks in real Electron, with real mouse input and frame-exact export comparison',
      ],
      github: 'https://github.com/ManaInfectedRP/Kulor-Ruta',
      year: '2026',
      featured: 4,
      metrics: ['Export 7.5 → 28 fps', '110 automated checks', 'C# + Electron'],
      problem:
        'Colour grades often look different in the exported file than in the preview, and screen recorders drift audio against video when the encoder falls behind.',
      role: 'Designed and built both apps: the C# capture engine, the Electron/React editor, the GLSL shaders and the test suite.',
      decisions: [
        'One compositor: preview and export draw through the same WebGL2 shader, and an end-to-end test compares exported frames with the preview to prove it.',
        'Constant frame rate capture with reference-counted frames, so a slow encoder never drifts the video against the audio.',
        'Record to MKV and remux to MP4 afterwards, so a crash mid-recording does not lose the file.',
      ],
      outcome:
        'Profiling on an older 8-core CPU and moving colour conversion out of FFmpeg took 1080p export from 7.5 to about 28 fps. 48 unit tests and 62 end-to-end checks in real Electron.',
    },
    {
      id: 'escape-room-platform',
      title: 'Escape Room Platform',
      tagline: 'Multiplayer web escape room on .NET 10, ASP.NET Core, Blazor and SignalR, with rooms rendered in first-person 3D.',
      description:
        'A multiplayer web escape room where players enter a virtual room, investigate objects, solve interlocking puzzles, collect items and find the exit before the clock runs out. The point is not one escape room but a platform: the engine knows how to run a room, not what the room is, so each of the three shipped rooms is a single JSON file that defines its puzzles, dependency graph and 3D layout together. Rooms are walked around in first person with Three.js, drawing modelled .glb assets where they exist and blockout primitives where they do not, so a room is playable before any art is finished. The server is the referee: solutions never leave it, the clock is computed server-side, and unique database indexes refuse a puzzle solved twice or a hint charged twice. Room definitions are validated on load and a test plays every shipped room to its exit, so a broken dependency graph fails the build.',
      image: '/escape-room.jpg',
      tech: ['C#', '.NET 10', 'ASP.NET Core', 'Blazor Server', 'SignalR', 'EF Core', 'SQLite', 'Three.js', 'Docker'],
      highlights: [
        'Content-driven engine: a room is one JSON file, validated on load and rejected with a list of problems',
        'Real-time multiplayer over SignalR, one solve reaches every player’s 3D view',
        'Server-authoritative clock, score, inventory and puzzle state, solutions never serialised to the client',
        'First-person Three.js renderer with GLB assets and blockout fallbacks, holding no game rules',
        'Unique indexes make the database refuse a duplicate solve or hint charge, not just the code above it',
        'Clean layering: Domain / Application / Infrastructure / Api / Web',
        '95 tests, including every shipped room played start to finish and 3D layout checks',
        'Docker Compose setup and a run script that supervises both processes',
      ],
      github: 'https://github.com/ManaInfectedRP/EscapeRoomDotnet',
      year: '2026',
      featured: 2,
      metrics: ['95 tests', '.NET 10 + SignalR', 'Clean Architecture'],
      problem:
        'Build a platform for multiplayer escape rooms rather than one hard-coded room, where players cannot cheat by reading the client.',
      role: 'Designed and built the engine, the ASP.NET Core server, the Blazor and Three.js client and the tests.',
      decisions: [
        'A room is one JSON file (puzzles, dependency graph and 3D layout), validated on load, so a new room needs no code.',
        'The server is the referee: solutions never leave it and the clock is computed server-side.',
        'Unique database indexes refuse a double solve or a double hint charge, so a race between two players cannot corrupt the score.',
      ],
      outcome:
        'Three shipped rooms. 95 tests, including one that plays every room to its exit, so a broken room fails the build.',
    },
    {
      id: 'system-monitor',
      title: 'System Monitor',
      tagline: 'Task Manager-style Windows desktop app in C# and WPF, live CPU, RAM, GPU, disk and network monitoring.',
      description:
        'A Task Manager-style desktop app for Windows, built in C# and WPF following MVVM. Shows CPU, RAM, GPU, disk and network usage in real time, with 60-second sparkline history graphs and green/yellow/red load coloring. The process list carries PID, CPU %, RAM, disk I/O and per-process GPU usage, with search, sort, launch, kill/force-kill, "open file location" and a details window. A disk tab scans in the background to surface the 10 largest folders anywhere on a drive. GPU and disk/network figures read directly from Windows performance counters, the same mechanism Task Manager itself uses, so no admin rights are needed for core functionality. Settings include launch-at-startup, forcing the dedicated GPU per app, and exporting the last 60 seconds of metrics to CSV.',
      image: '/systemmonitor-logo.png',
      tech: ['C#', '.NET 9', 'WPF', 'MVVM', 'Windows Performance Counters', 'ETW'],
      highlights: [
        'Real-time CPU, RAM, GPU, disk and network monitoring with 60s sparkline history',
        'Process list: PID, CPU %, RAM, disk I/O, per-process GPU usage, search/sort/kill/launch',
        'Background disk scanner surfaces the 10 largest folders on any drive',
        'GPU usage and VRAM read from Windows performance counters, same source as Task Manager',
        'No admin rights required for core features',
        'CSV export of the last 60 seconds of metrics',
        'Clean MVVM split: Models / Services / ViewModels / Views / Controls',
      ],
      github: 'https://github.com/ManaInfectedRP/System-Monitor',
      year: '2026',
    },
    {
      id: 'unseen-worlds-unveiled',
      title: 'Unseen Worlds Unveiled',
      tagline: 'Dependency-free Cloudflare Worker site for an indie game studio I co-founded.',
      description:
        "Public site for Unseen Worlds Unveiled (uWu), an indie game studio with four co-founders, where I'm Co-Founder. Built as a static, framework-free site, no build step, no npm install, served by a Cloudflare Worker with static assets, plus a small Worker route for the contact form. Game and news pages are scaffolded from a shared template by a Node build script and never overwritten once hand-edited. A second script generates the SEO block for every page, canonical, Open Graph, Twitter tags, JSON-LD, by reading the rendered HTML back rather than duplicating content into a table, and regenerates robots.txt and the sitemap on every run.",
      image: '/uwu-logo.webp',
      tech: ['HTML', 'CSS', 'JavaScript', 'Cloudflare Workers', 'Wrangler', 'Resend', 'GA4'],
      highlights: [
        'Co-Founder, one of four founders behind the studio and its games',
        'Zero-dependency static site: no build step, opens straight from disk',
        'Cloudflare Worker serves static assets and routes /api/contact',
        'Game and news pages scaffolded from a shared template, edits preserved on rebuild',
        'Contact form validated server-side and relayed via Resend, with a honeypot and HTML-escaped output',
        'Generated SEO block per page, canonical, Open Graph, JSON-LD, sitemap and robots.txt',
        'GA4 conversion events for CTA clicks, store links, trailer plays and form funnel drop-off',
        'View Transitions API for page transitions, fully disabled under prefers-reduced-motion',
      ],
      demo: 'https://unseenworldsunveiled.com',
      year: '2026',
      isPrivate: true,
    },
    {
      id: 'Kodstigen',
      title: 'Kodstigen.se',
      tagline: 'A modern programming learning platform, TypeScript + React + Vite, with courses, lessons, quizzes, XP and streaks.',
      description:
        'Students pick learning paths in C++, Python, JavaScript, TypeScript, or Node.js, enroll in courses, complete lessons, pass quizzes with gamification.',
      tech: ['React', 'TypeScript', 'Vite'],
      highlights: [
        'Learning paths for C++, Python, JavaScript, TypeScript, and Node.js',
        'Courses, lessons, quizzes, XP, and daily streak progression',
        'Private repository',
      ],
      demo: 'https://www.Kodstigen.se',
      year: '2026',
      isPrivate: true,
    },
    {
    id: 'counting-arrays',
    title: 'Counting Arrays, Problem Solving',
    tagline: 'Div2 D / Div1 B competitive programming problem solved with DP + prefix-sum optimisation.',
    description:
      'Competitive programming solution for counting arrays of length n with elements in [1, M] that have exactly K left-to-right maxima, output modulo 10⁹+7. The brute-force O(Mⁿ) is hopeless at contest constraints, and a naïve Stirling-number approach breaks when M < n and ignores repeated elements. The accepted O(n·K·M) solution builds a 2-D DP over (position, maxima-count, current-max-value) and collapses the inner O(M²) "new maximum" transition, summing over all smaller prior maxima, into an O(M) prefix-sum pass. Includes a brute-force validator and a randomised test-case generator for stress testing.',
    tech: ['Python', 'Dynamic Programming', 'Combinatorics', 'Prefix Sums', 'NumPy'],
    highlights: [
      'Div2 D / Div1 B difficulty, nontrivial DP with a prefix-sum key insight',
      'Three-attempt journey: brute force TLE → Stirling WA → optimised AC',
      'O(n·K·M) accepted solution using prefix-sum to cut O(M²) transition to O(M)',
      'Brute-force validator (solution_bf.py) for correctness checks on small inputs',
      'Randomised generator for stress testing edge cases and large inputs',
      'All 7 hand-crafted test cases pass, including 500×500 stress inputs',
    ],
    github: 'https://github.com/ManaInfectedRP/Counting-Arrays-ProblemSolving',
    year: '2026',
  },
  {
    id: 'sebbes-kokbok',
    title: 'Sebbes Kokbok',
    tagline: 'Bilingual recipe collection, 45 dishes across Swedish, Korean, Chinese & Japanese cuisines.',
    description:
      'A personal recipe showcase built with React + Vite, featuring 45 recipes spanning four cuisines: Swedish husmanskost, Korean royal court cuisine, Chinese home cooking, and Japanese everyday classics. The single-page app has a scroll-driven layout with recipe cards grouped by cuisine, click-through modals with full recipe details, and a language toggle between English and Swedish. Native scripts (Hangul, Hanzi, Kanji/Kana) are preserved in recipe names. Containerised with a multi-stage Docker build and deployed as a static site on Render via Nginx.',
    tech: ['React', 'Vite', 'JavaScript', 'Node.js', 'Express', 'Docker', 'Nginx', 'Render'],
    highlights: [
      '45 recipes across Swedish, Korean, Chinese and Japanese cuisines',
      'Bilingual UI, full English/Swedish language toggle',
      'Native script preservation: Hangul, Hanzi, Kanji/Kana',
      'Scroll-driven layout with cuisine-grouped cards and detail modals',
      'Multi-stage Docker build served via Nginx on Render',
    ],
    github: 'https://github.com/ManaInfectedRP/Sebbes-kokbok',
    demo: 'https://sebbes-kokbok.onrender.com',
    year: '2026',
  },
  {
    id: 'Time-Converter',
    title: 'Time Converter',
    tagline: 'Real-time clock for 600+ IANA timezones, search, filter, and copy in one click.',
    description:
      'Browser-based timezone utility that displays live clocks for every IANA timezone, no build step, no backend, no dependencies. The page auto-updates every second using the native Intl.DateTimeFormat API. You can search by city, region, or country, or narrow down with region-based filters (Africa, Americas, Asia, Australia, Europe, Pacific). Each timezone card shows the current time, UTC offset, and a relative difference from your local clock (e.g. "+5:30h from you"), plus day badges when a zone is a full calendar day ahead or behind. A one-click copy button puts the time, date, and timezone name onto the clipboard. Deployed as a static file on Render, open the HTML and it just works.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Intl API', 'Render'],
    highlights: [
      'Live clocks for 600+ IANA timezones, updated every second',
      'Search by city, region, or country with instant filtering',
      'Region-based filter buttons: Africa, Americas, Asia, Australia, Europe, Pacific',
      'UTC offset and relative time difference ("+5:30h from you") per card',
      'Day badges for zones a full calendar day ahead or behind',
      'One-click clipboard copy of time, date, and timezone name',
      'Zero dependencies, pure vanilla HTML/CSS/JS, no build step required',
    ],
    github: 'https://github.com/ManaInfectedRP/Time-Converter',
    demo: 'https://time-converter-xi16.onrender.com',
    year: '2026',
  },
  {
    id: 'song-studio',
    title: 'Song Studio',
    tagline:
      'Desktop app that turns a one-line idea into a full song, lyrics, vocals & instrumentation.',
    description:
      'Python desktop app that takes a free-form song concept ("a devil who fell in love with a fiery angel") and produces a finished mixed track. Generates structured lyrics with verses, choruses, bridge and outro, then renders audio through one of two backends: a fully-local pipeline (Meta MusicGen + Suno Bark + custom mixer) or a cloud singing path via the Suno API. Per-section regeneration lets you reroll any verse without touching the rest, and a custom Tkinter UI with animated gradient + particle layer ties it together.',
    tech: [
      'Python',
      'OpenAI API',
      'MusicGen',
      'Suno Bark',
      'Suno API',
      'PyTorch',
      'customtkinter',
      'NumPy / SciPy',
    ],
    highlights: [
      'Two audio backends: local (MusicGen + Bark) or Suno cloud singing',
      'Per-section regenerate, rewrites one verse, preserves the rest',
      'Live song-length estimator that matches the actual chunker',
      'Custom animated-gradient UI with player bar & 0–100% progress',
      'Rotating debug log truncated each run for focused sessions',
      'CUDA-aware: ~30s per song on GPU vs 5–15min on CPU',
    ],
    year: '2026',
    isPrivate: true,
  },
  {
    id: 'PodPlayer-AI',
    title: 'PodPlayer AI',
    tagline: 'Full-stack podcast & audiobook platform, PWA + React Native app sharing one FastAPI backend.',
    description:
      'A production podcast and audiobook platform built as both a Progressive Web App and a React Native (Expo) mobile app, connected to a shared FastAPI backend. Supports full audio/video streaming with background playback and offline downloads, AI-generated playlists (including Calendar Picks that pulls from the user\'s calendar), and a Creator Hub with analytics, Flash Drop announcements, and RSS podcast import. The platform includes an in-app PodCoin economy with 11 unlockable themes, avatar frames, and paywalled episode/podcast credits, plus a gamification layer of XP, levels, streaks, and achievement badges.',
    tech: [
      'React 18',
      'TypeScript',
      'React Native',
      'Expo SDK 54',
      'Zustand',
      'FastAPI',
      'MongoDB',
      'Tailwind CSS',
      'Vite',
      '@tanstack/react-virtual',
    ],
    highlights: [
      'Audio/video streaming with background playback, lock-screen controls, and offline downloads',
      'AI playlists, "Made For You" and Calendar Picks built from the user\'s upcoming events',
      'Creator Hub with episode analytics, Flash Drop recorder, and direct RSS podcast import',
      'In-app PodCoin store: 11 themes, avatar frames, and paywalled content unlocks',
      'Gamification, XP, levels, streaks, and achievement badges per user account',
      'Episode collections, timestamped bookmarks, voice notes, and full listening history',
      'Virtualised episode lists (react-virtual) supporting 500+ episode catalogs without jank',
      'PWA (web) and React Native (mobile) sharing one FastAPI/MongoDB backend',
    ],
    year: '2026',
    isPrivate: true,
  },
  {
    id: 'work-searcher',
    title: 'WorkSearcher',
    tagline:
      'Swedish job aggregator, React dashboard + FastAPI backend, AI-scored postings.',
    description:
      'Full-stack job-search dashboard that aggregates Swedish job listings from JobTech / Arbetsförmedlingen, Adzuna, Greenhouse and Lever ATS feeds. A FastAPI backend orchestrates fetch → MinHash LSH near-duplicate removal → location/title filtering → optional OpenAI enrichment that produces a per-job summary and a relevance score using Structured Outputs. The React frontend lets you search by role and city and renders the deduped, scored results in a single table. Connector pattern makes adding new sources a one-file change.',
    tech: [
      'React',
      'FastAPI',
      'Python',
      'PostgreSQL',
      'OpenAI gpt-4o-mini',
      'MinHash LSH',
      'Docker',
    ],
    highlights: [
      'Pluggable connector protocol, JobTech, Adzuna, Greenhouse, Lever',
      'MinHash LSH near-duplicate removal across sources',
      'Per-job summary + relevance score via OpenAI Structured Outputs',
      'EN→SV translation pass for foreign listings',
      'pytest-covered backend with async connector tests',
    ],
    github: 'https://github.com/ManaInfectedRP/WorkSearcher',
    demo: 'https://worksearcher-web.onrender.com',
    year: '2026',
      metrics: ['4 job sources', 'LLM scoring', 'Live demo'],
      problem:
        'Swedish job ads are spread across Arbetsförmedlingen, Adzuna and company ATS feeds, and the same ad is often posted in several places.',
      role: 'Built the connectors, the FastAPI pipeline, the OpenAI enrichment and the React dashboard.',
      decisions: [
        'Each source is a connector behind one interface, so adding a source is a one-file change.',
        'MinHash LSH removes near-duplicates before any LLM call, so each job is only summarised and scored once.',
        'OpenAI Structured Outputs return a typed summary and relevance score instead of free text that has to be parsed.',
      ],
      outcome:
        'One deduplicated, scored list across four sources, with pytest-covered async connectors and a live demo.',
  },
  {
    id: 'sebbe-pygame',
    title: 'SebbePyGame',
    tagline:
      'Endless wave survival ARPG in Python, 15 spells, support gems, deep skill tree.',
    description:
      'Top-down wave-survival action RPG built with Python 3.11 and Pygame. Auto-cast spell system with 15 unique abilities, a 3-slot support-gem socket per spell that modifies behaviour, a passive skill tree, 12-slot equipment, crafting bench, and breach events. Enemies span chasers, rangers, elemental elites, mirror-reflect, vortex-placers and aura supports. Bosses every 50 waves, milestone bosses every 250 waves. Auto-saves to JSON after loot drops.',
    tech: ['Python 3.11', 'Pygame', 'JSON Save', 'Game Design'],
    highlights: [
      '15 auto-cast spells with 3 support-gem socket slots each',
      'Passive skill tree + 12-slot equipment + crafting',
      'Continuous wave scaling, breach events, milestone bosses',
      'Status effects: Burn / Freeze / Shock / Bleed',
      'Auto-save to savegame.json with seamless reload',
    ],
    year: '2025',
    isPrivate: true,
  },
  {
    id: 'sebbe-x-claude',
    title: 'SebbeXClaude',
    tagline: 'Strategy game inspired by Hearts of Iron IV, built in Python + Pygame.',
    description:
      'Strategy game inspired by Hearts of Iron IV. Built in Python with Pygame, structured around a screen state machine (Lobby → Game → Results) and a built-in map editor for designing custom scenarios. Includes its own map data format, unit and projectile systems, and persistent save data. A personal exploration of how grand-strategy mechanics can be expressed in a lightweight 2D engine.',
    tech: ['Python', 'Pygame', 'Map Editor', 'State Machine', 'JSON Save'],
    highlights: [
      'HoI4-inspired strategy gameplay',
      'Built-in map editor for custom scenarios',
      'Lobby → Game → Results state machine',
      'Custom map data format with persistent saves',
      'Unit and projectile combat systems',
    ],
    year: '2025',
    isPrivate: true,
  },
  {
    id: 'sweet-teams',
    title: 'SweetTeams',
    tagline: 'Microsoft Teams-like web app with WebRTC video, screen sharing & chat.',
    description:
      'Full-stack video conferencing platform supporting 50+ participants. Built with WebRTC peer-to-peer connections, real-time chat, screen sharing, and passwordless magic-link authentication. Deployed on Render.com with automatic HTTPS and CI/CD.',
    tech: ['JavaScript', 'WebRTC', 'Node.js', 'SQLite', 'SendGrid', 'Render'],
    highlights: [
      'WebRTC P2P video for 50+ concurrent users',
      'Passwordless magic-link auth via SendGrid',
      'Real-time chat & screen sharing',
      'Free deployment on Render.com',
    ],
    github: 'https://github.com/ManaInfectedRP/SweetTeams',
    year: '2026',
  },
  {
    id: 'baduk-python',
    title: 'BadukPython',
    tagline: 'Free, open-source desktop Baduk (Go) game in Python.',
    description:
      'Cross-platform desktop application for playing Baduk on a 9x9 board. Features captured stones counter, pass/menu controls, and a clean Tkinter UI. Available as standalone download on GitHub Releases and playable online via Itch.io.',
    tech: ['Python', 'Tkinter', 'Cross-platform'],
    highlights: [
      '9x9 board with classic star points',
      'Automatic captured stones tracking',
      'Released on GitHub & Itch.io',
      'Open source under MIT',
    ],
    github: 'https://github.com/ManaInfectedRP/BadukPython',
    demo: 'https://sebbepwnyou.itch.io/baduk-in-python',
    year: '2025',
  },
  {
    id: 'python-converter',
    title: 'PythonConverter',
    tagline: 'MP3 → MP4 converter (CLI + optional GUI)',
    description:
      'Python utility (CLI + optional GUI) that converts MP3 files into MP4 videos. Supports two modes: Album-art mode (reads embedded ID3 APIC or sibling image/fallback) and Background-video mode (loops an MP4 and optionally removes watermarks). Bundles ffmpeg via imageio-ffmpeg, auto-matches output duration to the audio, and includes an optional Tkinter GUI with drag-and-drop and watermark selection. Can be packaged as a single-file exe via PyInstaller.',
    tech: [
      'Python',
      'ffmpeg',
      'mutagen',
      'Pillow',
      'imageio-ffmpeg',
      'tkinter',
      'pyinstaller',
    ],
    highlights: [
      'Album-art mode: uses embedded APIC or fallback image/black frame',
      'Background-video mode: loops MP4 and supports watermark delogo',
      'Bundled ffmpeg (imageio-ffmpeg), no system ffmpeg required',
      'Accurate audio-length matching with finite stream_loop handling',
      'CLI flags: --resolution, --crf, --preset, --fps, --default-image, --recursive, --overwrite',
      'Optional Tkinter GUI with drag-and-drop and PyInstaller single-file build',
      'Stream mapping fix for ffmpeg 7.x to avoid encoder-before-EOF errors',
    ],
    github: 'https://github.com/ManaInfectedRP/PythonConverter',
    year: '2025',
  },
  {
    id: 'sebbe-slasher',
    title: 'SebbeSlasher2D',
    tagline: 'Top-down 2D action slasher built in Unity with C#.',
    description:
      'Unity 2D game project showcasing C# game development. Includes player movement, combat mechanics, enemy AI, and animation systems. Built as a learning exercise in Unity engine and game design principles.',
    tech: ['Unity', 'C#', 'Game Dev', '2D Animation'],
    highlights: [
      'Custom combat system',
      'Enemy AI behavior',
      'Sprite animation pipeline',
      'Unity 2D physics',
    ],
    github: 'https://github.com/ManaInfectedRP/SebbeSlasher2D',
    year: '2024',
  },
  {
    id: 'zambies',
    title: 'Zambies',
    tagline: '3D zombie survival game in Unity with custom shaders.',
    description:
      'First-person 3D survival game built in Unity. Features procedural enemy spawning, custom ShaderLab effects for atmosphere, weapons, and resource management. Demonstrates 3D game development end-to-end.',
    tech: ['Unity', 'C#', 'ShaderLab', '3D'],
    highlights: [
      'First-person controller',
      'Custom shaders for atmosphere',
      'Wave-based enemy spawning',
      'Inventory & resource system',
    ],
    github: 'https://github.com/ManaInfectedRP/Zambies',
    year: '2024',
  },
  {
    id: 'shop-api',
    title: 'Shop API Tester',
    tagline: 'C# .NET REST API for an e-commerce shop with full CRUD.',
    description:
      'ASP.NET Core REST API for managing a shop catalog. Implements products, orders, and customers with Entity Framework Core. Includes Swagger documentation, integration tests, and proper layered architecture.',
    tech: ['C#', '.NET', 'EF Core', 'REST', 'Swagger'],
    highlights: [
      'CRUD endpoints for shop entities',
      'Entity Framework Core with migrations',
      'Swagger / OpenAPI docs',
      'Layered architecture',
    ],
    github: 'https://github.com/ManaInfectedRP/Shop-API-Tester',
    year: '2025',
  },
  {
    id: 'bankomat',
    title: 'Bankomat .NET',
    tagline: 'ATM simulation in C# with full unit-test coverage.',
    description:
      'School project demonstrating Test-Driven Development in C#. Implements an ATM-style banking domain with deposits, withdrawals, balance checks, and transaction history. Covered by xUnit unit tests targeting business rules and edge cases.',
    tech: ['C#', '.NET', 'xUnit', 'TDD'],
    highlights: [
      'Test-Driven Development workflow',
      'Comprehensive xUnit coverage',
      'Domain modelling for banking',
      'Edge-case validation',
    ],
    github: 'https://github.com/ManaInfectedRP/Bankomat-Dotnet',
    year: '2025',
  },
  {
    id: 'voice-cloning',
    title: 'VoiceClone Studio',
    tagline:
      'Clone any voice and synthesize speech, GUI + CLI, multi-language support.',
    description:
      'Full-featured voice cloning and TTS toolkit built in Python. Zero-shot cloning via Coqui XTTS-v2, a standalone Windows GUI (optional standalone .exe), and a CLI for transcribe→translate→clone workflows. Supports multi-voice conversations, batch processing, and 17+ languages with optional GPU acceleration (CUDA).',
    tech: [
      'Python 3.11',
      'Coqui TTS (XTTS-v2)',
      'Faster Whisper',
      'FFmpeg',
      'CUDA (optional GPU acceleration)',
      'Tkinter / GUI',
      'PyInstaller',
    ],
    highlights: [
      'Zero-shot voice cloning (Coqui XTTS-v2), no training required',
      'Standalone Windows GUI with drag-and-drop workflow and .exe build',
      'CLI: transcribe → translate → clone, plus text-to-speech mode',
      'Multi-voice conversations, per-voice language setting, and batch processing',
      'Supports 17+ languages and GPU acceleration (first-run model download ≈2GB)',
      'Accurate audio processing pipeline with FFmpeg integration',
    ],
    github: 'https://github.com/ManaInfectedRP/VoiceClone',
    year: '2026',
  },
];

export const featuredProjects: Project[] = allProjects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));

// Strongest non-featured projects first; the rest follow by year.
const otherPriority = [
  'work-searcher',
  'PodPlayer-AI',
  'system-monitor',
  'song-studio',
  'voice-cloning',
  'unseen-worlds-unveiled',
];
const rank = (p: Project) => {
  const i = otherPriority.indexOf(p.id);
  return i === -1 ? otherPriority.length : i;
};

export const otherProjects: Project[] = allProjects
  .filter((p) => !p.featured)
  .sort((a, b) => rank(a) - rank(b) || Number(b.year) - Number(a.year));
