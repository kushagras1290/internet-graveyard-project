import Link from "next/link";

export default async function ArchiveDetails({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  
  // Basic mock data resolver
  const title = slug.charAt(0).toUpperCase() + slug.slice(1).replace("-", " ");

  return (
    <main className="max-w-7xl mx-auto px-4 py-8" style={{ paddingTop: "8rem" }}>
      <section style={{ width: "100%", height: "400px", borderRadius: "1rem", overflow: "hidden", background: "var(--inverse-surface)", marginBottom: "2rem", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, var(--inverse-surface), transparent)" }}></div>
        <div style={{ position: "relative", zIndex: 20, textAlign: "center", color: "var(--primary-fixed-dim)" }}>
          <h1 style={{ fontSize: "4rem", marginBottom: "0.5rem", textTransform: "uppercase" }}>{title}</h1>
          <p style={{ color: "var(--surface-container-lowest)", fontStyle: "italic", letterSpacing: "0.1em" }}>"Do it for the {title}."</p>
          <div style={{ marginTop: "2rem", color: "var(--primary-container)", opacity: 0.8, letterSpacing: "0.2em" }}>
            [ RECORDING: 00:06 ]
          </div>
        </div>
      </section>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "2rem" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ background: "var(--surface-container)", padding: "1.5rem", borderRadius: "1rem", border: "1px solid var(--outline-variant)" }}>
            <h3 style={{ textTransform: "uppercase", color: "var(--outline)", marginBottom: "1rem", fontSize: "0.9rem" }}>Registry Metadata</h3>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--outline-variant)", paddingBottom: "0.5rem", marginBottom: "0.5rem" }}>
              <span style={{ color: "var(--on-surface-variant)" }}>Active Era</span>
              <span style={{ color: "var(--primary)", fontWeight: "bold" }}>2013 — 2017</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--outline-variant)", paddingBottom: "0.5rem", marginBottom: "0.5rem" }}>
              <span style={{ color: "var(--on-surface-variant)" }}>Format</span>
              <span style={{ color: "var(--primary)", fontWeight: "bold" }}>6s Looping Video</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--outline-variant)", paddingBottom: "0.5rem", marginBottom: "0.5rem" }}>
              <span style={{ color: "var(--on-surface-variant)" }}>Cause of Death</span>
              <span style={{ color: "var(--error)", fontWeight: "bold", fontSize: "0.8rem", textTransform: "uppercase" }}>Corporate Mismanagement</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "var(--on-surface-variant)" }}>Status</span>
              <span style={{ background: "var(--tertiary-container)", color: "var(--on-tertiary-container)", fontSize: "0.65rem", padding: "0.2rem 0.5rem", borderRadius: "1rem", fontWeight: "bold", textTransform: "uppercase" }}>Decommissioned</span>
            </div>
          </div>
          
          <div style={{ background: "var(--surface-dim)", padding: "1.5rem", borderRadius: "1rem", textAlign: "center" }}>
            <h4 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>Reclaim the Loop</h4>
            <p style={{ color: "var(--on-surface-variant)", marginBottom: "1rem" }}>Join the ritual to preserve the fleeting moments of a lost digital epoch.</p>
            <button className="terminal-btn" style={{ width: "100%" }}>Initiate Restoration</button>
          </div>
        </div>

        <div style={{ background: "var(--surface-container-lowest)", padding: "2rem", borderRadius: "1rem", boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)" }}>
          <h2 style={{ fontSize: "2rem", color: "var(--on-surface)", marginBottom: "1.5rem", borderLeft: "4px solid var(--primary)", paddingLeft: "1rem", fontStyle: "italic" }}>
            The Heartbeat of a Generation
          </h2>
          <div style={{ color: "var(--on-surface-variant)", lineHeight: 1.8, fontSize: "1.1rem" }}>
            <p style={{ marginBottom: "1rem" }}>
              In six seconds, a world was built. It wasn't just a platform; it was a rhythmic pulse that dictated the comedic timing of an entire generation. It forced a brutal, beautiful economy of language—a visual haiku that demanded perfection in every millisecond. We lived in the loop, where punchlines became eternal and soundtracks were born from the hum of a ceiling fan or a chance encounter in a driveway.
            </p>
            <p style={{ marginBottom: "1.5rem" }}>
              The death of {title} was not a slow fade, but a sudden, administrative silence. It remains the quintessential example of corporate misunderstanding—a failure to see the cultural goldmine that flourished within its restricted borders. When the servers went cold, it left a void that no infinite scroll or algorithmically-perfected feed has truly managed to fill with the same raw, chaotic energy.
            </p>
            <blockquote style={{ background: "var(--surface-container-low)", padding: "1.5rem", borderLeft: "2px solid var(--outline)", fontStyle: "italic", color: "var(--outline-variant)", marginBottom: "1.5rem" }}>
              "We didn't know we were making memories; we just knew we had six seconds to make you laugh before the cycle restarted."
            </blockquote>
            <p>
              Today, we curate the remnants. The compilations that haunt the basements of YouTube are our digital relics—scratched records of a time when the internet felt smaller, faster, and infinitely more human.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
