export const contactEmail = "matt.martin0108@gmail.com";

export const contactMailto = `mailto:${contactEmail}`;

export const contractMailto = `mailto:${contactEmail}?subject=${encodeURIComponent(
  "Contract inquiry",
)}`;

export const socialLinks = {
  github: "https://github.com/192Iridium77",
  linkedin: "https://www.linkedin.com/in/matthew-martin0108/",
  email: contactMailto,
} as const;
