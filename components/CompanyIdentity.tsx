import { COMPANY, CONTACT_EMAIL } from "@/lib/site";

/**
 * Identifikácia prevádzkovateľa. Vykreslí len vyplnené polia z `COMPANY`,
 * takže chýbajúce IČO/sídlo nespôsobia na živej stránke prázdny riadok —
 * ale doplniť ich treba, EÚ obchodník ich uvádzať musí.
 */
export default function CompanyIdentity() {
  const rows: [string, string][] = [
    ["Company", COMPANY.name],
    ["Registered office", COMPANY.address],
    ["Company ID (IČO)", COMPANY.regNo],
    ["Registration", COMPANY.register],
    ["VAT ID", COMPANY.vatId],
  ];
  const filled = rows.filter(([, v]) => v.trim().length > 0);

  return (
    <p>
      {filled.map(([label, value]) => (
        <span key={label}>
          {label}: {value}
          <br />
        </span>
      ))}
      Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
    </p>
  );
}
