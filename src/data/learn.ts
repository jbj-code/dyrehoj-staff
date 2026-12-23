import type { Text } from './types'
export interface QA { q: Text; a: Text }

export const basics: QA[] = [
  { q: { en: 'Dry', da: 'Tør' }, a: { en: 'Not sweet. Almost all the sugar in the grapes has turned into alcohol.', da: 'Ikke sød. Næsten alt sukkeret i druerne er blevet til alkohol.' } },
  { q: { en: 'Off-dry', da: 'Halvtør' }, a: { en: 'A little sweetness is left. Softer and easier to like for many guests.', da: 'Der er lidt sødme tilbage. Blødere og nemmere at gå til for mange gæster.' } },
  { q: { en: 'Acidity', da: 'Syre' }, a: { en: 'The freshness that makes your mouth water, like biting an apple. Cool places like Denmark give a lot of it.', da: 'Friskheden, der får tænderne til at løbe i vand, som når du bider i et æble. Kølige steder som Danmark giver meget af den.' } },
  { q: { en: 'Traditional method', da: 'Traditionel metode' }, a: { en: 'The bubbles are made by a second fermentation inside the bottle, as in Champagne.', da: 'Boblerne dannes ved en anden gæring inde i flasken, som i Champagne.' } },
  { q: { en: 'Brioche notes', da: 'Noter af brioche' }, a: { en: 'A bready, toasty smell. In bottle-fermented wine it comes from resting on the yeast.', da: 'En duft af brød og ristet toast. I flaskegæret vin kommer den fra hvile på gæren.' } },
  { q: { en: 'Oak', da: 'Fad' }, a: { en: 'The wine has spent time in wooden barrels. It gets rounder and can smell of vanilla and spice.', da: 'Vinen har ligget på træfade. Den bliver rundere og kan dufte af vanilje og krydderier.' } },
  { q: { en: 'Hardy grapes (PIWI)', da: 'Hårdføre druer (PIWI)' }, a: { en: 'Grapes bred to resist mildew. They usually need less spraying and suit the Danish climate.', da: 'Druer forædlet til at modstå meldug. De kræver typisk mindre sprøjtning og passer til det danske klima.' } },
  { q: { en: 'How to taste', da: 'Sådan smager du' }, a: { en: 'Look at the colour, swirl, smell, then take a small sip. Say what it reminds you of. There is no wrong answer.', da: 'Se på farven, slyng glasset, duft, og tag så en lille slurk. Sig, hvad det minder dig om. Der er ingen forkerte svar.' } },
]

export const questions: QA[] = [
  { q: { en: '“I don’t know anything about wine. What should I try?”', da: '“Jeg ved ikke noget om vin. Hvad skal jeg prøve?”' }, a: { en: 'Ask: “Do you like it fresh and dry, or a little sweeter?” Dry: Hvidvin Cuvée or Johanniter. A little sweeter: Muscaris or Monarch Rosé.', da: 'Spørg: “Kan du lide det friskt og tørt eller lidt sødere?” Tørt: Hvidvin Cuvée eller Johanniter. Lidt sødere: Muscaris eller Monarch Rosé.' } },
  { q: { en: '“Can you really make wine in Denmark?”', da: '“Kan man virkelig lave vin i Danmark?”' }, a: { en: 'Yes. Røsnæs gets about 20% less rain than the Danish average and up to 200 more hours of sun. The chalky soil and the sea help too.', da: 'Ja. Røsnæs får cirka 20 % mindre regn end landsgennemsnittet og op til 200 flere solskinstimer. Den kalkholdige jord og havet hjælper også.' } },
  { q: { en: '“Is this Champagne?”', da: '“Er det champagne?”' }, a: { en: 'No. Only sparkling wine from the Champagne region of France can be called that. Ours is Danish sparkling wine.', da: 'Nej. Kun mousserende vin fra Champagne i Frankrig må kaldes det. Vores er dansk mousserende vin.' } },
  { q: { en: '“Why does it cost more than supermarket wine?”', da: '“Hvorfor koster den mere end vin fra supermarkedet?”' }, a: { en: 'The grapes are picked by hand and everything is made here on a small scale. Offer a taste. It explains it better than words.', da: 'Druerne plukkes i hånden, og alt laves her i lille skala. Tilbyd en smagsprøve. Den forklarer det bedre end ord.' } },
  { q: { en: '“Is it vegan? Is it organic? Any allergens?”', da: '“Er den vegansk? Økologisk? Allergener?”' }, a: { en: 'Never guess on this one. Check the label or ask the owner.', da: 'Gæt aldrig her. Tjek etiketten, eller spørg ejeren.' } },
  { q: { en: 'You don’t know the answer', da: 'Du kender ikke svaret' }, a: { en: 'Say: “Good question, let me find out for you.” Guests like that more than a guess.', da: 'Sig: “Godt spørgsmål, det finder jeg lige ud af.” Det kan gæster bedre lide end et gæt.' } },
]

export const place: QA[] = [
  { q: { en: 'Where we are', da: 'Her er vi' }, a: { en: 'Røsnæsvej 254, 4400 Kalundborg, on the Røsnæs peninsula in north-west Zealand.', da: 'Røsnæsvej 254, 4400 Kalundborg, på halvøen Røsnæs i Nordvestsjælland.' } },
  { q: { en: 'Opening hours', da: 'Åbningstider' }, a: { en: 'Tuesday to Sunday, 10:00–17:00. Closed on Mondays. Check with the owner around holidays.', da: 'Tirsdag til søndag kl. 10.00–17.00. Lukket om mandagen. Spørg ejeren omkring helligdage.' } },
  { q: { en: 'The land', da: 'Jorden' }, a: { en: 'More than 52 hectares of rolling land with chalky soil, close to the sea.', da: 'Over 52 bølgende hektar med kalkholdig jord tæt på havet.' } },
  { q: { en: 'Tours and tastings', da: 'Rundvisning og smagning' }, a: { en: 'A guided tour goes through the vineyard, winery and distillery, and ends with a tasting of three wines.', da: 'En guidet tur går gennem vinmarken, vineriet og destilleriet og slutter med smagning af tre vine.' } },
  { q: { en: 'Wine bar', da: 'Vinbar' }, a: { en: 'Around 20 wines to try, with a tasting machine. Picnic baskets must be ordered in advance.', da: 'Omkring 20 vine at smage, med smagsautomat. Picnickurve skal forudbestilles.' } },
]
