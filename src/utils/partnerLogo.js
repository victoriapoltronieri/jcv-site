const partnerLogoModules = import.meta.glob(
  "../assets/parceiros/*.{png,jpg,jpeg,webp,svg}",
  {
    eager: true,
    import: "default",
  }
);

export function getPartnerLogo(fileName) {
  if (!fileName) {
    return null;
  }

  const assetPath = `../assets/parceiros/${fileName}`;

  return partnerLogoModules[assetPath] ?? null;
}