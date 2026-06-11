export default function contactPage() {
  return <div dangerouslySetInnerHTML={{ __html: `<main class="pt-32 pb-xl px-lg lg:ml-64 max-w-screen-2xl mx-auto">
<!-- Hero Section -->
<section class="relative rounded-lg overflow-hidden h-[400px] flex items-center justify-center bg-surface-dim">

<div class="relative z-10 text-center max-w-2xl px-md">
<h1 class="font-headline-lg text-headline-lg text-on-background mb-md">Transmission to the Void</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant">Whether you are a Data Heir claiming a legacy or a Digital Archaeologist unearthing the forgotten, our frequencies are open.</p>
</div>
</section>
<div class="grid grid-cols-1 lg:grid-cols-12 gap-lg">
<!-- Inquiry Forms: Bento Grid Pattern -->
<div class="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-md">
<!-- Data Heir Form -->
<div class="md:col-span-2 glass-panel p-lg rounded-lg shadow-sm border-t-4 border-primary">
<div class="flex items-center gap-base mb-md">
<span class="material-symbols-outlined text-primary">history_edu</span>
<h2 class="font-headline-md text-headline-md">Data Heir Inquiry</h2>
</div>
<p class="font-body-md text-on-surface-variant mb-lg">Claiming a digital relic or requesting a legacy transfer? Provide your decryption signature below.</p>
<form class="space-y-md">
<div class="grid grid-cols-1 md:grid-cols-2 gap-md">
<div class="space-y-xs">
<label class="font-label-md text-label-md text-outline">Lineage Name</label>
<input class="w-full rounded-full border-outline-variant bg-surface-container-lowest focus:ring-primary focus:border-primary px-lg py-sm font-body-md" placeholder="User#0000" type="text"/>
</div>
<div class="space-y-xs">
<label class="font-label-md text-label-md text-outline">Relic ID</label>
<input class="w-full rounded-full border-outline-variant bg-surface-container-lowest focus:ring-primary focus:border-primary px-lg py-sm font-body-md" placeholder="0x...DEAD" type="text"/>
</div>
</div>
<div class="space-y-xs">
<label class="font-label-md text-label-md text-outline">Intent of Retrieval</label>
<textarea class="w-full rounded-lg border-outline-variant bg-surface-container-lowest focus:ring-primary focus:border-primary px-lg py-sm font-body-md" placeholder="Describe the ancestral data connection..." rows="4"></textarea>
</div>
<button class="bg-primary-container text-on-primary-container px-xl py-md rounded-full font-label-md hover:shadow-lg transition-all active:scale-95 flex items-center gap-base">
                            Initiate Retrieval <span class="material-symbols-outlined">send</span>
</button>
</form>
</div>
<!-- Digital Archaeologist Inquiry -->
<div class="glass-panel p-lg rounded-lg shadow-sm">
<div class="flex items-center gap-base mb-md">
<span class="material-symbols-outlined text-tertiary">travel_explore</span>
<h2 class="font-headline-md text-headline-md">Archaeologist Access</h2>
</div>
<p class="font-body-md text-on-surface-variant mb-lg">Requesting deep-vault access for historical research?</p>
<div class="space-y-md">
<input class="w-full rounded-full border-outline-variant bg-surface-container-lowest focus:ring-primary px-lg py-sm font-body-md" placeholder="Researcher Email" type="email"/>
<button class="w-full border-2 border-primary text-primary px-xl py-md rounded-full font-label-md hover:bg-primary-container hover:text-on-primary-container transition-all">Request Credentials</button>
</div>
</div>
<!-- General Support -->
<div class="glass-panel p-lg rounded-lg shadow-sm bg-secondary-container/10">
<div class="flex items-center gap-base mb-md">
<span class="material-symbols-outlined text-secondary">help_center</span>
<h2 class="font-headline-md text-headline-md">System Help</h2>
</div>
<p class="font-body-md text-on-surface-variant mb-lg">Technical issues with the Graveyard terminal?</p>
<ul class="space-y-sm font-label-md text-on-secondary-container">
<li class="flex items-center gap-xs"><span class="material-symbols-outlined text-[18px]">verified_user</span> Encryption Status</li>
<li class="flex items-center gap-xs"><span class="material-symbols-outlined text-[18px]">cloud_off</span> Offline Access</li>
<li class="flex items-center gap-xs"><span class="material-symbols-outlined text-[18px]">key</span> Private Key Recovery</li>
</ul>
</div>
</div>
<!-- Foundation Staff Directory -->
<aside class="lg:col-span-4 flex flex-col gap-md">
<div class="bg-surface-container-high p-lg rounded-lg">
<h3 class="font-headline-md text-headline-md mb-lg flex items-center gap-base">
<span class="material-symbols-outlined">group</span> Foundation Staff
                    </h3>
<div class="space-y-lg">
<!-- Staff 1 -->
<div class="flex items-center gap-md group">
<div class="relative">
<img class="w-16 h-16 rounded-full object-cover glow-avatar border-2 border-primary" data-alt="A professional headshot of a mature digital archivist with silver hair and warm, knowledgeable eyes. The lighting is soft and golden, reflecting the Aura Radiant design system's warmth. The background is a blurred digital library with amber glowing accents, creating an atmosphere of reliability and wisdom." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXa6ubGd-cOmQ7FOqmG2_aD9__aitvQWtJ7yle8yQZweLjeFn_H5KX7Rcc_YTFkOmUknTEx6LfwlmAe2bMB5jjpTqxFDFBdvrOhoMMIAd-uy6C3zs4omElWqU_6x0Nn0BklXscj-t2PtlTbUB96cNy33CmSm6e894SdJ5QkRWn-ofjcEJvrUZ2IgYFv6FljGD0p1sO4_2dbFO_R1xU59O_UQ3pO0d47p0u955ZALTbifW6hJFeJqYwKVkRkqjjCE0pfpK5ags22E1p"/>
<div class="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-surface-container-high"></div>
</div>
<div>
<h4 class="font-headline-md text-[18px] leading-tight">Elias Thorne</h4>
<p class="font-label-md text-outline">Chief Curator</p>
<p class="font-body-md text-[12px] text-on-surface-variant">Vigil of the Void</p>
</div>
</div>
<!-- Staff 2 -->
<div class="flex items-center gap-md group">
<div class="relative">
<img class="w-16 h-16 rounded-full object-cover glow-avatar border-2 border-primary" data-alt="A portrait of a confident woman in her 30s with sharp features and a modern aesthetic. She is dressed in corporate chic attire. The lighting features a slight sky-blue tertiary tint, aligning with the brand's chip styling. She stands in front of a clean, minimalist architectural space with warm wood textures." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5kjfUDvbp7Gsnm3a156YHRwMd9FZoBdz7Wh_xr2ALy0jBYFqubONK5c53Pd3jFXyW4UkTu9Dare5bGCLb5wmz4hCnRePP1v1lczI_bdd4yvyuqji1K0MFfh8z9xOKsBVQXzKf2gbFKkXmqDuRnqRAupcBotsJDaR0TCkuEGWqbHe5umf51p4o28QSa5Ma_jtWZvgSCZY4iDY0iw7EAR86RW78z6bIPSocaOUfZxJEXGDV7apOk53S7vrHT8UH_s28GKUDHFrKgaqE"/>
<div class="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-surface-container-high"></div>
</div>
<div>
<h4 class="font-headline-md text-[18px] leading-tight">Sarah Vane</h4>
<p class="font-label-md text-outline">Protocol Officer</p>
<p class="font-body-md text-[12px] text-on-surface-variant">Relic Licensing</p>
</div>
</div>
<!-- Staff 3 -->
<div class="flex items-center gap-md group">
<div class="relative">
<img class="w-16 h-16 rounded-full object-cover glow-avatar border-2 border-primary" data-alt="A portrait of a young male tech expert with a warm, approachable smile. He wears a dark, professional knit sweater. The scene is illuminated with amber backlighting, casting a soft halo effect that evokes the 'radiant' theme. He is positioned against a background of faint holographic code patterns." src="https://lh3.googleusercontent.com/aida-public/AB6AXuARk_2o_Ep6EvJB8M34nZS7DY2dzSAxIv2RQKNA_7aHXQK-ckudUVfBKUAmyHHpSu7Lh602j81ibgVl-ZhR6yv-EDVKPyaI0KYlQSJFSk0jsqZFUCd7X67t_6IZxRmytbcJV1OjFHseNWhOKD-rlm2FZLhuKavFcef4aubeGLgMWUjyZHk0XC9ms9KXfbpB3inZowZ1nreUsoNCu2BXkMFTlHNv1mE4u7u_2VAeyuXEPsVB0k7y8tub8_7XzykarcJNN_Ss1HNBx8Ba"/>
<div class="absolute -bottom-1 -right-1 bg-surface-dim w-4 h-4 rounded-full border-2 border-surface-container-high"></div>
</div>
<div>
<h4 class="font-headline-md text-[18px] leading-tight">Marcus Null</h4>
<p class="font-label-md text-outline">Terminal Admin</p>
<p class="font-body-md text-[12px] text-on-surface-variant">System Security</p>
</div>
</div>
</div>
<div class="mt-xl p-md bg-primary-container/10 rounded-lg border border-primary-container/20">
<p class="font-label-md text-on-primary-container italic text-center">"Guiding you through the silence between the bits."</p>
</div>
</div>
<!-- Office Location Card -->
<div class="bg-surface-container p-lg rounded-lg">
<h3 class="font-headline-md text-headline-md mb-base">Terminal Hub</h3>
<p class="font-body-md text-on-surface-variant mb-md">Located at the edge of the digital horizon.</p>
<div class="w-full h-32 bg-outline-variant rounded-lg overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-500">
<img class="w-full h-full object-cover" data-alt="A panoramic view of a modern, sleek skyscraper reflecting a warm sunset. The building's glass surface is tinged with amber and gold light, contrasting with the soft shadows of the evening. The style is professional, high-end, and corporate-modern, emphasizing stability and architectural beauty in a radiant light." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2UoJPXaDcGFT9dzRDP4JW2-9J7nGzzd8164lpZS9MGPqdVnfoshg7dJ07L-3IHwX_9vnU1UoBZVCkMzuOJLJgCldML-SAcnC56JMSpY_A2eiaDvsGLNM5bD0miuqWfTzYLFpmwEqpUjjCL_LcOjLD3AYspi1Jt_eqVAF-Ki0SCVouGHr5purfIVQ4kPDnkZJge6bGJmsloCzTjKyIhb3nTpHHGDWa-Xv-5dZxd6p3oSEK72JVuwv6T15dFd8Wf9h-_m0SJ9OZryvt"/>
<div class="absolute inset-0 bg-primary/20 pointer-events-none"></div>
</div>
</div>
</aside>
</div>
</main>` }} />;
}
