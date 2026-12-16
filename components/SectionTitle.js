// Titre de section façon piste de timeline : [V1] SHOWREEL
export default function SectionTitle({ track, title, note, right }) {
  return (
    <div style={{ marginBottom: "44px" }}>
      <div className="flex items-center justify-between mono section-meta" style={{ gap: "16px", marginBottom: "18px", paddingBottom: "12px", borderBottom: "1px solid #232323" }}>
        <span className="flex items-center" style={{ gap: "12px" }}>
          <span className="track-tag">{track}</span>
          {note && <span className="muted">{note}</span>}
        </span>
        {right}
      </div>
      <h2 className="display section-title">{title}</h2>
    </div>
  );
}
