import { ShieldAlert } from "lucide-react";
import { requirements } from "../data/checklists";

export function RequirementsSection() {
  return (
    <section id="requirements" className="section requirements-section">
      <div className="container policy-panel">
        <div className="section-heading align-left">
          <p className="eyebrow">Requirements</p>
          <h2>Clear safety rules before any stay is confirmed.</h2>
          <p>
            Willow keeps policies visible because calm boarding starts with predictable health
            and temperament standards.
          </p>
        </div>
        <div className="policy-list">
          {requirements.map((item) => (
            <p key={item}>
              <ShieldAlert size={20} aria-hidden="true" />
              {item}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
