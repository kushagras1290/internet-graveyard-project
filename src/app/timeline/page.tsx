export default function TimelinePage() {
  return <div dangerouslySetInnerHTML={{ __html: `<main class="pt-24 min-h-screen">
<!-- Header / Top Bar -->
<header class="sticky top-0 z-40 bg-surface/80 backdrop-blur-xl w-full py-md px-lg flex justify-between items-center shadow-lg shadow-on-surface/5">
<div class="flex items-center gap-md">
<h1 class="text-headline-md font-headline-md tracking-tighter text-primary">Aura Graveyard</h1>
<div class="h-6 w-[1px] bg-outline-variant/30 hidden sm:block"></div>
<span class="font-label-md text-on-surface-variant hidden sm:block">The Chronicle of Decay</span>
</div>
<div class="flex items-center gap-lg">
<div class="relative hidden lg:block">
<input class="bg-surface-container-low border-none rounded-full px-lg py-sm font-body-md text-sm w-64 focus:ring-2 focus:ring-primary-container transition-all" placeholder="Search the void..." type="text"/>
<span class="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant" data-icon="search">search</span>
</div>
<div class="flex items-center gap-md">
<button class="p-sm text-on-surface-variant hover:text-primary transition-colors">
<span class="material-symbols-outlined" data-icon="terminal">terminal</span>
</button>
<button class="p-sm text-on-surface-variant hover:text-primary transition-colors">
<span class="material-symbols-outlined" data-icon="settings">settings</span>
</button>
<img alt="Admin" class="w-10 h-10 rounded-full border-2 border-primary-container object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGKyO8TXJDAY62JbakRO_vcTjopP1fjqMrlEfMU0DsCSq2xiL1idqDLyOMXxUkRtGYEDz7liYAt2UFDkY78pRJK42i28apTYte5p62mLr6rOpO3g_iO0JEvUp5XEewdKLppNuBfSIHBL_QMRq5rYstDWksnFS9eed6fX2IPOyCgibnCqnyUDTU12ms6CTS5z4joOZIjOiYLBK6ko377dwDgKpoN1oi5vEcAyH1xXnWPJZN7j1llcVeIQsNkPHesV5JyvNJA2i4TMOt"/>
</div>
</div>
</header>
<!-- Page Content -->
<div class="max-w-5xl mx-auto px-lg py-xl">
<!-- Intro Section -->
<section class="text-center mb-xl">
<span class="font-label-md text-primary uppercase tracking-[0.2em] block mb-base">Temporal Log: 001-999</span>
<h2 class="font-headline-lg text-headline-lg text-on-background mb-md">The Chronicle of Decay</h2>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
          A radiant retrospective on the digital empires that crumbled into the static. Follow the warm glow of lost data through the pivotal shifts of the web.
        </p>
</section>
<!-- Vertical Timeline Section -->
<section class="relative">
<!-- Central Line -->
<div class="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 timeline-line z-0"></div>
<div class="space-y-xl relative z-10">
<!-- Milestone 1: Left -->
<div class="flex flex-col md:flex-row items-center justify-between w-full">
<div class="md:w-5/12 flex justify-end">
<div class="glass-card p-lg rounded-lg shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group cursor-pointer">
<div class="flex items-center justify-between mb-md">
<span class="px-md py-xs bg-error-container text-on-error-container rounded-full font-label-md text-[10px]">EXTINCTION EVENT</span>
<span class="font-label-md text-primary">2020.12.31</span>
</div>
<h3 class="font-headline-md text-headline-md text-on-background mb-sm">The Flash-pocalypse</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-md">
                  The day the lights went out for the interactive web. Millions of animations, games, and creative expressions were swallowed by the void as browsers severed the plugin.
                </p>
<div class="h-48 w-full rounded-lg overflow-hidden relative mb-md">
<img class="w-full h-full object-cover" data-alt="A cinematic digital landscape showing a futuristic city slowly dissolving into glowing cyan and amber code fragments. In the foreground, a classic pixelated interactive element is shattering like glass under a soft, golden sunset light. The mood is nostalgic, elegiac, and technologicallly advanced, reflecting a 'Flash' extinction aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmRV8IscNX_Vn-ql2DiI_0SJuaV0i_Gbm3QifDEAVUiP74fZ3edlvivBs5VUEBK8ljGa6aDWVP-9xwkzsrYLPNLq5sHOR8NidWDJi_D6ao1IhVomMshmDlY3WLlJj1stKqzcVTgcVq9i13TPAHWcSOEfOK4TY6AYUtsRM0nRinBwL67MWORhNiC3_g7jd661pCn7tz3uNymt2It-bv4Fh5U9jcMfVdlxq27A04kBZuxQMVglZrkU9mZ36r0o1mLq4AYIUXszLCihGe"/>
<div class="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
</div>
<button class="text-primary font-label-md flex items-center gap-xs group-hover:gap-base transition-all">
                  SALVAGE MEMORIES <span class="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
</button>
</div>
</div>
<div class="w-12 h-12 bg-primary rounded-full border-4 border-background flex items-center justify-center z-20 my-lg md:my-0 shadow-lg shadow-primary/40 floating">
<span class="material-symbols-outlined text-on-primary text-xl" data-icon="bolt">bolt</span>
</div>
<div class="md:w-5/12"></div>
</div>
<!-- Milestone 2: Right -->
<div class="flex flex-col md:flex-row items-center justify-between w-full">
<div class="md:w-5/12"></div>
<div class="w-12 h-12 bg-secondary-container rounded-full border-4 border-background flex items-center justify-center z-20 my-lg md:my-0 shadow-lg shadow-secondary-container/40">
<span class="material-symbols-outlined text-on-secondary-container text-xl" data-icon="smartphone">smartphone</span>
</div>
<div class="md:w-5/12 flex justify-start">
<div class="glass-card p-lg rounded-lg shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group cursor-pointer">
<div class="flex items-center justify-between mb-md">
<span class="px-md py-xs bg-tertiary-container text-on-tertiary-container rounded-full font-label-md text-[10px]">PIVOTAL SHIFT</span>
<span class="font-label-md text-primary">2012.08.15</span>
</div>
<h3 class="font-headline-md text-headline-md text-on-background mb-sm">The Mobile Shift</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-md">
                  Web traffic tipped. Desktops were no longer the primary lens. A billion screens grew smaller, forcing the death of complex hover states and wide-spread layouts.
                </p>
<div class="h-48 w-full rounded-lg overflow-hidden relative mb-md">
<img class="w-full h-full object-cover" data-alt="A stylized visualization of millions of golden light streams converging from bulky monitor shapes into sleek, glowing hand-held rectangles. The scene is set in a vast, dark digital space with floating data nodes. The lighting is warm and radiant, highlighting the transition from traditional computing to a mobile-first world." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiVM3Z9zDdAjXOL08TQsgKzKYHj7cLr_NtAt65RCzYIOyhXMbld0C0jRhfgWfbGWcI4gGrr4tR-oSEU79_V7VqlD3xbKRo10-x_I4yX4GnyD0MPcD9ky_Y_DSD7oRKmypyfNfbMcOtR2xjYIU1pQzSHsb3m72YeCySGv7dTSUOiPTM2EAAUZ3u5l7V2-n_JvzqqhHv_BECh4xId24p4-eICIa2Rd1OAe0g9aanCPTxPgSWeLe-YjreeoIMFTQoxwS3Cs0Yc2wJ79kr"/>
</div>
<button class="text-primary font-label-md flex items-center gap-xs group-hover:gap-base transition-all">
                  VIEW PROTOCOL <span class="material-symbols-outlined text-sm" data-icon="open_in_new">open_in_new</span>
</button>
</div>
</div>
</div>
<!-- Milestone 3: Left -->
<div class="flex flex-col md:flex-row items-center justify-between w-full">
<div class="md:w-5/12 flex justify-end">
<div class="glass-card p-lg rounded-lg shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group cursor-pointer">
<div class="flex items-center justify-between mb-md">
<span class="px-md py-xs bg-surface-container-highest text-on-surface-variant rounded-full font-label-md text-[10px]">MONOPOLY DAWN</span>
<span class="font-label-md text-primary">2008.02.21</span>
</div>
<h3 class="font-headline-md text-headline-md text-on-background mb-sm">Social Consolidation</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-md">
                  The wild web of independent forums and niche blogs began to fuse into massive social monoliths. The death of decentralized digital identity was silent but absolute.
                </p>
<div class="h-48 w-full rounded-lg overflow-hidden relative mb-md bg-secondary-fixed-dim/20 flex items-center justify-center">

<div class="relative z-10 text-center px-lg">
<span class="material-symbols-outlined text-4xl text-primary mb-sm" data-icon="hub">hub</span>
<p class="font-label-md text-on-surface-variant italic">Active data ingestion in progress...</p>
</div>
</div>
<button class="text-primary font-label-md flex items-center gap-xs group-hover:gap-base transition-all">
                  ARCHIVE SCAN <span class="material-symbols-outlined text-sm" data-icon="visibility">visibility</span>
</button>
</div>
</div>
<div class="w-12 h-12 bg-primary-container rounded-full border-4 border-background flex items-center justify-center z-20 my-lg md:my-0 shadow-lg shadow-primary-container/40 floating" style="animation-delay: -3s;">
<span class="material-symbols-outlined text-on-primary-container text-xl" data-icon="groups">groups</span>
</div>
<div class="md:w-5/12"></div>
</div>
</div>
</section>
<!-- Bottom Call to Action -->
<section class="mt-xl text-center bg-surface-container rounded-xl p-xl border border-outline-variant/30">
<h2 class="font-headline-md text-headline-md text-on-background mb-md">Have your own data to entomb?</h2>
<p class="font-body-md text-body-md text-on-surface-variant mb-lg max-w-lg mx-auto">
          Contribute to the graveyard by submitting dead links, abandoned forums, or defunct digital artifacts for preservation.
        </p>
<div class="flex flex-wrap justify-center gap-md">
<button class="px-xl py-md bg-primary text-on-primary rounded-full font-label-md shadow-lg hover:shadow-primary/30 transition-all active:scale-95">
            Submit Artifact
          </button>
<button class="px-xl py-md bg-surface-container-highest text-on-surface-variant rounded-full font-label-md border border-outline-variant/50 hover:bg-surface-variant transition-all">
            Browse Archives
          </button>
</div>
</section>
</div>
<!-- Footer -->
<footer class="w-full py-lg mt-xl bg-surface-container-lowest/50 backdrop-blur-sm px-lg border-t border-outline-variant/30 flex flex-col md:flex-row justify-between items-center gap-md">
<div class="flex flex-col items-center md:items-start">
<span class="font-label-md uppercase tracking-widest text-primary mb-xs">AURA GRAVEYARD</span>
<p class="text-on-surface-variant opacity-70 font-body-md text-[12px]">© 2124 RECLAMATION PROTOCOL. ERROR_CODE: 0xDEADBEEF</p>
</div>
<div class="flex gap-lg">
<a class="font-label-md text-on-surface-variant opacity-70 hover:opacity-100 hover:text-secondary transition-all" href="#">System Logs</a>
<a class="font-label-md text-on-surface-variant opacity-70 hover:opacity-100 hover:text-secondary transition-all" href="#">Legal Reclamation</a>
<a class="font-label-md text-on-surface-variant opacity-70 hover:opacity-100 hover:text-secondary transition-all" href="#">Data Salvage</a>
<a class="font-label-md text-on-surface-variant opacity-70 hover:opacity-100 hover:text-secondary transition-all" href="#">Terminal Ops</a>
</div>
</footer>
</main>` }} />;
}
