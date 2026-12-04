import PartnerCard from "./PartnerCard";

export default function PartnerGrid({ partners }) {
  if (!partners?.length) {
    return null;
  }

  return (
    <div className="partners-grid">
      {partners.map((partner) => (
        <PartnerCard
          key={partner.id}
          partner={partner}
        />
      ))}
    </div>
  );
}