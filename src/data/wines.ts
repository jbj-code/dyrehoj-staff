// Names, prices, taste and food notes come from dyrehoj.com (Dec 2026).
// Pitches, serving temperatures, pronunciation and grape background are DRAFTS for the owner to check.
import type { Text, Wine } from './types'

const none: Text = { en: '', da: '' }
const cold: Text = { en: 'Well chilled, 6–8 °C. Tilt the glass and pour slowly.', da: 'Godt afkølet, 6–8 °C. Hold glasset på skrå og skænk langsomt.' }
const cool: Text = { en: 'Chilled, 8–10 °C.', da: 'Afkølet, 8–10 °C.' }

const solaris: Text = {
  en: 'Solaris was bred in Freiburg, Germany, in 1975. It ripens early and resists mildew, which is why it does so well in Denmark.',
  da: 'Solaris blev forædlet i Freiburg i Tyskland i 1975. Den modner tidligt og er modstandsdygtig over for meldug, og derfor trives den så godt i Danmark.',
}
const souvignier: Text = {
  en: 'Souvignier Gris has pinkish skins but gives white wine. It was bred in Freiburg in 1983 and copes well with damp weather.',
  da: 'Souvignier Gris har lyserøde skaller, men giver hvidvin. Den blev forædlet i Freiburg i 1983 og klarer fugtigt vejr godt.',
}

export const seedWines: Wine[] = [
  {
    id: 'hvidvin-cuvee', name: 'Hvidvin Cuvée', kind: 'white', price: 195, glass: '#e9dc9a', grape: '', say: 'koo-VAY', dryness: 'unknown', pairings: ['shellfish', 'fish', 'cheese'], serve: cool, ownerNote: none, checked: false,
    pitch: { en: 'Our easy one to start with: fresh, lively and full of elderflower.', da: 'Vores nemme vin at starte med: frisk, livlig og fuld af hyldeblomst.' },
    taste: { en: 'Elderflower, juicy pear and a little freshly cut grass. Lively and elegant.', da: 'Hyldeblomst, saftig pære og lidt nyslået græs. Livlig og elegant.' },
    food: { en: 'Shellfish, light fish dishes and creamy cheeses.', da: 'Skaldyr, lette fiskeretter og cremede oste.' },
    grapeStory: { en: 'Cuvée simply means a blend. Ask the owner which grapes are in the current one.', da: 'Cuvée betyder blot en blanding. Spørg ejeren, hvilke druer der er i den aktuelle.' },
  },
  {
    id: 'solaris-reserve', name: 'Solaris Reserve', kind: 'white', price: 295, glass: '#dfc56a', grape: 'Solaris', say: 'so-LAH-ris', dryness: 'unknown', pairings: ['fish', 'meat', 'cheese'], ownerNote: none, checked: false,
    serve: { en: 'Lightly chilled, 10–12 °C. Too cold hides the oak.', da: 'Let afkølet, 10–12 °C. For koldt skjuler fadet.' },
    pitch: { en: 'The big white. It has been in oak, so it is rounder and richer than the others.', da: 'Den store hvide. Den har fået fad, så den er rundere og fyldigere end de andre.' },
    taste: { en: 'Fresh fruit with gentle spice from the oak. Deep, complex and silky.', da: 'Frisk frugt med fine krydderier fra fadet. Dyb, kompleks og silkeblød.' },
    food: { en: 'Grilled fish, light meat dishes and mature cheeses.', da: 'Grillet fisk, lette kødretter og modne oste.' }, grapeStory: solaris,
  },
  {
    id: 'solaris-select-04', name: 'Solaris Select 04', kind: 'white', price: 245, glass: '#e8d684', grape: 'Solaris', say: 'so-LAH-ris', dryness: 'dry', pairings: ['fish', 'green', 'cheese'], serve: cool, ownerNote: none, checked: false,
    pitch: { en: 'Each year the cellar master picks out wines with real character. This one shows Solaris at its best.', da: 'Hvert år udvælger vinkyperen vine med særlig karakter. Denne viser Solaris fra sin bedste side.' },
    taste: { en: 'Dry and fruity: ripe pear, white peach and plenty of elderflower.', da: 'Tør og frugtig: moden pære, hvid fersken og masser af hyldeblomst.' },
    food: { en: 'Light fish dishes, salads and fresh cheeses.', da: 'Lette fiskeretter, salater og friske oste.' }, grapeStory: solaris,
  },
  {
    id: 'souvignier-gris-select-87', name: 'Souvignier Gris Select 87', kind: 'white', price: 245, glass: '#e6d79b', grape: 'Souvignier Gris', say: 'soo-vin-YAY gree', dryness: 'dry', pairings: ['fish', 'green', 'cheese'], serve: cool, ownerNote: none, checked: false,
    pitch: { en: 'Also hand-picked by the cellar master. A modern, dry white with a herbal twist.', da: 'Også udvalgt af vinkyperen. En moderne, tør hvidvin med et strejf af urter.' },
    taste: { en: 'Ripe pear, white peach and citrus blossom, then a touch of herbs and green tea.', da: 'Moden pære, hvid fersken og citrusblomst, derefter lidt krydderurter og grøn te.' },
    food: { en: 'Light fish dishes, salads and fresh cheeses.', da: 'Lette fiskeretter, salater og friske oste.' }, grapeStory: souvignier,
  },
  {
    id: 'blanc-de-noirs', name: 'Blanc de Noirs', kind: 'sparkling', price: 425, glass: '#eccf9d', grape: 'Pinot Noir', say: 'blonk duh NWAHR', dryness: 'dry', pairings: ['shellfish', 'fish', 'cheese'], serve: cold, ownerNote: none, checked: false,
    pitch: { en: 'White bubbles made from dark grapes. Our most exclusive sparkling wine.', da: 'Hvide bobler lavet på mørke druer. Vores mest eksklusive mousserende vin.' },
    taste: { en: 'Dry, with fresh strawberry, wild raspberry and a hint of toasted brioche.', da: 'Tør, med friske jordbær, vilde hindbær og et strejf af ristet brioche.' },
    food: { en: 'Shellfish, smoked salmon and creamy cheeses.', da: 'Skaldyr, røget laks og cremede oste.' },
    grapeStory: { en: 'Pinot Noir is the famous red grape of Burgundy. The colour sits in the skins, so pressing gently and quickly gives pale juice.', da: 'Pinot Noir er Bourgognes berømte røde drue. Farven sidder i skallen, så en hurtig og nænsom presning giver lys saft.' },
  },
  {
    id: 'muscaris-mousserende', name: 'Muscaris Mousserende', kind: 'sparkling', price: 295, glass: '#ecdf98', grape: 'Muscaris', say: 'moos-KAH-ris', dryness: 'offdry', pairings: ['aperitif', 'spicy'], serve: cold, ownerNote: none, checked: false,
    pitch: { en: 'The perfumed one, with a little sweetness. A safe choice for guests who find dry wine too sharp.', da: 'Den parfumerede med lidt sødme. Et sikkert valg til gæster, der synes, tør vin er for skarp.' },
    taste: { en: 'Off-dry and fragrant, with Muscat notes and lots of elderflower.', da: 'Halvtør og duftende, med noter af muscat og masser af hyldeblomst.' },
    food: { en: 'On its own before dinner, or with spicy food.', da: 'Alene som aperitif eller til krydret mad.' },
    grapeStory: { en: 'Muscaris is a cross of Solaris and Yellow Muscat, bred in Freiburg in 1987. Muscat is where the perfume comes from.', da: 'Muscaris er en krydsning af Solaris og Gul Muskateller, forædlet i Freiburg i 1987. Duften kommer fra muscat-druen.' },
  },
  {
    id: 'souvignier-gris-mousserende', name: 'Souvignier Gris Mousserende', kind: 'sparkling', price: 295, glass: '#eadda5', grape: 'Souvignier Gris', say: 'soo-vin-YAY gree', dryness: 'dry', pairings: ['shellfish', 'meat', 'aperitif'], serve: cold, ownerNote: none, checked: false,
    pitch: { en: 'Hand-picked grapes and a second fermentation in the bottle, the same method used in Champagne.', da: 'Håndplukkede druer og anden gæring på flasken, samme metode som i Champagne.' },
    taste: { en: 'Dry and fine: white peach, pear blossom and a hint of toasted brioche.', da: 'Tør og fin: hvid fersken, pæreblomst og et strejf af ristet brioche.' },
    food: { en: 'Shellfish, poultry, or just a glass on the terrace.', da: 'Skaldyr, fjerkræ eller bare et glas på terrassen.' }, grapeStory: souvignier,
  },
  {
    id: 'monarch-rose-mousserende', name: 'Monarch Rosé Mousserende', kind: 'rose', price: 295, glass: '#e58f86', grape: 'Monarch', say: 'MOH-nark', dryness: 'offdry', pairings: ['aperitif', 'spicy'], serve: cold, ownerNote: none, checked: false,
    pitch: { en: 'Pink bubbles packed with berries and a touch of sweetness. Great for a toast.', da: 'Lyserøde bobler fyldt med bær og et strejf af sødme. God til en skål.' },
    taste: { en: 'Off-dry, with wild raspberry, cherry and blackcurrant, light floral notes and fresh brioche.', da: 'Halvtør, med vilde hindbær, kirsebær og solbær, lette blomsternoter og friskbagt brioche.' },
    food: { en: 'On its own before dinner, or with spicy food.', da: 'Alene som aperitif eller til krydret mad.' },
    grapeStory: { en: 'Monarch is a dark grape related to Solaris and Dornfelder, bred in Freiburg in 1988.', da: 'Monarch er en mørk drue i familie med Solaris og Dornfelder, forædlet i Freiburg i 1988.' },
  },
  {
    id: 'solaris-mousserende', name: 'Solaris Mousserende', kind: 'sparkling', price: 295, glass: '#ead98a', grape: 'Solaris', say: 'so-LAH-ris', dryness: 'dry', pairings: ['shellfish', 'green', 'cheese'], serve: cold, ownerNote: none, checked: false,
    pitch: { en: 'The grape Danish wine is best known for, with bubbles.', da: 'Druen, dansk vin er bedst kendt for, med bobler.' },
    taste: { en: 'Dry, with white peach, ripe pear and elderflower, plus a hint of fresh brioche.', da: 'Tør, med hvid fersken, moden pære og hyldeblomst samt et strejf af friskbagt brioche.' },
    food: { en: 'Shellfish, salads and fresh cheeses.', da: 'Skaldyr, salater og friske oste.' }, grapeStory: solaris,
  },
  {
    id: 'johanniter-mousserende', name: 'Johanniter Mousserende', kind: 'sparkling', price: 295, glass: '#e6e0a0', grape: 'Johanniter', say: 'yo-ha-NEE-ter', dryness: 'dry', pairings: ['shellfish', 'fish', 'green'], serve: cold, ownerNote: none, checked: false,
    pitch: { en: 'Often called the Riesling of the North. Crisp, dry and very refreshing.', da: 'Kaldes ofte Nordens Riesling. Sprød, tør og meget forfriskende.' },
    taste: { en: 'Dry, with crisp green apple, juicy citrus and a hint of toasted brioche.', da: 'Tør, med friske grønne æbler, saftig citrus og et strejf af ristet brioche.' },
    food: { en: 'Shellfish, sushi and vegetarian dishes.', da: 'Skaldyr, sushi og vegetariske retter.' },
    grapeStory: { en: 'Johanniter has Riesling as a parent and was bred in Freiburg in 1968.', da: 'Johanniter har Riesling som forælder og blev forædlet i Freiburg i 1968.' },
  },
]
