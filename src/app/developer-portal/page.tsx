export default function developerportalPage() {
  return <div dangerouslySetInnerHTML={{ __html: `<main class="pt-32 pb-xl px-lg lg:ml-64 max-w-screen-2xl mx-auto">
<header class="mb-xl">
<div class="flex items-center gap-sm mb-base">
<span class="px-md py-1 bg-tertiary-container text-on-tertiary-container text-[12px] font-label-md rounded-full">v4.2.0-STABLE</span>
<span class="text-outline font-label-md">•</span>
<span class="text-outline font-label-md uppercase tracking-tighter">Graveyard Protocol</span>
</div>
<h1 class="font-headline-lg text-headline-lg text-on-background mb-md">The Void API</h1>
<p class="text-body-lg max-w-2xl text-on-surface-variant">
                    Programmatic access to the digital afterlife. Connect your applications to query the resting places of dead websites, social profiles, and forgotten domains.
                </p>
</header>
<!-- Grid: Bento Style -->
<div class="grid grid-cols-1 xl:grid-cols-12 gap-lg">
<!-- Terminal Component (8 columns) -->
<div class="xl:col-span-8 bg-inverse-surface rounded-lg overflow-hidden terminal-glow flex flex-col min-h-[500px]">
<div class="bg-[#2a2a2a] px-md py-sm flex items-center justify-between">
<div class="flex gap-xs">
<div class="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
<div class="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
<div class="w-3 h-3 rounded-full bg-[#27c93f]"></div>
</div>
<span class="text-outline-variant font-mono text-xs">void-query.sh</span>
<div class="flex gap-sm">
<span class="material-symbols-outlined text-outline-variant text-sm cursor-pointer hover:text-white">content_copy</span>
</div>
</div>
<div class="p-lg font-mono text-sm overflow-x-auto custom-scrollbar flex-grow bg-inverse-surface">
<div class="text-surface-dim opacity-50 mb-md"># Authenticate your terminal session</div>
<div class="mb-base flex gap-md">
<span class="text-primary-fixed-dim">\$</span>
<span class="text-surface-bright">curl -X GET <span class="text-tertiary-fixed-dim">"https://api.graveyard.io/v4/relics/7734-void"</span> \</span>
</div>
<div class="mb-base flex gap-md ml-8">
<span class="text-surface-bright">-H <span class="text-tertiary-fixed-dim">"Authorization: Bearer VOID_TOKEN_SECRET"</span> \</span>
</div>
<div class="mb-lg flex gap-md ml-8">
<span class="text-surface-bright">-H <span class="text-tertiary-fixed-dim">"Content-Type: application/json"</span></span>
</div>
<div class="text-outline-variant opacity-60 mb-md border-t border-outline-variant pt-md">HTTP/1.1 200 OK</div>
<pre class="text-surface-container-lowest leading-relaxed">{
  <span class="code-syntax-keyword">"status"</span>: <span class="code-syntax-string">"decayed"</span>,
  <span class="code-syntax-keyword">"metadata"</span>: {
    <span class="code-syntax-keyword">"domain"</span>: <span class="code-syntax-string">"geocities.com/area51"</span>,
    <span class="code-syntax-keyword">"last_pulse"</span>: <span class="code-syntax-string">"1999-10-12T23:59:59Z"</span>,
    <span class="code-syntax-keyword">"soul_weight"</span>: <span class="code-syntax-string">"1.42gb"</span>,
    <span class="code-syntax-keyword">"relic_type"</span>: <span class="code-syntax-string">"html_archive"</span>
  },
  <span class="code-syntax-keyword">"tags"</span>: [<span class="code-syntax-string">"retro"</span>, <span class="code-syntax-string">"aliens"</span>, <span class="code-syntax-string">"gif_heavy"</span>],
  <span class="code-syntax-keyword">"location"</span>: <span class="code-syntax-string">"Cluster_C_Segment_9"</span>
}
                        </pre>
<div class="mt-md animate-pulse">
<span class="text-primary-fixed-dim">\$</span>
<span class="w-2 h-4 bg-primary inline-block align-middle ml-2"></span>
</div>
</div>
</div>
<!-- API Endpoints List (4 columns) -->
<div class="xl:col-span-4 flex flex-col gap-lg">
<div class="bg-surface-container-high rounded-lg p-lg shadow-sm border border-outline-variant">
<h3 class="font-headline-md text-headline-md mb-md">Key Endpoints</h3>
<div class="space-y-md">
<div class="group cursor-pointer">
<div class="flex items-center justify-between mb-xs">
<span class="font-label-md text-label-md text-primary font-bold">GET</span>
<span class="text-outline text-[12px] font-mono">/v4/relics</span>
</div>
<p class="text-sm text-on-surface-variant line-clamp-1">List all archived digital souls.</p>
</div>
<div class="group cursor-pointer">
<div class="flex items-center justify-between mb-xs">
<span class="font-label-md text-label-md text-tertiary font-bold">POST</span>
<span class="text-outline text-[12px] font-mono">/v4/memorials</span>
</div>
<p class="text-sm text-on-surface-variant line-clamp-1">Initiate a new digital burial ritual.</p>
</div>
<div class="group cursor-pointer">
<div class="flex items-center justify-between mb-xs">
<span class="font-label-md text-label-md text-secondary font-bold">PATCH</span>
<span class="text-outline text-[12px] font-mono">/v4/epitaphs</span>
</div>
<p class="text-sm text-on-surface-variant line-clamp-1">Update the inscription on a grave.</p>
</div>
<div class="group cursor-pointer">
<div class="flex items-center justify-between mb-xs">
<span class="font-label-md text-label-md text-error font-bold">DELETE</span>
<span class="text-outline text-[12px] font-mono">/v4/void</span>
</div>
<p class="text-sm text-on-surface-variant line-clamp-1">Absolute deletion. No recovery possible.</p>
</div>
</div>
<button class="w-full mt-lg py-md border-2 border-outline text-outline font-label-md rounded-full hover:bg-outline hover:text-white transition-all">
                            View Full Documentation
                        </button>
</div>
<!-- WebGL / Animation Slot -->
<div class="relative rounded-lg h-64 overflow-hidden bg-surface-dim">

<div class="absolute inset-0 bg-gradient-to-t from-surface-dim via-transparent to-transparent"></div>
<div class="absolute bottom-md left-md right-md">
<p class="font-label-md text-label-md text-on-surface font-bold">Void Real-time Pulse</p>
<p class="text-xs text-outline">Monitoring API latency across the ritual network</p>
</div>
</div>
</div>
<!-- Interactive Test Query (Full Width or 6 cols) -->
<div class="xl:col-span-6 bg-surface rounded-lg p-lg border border-outline-variant shadow-lg">
<div class="flex items-center gap-sm mb-lg">
<div class="w-8 h-8 bg-primary-container rounded-full flex items-center justify-center">
<span class="material-symbols-outlined text-on-primary-container text-sm">bolt</span>
</div>
<h3 class="font-headline-md text-headline-md">Quick Query Test</h3>
</div>
<div class="space-y-md">
<div class="flex flex-col gap-xs">
<label class="font-label-md text-outline">SELECT RELIC ID</label>
<div class="relative">
<select class="w-full bg-surface-container border border-outline-variant rounded-lg p-md appearance-none focus:ring-primary focus:border-primary">
<option>relic-id-99812 (Myspace Page)</option>
<option>relic-id-77231 (Vine Compilation)</option>
<option>relic-id-00192 (Flash Animation)</option>
</select>
<span class="material-symbols-outlined absolute right-md top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
</div>
</div>
<div class="flex flex-col gap-xs">
<label class="font-label-md text-outline">TRANSFORMATION PARAMETERS</label>
<div class="flex gap-md">
<label class="flex items-center gap-sm cursor-pointer">
<input class="rounded text-primary focus:ring-primary" type="checkbox"/>
<span class="text-sm">Enchant Data</span>
</label>
<label class="flex items-center gap-sm cursor-pointer">
<input checked="" class="rounded text-primary focus:ring-primary" type="checkbox"/>
<span class="text-sm">Include Echoes</span>
</label>
</div>
</div>
<button class="w-full bg-primary text-on-primary py-lg rounded-full font-headline-md text-[18px] shadow-md hover:shadow-xl transition-all active:scale-95">
                            Execute Query
                        </button>
</div>
</div>
<!-- Documentation Quick Links (6 cols) -->
<div class="xl:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-md">
<div class="bg-tertiary-fixed text-on-tertiary-fixed p-lg rounded-lg flex flex-col justify-between group cursor-pointer hover:shadow-md transition-all">
<span class="material-symbols-outlined text-4xl mb-lg group-hover:scale-110 transition-transform">menu_book</span>
<div>
<h4 class="font-headline-md text-headline-md mb-xs">Guides</h4>
<p class="text-sm opacity-80">Step-by-step tutorials for integration.</p>
</div>
</div>
<div class="bg-secondary-fixed text-on-secondary-fixed p-lg rounded-lg flex flex-col justify-between group cursor-pointer hover:shadow-md transition-all">
<span class="material-symbols-outlined text-4xl mb-lg group-hover:scale-110 transition-transform">code_off</span>
<div>
<h4 class="font-headline-md text-headline-md mb-xs">SDKs</h4>
<p class="text-sm opacity-80">Official libraries for Python, JS, and Rust.</p>
</div>
</div>
<div class="bg-surface-container-highest p-lg rounded-lg flex flex-col justify-between group cursor-pointer hover:shadow-md transition-all border border-outline-variant">
<span class="material-symbols-outlined text-4xl mb-lg text-primary group-hover:scale-110 transition-transform">history_edu</span>
<div>
<h4 class="font-headline-md text-headline-md mb-xs">Changelog</h4>
<p class="text-sm text-on-surface-variant">See what's new in the void.</p>
</div>
</div>
<div class="bg-surface-container-highest p-lg rounded-lg flex flex-col justify-between group cursor-pointer hover:shadow-md transition-all border border-outline-variant">
<span class="material-symbols-outlined text-4xl mb-lg text-primary group-hover:scale-110 transition-transform">verified_user</span>
<div>
<h4 class="font-headline-md text-headline-md mb-xs">Security</h4>
<p class="text-sm text-on-surface-variant">Void keys and token rotation.</p>
</div>
</div>
</div>
</div>
<!-- Developer Resources Section -->
<section class="mt-xl">
<h2 class="font-headline-md text-headline-md mb-lg">Community Relics</h2>
<div class="grid grid-cols-1 md:grid-cols-3 gap-lg">
<div class="bg-white p-lg rounded-lg border border-outline-variant shadow-sm flex flex-col gap-md">
<img class="w-full h-40 object-cover rounded-md mb-md" data-alt="A high-tech digital laboratory with glowing screens and clean, modern surfaces. The lighting is dominated by amber and warm brown tones, creating an inviting yet professional atmosphere. Cyber-security visual motifs are subtly integrated into the background." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4b3MSUxwtDt-sdvCVJTtNfCzN9GMrsfO9abdI_Fo7QxmQYDvKFkejB5Jh9BlmdABHC57VxS9uIrqRUuMMae0WT3nWSiOaO55PYyfMxTPWEIIHlmGNn9Rbpt4E7TtPNNfeBhzTaSq-6HP94ea8ZCHUKgi9jSOIzFY--KpEJ6-P95XqWkiIqp3UdMMFeCRGGUV8NoDdBRLL6KGlcvsWu-tMjM1UR-VldL4x6vgPGL73-Bi7Q6AJ_yLXK_EN7vxdLuahyD3i_d08DXCd"/>
<h5 class="font-headline-md text-[18px]">Void CLI Tools</h5>
<p class="text-sm text-on-surface-variant">A community-built terminal wrapper for fast relic lookups.</p>
<div class="flex gap-sm mt-auto">
<span class="material-symbols-outlined text-sm text-outline">star</span>
<span class="text-xs text-outline">1.2k Stars</span>
</div>
</div>
<div class="bg-white p-lg rounded-lg border border-outline-variant shadow-sm flex flex-col gap-md">
<img class="w-full h-40 object-cover rounded-md mb-md" data-alt="Intricate code flowing through a 3D architectural space, bathed in golden light. The style is clean, sharp, and highly professional, utilizing the warm neutral and amber palette of the Aura Radiant brand. The atmosphere suggests high-level software development and data flow." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQ71Ize7iqXvgx9ZxICw59bBB5W9OEGDBj4FtNN-a-FUcHaDLDsSb-Q4KR77_dNDrbLHax8hePfm0VBjkbY_w5e18BGtqgdOC_8PBQZ28tHyE6ifmkc9MqhulW7nywvZJrgQ3MyzS2NAHecXelSZc1xPwTFutl-df4IjgvmwCHib_qCOVYvmOyNx9EEHXBpK56NrcJWfpUHq5koo7SLczW51R4NzBjAMsfHrndTkt3eBnsHj0pgnshb1mSxXNGteqcXeZ7F40fB_Dp"/>
<h5 class="font-headline-md text-[18px]">React-Void Hooks</h5>
<p class="text-sm text-on-surface-variant">Native React hooks for fetching tombstone data components.</p>
<div class="flex gap-sm mt-auto">
<span class="material-symbols-outlined text-sm text-outline">star</span>
<span class="text-xs text-outline">840 Stars</span>
</div>
</div>
<div class="bg-white p-lg rounded-lg border border-outline-variant shadow-sm flex flex-col gap-md">
<img class="w-full h-40 object-cover rounded-md mb-md" data-alt="Close up of a keyboard and monitor in a dimly lit, warm study. The desk is made of dark wood, and the glow from the screen reflects soft amber tones. The overall look is cozy but sophisticated, emphasizing a developer's creative workspace." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoJi8nRc6PXwJ1V9DgBGPC989SWB-I-jbURfOLXTAa7us2fEC4uOW8x2hAjngpbFYbi8L8ZFoxTciWRdBq--FpuzB343cQCmBUsw_PoYzdAW0qZ9xiarhPHoznIlhEye55nkhMHb54ezzNsIv65q_WumAKiXgoAIGZtjtev8Z7HKQchZof3-9dEceODX94R7MBrm5N3TzHedCCCYn7G2PNf29AtWEOxEgQNAtIAb1g4UX8oVKg6QeQd97M_ch1xRt9xH2FDJbg9-Dc"/>
<h5 class="font-headline-md text-[18px]">Funeral Discord Bot</h5>
<p class="text-sm text-on-surface-variant">Automatically post new arrivals at the graveyard to your server.</p>
<div class="flex gap-sm mt-auto">
<span class="material-symbols-outlined text-sm text-outline">star</span>
<span class="text-xs text-outline">2.5k Stars</span>
</div>
</div>
</div>
</section>
</main>` }} />;
}
