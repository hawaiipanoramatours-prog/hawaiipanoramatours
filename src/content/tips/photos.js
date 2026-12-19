// Keep the focal point for shorter Travel Tips cards separate from the full photos.
export const photos = {
  languages: ['guide','49%','Nasia pointing out a sight to two guests on Oʻahu','Nasia zeigt zwei Gästen auf Oʻahu etwas in der Ferne','Nasia señala un lugar a dos visitantes en Oʻahu'],
  pricingCouple: ['couple','52%','A couple posing above Honolulu with Diamond Head in the distance','Ein Paar über Honolulu mit dem Diamond Head im Hintergrund','Una pareja con Honolulu y Diamond Head al fondo'],
  shaveIce: ['haleiwa','50%','Nasia and a guest at Matsumoto Shave Ice in Haleʻiwa','Nasia mit einem Gast bei Matsumoto Shave Ice in Haleʻiwa','Nasia y una visitante en Matsumoto Shave Ice en Haleʻiwa'],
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
