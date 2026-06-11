export default function EntrancePage() {
  return <div dangerouslySetInnerHTML={{ __html: `<main class="pt-20">
<!-- Hero Section -->
<section class="relative min-h-[870px] flex items-center justify-center overflow-hidden px-md py-xl">
<!-- Background Graphic -->
<div class="absolute inset-0 z-0 opacity-10">

</div>
<!-- Content -->
<div class="relative z-10 max-w-4xl w-full text-center space-y-xl">
<div class="inline-flex items-center gap-base px-md py-sm bg-tertiary-fixed text-on-tertiary-fixed rounded-full mb-base floating-accent">
<span class="material-symbols-outlined text-[18px]">history_edu</span>
<span class="font-label-md text-label-md uppercase">Protocol v4.0.2 Active</span>
</div>
<h1 class="font-headline-lg text-[64px] leading-tight text-on-surface max-w-3xl mx-auto">
          The Final Resting Place of the <span class="text-primary italic">Forgotten Web.</span>
</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
          A digital mausoleum dedicated to the platforms, social networks, and experiments that once defined our online existence.
        </p>
<!-- Bury Terminal -->
<div class="max-w-xl mx-auto mt-xl glass-card rounded-xl p-md border border-outline-variant/20 shadow-xl">
<div class="flex items-center gap-sm bg-surface-container-highest/50 rounded-lg p-base border border-outline-variant/10">
<span class="material-symbols-outlined text-primary">terminal</span>
<input class="bg-transparent border-none focus:ring-0 w-full font-label-md text-on-surface placeholder:text-on-surface-variant/50" placeholder="Bury Your Platform (URL or Name)..." type="text"/>
<button class="bg-primary hover:bg-on-primary-container text-on-primary px-lg py-sm rounded-full font-label-md transition-all active:scale-95 shadow-lg shadow-primary/20">
              Submit Record
            </button>
</div>
<p class="mt-sm font-label-md text-[12px] text-on-surface-variant/60 text-left px-base">
            System status: <span class="text-tertiary">Ready to archive</span>. 1,402 souls currently in custody.
          </p>
</div>
</div>
<!-- Decorative element -->
<div class="absolute bottom-10 left-1/2 -translate-x-1/2 text-on-surface-variant opacity-40 animate-bounce">
<span class="material-symbols-outlined">expand_more</span>
</div>
</section>
<!-- Recent Departures Bento Grid -->
<section class="max-w-7xl mx-auto px-lg py-xl">
<div class="flex justify-between items-end mb-xl">
<div>
<h2 class="font-headline-md text-headline-md text-on-surface">Recent Departures</h2>
<p class="font-body-md text-on-surface-variant">The latest protocols to be decommissioned from active service.</p>
</div>
<button class="flex items-center gap-sm text-primary font-label-md hover:underline decoration-2 underline-offset-4">
          View All Archives <span class="material-symbols-outlined">arrow_forward</span>
</button>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-lg">
<!-- Vine -->
<div class="tombstone-hover group cursor-pointer bg-surface-container-low rounded-lg p-lg border border-outline-variant/30 flex flex-col gap-md transition-all duration-300">
<div class="flex justify-between items-start">
<span class="material-symbols-outlined text-tertiary text-[32px]">motion_photos_on</span>
<span class="text-on-surface-variant font-label-md opacity-60">2013-2017</span>
</div>
<h3 class="font-headline-md text-primary mt-base">Vine</h3>
<p class="font-body-md text-on-surface-variant italic">"Seven seconds of fame that sparked a million loops. Silenced by the feed."</p>
<div class="mt-auto pt-md flex items-center gap-xs">
<span class="px-sm py-xs bg-tertiary-fixed text-on-tertiary-fixed rounded-full text-[10px] font-bold">VIDEO</span>
<span class="px-sm py-xs bg-secondary-fixed text-on-secondary-fixed rounded-full text-[10px] font-bold">SOCIAL</span>
</div>
</div>
<!-- Google+ -->
<div class="tombstone-hover group cursor-pointer bg-surface-container-low rounded-lg p-lg border border-outline-variant/30 flex flex-col gap-md transition-all duration-300 lg:col-span-2">
<div class="flex justify-between items-start">
<span class="material-symbols-outlined text-error text-[32px]">add_circle</span>
<span class="text-on-surface-variant font-label-md opacity-60">2011-2019</span>
</div>
<h3 class="font-headline-md text-primary mt-base">Google+</h3>
<p class="font-body-md text-on-surface-variant">"The circle that never quite closed. A ghost town of perfect architecture and forced invitations."</p>
<div class="mt-auto pt-md flex items-center gap-xs">
<span class="px-sm py-xs bg-secondary-fixed text-on-secondary-fixed rounded-full text-[10px] font-bold">ECOSYSTEM</span>
<span class="px-sm py-xs bg-primary-fixed text-on-primary-fixed rounded-full text-[10px] font-bold">LEGACY</span>
</div>
</div>
<!-- Orkut -->
<div class="tombstone-hover group cursor-pointer bg-surface-container-low rounded-lg p-lg border border-outline-variant/30 flex flex-col gap-md transition-all duration-300">
<div class="flex justify-between items-start">
<span class="material-symbols-outlined text-secondary text-[32px]">groups</span>
<span class="text-on-surface-variant font-label-md opacity-60">2004-2014</span>
</div>
<h3 class="font-headline-md text-primary mt-base">Orkut</h3>
<p class="font-body-md text-on-surface-variant italic">"A community pioneer that found its heart in Brazil and India before fading."</p>
</div>
<!-- Friendster -->
<div class="tombstone-hover group cursor-pointer bg-surface-container-low rounded-lg p-lg border border-outline-variant/30 flex flex-col gap-md transition-all duration-300">
<div class="flex justify-between items-start">
<span class="material-symbols-outlined text-primary text-[32px]">person_add</span>
<span class="text-on-surface-variant font-label-md opacity-60">2002-2015</span>
</div>
<h3 class="font-headline-md text-primary mt-base">Friendster</h3>
<p class="font-body-md text-on-surface-variant italic">"The ancestor. We clicked, we added, we moved on."</p>
</div>
<!-- Quibi -->
<div class="tombstone-hover group cursor-pointer bg-surface-container-low rounded-lg p-lg border border-outline-variant/30 flex flex-col gap-md transition-all duration-300">
<div class="flex justify-between items-start">
<span class="material-symbols-outlined text-on-surface-variant text-[32px]">timer</span>
<span class="text-on-surface-variant font-label-md opacity-60">2020-2020</span>
</div>
<h3 class="font-headline-md text-primary mt-base">Quibi</h3>
<p class="font-body-md text-on-surface-variant italic">"Quick bites, quick death. The billionaire's snack that nobody ordered."</p>
</div>
<!-- Meerkat -->
<div class="tombstone-hover group cursor-pointer bg-surface-container-low rounded-lg p-lg border border-outline-variant/30 flex flex-col gap-md transition-all duration-300">
<div class="flex justify-between items-start">
<span class="material-symbols-outlined text-tertiary text-[32px]">videocam</span>
<span class="text-on-surface-variant font-label-md opacity-60">2015-2016</span>
</div>
<h3 class="font-headline-md text-primary mt-base">Meerkat</h3>
<p class="font-body-md text-on-surface-variant italic">"The livestream king for a fleeting spring."</p>
</div>
<!-- GhostMail -->
<div class="tombstone-hover group cursor-pointer bg-surface-container-low rounded-lg p-lg border border-outline-variant/30 flex flex-col gap-md transition-all duration-300 lg:col-span-2">
<div class="flex justify-between items-start">
<span class="material-symbols-outlined text-secondary text-[32px]">mail</span>
<span class="text-on-surface-variant font-label-md opacity-60">2014-2016</span>
</div>
<h3 class="font-headline-md text-primary mt-base">GhostMail</h3>
<p class="font-body-md text-on-surface-variant">"Encryption for the masses, until the shadows got too dark to navigate. An encrypted soul in a transparent world."</p>
<div class="mt-auto pt-md flex items-center gap-xs">
<span class="px-sm py-xs bg-on-tertiary-fixed-variant text-on-tertiary text-[10px] font-bold uppercase">Privacy</span>
</div>
</div>
<!-- Ping -->
<div class="tombstone-hover group cursor-pointer bg-surface-container-low rounded-lg p-lg border border-outline-variant/30 flex flex-col gap-md transition-all duration-300">
<div class="flex justify-between items-start">
<span class="material-symbols-outlined text-on-surface text-[32px]">music_note</span>
<span class="text-on-surface-variant font-label-md opacity-60">2010-2012</span>
</div>
<h3 class="font-headline-md text-primary mt-base">Ping</h3>
<p class="font-body-md text-on-surface-variant italic">"The social beat that Apple dropped too soon."</p>
</div>
</div>
</section>
<!-- Visual Divider -->
<div class="w-full h-px bg-gradient-to-r from-transparent via-outline-variant/30 to-transparent my-xl"></div>
<!-- Legacy Preservation Section -->
<section class="max-w-7xl mx-auto px-lg py-xl grid md:grid-cols-2 gap-xl items-center">
<div class="rounded-lg overflow-hidden shadow-2xl relative aspect-square">
<img class="w-full h-full object-cover" data-alt="A cinematic close-up of an aged digital terminal display showing fragmented green code and obsolete user interfaces. The lighting is warm and amber-toned, suggesting a sunset glow hitting antique technology. Soft particles float in the air, creating a dusty, nostalgic atmosphere in a high-end digital museum setting. The aesthetic is professional, clean, and deeply rooted in tech history." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVu0DhM01uycvd2wAKgyMlS5kUGaznhal6YarU0ZViA-HmdJKy91aOT5d96F9GePrgpoQwcQ2jD_ihe73lf5DUwjgzrPAaYpth0wSZOUt8ucfw3ei7nyRgoz2ujb8rauQms0Ax_rLYfzA97wt30qPEhUpno4_Umo5x34TU_XUtHIKtz53Um1LQgJSzAElvaZVbcSb-fZVCFMxFGs4jlFCYZ6JlAzZcIv3w6f7agvPAe8Wlu1j-AwgKa7aFwkvqKj5uAzyUoctWAXhT"/>
<div class="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
</div>
<div class="space-y-lg">
<h2 class="font-headline-lg text-headline-lg text-on-surface">Data Salvage Protocols</h2>
<p class="font-body-lg text-on-surface-variant">
          When a platform dies, its essence shouldn't vanish. We utilize deep-link archaeology and server snapshots to reconstruct the 'feeling' of a lost network. It's more than data—it's memory preservation for the digital age.
        </p>
<div class="grid grid-cols-2 gap-md">
<div class="p-md bg-surface-container-high rounded-lg border border-outline-variant/20">
<span class="material-symbols-outlined text-primary block mb-sm">troubleshoot</span>
<h4 class="font-headline-md text-[18px] mb-xs">Diagnostics</h4>
<p class="font-body-md text-[14px] text-on-surface-variant">Analyzing structural integrity of defunct servers.</p>
</div>
<div class="p-md bg-surface-container-high rounded-lg border border-outline-variant/20">
<span class="material-symbols-outlined text-primary block mb-sm">description</span>
<h4 class="font-headline-md text-[18px] mb-xs">Logs</h4>
<p class="font-body-md text-[14px] text-on-surface-variant">Indexing trillions of orphaned posts and profiles.</p>
</div>
</div>
<button class="bg-secondary-container text-on-secondary-container px-xl py-md rounded-full font-label-md flex items-center gap-sm hover:bg-secondary-fixed transition-colors active:scale-95">
<span class="material-symbols-outlined">restart_alt</span> Reclaim Data Record
        </button>
</div>
</section>
</main>` }} />;
}

