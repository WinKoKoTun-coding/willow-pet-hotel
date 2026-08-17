import { BadgeDollarSign, Info } from "lucide-react";
import { pricingNotes, pricingRows } from "../data/pricing";

export function PricingSection() {
  return (
    <section id="pricing" className="section pricing-section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Pricing</p>
          <h2>Rates that are easy to compare before you inquire.</h2>
          <p>Nightly prices vary by pet size and stay length. Final confirmation happens after review.</p>
        </div>

        <div className="pricing-table-wrap">
          <table className="pricing-table">
            <caption>Nightly boarding rates by stay length and pet size</caption>
            <thead>
              <tr>
                <th scope="col">Stay length</th>
                <th scope="col">Dog under 10kg</th>
                <th scope="col">Dog 10-25kg</th>
                <th scope="col">Dog 25kg+</th>
                <th scope="col">Cat cabin</th>
              </tr>
            </thead>
            <tbody>
              {pricingRows.map((row) => (
                <tr key={row.stay}>
                  <th scope="row">{row.stay}</th>
                  <td>{row.smallDog}</td>
                  <td>{row.mediumDog}</td>
                  <td>{row.largeDog}</td>
                  <td>{row.cat}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="note-grid">
          {pricingNotes.map((note, index) => (
            <p key={note}>
              {index === 0 ? (
                <BadgeDollarSign size={20} aria-hidden="true" />
              ) : (
                <Info size={20} aria-hidden="true" />
              )}
              {note}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
