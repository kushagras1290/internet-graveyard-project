export default function eulogyeditorPage() {
  return <div dangerouslySetInnerHTML={{ __html: `<main class="pt-32 pb-xl px-lg lg:ml-64 max-w-screen-2xl mx-auto">
<div class="flex flex-col lg:flex-row gap-xl">
<!-- Editor Column -->
<div class="w-full lg:w-3/5 space-y-lg">
<div class="space-y-xs">
<h1 class="font-headline-lg text-headline-lg text-primary">The Final Script</h1>
<p class="font-body-md text-body-md text-on-surface-variant">Archivist session: Drafting perpetual records for the deceased entity.</p>
</div>
<!-- Bento Grid Editor -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-md">
<!-- Text Fields -->
<div class="md:col-span-2 bg-white rounded-lg p-lg shadow-sm border border-outline-variant space-y-md">
<div class="space-y-xs">
<label class="font-label-md text-label-md text-outline">Subject Identity</label>
<input class="w-full bg-surface-container-lowest border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded-md p-md font-headline-md text-headline-md text-primary" id="subject-name" placeholder="Name of the Deceased" type="text"/>
</div>
<div class="space-y-xs">
<label class="font-label-md text-label-md text-outline">Eulogy Body</label>
<textarea class="w-full bg-surface-container-lowest border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded-md p-md font-body-md text-body-md text-on-surface" id="eulogy-body" placeholder="Enter the final words here..." rows="8"></textarea>
</div>
</div>
<!-- Tone Presets -->
<div class="bg-surface-container rounded-lg p-lg border border-outline-variant">
<h3 class="font-label-md text-label-md text-primary mb-md flex items-center gap-xs">
<span class="material-symbols-outlined text-[18px]">neurology</span> Tone Presets
                        </h3>
<div class="flex flex-col gap-sm">
<button class="tone-btn w-full text-left px-md py-sm rounded-full border border-outline bg-white hover:bg-primary-container hover:text-on-primary-container transition-all font-label-md text-label-md" onclick="applyTone('corporate')">Corporate Sanitized</button>
<button class="tone-btn w-full text-left px-md py-sm rounded-full border border-outline bg-white hover:bg-primary-container hover:text-on-primary-container transition-all font-label-md text-label-md" onclick="applyTone('poetic')">Gothic Poetic</button>
<button class="tone-btn w-full text-left px-md py-sm rounded-full border border-outline bg-white hover:bg-primary-container hover:text-on-primary-container transition-all font-label-md text-label-md" onclick="applyTone('sarcastic')">System Sarcastic</button>
</div>
</div>
<!-- Metadata -->
<div class="bg-surface-container-high rounded-lg p-lg border border-outline-variant space-y-md">
<h3 class="font-label-md text-label-md text-primary mb-md flex items-center gap-xs">
<span class="material-symbols-outlined text-[18px]">calendar_today</span> Temporal Context
                        </h3>
<div class="grid grid-cols-2 gap-sm">
<div class="space-y-xs">
<label class="text-[10px] uppercase font-bold text-outline">Genesis</label>
<input class="w-full bg-transparent border-b border-outline-variant focus:border-primary p-xs font-label-md text-label-md" id="date-birth" placeholder="2004" type="text"/>
</div>
<div class="space-y-xs">
<label class="text-[10px] uppercase font-bold text-outline">Sunset</label>
<input class="w-full bg-transparent border-b border-outline-variant focus:border-primary p-xs font-label-md text-label-md" id="date-death" placeholder="2024" type="text"/>
</div>
</div>
<div class="pt-sm">
<button class="w-full bg-primary text-on-primary font-label-md py-md rounded-full hover:shadow-lg active:scale-95 transition-all">Commit to Archive</button>
</div>
</div>
</div>
</div>
<!-- Preview Column -->
<div class="w-full lg:w-2/5 flex flex-col">
<div class="sticky top-24 space-y-md">
<div class="flex justify-between items-center">
<h2 class="font-headline-md text-headline-md text-on-surface">Live Tombstone</h2>
<span class="bg-tertiary-fixed text-on-tertiary-fixed text-[12px] font-bold px-sm py-xs rounded-full uppercase tracking-tighter">Radiant Preview</span>
</div>
<!-- Tombstone Visualizer -->
<div class="stone-preview w-full aspect-[3/4] rounded-t-full border-[12px] border-surface-dim flex flex-col items-center pt-xl px-xl text-center">
<div class="w-24 h-24 rounded-full border-2 border-outline-variant mb-lg overflow-hidden bg-surface-variant flex items-center justify-center">
<img class="w-full h-full object-cover" data-alt="A cinematic, high-contrast black and white portrait of a vintage computer monitor glowing in a dark, atmospheric room. The light from the screen creates soft highlights on the surrounding dusty surfaces, evoking a sense of technological nostalgia and quiet melancholy. The aesthetic is clean and modern yet deeply grounded in the theme of digital memory and loss, with a professional light-mode influence." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlGp-ncfKj_3F2xojzHgdLJlzp4-cQ5b8DutPKdmft71qNWSoCoxrdCc5wSrttoUP4iLBp857y265mKITWLCMOH10WgZP2-WPuJ0hWBTpMpHlwMgAuumo2CMz0VhvJfWMmkHOXaLHSmk5j6acFbNM-B0VJPGwUujGjD4A08VEMBbPD-n9YTk5qJxzSCKtsrKHFWWiEF6CbEJhQHA7TivXGaAhRs-_pOztQdtYjLAP9rL3NYGvZhyLDLZSbwVHCalaGSiWtSk76XUlj"/>
</div>
<div class="space-y-md w-full">
<h3 class="font-headline-lg text-headline-lg etched-text uppercase tracking-widest" id="preview-name">User_01</h3>
<div class="font-label-md text-label-md text-outline italic" id="preview-dates">2004 — 2024</div>
<div class="w-16 h-px bg-outline-variant mx-auto my-md"></div>
<p class="font-body-md text-body-md etched-text leading-relaxed" id="preview-body">
                                The data has ceased processing. 
                                A legacy etched in cold silicon, 
                                now warming under the Radiant sun.
                            </p>
</div>
<div class="absolute bottom-8 left-0 right-0 flex justify-center">
<span class="material-symbols-outlined text-outline-variant text-[48px] opacity-20">cloud_done</span>
</div>
</div>
<div class="p-md bg-surface-container-low rounded-lg border border-outline-variant">
<p class="font-label-md text-label-md text-on-surface-variant flex items-center gap-sm">
<span class="material-symbols-outlined text-primary">info</span>
                            This preview uses standard 'Radiant Stone' haptics and etching styles.
                        </p>
</div>
</div>
</div>
</div>
</main>` }} />;
}
