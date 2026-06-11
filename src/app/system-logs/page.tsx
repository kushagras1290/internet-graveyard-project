export default function systemlogsPage() {
  return <div dangerouslySetInnerHTML={{ __html: `<main class="pt-32 pb-xl px-lg lg:ml-64 max-w-screen-2xl mx-auto">
<header class="mb-xl">
<div class="flex items-center gap-sm mb-xs">
<span class="w-3 h-3 rounded-full bg-primary animate-pulse-dot"></span>
<span class="font-label-md text-primary tracking-widest uppercase">System Operational</span>
</div>
<h1 class="font-headline-lg text-headline-lg text-on-surface">Archivist Debug Terminal</h1>
<p class="font-body-lg text-on-surface-variant max-w-2xl">Monitoring real-time ingestion protocols and relic de-materialization. System logs are captured in 50ms intervals.</p>
</header>
<!-- Top Grid Metrics -->
<div class="grid grid-cols-1 md:grid-cols-4 gap-md mb-xl">
<div class="bg-surface-container-low p-lg rounded-lg border border-outline-variant shadow-sm">
<p class="text-outline font-label-md mb-xs">Ingestion Load</p>
<p class="font-headline-md text-primary">1.2 TB/s</p>
</div>
<div class="bg-surface-container-low p-lg rounded-lg border border-outline-variant shadow-sm">
<p class="text-outline font-label-md mb-xs">Memory Pressure</p>
<p class="font-headline-md text-secondary">42%</p>
</div>
<div class="bg-surface-container-low p-lg rounded-lg border border-outline-variant shadow-sm">
<p class="text-outline font-label-md mb-xs">Thread Count</p>
<p class="font-headline-md text-on-tertiary-container">164 Active</p>
</div>
<div class="bg-surface-container-low p-lg rounded-lg border border-outline-variant shadow-sm">
<p class="text-outline font-label-md mb-xs">System Uptime</p>
<p class="font-headline-md text-on-surface">244d 12h</p>
</div>
</div>
<!-- Bento Content Layout -->
<div class="grid grid-cols-1 lg:grid-cols-12 gap-lg h-[600px]">
<!-- Terminal Command History (Left Column) -->
<div class="lg:col-span-8 flex flex-col gap-lg">
<div class="flex-1 bg-inverse-surface rounded-lg p-xl flex flex-col relative overflow-hidden shadow-xl">
<div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-primary-container to-secondary"></div>
<div class="flex justify-between items-center mb-md border-b border-outline/30 pb-md">
<div class="flex gap-xs">
<div class="w-3 h-3 rounded-full bg-error/50"></div>
<div class="w-3 h-3 rounded-full bg-secondary-container/50"></div>
<div class="w-3 h-3 rounded-full bg-primary-container/50"></div>
</div>
<span class="font-fira text-xs text-outline-variant/60 uppercase tracking-widest">Aura_Core_v4.2.0</span>
</div>
<div class="flex-1 font-fira text-sm overflow-y-auto log-scroll space-y-2" id="terminal-output">
<p class="text-surface-container-lowest opacity-50">[SYSTEM] Connection established to Master Node 0xA1...</p>
<p class="text-primary-fixed">archivist@ig:~\$ sudo systemctl status ingestion-protocol</p>
<p class="text-surface-container-lowest">● ingestion-protocol.service - Internet Graveyard Data Intake</p>
<p class="text-surface-container-lowest">   Loaded: loaded (/etc/systemd/system/ingestion-protocol.service; enabled; vendor preset: enabled)</p>
<p class="text-surface-container-lowest">   Active: active (running) since Tue 2024-05-14 09:44:21 UTC</p>
<p class="text-error font-bold">[CRITICAL] Relic ID #9021-X failed checksum validation.</p>
<p class="text-error font-bold">[CRITICAL] Retrying ingestion sequence (Attempt 3/5)...</p>
<p class="text-secondary-container">[WARN] Latency spike detected in Rituals database (145ms).</p>
<p class="text-surface-container-lowest">archivist@ig:~\$ journalctl -u relic-scanner.service --tail 5</p>
<p class="text-surface-container-lowest">-- Logs begin at Mon 2024-04-01 12:00:00 UTC. --</p>
<p class="text-surface-container-lowest">May 15 14:12:01 ig-arch-01 scanner[442]: Found residual soul-data in block 0xEE44</p>
<p class="text-surface-container-lowest">May 15 14:12:05 ig-arch-01 scanner[442]: Purging block 0xEE44... OK</p>
<div class="flex gap-md" id="cursor-line">
<span class="text-primary-fixed">archivist@ig:~\$</span>
<span class="text-primary-container animate-pulse">_</span>
</div>
</div>
</div>
<div class="h-24 glass-panel rounded-lg p-md flex items-center gap-md">
<span class="material-symbols-outlined text-primary">keyboard_command_key</span>
<input class="flex-1 bg-transparent border-none focus:ring-0 text-on-surface font-fira" placeholder="Type command: 'reboot-node', 'flush-cache', 'peek-memory'..." type="text"/>
<button class="bg-primary text-on-primary px-lg py-sm rounded-full font-label-md flex items-center gap-sm hover:opacity-90 transition-all">
                            Execute <span class="material-symbols-outlined text-sm">send</span>
</button>
</div>
</div>
<!-- Live Stream Visualizer (Right Column) -->
<div class="lg:col-span-4 flex flex-col gap-lg">
<div class="h-1/2 bg-surface-container-high rounded-lg p-lg border border-outline-variant flex flex-col relative overflow-hidden">
<h4 class="font-label-md text-outline mb-md uppercase tracking-widest">Protocol Visualization</h4>
<div class="flex-1 flex items-center justify-center relative">
<!-- Shader placeholder simulation -->

<div class="z-10 text-center">
<span class="material-symbols-outlined text-primary text-6xl mb-md">stream</span>
<p class="font-body-md text-on-surface">Live Data Flow</p>
<p class="text-xs text-outline">Monitoring Ritual Hub 7</p>
</div>
</div>
</div>
<div class="h-1/2 bg-surface-container-high rounded-lg p-lg border border-outline-variant flex flex-col">
<h4 class="font-label-md text-outline mb-md uppercase tracking-widest">Active Archivers</h4>
<div class="space-y-md overflow-y-auto log-scroll pr-sm">
<div class="flex items-center gap-md">
<div class="w-8 h-8 rounded-full bg-tertiary-fixed-dim"></div>
<div class="flex-1">
<p class="font-label-md text-on-surface">Arch_Vesper</p>
<p class="text-[10px] text-outline">Reading Ritual Protocol #9</p>
</div>
<span class="w-2 h-2 rounded-full bg-primary"></span>
</div>
<div class="flex items-center gap-md">
<div class="w-8 h-8 rounded-full bg-secondary-fixed"></div>
<div class="flex-1">
<p class="font-label-md text-on-surface">Null_Ptr_Void</p>
<p class="text-[10px] text-outline">Writing Memorial metadata</p>
</div>
<span class="w-2 h-2 rounded-full bg-primary"></span>
</div>
<div class="flex items-center gap-md">
<div class="w-8 h-8 rounded-full bg-surface-dim"></div>
<div class="flex-1">
<p class="font-label-md text-on-surface">Data_Grave_01</p>
<p class="text-[10px] text-outline">Idle - Listening for pings</p>
</div>
<span class="w-2 h-2 rounded-full bg-outline/20"></span>
</div>
</div>
</div>
</div>
</div>
</main>` }} />;
}
