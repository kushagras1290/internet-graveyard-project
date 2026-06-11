export default function AdminPage() {
  return <div dangerouslySetInnerHTML={{ __html: `<main class="pt-24 min-h-screen px-lg max-w-7xl mx-auto">
<!-- Header / Top Bar Content -->
<header class="flex justify-between items-center mb-xl">
<div>
<h2 class="font-headline-lg text-headline-lg text-on-background">Admin Review</h2>
<nav class="flex gap-md mt-sm">
<span class="font-label-md text-label-md text-primary bg-primary-fixed px-base py-xs rounded-full">34 Pending Submissions</span>
<span class="font-label-md text-label-md text-outline">Queue: Priority Omega</span>
</nav>
</div>
<div class="flex gap-md">
<button class="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container transition-colors">
<span class="material-symbols-outlined">search</span>
</button>
<button class="bg-primary text-on-primary px-lg py-md rounded-full font-label-md text-label-md flex items-center gap-sm shadow-lg hover:opacity-90 active:scale-95 transition-all">
<span class="material-symbols-outlined">refresh</span>
                    Sync Records
                </button>
</div>
</header>
<!-- High-Density Review Dashboard -->
<div class="bento-grid">
<!-- Statistics Card -->
<div class="col-span-12 lg:col-span-4 bg-surface-container-low rounded-lg p-lg glass-panel shadow-sm">
<h3 class="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant mb-md">Submission Velocity</h3>
<div class="flex items-end gap-base">
<span class="font-headline-lg text-[48px] text-primary">12.4</span>
<span class="font-body-md text-on-surface-variant mb-base">apps/hr</span>
</div>
<div class="mt-lg h-16 w-full flex items-end gap-[2px]">
<div class="bg-primary/20 w-full h-[40%] rounded-t-sm"></div>
<div class="bg-primary/20 w-full h-[60%] rounded-t-sm"></div>
<div class="bg-primary/40 w-full h-[30%] rounded-t-sm"></div>
<div class="bg-primary/60 w-full h-[80%] rounded-t-sm"></div>
<div class="bg-primary w-full h-[100%] rounded-t-sm"></div>
<div class="bg-primary/50 w-full h-[50%] rounded-t-sm"></div>
<div class="bg-primary/30 w-full h-[70%] rounded-t-sm"></div>
</div>
</div>
<!-- Terminal Summary Card -->
<div class="col-span-12 lg:col-span-8 bg-inverse-surface text-inverse-on-surface rounded-lg p-lg relative overflow-hidden">
<div class="relative z-10">
<h3 class="font-label-md text-label-md uppercase tracking-widest text-primary-fixed mb-md">Active Log Stream</h3>
<div class="font-mono text-[13px] leading-relaxed opacity-80 terminal-scroll max-h-32 overflow-y-auto">
<p class="text-primary-fixed-dim">[SYS] Initialization complete. Fetching data headers...</p>
<p>> Handshake established with Data Salvage sector 7G.</p>
<p>> Entry #9822: Found residual metadata for "Flappy Bird Clone 402".</p>
<p class="text-tertiary-fixed-dim">> VERIFY_INTEGRITY: PASSED</p>
<p>> Awaiting Administrator verdict on 14 items.</p>
<p class="animate-pulse">_</p>
</div>
</div>
<div class="absolute top-0 right-0 p-lg">
<span class="material-symbols-outlined text-[64px] opacity-10">memory</span>
</div>
</div>
<!-- Main Data Table Container -->
<div class="col-span-12 bg-surface-container-lowest rounded-lg border border-outline-variant/30 overflow-hidden shadow-xl">
<div class="p-lg border-b border-outline-variant/30 bg-surface-container-low flex justify-between items-center">
<div class="flex gap-lg">
<button class="font-label-md text-label-md text-primary border-b-2 border-primary pb-1">All Submissions</button>
<button class="font-label-md text-label-md text-on-surface-variant/60 hover:text-on-surface transition-colors">Priority Only</button>
<button class="font-label-md text-label-md text-on-surface-variant/60 hover:text-on-surface transition-colors">Archival Error</button>
</div>
<div class="flex items-center gap-sm">
<span class="font-label-md text-label-md text-outline">Page 1 of 12</span>
<div class="flex gap-xs">
<button class="w-8 h-8 rounded-full border border-outline-variant flex items-center justify-center text-outline-variant"><span class="material-symbols-outlined">chevron_left</span></button>
<button class="w-8 h-8 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container"><span class="material-symbols-outlined">chevron_right</span></button>
</div>
</div>
</div>
<div class="overflow-x-auto">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-surface-container-high/30">
<th class="px-lg py-md font-label-md text-label-md text-on-surface-variant/70">ID_HASH</th>
<th class="px-lg py-md font-label-md text-label-md text-on-surface-variant/70">ENTITY_NAME</th>
<th class="px-lg py-md font-label-md text-label-md text-on-surface-variant/70">DEPRECATION_DATE</th>
<th class="px-lg py-md font-label-md text-label-md text-on-surface-variant/70">STATUS</th>
<th class="px-lg py-md font-label-md text-label-md text-on-surface-variant/70">ACTIONS</th>
</tr>
</thead>
<tbody class="divide-y divide-outline-variant/10">
<!-- Table Row 1 -->
<tr class="hover:bg-surface-container-low/50 transition-colors">
<td class="px-lg py-lg">
<code class="text-xs bg-surface-container-high px-base py-xs rounded text-secondary font-mono">0x4D...A192</code>
</td>
<td class="px-lg py-lg">
<div class="flex items-center gap-md">
<div class="w-10 h-10 rounded-lg bg-tertiary-container/20 flex items-center justify-center text-tertiary">
<span class="material-symbols-outlined">apps</span>
</div>
<div>
<p class="font-headline-md text-[16px] text-on-surface">Echo Chat Pro</p>
<p class="font-label-md text-[12px] text-outline">v2.1.4 • Messaging</p>
</div>
</div>
</td>
<td class="px-lg py-lg font-body-md text-on-surface-variant">Nov 12, 2023</td>
<td class="px-lg py-lg">
<span class="bg-primary-container/20 text-on-primary-container px-base py-xs rounded-full font-label-md text-[12px] flex items-center gap-xs w-fit">
<span class="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                                        PENDING
                                    </span>
</td>
<td class="px-lg py-lg">
<div class="flex gap-sm">
<button class="w-10 h-10 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center hover:shadow-md transition-all active:scale-90" title="Verify">
<span class="material-symbols-outlined">check_circle</span>
</button>
<button class="w-10 h-10 rounded-full border border-outline-variant text-outline flex items-center justify-center hover:bg-error-container hover:text-on-error-container transition-all active:scale-90" title="Void">
<span class="material-symbols-outlined">block</span>
</button>
</div>
</td>
</tr>
<!-- Table Row 2 -->
<tr class="hover:bg-surface-container-low/50 transition-colors">
<td class="px-lg py-lg">
<code class="text-xs bg-surface-container-high px-base py-xs rounded text-secondary font-mono">0x9F...E22B</code>
</td>
<td class="px-lg py-lg">
<div class="flex items-center gap-md">
<div class="w-10 h-10 rounded-lg bg-secondary-container/20 flex items-center justify-center text-secondary">
<span class="material-symbols-outlined">sports_esports</span>
</div>
<div>
<p class="font-headline-md text-[16px] text-on-surface">Neon Racer Ultimate</p>
<p class="font-label-md text-[12px] text-outline">v0.9.0 • Games</p>
</div>
</div>
</td>
<td class="px-lg py-lg font-body-md text-on-surface-variant">Oct 28, 2023</td>
<td class="px-lg py-lg">
<span class="bg-tertiary-container/20 text-on-tertiary-container px-base py-xs rounded-full font-label-md text-[12px] flex items-center gap-xs w-fit">
<span class="material-symbols-outlined text-[14px]">verified</span>
                                        VERIFIED
                                    </span>
</td>
<td class="px-lg py-lg">
<div class="flex gap-sm">
<button class="text-primary font-label-md text-label-md hover:underline">View Logs</button>
</div>
</td>
</tr>
<!-- Table Row 3 -->
<tr class="hover:bg-surface-container-low/50 transition-colors">
<td class="px-lg py-lg">
<code class="text-xs bg-surface-container-high px-base py-xs rounded text-secondary font-mono">0x1B...C309</code>
</td>
<td class="px-lg py-lg">
<div class="flex items-center gap-md">
<div class="w-10 h-10 rounded-lg bg-surface-variant flex items-center justify-center text-on-surface-variant">
<span class="material-symbols-outlined">cloud_off</span>
</div>
<div>
<p class="font-headline-md text-[16px] text-on-surface">SyncMist Cloud</p>
<p class="font-label-md text-[12px] text-outline">v1.2.1 • Utilities</p>
</div>
</div>
</td>
<td class="px-lg py-lg font-body-md text-on-surface-variant">Aug 05, 2023</td>
<td class="px-lg py-lg">
<span class="bg-error-container/20 text-on-error-container px-base py-xs rounded-full font-label-md text-[12px] flex items-center gap-xs w-fit">
<span class="material-symbols-outlined text-[14px]">cancel</span>
                                        VOIDED
                                    </span>
</td>
<td class="px-lg py-lg">
<div class="flex gap-sm">
<button class="w-10 h-10 rounded-full border border-outline-variant text-outline flex items-center justify-center hover:bg-surface-container transition-all">
<span class="material-symbols-outlined">restore_from_trash</span>
</button>
</div>
</td>
</tr>
</tbody>
</table>
</div>
<!-- Pagination Footer -->
<div class="p-lg bg-surface-container flex flex-col md:flex-row justify-between items-center gap-md">
<p class="font-label-md text-label-md text-on-surface-variant opacity-60">Showing 3 of 142 entities in the reclamation queue.</p>
<div class="flex items-center gap-base">
<button class="px-lg py-md rounded-full border border-outline font-label-md text-label-md hover:bg-surface-bright transition-colors">Previous</button>
<div class="flex gap-xs px-md">
<span class="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-md">1</span>
<span class="w-8 h-8 rounded-full hover:bg-surface-container-high flex items-center justify-center font-label-md cursor-pointer">2</span>
<span class="w-8 h-8 rounded-full hover:bg-surface-container-high flex items-center justify-center font-label-md cursor-pointer">3</span>
</div>
<button class="px-lg py-md rounded-full bg-secondary text-on-secondary font-label-md text-label-md shadow-md hover:opacity-90">Next</button>
</div>
</div>
</div>
<!-- Ritual Details Sidebar -->
<div class="col-span-12 lg:col-span-4 bg-surface-container-high rounded-lg p-lg shadow-sm border border-outline-variant/20">
<div class="flex items-center justify-between mb-lg">
<h3 class="font-headline-md text-headline-md text-primary">Protocol Detail</h3>
<span class="material-symbols-outlined text-outline">info</span>
</div>
<div class="space-y-lg">
<div class="bg-surface p-md rounded-lg shadow-sm border border-outline-variant/10">
<p class="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant mb-xs">Selected Entity</p>
<p class="font-body-lg text-body-lg font-bold">Echo Chat Pro</p>
<div class="mt-md space-y-sm">
<div class="flex justify-between text-label-md">
<span class="opacity-60">Submission Ref</span>
<span class="font-mono">#RE-4402</span>
</div>
<div class="flex justify-between text-label-md">
<span class="opacity-60">Archive Tier</span>
<span class="text-tertiary">Gold (Immutable)</span>
</div>
</div>
</div>
<div>
<p class="font-label-md text-label-md mb-base">Archive Integrity Note</p>
<textarea class="w-full bg-surface border border-outline-variant rounded-lg p-md text-body-md focus:ring-primary focus:border-primary transition-all" placeholder="Enter reason for verification or voiding..." rows="4"></textarea>
</div>
<div class="grid grid-cols-2 gap-md">
<button class="bg-primary text-on-primary rounded-full py-md font-label-md text-label-md shadow-lg hover:brightness-110 active:scale-95 transition-all">VERIFY</button>
<button class="border border-error text-error rounded-full py-md font-label-md text-label-md hover:bg-error/5 active:scale-95 transition-all">VOID</button>
</div>
</div>
</div>
<!-- System Visuals -->
<div class="col-span-12 lg:col-span-8 rounded-lg relative min-h-[300px] overflow-hidden group">
<img class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" data-alt="A cinematic, high-density digital workspace showing abstract code structures and data streams flowing across multiple glass screens. The lighting is warm and radiant, with soft amber glows reflecting off polished surfaces. In the background, a subtle green digital landscape evocative of a technological graveyard provides depth and a professional, tech-focused mood. The overall aesthetic is clean, clinical, and sophisticated." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDnYpMX1BjwC_51tl0kAuLimgQlDElYilvDGNQWjWUWwyHOEsUrIMmOb396hXaBxFfCRRgHK3u7yFw_CokBo7PXlSe0hRFMyMBTkIiayrXfZulO4yhrSxIiX_GmNEVcgUK87lbGibGAYVadAhApzpFJ9VmLVlKnjsA_HYT8bpmkq0oDCQcZ6AI_WEP1uYJe4ji6XP8G9RnuTFhC1tfIRr_XpTp1uoxeYk5QcPn8WOagparpvmB2nMTuHrpcXppdMOoGTJgUrHEFOQc"/>
<div class="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
<div class="absolute bottom-0 left-0 p-lg max-w-lg">
<p class="font-headline-md text-headline-md text-on-background">Salvage Visualizer</p>
<p class="font-body-md text-on-surface-variant mt-sm">Real-time spectral analysis of deprecated binary clusters from the core archives.</p>
</div>
<div class="absolute top-lg right-lg flex gap-base">
<div class="w-2 h-2 rounded-full bg-primary animate-ping"></div>
<span class="font-label-md text-label-md text-primary font-bold">LIVE FEED</span>
</div>
</div>
</div>
</main>` }} />;
}
