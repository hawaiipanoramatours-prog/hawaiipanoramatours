// Keep the focal point for shorter Travel Tips cards separate from the full photos.
export const photos = {
  price: ['temple', '57%', 'Six guests at Byodo-In Temple', 'Sechs Gäste am Byodo-In-Tempel', 'Seis visitantes en el templo Byodo-In'],
  views: ['pali', '57%', 'Three guests at Nuʻuanu Pali Lookout', 'Drei Gäste am Nuʻuanu Pali Lookout', 'Tres visitantes en el mirador de Nuʻuanu Pali'],
  family: ['parents', '37%', 'Nasia and two guests smiling by the ocean on Oʻahu', 'Nasia und zwei Gäste lächeln am Meer auf Oʻahu in die Kamera', 'Nasia y dos visitantes sonríen junto al mar en Oʻahu'],
  cruise: ['honolulu', '86%', 'Nasia and a guest by the King Kamehameha I statue in Honolulu', 'Nasia und ein Gast vor der Statue von König Kamehameha I. in Honolulu', 'Nasia y una visitante ante la estatua del rey Kamehameha I en Honolulu'],
  pearl: ['arizona', '30%', 'View of the USS Arizona Memorial from the shuttle boat', 'Blick vom Shuttleboot auf das USS Arizona Memorial', 'Vista del Memorial del USS Arizona desde la embarcación de traslado']
}
export function guestPhoto(key,lang) {
  const photo = photos[key]
  if (!photo) return null
  return {src:'/guests/'+photo[0]+'.webp', position:'50% '+photo[1], alt:photo[{en:2,de:3,es:4}[lang]]}
}
