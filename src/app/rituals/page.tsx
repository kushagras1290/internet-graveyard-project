export default function RitualsPage() {
  return <div dangerouslySetInnerHTML={{ __html: `<main class="pt-24 min-h-screen">
<!-- Hero Section -->
<section class="text-center mb-xl">
<h1 class="font-headline-lg text-headline-lg mb-base text-on-background">Memorialize the Void</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
                Platforms do not die; they simply cease to transmit. Begin the ritual of reclamation for your digital relict.
            </p>
</section>
<!-- Stepper Visualizer -->
<div class="flex justify-between items-center mb-xl max-w-2xl mx-auto px-md">
<div class="flex flex-col items-center gap-xs">
<div class="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold ritual-step-active">1</div>
<span class="font-label-md text-label-md text-primary">Identify</span>
</div>
<div class="flex-1 h-[2px] bg-outline-variant mx-sm mb-6"></div>
<div class="flex flex-col items-center gap-xs">
<div class="w-10 h-10 rounded-full border-2 border-outline-variant text-on-surface-variant flex items-center justify-center">2</div>
<span class="font-label-md text-label-md text-on-surface-variant opacity-60">Chronology</span>
</div>
<div class="flex-1 h-[2px] bg-outline-variant mx-sm mb-6 opacity-30"></div>
<div class="flex flex-col items-center gap-xs">
<div class="w-10 h-10 rounded-full border-2 border-outline-variant text-on-surface-variant flex items-center justify-center">3</div>
<span class="font-label-md text-label-md text-on-surface-variant opacity-60">Fatality</span>
</div>
<div class="flex-1 h-[2px] bg-outline-variant mx-sm mb-6 opacity-30"></div>
<div class="flex flex-col items-center gap-xs">
<div class="w-10 h-10 rounded-full border-2 border-outline-variant text-on-surface-variant flex items-center justify-center">4</div>
<span class="font-label-md text-label-md text-on-surface-variant opacity-60">Tone</span>
</div>
</div>
<!-- Ritual Form Container -->
<div class="glass-panel rounded-lg p-xl relative overflow-hidden">
<!-- Decorative Background Element -->
<div class="absolute -top-32 -right-32 w-64 h-64 bg-primary-container/20 rounded-full blur-[100px]"></div>
<form class="space-y-xl relative z-10">
<!-- Step 1: Identify Relict -->
<div class="ritual-stage transition-all duration-500" id="step-1">
<div class="mb-lg">
<label class="font-label-md text-label-md text-primary mb-xs block">RELIC_NAME</label>
<h2 class="font-headline-md text-headline-md mb-md">What platform returns to the soil?</h2>
<input class="w-full bg-surface-container-low border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded-md p-md font-body-md transition-all outline-none" placeholder="e.g. Google+, Vine, Myspace" type="text"/>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-lg">
<div class="p-lg rounded-lg bg-surface-container/50 border border-outline-variant/30 hover:border-primary/50 transition-colors cursor-pointer group">
<span class="material-symbols-outlined text-primary mb-sm group-hover:scale-110 transition-transform">cloud_off</span>
<h3 class="font-label-md text-label-md mb-xs">Software Service</h3>
<p class="font-body-md text-sm opacity-70">SaaS, Social Media, or Digital Utilities.</p>
</div>
<div class="p-lg rounded-lg bg-surface-container/50 border border-outline-variant/30 hover:border-primary/50 transition-colors cursor-pointer group">
<span class="material-symbols-outlined text-primary mb-sm group-hover:scale-110 transition-transform">devices</span>
<h3 class="font-label-md text-label-md mb-xs">Hardware Entity</h3>
<p class="font-body-md text-sm opacity-70">Physical products, consoles, or peripherals.</p>
</div>
</div>
</div>
<!-- Footer Actions -->
<div class="flex justify-between items-center pt-xl border-t border-outline-variant/30">
<button class="font-label-md text-label-md text-on-surface-variant flex items-center gap-xs hover:text-primary transition-colors" type="button">
<span class="material-symbols-outlined text-[18px]">close</span>
                        ABORT_RITUAL
                    </button>
<button class="bg-primary-container text-on-primary-container px-xl py-md rounded-full font-label-md text-label-md font-bold tracking-widest hover:shadow-lg hover:shadow-primary/20 active:scale-95 transition-all flex items-center gap-md" type="button">
                        SUMMON_EPITAPH
                        <span class="material-symbols-outlined fill-icon">auto_awesome</span>
</button>
</div>
</form>
</div>
<!-- Secondary Information / Bento Grid Lite -->
<div class="mt-xl grid grid-cols-1 md:grid-cols-3 gap-lg">
<div class="md:col-span-2 glass-panel rounded-lg p-lg flex flex-col justify-between">
<div>
<span class="font-label-md text-label-md text-tertiary uppercase tracking-widest mb-base block">Protocol Insight</span>
<h4 class="font-headline-md text-headline-md mb-md">Memories are immutable once processed.</h4>
<p class="font-body-md text-on-surface-variant">The Obituary Generator uses semantic resonance to ensure the legacy of failed technology is preserved for future archaeologists. Your input dictates the frequency of the epitaph.</p>
</div>
<div class="mt-lg flex -space-x-4">
<img alt="User Avatar" class="w-10 h-10 rounded-full border-2 border-surface object-cover" data-alt="A professional close-up portrait of a thoughtful person in a modern high-key lighting environment. The aesthetic is clean and corporate modern, utilizing warm tones and a soft focus background that suggests a high-end tech office. The lighting is diffused, highlighting clarity and optimism." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfYAKIHhxTGWOugxv9xxDR96hHRbj8IuDaHp0343KVSr67f_Rld295JXGUrvo6upnBwBGZHpeGXmO0i9prMQss4jAXGPAidw0vFzBfgzsjhcZdZI8Fq_giOXhQm2EzHYTjpushnqGS8kMlatZjkoYgOEgMbuwJAIrUcnxOZBeywzbYfa2tK92vt8M9zjBo5saJD7qSn31wwH1y90MlApYHC3LxLz9fPygcIMToq4cWFnkQoK5FptmSBrxEPSOIpJNe6v5qPYPBTlt9"/>
<img alt="User Avatar" class="w-10 h-10 rounded-full border-2 border-surface object-cover" data-alt="A vibrant portrait of an energetic young professional with a warm smile, set against a soft, bright architectural backdrop. The color palette features gentle ambers and sky blues, maintaining a professional but inviting user experience. The lighting is sunny and optimistic, reflecting the radiant brand personality." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtvO-DcCv-YPbM6GcciBg1JXgTSqYJzHA8w56Am-PuVLJtHooDraXnmaSdXe0SfjF2uZbZx9ITfpDB0hecicxtgULH-kAagAQpybsWYnYvAsDwzXI3yKCPLXYgxflj6DoaXaLcUh1V1ASDLUKT3N8bTd051pbM98hjYKZBCKqT5YWPq7MD6_BE6eLVRYFIyQzFY17nbzu_vV6DAD7yDbsVnBlhTQZqnQNMyiNmw_KX-bID2okPwbTbnctL-HO-sDnRlzmT3olQX-f1"/>
<div class="w-10 h-10 rounded-full border-2 border-surface bg-secondary-container flex items-center justify-center text-[10px] font-bold text-on-secondary-container">+4k</div>
</div>
</div>
<div class="bg-primary text-on-primary rounded-lg p-lg flex flex-col justify-center items-center text-center">
<span class="material-symbols-outlined text-[48px] mb-md">history_edu</span>
<h5 class="font-label-md text-label-md mb-base">LAST_SALVAGE</h5>
<p class="font-headline-md text-headline-md italic mb-lg">"Vine: The 6-second heartbeat of a generation."</p>
<button class="font-label-md text-xs underline underline-offset-4 opacity-80 hover:opacity-100 transition-opacity">VIEW ARCHIVE</button>
</div>
</div>
</main>` }} />;
}
