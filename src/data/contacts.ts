// Real client channels only (veon/client.json → company.contacts, socials). Nothing else may be linked externally.
export const contacts = {
  phoneDisplay: "096 942 39 58",
  phoneIntl: "+380 96 942 39 58",
  phoneHref: "tel:+380969423958",
  email: "ecokids.lviv@gmail.com",
  emailHref: "mailto:ecokids.lviv@gmail.com",
  hours: "пн–пт, 9:00–19:00",
  street: "вул. Стрийська, 7",
  city: "Львів",
  mapsHref: "https://maps.app.goo.gl/vgNCYdzrCtdFLYXP8",
  instagramHref: "https://www.instagram.com/brighter_ecokids_lviv/",
  instagramHandle: "@brighter_ecokids_lviv",
  facebookHref: "https://www.facebook.com/EcoKidsLviv/",
  facebookHandle: "EcoKidsLviv",
} as const;

export const nav = [
  { href: "#formaty", label: "Формати" },
  { href: "#prostir", label: "Простір" },
  { href: "#pidkhid", label: "Підхід" },
  { href: "#zapys", label: "Як записатися" },
  { href: "#kontakty", label: "Контакти" },
] as const;

export const FUTURE_NOTE = "Розділ готуємо";
