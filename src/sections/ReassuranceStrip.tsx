import { reassuranceItems } from "../data/site";

export function ReassuranceStrip() {
  return (
    <section className="reassurance-strip" aria-label="Care reassurance">
      <div className="container reassurance-grid">
        {reassuranceItems.map(({ label, detail, icon: Icon }) => (
          <article key={label} className="reassurance-item">
            <Icon size={24} aria-hidden="true" />
            <div>
              <h2>{label}</h2>
              <p>{detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
