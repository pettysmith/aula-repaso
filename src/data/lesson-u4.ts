// Eigene Inhalte zum Kapitelthema "Comparativos" (Unidad 4)

export interface Example { es: string; de: string }
export interface Exercise { prompt: string; de: string; options: string[]; answer: number; why: { de: string; es: string } }

export const LESSON = {
  unit: 4,
  title: { es: 'Comparar', de: 'Vergleichen' },
  rule: {
    es: 'Para comparar dos cosas usamos más o menos + adjetivo + que. Si son iguales, usamos tan + adjetivo + como. Algunos adjetivos tienen forma propia: bueno → mejor, malo → peor.',
    de: 'Zum Vergleichen sagst du más (mehr) oder menos (weniger) + Adjektiv + que (als). Sind zwei Dinge gleich, sagst du tan + Adjektiv + como (so … wie). Vier Adjektive haben eine eigene Form: bueno → mejor (besser), malo → peor (schlechter), grande → mayor (älter), pequeño → menor (jünger).',
  },
  table: [
    { form: 'más + adj. + que', de: 'mehr … als', es: 'El salón es más grande que la cocina.' },
    { form: 'menos + adj. + que', de: 'weniger … als', es: 'Mi piso es menos caro que el tuyo.' },
    { form: 'tan + adj. + como', de: 'so … wie', es: 'La terraza es tan amplia como el salón.' },
    { form: 'mejor / peor que', de: 'besser / schlechter als', es: 'Este barrio es mejor que el centro.' },
  ],
  examples: [
    { es: 'Mi piso nuevo es más luminoso que el antiguo.', de: 'Meine neue Wohnung ist heller als die alte.' },
    { es: 'Hamburgo es menos caro que Múnich.', de: 'Hamburg ist weniger teuer als München.' },
    { es: 'Tu habitación es tan grande como la mía.', de: 'Dein Zimmer ist so groß wie meins.' },
  ] as Example[],
  trap: {
    de: 'Nicht „más bueno“ sagen, sondern „mejor“. Und nach tan kommt como, nicht que.',
    es: 'No decimos «más bueno», sino «mejor». Y después de tan va como, no que.',
  },
  exercises: [
    { prompt: 'La cocina es ___ pequeña que el salón.', de: 'Die Küche ist kleiner als das Wohnzimmer.', options: ['más', 'tan', 'mejor'], answer: 0, why: { de: 'Ungleich + „que“ → más.', es: 'Desigualdad con «que» → más.' } },
    { prompt: 'Mi barrio es tan tranquilo ___ el tuyo.', de: 'Mein Viertel ist so ruhig wie deins.', options: ['que', 'como', 'de'], answer: 1, why: { de: 'Nach tan immer como.', es: 'Después de tan siempre va como.' } },
    { prompt: 'Este piso es ___ que el otro: tiene terraza.', de: 'Diese Wohnung ist besser als die andere: Sie hat eine Terrasse.', options: ['más bueno', 'mejor', 'tan bueno'], answer: 1, why: { de: 'bueno → mejor.', es: 'bueno → mejor.' } },
    { prompt: 'El ático es ___ luminoso que el bajo.', de: 'Die Dachwohnung ist heller als die Erdgeschosswohnung.', options: ['tan', 'más', 'como'], answer: 1, why: { de: 'Ungleich + „que“ → más.', es: 'Desigualdad con «que» → más.' } },
  ] as Exercise[],
}

// Wörterbuch für antippbare Wörter (Stufe 1: nur Wörter dieser Beispielseite)
export const GLOSSARY: Record<string, string> = {
  para: 'für, um zu', comparar: 'vergleichen', dos: 'zwei', cosas: 'Dinge', usamos: 'wir benutzen (usar)', más: 'mehr', menos: 'weniger', adjetivo: 'Adjektiv', que: 'als, dass',
  si: 'wenn, falls', son: 'sie sind (ser)', iguales: 'gleich', tan: 'so', como: 'wie', algunos: 'einige', adjetivos: 'Adjektive', tienen: 'sie haben (tener)', forma: 'Form', propia: 'eigene',
  bueno: 'gut', mejor: 'besser', malo: 'schlecht', peor: 'schlechter', salón: 'das Wohnzimmer', es: 'ist (ser)', grande: 'groß', cocina: 'die Küche', mi: 'mein', piso: 'die Wohnung',
  caro: 'teuer', tuyo: 'deins', terraza: 'die Terrasse', amplia: 'geräumig', este: 'dieser', barrio: 'das Viertel', centro: 'das Zentrum', nuevo: 'neu', luminoso: 'hell', antiguo: 'alt, früher',
  hamburgo: 'Hamburg', múnich: 'München', tu: 'dein', habitación: 'das Zimmer', mía: 'meine', el: 'der', la: 'die', no: 'nicht, nein', decimos: 'wir sagen (decir)', sino: 'sondern',
  y: 'und', después: 'danach', de: 'von, aus', va: 'geht, kommt (ir)', pequeña: 'klein', tranquilo: 'ruhig', otro: 'andere', tiene: 'hat (tener)', ático: 'die Dachwohnung', bajo: 'das Erdgeschoss; niedrig',
  siempre: 'immer', desigualdad: 'Ungleichheit', con: 'mit', mayor: 'älter, größer', menor: 'jünger, kleiner', pequeño: 'klein', lo: 'es, das', mismo: 'gleich, selbe',
}

export interface VocabCard { id: string; es: string; de: string; hint?: string; example: Example }

export const SAMPLE_CARDS: VocabCard[] = [
  { id: 'piso', es: 'el piso', de: 'die Wohnung; das Stockwerk', hint: 'm.', example: { es: 'Vivo en un piso en el tercer piso.', de: 'Ich wohne in einer Wohnung im dritten Stock.' } },
  { id: 'luminoso', es: 'luminoso, -a', de: 'hell (Raum)', hint: 'adj.', example: { es: 'El salón es muy luminoso.', de: 'Das Wohnzimmer ist sehr hell.' } },
  { id: 'ascensor', es: 'el ascensor', de: 'der Aufzug', hint: 'm.', example: { es: 'El edificio no tiene ascensor.', de: 'Das Gebäude hat keinen Aufzug.' } },
  { id: 'alquiler', es: 'el alquiler', de: 'die Miete', hint: 'm.', example: { es: 'El alquiler cuesta 900 euros.', de: 'Die Miete kostet 900 Euro.' } },
  { id: 'amueblado', es: 'amueblado, -a', de: 'möbliert', hint: 'adj.', example: { es: 'Busco un piso amueblado.', de: 'Ich suche eine möblierte Wohnung.' } },
  { id: 'estanteria', es: 'la estantería', de: 'das Regal', hint: 'f.', example: { es: 'Los libros están en la estantería.', de: 'Die Bücher sind im Regal.' } },
]
