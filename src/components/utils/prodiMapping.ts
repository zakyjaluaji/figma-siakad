// Mapping prodi ID dari dropdown ke nama lengkap prodi
// 15 Prodi resmi ISI Surakarta
export const prodiMapping: Record<string, string> = {
  "seni-karawitan": "Seni Karawitan",
  "seni-tari": "Seni Tari",
  "seni-pedalangan": "Seni Pedalangan",
  "seni-teater": "Seni Teater",
  "seni-rupa-murni": "Seni Rupa Murni",
  "desain-komunikasi-visual": "Desain Komunikasi Visual",
  "desain-interior": "Desain Interior",
  "kriya-seni": "Kriya Seni",
  "televisi-dan-film": "Televisi dan Film",
  fotografi: "Fotografi",
  "seni-musik-non-klasik": "Seni Musik Non Klasik",
  etnomusikologi: "Etnomusikologi",
  "seni-musik-klasik": "Seni Musik Klasik",
  "pengkajian-seni": "Pengkajian Seni",
  "antropologi-budaya": "Antropologi Budaya",
};

export function getProdiName(prodiId: string): string {
  return prodiMapping[prodiId] || prodiId;
}

// List semua prodi untuk generate dummy data - 15 Prodi ISI Surakarta
export const allProdiList = [
  "Seni Karawitan",
  "Seni Tari",
  "Seni Pedalangan",
  "Seni Teater",
  "Seni Rupa Murni",
  "Desain Komunikasi Visual",
  "Desain Interior",
  "Kriya Seni",
  "Televisi dan Film",
  "Fotografi",
  "Seni Musik Non Klasik",
  "Etnomusikologi",
  "Seni Musik Klasik",
  "Pengkajian Seni",
  "Antropologi Budaya",
];