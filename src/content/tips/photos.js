// Keep the focal point for shorter Travel Tips cards separate from the full photos.
export const photos = {
  price: ['temple', '57%', 'Six guests at Byodo-In Temple', 'Sechs Gäste am Byodo-In-Tempel', 'Seis visitantes en el templo Byodo-In'],
  views: ['pali', '57%', 'Three guests at Nuʻuanu Pali Lookout', 'Drei Gäste am Nuʻuanu Pali Lookout', 'Tres visitantes en el mirador de Nuʻuanu Pali'],
  family: ['coast', '50%', 'Three guests at an ocean lookout on Oʻahu', 'Drei Gäste an einem Aussichtspunkt am Meer auf Oʻahu', 'Tres visitantes en un mirador junto al mar en Oʻahu'],
  cruise: ['honolulu', '86%', 'Nasia and a guest by the King Kamehameha I statue in Honolulu', 'Nasia und ein Gast vor der Statue von König Kamehameha I. in Honolulu', 'Nasia y una visitante ante la estatua del rey Kamehameha I en Honolulu'],
  pearl: ['missouri', '52%', 'Nasia and two guests beside the Battleship Missouri at Pearl Harbor', 'Nasia und zwei Gäste am Schlachtschiff Missouri in Pearl Harbor', 'Nasia y dos visitantes junto al acorazado Missouri en Pearl Harbor']
}
export function guestPhoto(key,lang) {
  const photo = photos[key]
  if (!photo) return null
  return {src:'/guests/'+photo[0]+'.webp', position:'50% '+photo[1], alt:photo[{en:2,de:3,es:4}[lang]]}
}
