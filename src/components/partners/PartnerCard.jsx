import { getPartnerLogo } from "../../utils/partnerLogo";

export default function PartnerCard({ partner }) {
  const logo = getPartnerLogo(partner.logo);

  return (
    <article className="partner-card">
      <div className="partner-card__logo">
        {logo ? (
          <img
            src={logo}
            alt={`Logo ${partner.name}`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span className="partner-card__placeholder">
            {partner.name}
          </span>
        )}
      </div>

      <p className="partner-card__name">
        {partner.name}
      </p>
    </article>
  );
}