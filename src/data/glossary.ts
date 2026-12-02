import { CONTENT } from './content'

// Grundwortschatz für antippbare Wörter (Funktionswörter und häufige Formen)
const BASE: Record<string, string> = {
  a: 'nach, zu, an', al: 'zum, zur (a + el)', algo: 'etwas', alguien: 'jemand', ahora: 'jetzt', aquí: 'hier', allí: 'dort', así: 'so', también: 'auch', tampoco: 'auch nicht',
  antes: 'vorher, früher', después: 'danach', siempre: 'immer', nunca: 'nie', hoy: 'heute', mañana: 'morgen', ayer: 'gestern', ya: 'schon', todavía: 'noch',
  muy: 'sehr', mucho: 'viel', mucha: 'viel', muchos: 'viele', muchas: 'viele', poco: 'wenig', más: 'mehr', menos: 'weniger', tan: 'so', como: 'wie, als', que: 'dass, als, der/die/das',
  y: 'und', o: 'oder', pero: 'aber', porque: 'weil', si: 'wenn, ob', sí: 'ja', no: 'nein, nicht', con: 'mit', sin: 'ohne', de: 'von, aus', del: 'vom (de + el)', en: 'in, an, auf',
  para: 'für, um zu', por: 'durch, wegen, für', entre: 'zwischen', sobre: 'über', hasta: 'bis', desde: 'seit, von', durante: 'während', cerca: 'nah', lejos: 'weit',
  el: 'der', la: 'die', los: 'die (m. Pl.)', las: 'die (f. Pl.)', un: 'ein', una: 'eine', unos: 'einige', unas: 'einige', lo: 'es, ihn', le: 'ihm, ihr', les: 'ihnen',
  me: 'mir, mich', te: 'dir, dich', se: 'sich', nos: 'uns', os: 'euch', mi: 'mein', mis: 'meine', tu: 'dein', tus: 'deine', su: 'sein, ihr', sus: 'seine, ihre',
  yo: 'ich', tú: 'du', él: 'er', ella: 'sie', usted: 'Sie', nosotros: 'wir', vosotros: 'ihr', ellos: 'sie', ellas: 'sie', mí: 'mir, mich', ti: 'dir, dich',
  este: 'dieser', esta: 'diese', estos: 'diese', estas: 'diese', ese: 'jener', esa: 'jene', eso: 'das', esto: 'das hier', otro: 'anderer', otra: 'andere', todo: 'alles', todos: 'alle',
  qué: 'was', cómo: 'wie', dónde: 'wo', cuándo: 'wann', cuánto: 'wie viel', cuántos: 'wie viele', quién: 'wer', por_qué: 'warum',
  es: 'ist (ser)', son: 'sind (ser)', soy: 'bin (ser)', eres: 'bist (ser)', somos: 'sind (ser)', está: 'ist (estar)', están: 'sind (estar)', estoy: 'bin (estar)', estás: 'bist (estar)', estamos: 'sind (estar)', estáis: 'seid (estar)',
  hay: 'es gibt', tengo: 'ich habe', tienes: 'du hast', tiene: 'hat', tienen: 'haben', tenemos: 'wir haben', puedo: 'ich kann, darf', puedes: 'du kannst', puede: 'kann', podrías: 'könntest du', podría: 'könnten Sie',
  quiero: 'ich will', quieres: 'du willst', queremos: 'wir wollen', voy: 'ich gehe', vas: 'du gehst', va: 'geht', vamos: 'wir gehen', hago: 'ich mache', haces: 'du machst', haciendo: 'machend',
  vivo: 'ich wohne', vive: 'wohnt', vivir: 'wohnen, leben', trabajo: 'ich arbeite; die Arbeit', trabajar: 'arbeiten', necesito: 'ich brauche', busco: 'ich suche', buscando: 'suchend',
  gusta: 'gefällt', gustan: 'gefallen', encanta: 'gefällt sehr', encantan: 'gefallen sehr', prefiero: 'ich mag lieber', prefieres: 'du magst lieber', prefiere: 'mag lieber',
  grande: 'groß', pequeño: 'klein', pequeña: 'klein', nuevo: 'neu', nueva: 'neu', antiguo: 'alt', antigua: 'alt', bonito: 'schön', bonita: 'schön', bueno: 'gut', malo: 'schlecht', mejor: 'besser', peor: 'schlechter',
  mayor: 'älter, größer', menor: 'jünger, kleiner', caro: 'teuer', barato: 'billig', moderno: 'modern', moderna: 'modern', limpia: 'sauber', sucia: 'schmutzig', simpáticos: 'nett',
  día: 'Tag', días: 'Tage', mes: 'Monat', año: 'Jahr', años: 'Jahre', noche: 'Nacht, Abend', momento: 'Moment', vez: 'Mal', calle: 'Straße', ciudad: 'Stadt', centro: 'Zentrum',
  mesa: 'Tisch', silla: 'Stuhl', cama: 'Bett', puerta: 'Tür', llaves: 'Schlüssel', libro: 'Buch', libros: 'Bücher', ropa: 'Kleidung', coche: 'Auto', gato: 'Katze', agua: 'Wasser',
  amigos: 'Freunde', familia: 'Familie', hermana: 'Schwester', hermano: 'Bruder', novia: 'Freundin', niño: 'Kind', niños: 'Kinder', casa: 'Haus, Zuhause', habitación: 'Zimmer', habitaciones: 'Zimmer (Pl.)',
  favor: 'Gefallen', por_favor: 'bitte', gracias: 'danke', claro: 'klar', perdona: 'Entschuldigung', siento: 'ich fühle, bedaure', español: 'Spanisch', dice: 'sagt', decir: 'sagen',
  ventana: 'Fenster', ventanas: 'Fenster (Pl.)', cocina: 'Küche', salón: 'Wohnzimmer', baño: 'Bad', piso: 'Wohnung, Stockwerk', barrio: 'Viertel', terraza: 'Terrasse', plantas: 'Pflanzen',
  comer: 'essen', comemos: 'wir essen', cocinar: 'kochen', leer: 'lesen', hablar: 'sprechen', escribir: 'schreiben', dormir: 'schlafen', pedir: 'bitten, bestellen', ir: 'gehen, fahren',
  tercer: 'dritte', dos: 'zwei', tres: 'drei', euros: 'Euro', ahí: 'da', mismo: 'selbst, gleich', ahora_mismo: 'sofort', solo: 'nur', aprendo: 'ich lerne', escuchando: 'hörend',
}

function headword(es: string): string[] {
  // "el vecino / la vecina" → ["vecino", "vecina"]; "luminoso, -a" → ["luminoso"]
  return es.split('/').map((p) => p.trim().replace(/^(el|la|los|las)\s+/i, '').replace(/,.*$/, '').replace(/[¿?¡!.]/g, '').trim().toLowerCase()).filter((w) => w && !w.includes(' '))
}

export const GLOSSARY: Record<string, string> = (() => {
  const g: Record<string, string> = { ...BASE }
  for (const unit of Object.values(CONTENT)) {
    for (const c of unit.vocab) for (const w of headword(c.es)) g[w] = c.de
  }
  return g
})()
