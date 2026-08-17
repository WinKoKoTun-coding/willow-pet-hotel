import { teamMembers } from "../data/team";

export function TeamSection() {
  return (
    <section className="section team-section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Meet the Team</p>
          <h2>People you can picture caring for your pet.</h2>
          <p>Experience matters, but so does knowing who is best with which kind of guest.</p>
        </div>

        <div className="card-grid team-grid">
          {teamMembers.map((member) => (
            <article key={member.name} className="team-card">
              <img src={member.image} alt={`${member.name}, ${member.role}`} />
              <div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
                <strong>{member.experience}</strong>
                <span>{member.favorite}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
