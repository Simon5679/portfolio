export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-28 pb-16 md:pt-40 md:pb-26">
      <div className="container text-center">
        <p className="text-[#a78bfa] text-sm font-medium md:text-2xl tracking-[0.2em] uppercase">
          Simon · GUILLOU
        <br />
        <br />
        </p>
        <h1 className="display text-4xl md:text-6xl leading-[1.2] gradient-text pb-4">
          Freelance Video Editor and <br className="hidden md:block" />Videographer based in Oslo.
        <br />
        <br />
        </h1>


        <br />
        <br />
        <div className="flex flex-wrap justify-center gap-4 mt-8 md:mt-16">
          <a href="#work" style={{ backgroundColor: "#6d28d9", color: "#fff", paddingLeft: "30px", paddingRight: "30px", paddingTop: "10px", paddingBottom: "10px", borderRadius: "9999px", fontSize: "20px", fontWeight: 500, display: "inline-flex", alignItems: "center" }}>
My work
</a>


         <a href="#showreel" style={{ border: "1px solid #2a2a32", color: "#fff", paddingLeft: "30px", paddingRight: "30px", paddingTop: "10px", paddingBottom: "10px", borderRadius: "9999px", fontSize: "20px", fontWeight: 500, display: "inline-flex", alignItems: "center", gap: "8px" }}>
<span aria-hidden="true">▶</span> Showreel
</a>
        </div>
      </div>
    </section>
  );
}