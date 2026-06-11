export default function ArchivePage() {
  return <div dangerouslySetInnerHTML={{ __html: `<main class="pt-24 min-h-screen">
<!-- Hero Header -->
<header class="mb-xl text-center md:text-left">
<h2 class="font-headline-lg text-headline-lg text-on-background mb-base">The Tombstone Archive</h2>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">A digital reliquary of the tools, platforms, and dreams that shaped the web before fading into the silent code. Query the memory banks below.</p>
</header>
<!-- Search & Filter Bar -->
<section class="mb-xl flex flex-col md:flex-row gap-lg items-center bg-surface-container rounded-lg p-md shadow-sm">
<div class="relative w-full md:w-96">
<span class="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-outline" data-icon="search">search</span>
<input class="w-full pl-xl pr-md py-md bg-surface-container-lowest border-outline-variant rounded-full font-label-md text-label-md focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="QUERY_DATABASE..." type="text"/>
</div>
<div class="flex flex-wrap gap-sm">
<button class="bg-primary text-on-primary px-lg py-sm rounded-full font-label-md text-label-md active:scale-95 transition-all">All Units</button>
<button class="bg-surface-container-high text-on-surface-variant px-lg py-sm rounded-full font-label-md text-label-md hover:bg-primary-container/20 transition-all">Social</button>
<button class="bg-surface-container-high text-on-surface-variant px-lg py-sm rounded-full font-label-md text-label-md hover:bg-primary-container/20 transition-all">Messaging</button>
<button class="bg-surface-container-high text-on-surface-variant px-lg py-sm rounded-full font-label-md text-label-md hover:bg-primary-container/20 transition-all">Games</button>
<button class="bg-surface-container-high text-on-surface-variant px-lg py-sm rounded-full font-label-md text-label-md hover:bg-primary-container/20 transition-all">Tools</button>
</div>
</section>
<!-- Archive Grid -->
<section class="tombstone-grid">
<!-- 1: Netscape -->
<div class="glass-card p-lg rounded-lg flex flex-col group relative overflow-hidden">
<div class="shimmer absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
<div class="flex justify-between items-start mb-md">
<span class="material-symbols-outlined text-primary text-4xl" data-icon="explore">explore</span>
<span class="bg-tertiary-container text-on-tertiary-container px-sm py-xs rounded-full font-label-md text-[10px] uppercase">Browser</span>
</div>
<h3 class="font-headline-md text-headline-md text-on-background mb-xs">Netscape Navigator</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-lg line-clamp-3">The pioneer that charted the early World Wide Web. Its lighthouse guided millions before being eclipsed by the explorer wars.</p>
<div class="mt-auto pt-md border-t border-outline-variant/30 flex justify-between items-center">
<span class="font-label-md text-label-md text-primary">1994 — 2008</span>
<button class="p-xs text-primary hover:bg-primary-fixed rounded-full transition-colors">
<span class="material-symbols-outlined" data-icon="history_edu">history_edu</span>
</button>
</div>
</div>
<!-- 2: AltaVista -->
<div class="glass-card p-lg rounded-lg flex flex-col group">
<div class="flex justify-between items-start mb-md">
<span class="material-symbols-outlined text-primary text-4xl" data-icon="travel_explore">travel_explore</span>
<span class="bg-tertiary-container text-on-tertiary-container px-sm py-xs rounded-full font-label-md text-[10px] uppercase">Search</span>
</div>
<h3 class="font-headline-md text-headline-md text-on-background mb-xs">AltaVista</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-lg line-clamp-3">The first truly fast search engine. It indexed the entire web in minutes when others took months.</p>
<div class="mt-auto pt-md border-t border-outline-variant/30 flex justify-between items-center">
<span class="font-label-md text-label-md text-primary">1995 — 2013</span>
<button class="p-xs text-primary hover:bg-primary-fixed rounded-full transition-colors">
<span class="material-symbols-outlined" data-icon="database">database</span>
</button>
</div>
</div>
<!-- 3: MSN Messenger -->
<div class="glass-card p-lg rounded-lg flex flex-col group">
<div class="flex justify-between items-start mb-md">
<span class="material-symbols-outlined text-primary text-4xl" data-icon="forum">forum</span>
<span class="bg-tertiary-container text-on-tertiary-container px-sm py-xs rounded-full font-label-md text-[10px] uppercase">Social</span>
</div>
<h3 class="font-headline-md text-headline-md text-on-background mb-xs">MSN Messenger</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-lg line-clamp-3">A world defined by custom status messages and nudges. The heartbeat of a generation's social life.</p>
<div class="mt-auto pt-md border-t border-outline-variant/30 flex justify-between items-center">
<span class="font-label-md text-label-md text-primary">1999 — 2014</span>
<button class="p-xs text-primary hover:bg-primary-fixed rounded-full transition-colors">
<span class="material-symbols-outlined" data-icon="person_alert">person_alert</span>
</button>
</div>
</div>
<!-- 4: Vine -->
<div class="glass-card p-lg rounded-lg flex flex-col group">
<div class="flex justify-between items-start mb-md">
<span class="material-symbols-outlined text-primary text-4xl" data-icon="movie">movie</span>
<span class="bg-tertiary-container text-on-tertiary-container px-sm py-xs rounded-full font-label-md text-[10px] uppercase">Social</span>
</div>
<h3 class="font-headline-md text-headline-md text-on-background mb-xs">Vine</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-lg line-clamp-3">Six seconds of pure creativity. A masterclass in brevity that defined the viral video era.</p>
<div class="mt-auto pt-md border-t border-outline-variant/30 flex justify-between items-center">
<span class="font-label-md text-label-md text-primary">2013 — 2017</span>
<button class="p-xs text-primary hover:bg-primary-fixed rounded-full transition-colors">
<span class="material-symbols-outlined" data-icon="shutter_speed">shutter_speed</span>
</button>
</div>
</div>
<!-- 5: Google Reader -->
<div class="glass-card p-lg rounded-lg flex flex-col group">
<div class="flex justify-between items-start mb-md">
<span class="material-symbols-outlined text-primary text-4xl" data-icon="rss_feed">rss_feed</span>
<span class="bg-tertiary-container text-on-tertiary-container px-sm py-xs rounded-full font-label-md text-[10px] uppercase">Tools</span>
</div>
<h3 class="font-headline-md text-headline-md text-on-background mb-xs">Google Reader</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-lg line-clamp-3">The ultimate information curator. Its shuttering left a void in the RSS ecosystem that persists.</p>
<div class="mt-auto pt-md border-t border-outline-variant/30 flex justify-between items-center">
<span class="font-label-md text-label-md text-primary">2005 — 2013</span>
<button class="p-xs text-primary hover:bg-primary-fixed rounded-full transition-colors">
<span class="material-symbols-outlined" data-icon="book_heart">bookmark</span>
</button>
</div>
</div>
<!-- 6: MySpace -->
<div class="glass-card p-lg rounded-lg flex flex-col group">
<div class="flex justify-between items-start mb-md">
<span class="material-symbols-outlined text-primary text-4xl" data-icon="group">group</span>
<span class="bg-tertiary-container text-on-tertiary-container px-sm py-xs rounded-full font-label-md text-[10px] uppercase">Social</span>
</div>
<h3 class="font-headline-md text-headline-md text-on-background mb-xs">MySpace</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-lg line-clamp-3">Where everyone was friends with Tom and learned basic HTML to style their Top 8.</p>
<div class="mt-auto pt-md border-t border-outline-variant/30 flex justify-between items-center">
<span class="font-label-md text-label-md text-primary">2003 — Present</span>
<button class="p-xs text-primary hover:bg-primary-fixed rounded-full transition-colors">
<span class="material-symbols-outlined" data-icon="music_note">music_note</span>
</button>
</div>
</div>
<!-- Filling with more entries to reach the density requirement -->
<div class="glass-card p-lg rounded-lg flex flex-col group">
<div class="flex justify-between items-start mb-md">
<span class="material-symbols-outlined text-primary text-4xl" data-icon="rocket">rocket</span>
<span class="bg-tertiary-container text-on-tertiary-container px-sm py-xs rounded-full font-label-md text-[10px] uppercase">Messaging</span>
</div>
<h3 class="font-headline-md text-headline-md text-on-background mb-xs">AOL Instant Messenger</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-lg line-clamp-3">The yellow running man who taught the world how to chat across distance.</p>
<div class="mt-auto pt-md border-t border-outline-variant/30 flex justify-between items-center">
<span class="font-label-md text-label-md text-primary">1997 — 2017</span>
<span class="material-symbols-outlined text-outline" data-icon="chat">chat</span>
</div>
</div>
<div class="glass-card p-lg rounded-lg flex flex-col group">
<div class="flex justify-between items-start mb-md">
<span class="material-symbols-outlined text-primary text-4xl" data-icon="videogame_asset">videogame_asset</span>
<span class="bg-tertiary-container text-on-tertiary-container px-sm py-xs rounded-full font-label-md text-[10px] uppercase">Games</span>
</div>
<h3 class="font-headline-md text-headline-md text-on-background mb-xs">Club Penguin</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-lg line-clamp-3">A winter wonderland where community mattered more than high scores.</p>
<div class="mt-auto pt-md border-t border-outline-variant/30 flex justify-between items-center">
<span class="font-label-md text-label-md text-primary">2005 — 2017</span>
<span class="material-symbols-outlined text-outline" data-icon="ice_skating">ice_skating</span>
</div>
</div>
<!-- Repeat pattern for more items... (Manual expansion for prompt fidelity) -->
<div class="glass-card p-lg rounded-lg flex flex-col group">
<div class="flex justify-between items-start mb-md"><span class="material-symbols-outlined text-primary text-4xl" data-icon="flash_on">flash_on</span><span class="bg-tertiary-container text-on-tertiary-container px-sm py-xs rounded-full font-label-md text-[10px] uppercase">Tools</span></div>
<h3 class="font-headline-md text-headline-md text-on-background mb-xs">Adobe Flash</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-lg line-clamp-3">The engine of creative animation that the world simply outpaced.</p>
<div class="mt-auto pt-md border-t border-outline-variant/30 flex justify-between items-center"><span class="font-label-md text-label-md text-primary">1996 — 2020</span><span class="material-symbols-outlined text-outline" data-icon="animation">animation</span></div>
</div>
<div class="glass-card p-lg rounded-lg flex flex-col group">
<div class="flex justify-between items-start mb-md"><span class="material-symbols-outlined text-primary text-4xl" data-icon="inventory">inventory</span><span class="bg-tertiary-container text-on-tertiary-container px-sm py-xs rounded-full font-label-md text-[10px] uppercase">Tools</span></div>
<h3 class="font-headline-md text-headline-md text-on-background mb-xs">Google+</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-lg line-clamp-3">Circles of connection that never quite closed the gap with the giants.</p>
<div class="mt-auto pt-md border-t border-outline-variant/30 flex justify-between items-center"><span class="font-label-md text-label-md text-primary">2011 — 2019</span><span class="material-symbols-outlined text-outline" data-icon="groups">groups</span></div>
</div>
<!-- Multi-entry simulation for grid density -->
<div class="glass-card p-lg rounded-lg flex flex-col group border-dashed border-primary/20 opacity-60 grayscale hover:grayscale-0 hover:opacity-100">
<div class="flex justify-between items-start mb-md"><span class="material-symbols-outlined text-primary text-4xl" data-icon="terminal">terminal</span><span class="bg-surface-container-highest px-sm py-xs rounded-full font-label-md text-[10px] uppercase">Extinct</span></div>
<h3 class="font-headline-md text-headline-md text-on-background mb-xs">Mosaic</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-lg">The primordial browser that birthed the graphic web.</p>
<div class="mt-auto pt-md border-t border-outline-variant/30 flex justify-between items-center"><span class="font-label-md text-label-md text-primary">1993</span><span class="material-symbols-outlined text-outline" data-icon="history">history</span></div>
</div>
<div class="glass-card p-lg rounded-lg flex flex-col group">
<div class="flex justify-between items-start mb-md"><span class="material-symbols-outlined text-primary text-4xl" data-icon="music_video">music_video</span><span class="bg-tertiary-container text-on-tertiary-container px-sm py-xs rounded-full font-label-md text-[10px] uppercase">Tools</span></div>
<h3 class="font-headline-md text-headline-md text-on-background mb-xs">Limewire</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-lg">A chaotic bazaar of media that redefined digital ownership and security risks.</p>
<div class="mt-auto pt-md border-t border-outline-variant/30 flex justify-between items-center"><span class="font-label-md text-label-md text-primary">2000 — 2010</span><span class="material-symbols-outlined text-outline" data-icon="file_download">file_download</span></div>
</div>
<!-- More cards for the requested 20+ entries look -->
<div class="glass-card p-lg rounded-lg flex flex-col group">
<h3 class="font-headline-md text-headline-md text-on-background mb-xs">Pebble</h3>
<p class="font-body-md text-body-md text-on-surface-variant">The smartwatch that started it all, sacrificed to the hardware gods.</p>
</div>
<div class="glass-card p-lg rounded-lg flex flex-col group">
<h3 class="font-headline-md text-headline-md text-on-background mb-xs">Google Glass</h3>
<p class="font-body-md text-body-md text-on-surface-variant">A vision of the future that the present wasn't quite ready to see.</p>
</div>
<div class="glass-card p-lg rounded-lg flex flex-col group">
<h3 class="font-headline-md text-headline-md text-on-background mb-xs">Jawbone</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Elegant fitness tracking that eventually ran out of batteries.</p>
</div>
<div class="glass-card p-lg rounded-lg flex flex-col group">
<h3 class="font-headline-md text-headline-md text-on-background mb-xs">Friendster</h3>
<p class="font-body-md text-body-md text-on-surface-variant">The first social circle that expanded too fast for its own good.</p>
</div>
<div class="glass-card p-lg rounded-lg flex flex-col group">
<h3 class="font-headline-md text-headline-md text-on-background mb-xs">Turntable.fm</h3>
<p class="font-body-md text-body-md text-on-surface-variant">The collective DJ booth where we all found our rhythm together.</p>
</div>
<div class="glass-card p-lg rounded-lg flex flex-col group">
<h3 class="font-headline-md text-headline-md text-on-background mb-xs">Quibi</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Premium short-form content designed for a world on the move.</p>
</div>
</section>
<!-- Dynamic Visualization (Decorative) -->
<div class="mt-xl h-96 w-full rounded-lg overflow-hidden relative border border-outline-variant/30">

<div class="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
<div class="absolute bottom-lg left-lg p-lg">
<h4 class="font-headline-md text-headline-md text-primary">REALTIME_RELIC_PULSE</h4>
<p class="font-label-md text-label-md text-on-surface-variant">Monitoring frequency of retrieval for lost data points...</p>
</div>
</div>
</main>` }} />;
}
