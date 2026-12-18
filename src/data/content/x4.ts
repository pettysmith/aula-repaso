import { ex, q, tbl, v, type UnitContent } from '../types'

// Extra 4 · Los tiempos — alle Zeitformen bis A2 im Überblick (eigene Erklärungen und Sätze)
export const X4: UnitContent = {
  n: 94,
  topics: [
    {
      id: 'mapa',
      title: { es: 'El mapa de los tiempos', de: 'Die Landkarte: welche Zeitform wofür?' },
      rule: {
        es: 'Hasta A2 necesitas siete formas. Presente para lo habitual, estar + gerundio para lo que pasa ahora mismo, ir a + infinitivo para planes, pretérito perfecto para el pasado relacionado con hoy, indefinido para hechos terminados en un momento concreto del pasado, imperfecto para describir y contar costumbres del pasado, y estaba + gerundio para una acción en curso en el pasado.',
        de: 'Bis A2 brauchst du sieben Formen. Präsens: was du normalerweise tust. estar + Gerundium: was gerade jetzt passiert. ir a + Infinitiv: Pläne. Perfekt (he hablado): Vergangenheit, die noch mit heute zu tun hat. Indefinido (hablé): abgeschlossene Ereignisse zu einem bestimmten Zeitpunkt. Imperfecto (hablaba): Beschreibung und Gewohnheiten von früher. estaba + Gerundium: was damals gerade lief. Das Wichtigste sind die Signalwörter.',
      },
      table: tbl(['Zeitform', 'wofür', 'Signalwörter', 'Beispiel'], ['Tiempo', 'Uso', 'Marcadores', 'Ejemplo'], [
        ['presente (hablo)', 'normalerweise, immer, Fakten', 'siempre, normalmente, los lunes', 'Normalmente como a las dos.'],
        ['estar + gerundio (estoy hablando)', 'gerade jetzt', 'ahora, en este momento', 'Ahora estoy comiendo.'],
        ['ir a + infinitivo (voy a hablar)', 'Pläne, Zukunft', 'mañana, el próximo año, esta tarde', 'Mañana voy a comer con Ana.'],
        ['perfecto (he hablado)', 'Vergangenheit mit Bezug zu jetzt', 'hoy, esta semana, ya, todavía no, nunca', 'Hoy he comido paella.'],
        ['indefinido (hablé)', 'abgeschlossen, bestimmter Zeitpunkt', 'ayer, el lunes pasado, en 2020, hace dos años', 'Ayer comí en casa de mi madre.'],
        ['imperfecto (hablaba)', 'Beschreibung, Gewohnheit früher', 'antes, de niño, siempre, cuando era joven', 'De niño comía mucho chocolate.'],
        ['estaba + gerundio (estaba hablando)', 'lief gerade, als … passierte', 'cuando, mientras', 'Estaba comiendo cuando llamaste.'],
      ]),
      examples: [
        ex('Normalmente trabajo en casa, pero hoy he ido a la oficina.', 'Normalerweise arbeite ich zu Hause, aber heute bin ich ins Büro gegangen.'),
        ex('Ayer estuve en Toledo. Hacía mucho calor.', 'Gestern war ich in Toledo. Es war sehr heiß.'),
        ex('Ahora estoy aprendiendo español y en verano voy a viajar a Perú.', 'Gerade lerne ich Spanisch, und im Sommer reise ich nach Peru.'),
      ],
      trap: {
        de: 'Im Deutschen sagst du fast alles im Perfekt („ich bin gestern gegangen“). Auf Spanisch entscheidet das Signalwort: ayer → Indefinido (ayer fui), hoy → Perfekt (hoy he ido).',
        es: 'Ayer → indefinido. Hoy → perfecto.',
      },
      exercises: [
        q('Ayer ___ al médico.', 'Gestern bin ich zum Arzt gegangen.', ['he ido', 'fui', 'voy'], 1, 'ayer → Indefinido: fui.', 'Ayer → indefinido.'),
        q('Hoy ___ tres cafés.', 'Heute habe ich drei Kaffee getrunken.', ['he tomado', 'tomé', 'tomaba'], 0, 'hoy → Perfekt: he tomado.', 'Hoy → perfecto.'),
        q('Mañana ___ la casa.', 'Morgen putze ich die Wohnung.', ['he limpiado', 'limpiaba', 'voy a limpiar'], 2, 'mañana, Plan → ir a + Infinitiv.', 'Plan → ir a + infinitivo.'),
        q('Ahora no puedo hablar, ___.', 'Ich kann jetzt nicht reden, ich fahre gerade Auto.', ['conduje', 'estoy conduciendo', 'conducía'], 1, 'gerade jetzt → estar + Gerundium.', 'Ahora mismo → estar + gerundio.'),
        q('De pequeño ___ en un pueblo.', 'Als Kind habe ich in einem Dorf gewohnt.', ['vivía', 'he vivido', 'voy a vivir'], 0, 'de pequeño (als Kind), Beschreibung früher → Imperfecto.', 'De pequeño → imperfecto.'),
      ],
    },
    {
      id: 'formas',
      title: { es: 'Un verbo en todos los tiempos', de: 'Ein Verb durch alle Zeitformen' },
      rule: {
        es: 'Aquí ves el verbo regular hablar en las cuatro formas principales. Comer y vivir funcionan igual con sus terminaciones: en el indefinido -í, -iste, -ió…; en el imperfecto -ía, -ías, -ía…; en el perfecto el participio -ido (comido, vivido).',
        de: 'Hier siehst du das regelmäßige Verb hablar (sprechen) in den vier Hauptformen. comer (essen) und vivir (wohnen, leben) gehen genauso, nur mit ihren Endungen: Indefinido -í, -iste, -ió …; Imperfecto -ía, -ías, -ía …; Perfekt mit -ido (comido, vivido).',
      },
      table: tbl(['Person', 'Präsens', 'Perfekt', 'Indefinido', 'Imperfecto'], ['Persona', 'Presente', 'Perfecto', 'Indefinido', 'Imperfecto'], [
        ['yo', 'hablo', 'he hablado', 'hablé', 'hablaba'],
        ['tú', 'hablas', 'has hablado', 'hablaste', 'hablabas'],
        ['él / ella / usted', 'habla', 'ha hablado', 'habló', 'hablaba'],
        ['nosotros/-as', 'hablamos', 'hemos hablado', 'hablamos', 'hablábamos'],
        ['vosotros/-as', 'habláis', 'habéis hablado', 'hablasteis', 'hablabais'],
        ['ellos / ellas / ustedes', 'hablan', 'han hablado', 'hablaron', 'hablaban'],
      ]),
      examples: [
        ex('Comí → he comido → comía', 'ich aß (gestern) → ich habe gegessen (heute) → ich aß (früher immer)'),
        ex('Viví en Madrid dos años.', 'Ich habe zwei Jahre in Madrid gewohnt (abgeschlossen).'),
        ex('Cuando vivía en Madrid, salía mucho.', 'Als ich in Madrid wohnte, bin ich viel ausgegangen (Gewohnheit).'),
      ],
      trap: {
        de: 'Akzent entscheidet: hablo = ich spreche, habló = er/sie sprach. Und hablamos ist im Präsens und im Indefinido gleich, das Signalwort zeigt, was gemeint ist.',
        es: 'Hablo (presente) / habló (indefinido). Hablamos es igual en los dos.',
      },
      exercises: [
        q('Ayer mi jefe ___ conmigo.', 'Gestern hat mein Chef mit mir gesprochen.', ['hablo', 'habló', 'hablaba'], 1, 'ayer, er → Indefinido: habló (mit Akzent).', 'Indefinido → habló.'),
        q('Antes mis abuelos ___ en el campo.', 'Früher haben meine Großeltern auf dem Land gelebt.', ['vivían', 'vivieron', 'viven'], 0, 'antes (früher), Beschreibung → Imperfecto: vivían.', 'Antes → imperfecto.'),
        q('Esta mañana ___ con mi hermana.', 'Heute Morgen habe ich mit meiner Schwester gesprochen.', ['he hablado', 'hablaba', 'hablo'], 0, 'esta mañana (heute) → Perfekt.', 'Esta mañana → perfecto.'),
        q('Imperfecto von „comer“, nosotros:', 'Wir aßen (früher immer).', ['comíamos', 'comimos', 'comemos'], 0, '-er im Imperfecto: -íamos → comíamos.', 'Comíamos.'),
        q('Indefinido von „vivir“, tú:', 'Du hast gewohnt (abgeschlossen).', ['viviste', 'vivías', 'vives'], 0, '-ir im Indefinido: -iste → viviste.', 'Viviste.'),
      ],
    },
    {
      id: 'presente-ahora',
      title: { es: 'Presente o estar + gerundio', de: 'Präsens oder estar + Gerundium?' },
      rule: {
        es: 'El presente habla de lo habitual o de lo que es verdad en general: Trabajo en un banco. Estar + gerundio habla de lo que pasa en este momento o en esta época: Estoy trabajando, Este mes estoy trabajando mucho.',
        de: 'Präsens: was du normalerweise tust oder was allgemein gilt: Trabajo en un banco (Ich arbeite bei einer Bank). estar + Gerundium: was jetzt gerade läuft, auch in dieser Zeit: Estoy trabajando (Ich arbeite gerade), Este mes estoy trabajando mucho (Diesen Monat arbeite ich viel). Im Deutschen hilft das Wort „gerade“.',
      },
      examples: [
        ex('Leo mucho. Ahora estoy leyendo una novela de misterio.', 'Ich lese viel. Gerade lese ich einen Krimi.'),
        ex('¿Qué haces? — Estoy preparando la cena.', 'Was machst du? — Ich mache gerade Abendessen.'),
        ex('Los domingos llamo a mi madre.', 'Sonntags rufe ich meine Mutter an.'),
      ],
      trap: {
        de: '¿Qué haces? kann beides heißen: „Was machst du (gerade)?“ und „Was machst du (beruflich/normalerweise)?“. Die Antwort mit estar + Gerundium sagt: gerade jetzt.',
        es: '¿Qué haces? puede ser ahora o en general.',
      },
      exercises: [
        q('No puedo salir, ___ los deberes.', 'Ich kann nicht raus, ich mache gerade Hausaufgaben.', ['hago', 'estoy haciendo', 'hacía'], 1, 'gerade jetzt → estoy haciendo.', 'Ahora → estar + gerundio.'),
        q('Siempre ___ en bici al trabajo.', 'Ich fahre immer mit dem Rad zur Arbeit.', ['voy', 'estoy yendo', 'vaya'], 0, 'siempre, Gewohnheit jetzt → Präsens.', 'Siempre → presente.'),
        q('Gerundium von „dormir“:', 'schlafend', ['durmiendo', 'dormiendo', 'dormido'], 0, 'dormir: o → u im Gerundium → durmiendo.', 'Dormir → durmiendo.'),
        q('Gerundium von „leer“:', 'lesend', ['leyendo', 'leiendo', 'leído'], 0, 'Vokal vor -iendo → -yendo: leyendo.', 'Leer → leyendo.'),
      ],
    },
    {
      id: 'perfecto-indefinido',
      title: { es: 'Perfecto o indefinido', de: 'Perfekt oder Indefinido?' },
      rule: {
        es: 'En España se usa el perfecto (he comido) cuando el tiempo todavía no ha terminado o no se dice cuándo: hoy, esta semana, este año, ya, todavía no, alguna vez, nunca. El indefinido (comí) se usa para un momento terminado y separado de ahora: ayer, anoche, la semana pasada, en 2019, hace un mes.',
        de: 'In Spanien nimmst du das Perfekt (he comido), wenn der Zeitraum noch läuft oder kein Zeitpunkt genannt wird: hoy (heute), esta semana (diese Woche), este año, ya (schon), todavía no (noch nicht), alguna vez (schon mal), nunca (nie). Das Indefinido (comí) nimmst du für einen abgeschlossenen Zeitpunkt: ayer (gestern), anoche (gestern Abend), la semana pasada (letzte Woche), en 2019, hace un mes (vor einem Monat).',
      },
      table: tbl(['Perfekt (he …)', 'Indefinido (…é / …í)'], ['Perfecto', 'Indefinido'], [
        ['hoy, esta mañana, esta tarde', 'ayer, anoche, anteayer'],
        ['esta semana, este mes, este año', 'la semana pasada, el mes pasado, el año pasado'],
        ['ya, todavía no', 'en 2019, en mayo, el lunes'],
        ['alguna vez, nunca, muchas veces', 'hace dos días, hace un año'],
      ]),
      examples: [
        ex('¿Has estado alguna vez en Cuba? — Sí, estuve allí en 2018.', 'Warst du schon mal auf Kuba? — Ja, 2018 war ich dort.'),
        ex('Esta semana he trabajado mucho.', 'Diese Woche habe ich viel gearbeitet.'),
        ex('La semana pasada trabajé poco.', 'Letzte Woche habe ich wenig gearbeitet.'),
        ex('Todavía no he visto la nueva película.', 'Ich habe den neuen Film noch nicht gesehen.'),
      ],
      trap: {
        de: 'Fragen ohne Zeitpunkt („Warst du schon mal …?“) → Perfekt. Kommt in der Antwort ein Zeitpunkt („2018“), wechselst du ins Indefinido. In Lateinamerika hörst du fast nur Indefinido, auch das ist dort richtig.',
        es: 'Sin momento concreto → perfecto; con momento → indefinido.',
      },
      exercises: [
        q('Esta semana ___ dos veces al gimnasio.', 'Diese Woche war ich zweimal im Fitnessstudio.', ['fui', 'he ido', 'iba'], 1, 'esta semana → Perfekt.', 'Esta semana → perfecto.'),
        q('El año pasado ___ en Lisboa.', 'Letztes Jahr war ich in Lissabon.', ['he estado', 'estuve', 'estoy'], 1, 'el año pasado → Indefinido.', 'El año pasado → indefinido.'),
        q('¿Ya ___ los billetes?', 'Hast du die Tickets schon gekauft?', ['has comprado', 'compraste ayer', 'comprabas'], 0, 'ya (schon) → Perfekt.', 'Ya → perfecto.'),
        q('Hace tres años ___ a mi pareja.', 'Vor drei Jahren habe ich meine Partnerin kennengelernt.', ['he conocido', 'conocí', 'conocía'], 1, 'hace tres años (Zeitpunkt) → Indefinido.', 'Hace + tiempo → indefinido.'),
        q('Nunca ___ sushi.', 'Ich habe noch nie Sushi gegessen.', ['comí', 'he comido', 'comía'], 1, 'nunca (ohne Zeitpunkt) → Perfekt.', 'Nunca → perfecto.'),
      ],
    },
    {
      id: 'indefinido-imperfecto',
      title: { es: 'Indefinido o imperfecto', de: 'Indefinido oder Imperfecto?' },
      rule: {
        es: 'Para contar una historia: el indefinido cuenta lo que pasó (los hechos, uno detrás de otro). El imperfecto describe la situación: cómo era, qué tiempo hacía, qué se hacía normalmente. Y estaba + gerundio dice qué estaba pasando cuando ocurrió algo.',
        de: 'Beim Erzählen: Das Indefinido erzählt, was passierte (die Handlung, Schritt für Schritt). Das Imperfecto beschreibt den Hintergrund: wie es war, wie das Wetter war, was man normalerweise tat. estaba + Gerundium sagt, was gerade lief, als etwas passierte. Bild: Imperfecto ist die Bühne, Indefinido ist die Handlung.',
      },
      table: tbl(['Imperfecto (Bühne)', 'Indefinido (Handlung)'], ['Imperfecto', 'Indefinido'], [
        ['Hacía sol y había mucha gente.', 'De repente empezó a llover.'],
        ['Estaba en la cocina.', 'Sonó el teléfono.'],
        ['Estaba durmiendo.', 'Me despertó un ruido.'],
        ['De niño iba al pueblo cada verano.', 'Un verano conocí a mi mejor amigo allí.'],
      ]),
      examples: [
        ex('Era tarde y estaba muy cansado, así que me fui a casa.', 'Es war spät und ich war sehr müde, also bin ich nach Hause gegangen.'),
        ex('Estábamos cenando cuando llegó Luis.', 'Wir aßen gerade zu Abend, als Luis kam.'),
        ex('Antes fumaba, pero lo dejé hace cinco años.', 'Früher habe ich geraucht, aber vor fünf Jahren habe ich aufgehört.'),
      ],
      trap: {
        de: 'Frag dich: Passiert etwas (Handlung → Indefinido) oder beschreibe ich, wie es war (Bühne → Imperfecto)? Gefühle und Zustände im Hintergrund sind meist Imperfecto: Estaba nervioso.',
        es: 'Acción → indefinido. Descripción → imperfecto.',
      },
      exercises: [
        q('___ las once cuando llegué a casa.', 'Es war elf Uhr, als ich nach Hause kam.', ['Fueron', 'Eran', 'Son'], 1, 'Uhrzeit als Hintergrund → Imperfecto: Eran las once.', 'Hora (descripción) → eran.'),
        q('Estaba leyendo cuando ___ la luz.', 'Ich las gerade, als der Strom ausfiel.', ['se iba', 'se fue', 'se va'], 1, 'plötzliches Ereignis → Indefinido: se fue.', 'Acción puntual → indefinido.'),
        q('Cuando era pequeña, ___ todos los veranos a la playa.', 'Als ich klein war, bin ich jeden Sommer an den Strand gefahren.', ['iba', 'he ido', 'voy'], 0, 'Gewohnheit als Kind → Imperfecto.', 'Costumbre → imperfecto.'),
        q('El sábado ___ una paella para diez personas.', 'Am Samstag habe ich eine Paella für zehn Leute gemacht.', ['hacía', 'hice', 'hago'], 1, 'el sábado, einmalige Handlung → Indefinido: hice.', 'Acción terminada → indefinido.'),
        q('Mientras yo cocinaba, los niños ___.', 'Während ich kochte, spielten die Kinder.', ['jugaban', 'han jugado', 'juegan'], 0, 'zwei Hintergrund-Handlungen gleichzeitig (mientras) → Imperfecto.', 'Mientras → imperfecto.'),
      ],
    },
    {
      id: 'mezcla',
      title: { es: 'Entrenamiento: todos los tiempos', de: 'Training: alle Zeitformen gemischt' },
      rule: {
        es: 'Ahora mezclamos todo. Busca primero el marcador temporal (ayer, hoy, ahora, mañana, antes…) y decide con el mapa: habitual, ahora, plan, pasado con hoy, hecho terminado, descripción del pasado.',
        de: 'Jetzt kommt alles gemischt. Such zuerst das Signalwort (ayer, hoy, ahora, mañana, antes …) und entscheide mit der Landkarte aus dem ersten Thema: Gewohnheit, gerade jetzt, Plan, Vergangenheit mit Bezug zu heute, abgeschlossenes Ereignis oder Beschreibung von früher.',
      },
      examples: [
        ex('Antes vivía en Berlín, pero el año pasado me mudé a Hamburgo.', 'Früher habe ich in Berlin gewohnt, aber letztes Jahr bin ich nach Hamburg gezogen.'),
        ex('Hoy he empezado el curso y mañana voy a estudiar el vocabulario.', 'Heute habe ich mit dem Kurs angefangen, und morgen lerne ich die Vokabeln.'),
        ex('Ahora estoy escribiendo un correo a la profesora.', 'Gerade schreibe ich der Lehrerin eine E-Mail.'),
      ],
      exercises: [
        q('Anoche ___ muy mal.', 'Letzte Nacht habe ich sehr schlecht geschlafen.', ['he dormido', 'dormí', 'duermo'], 1, 'anoche → Indefinido.', 'Anoche → indefinido.'),
        q('El próximo verano ___ a Colombia.', 'Nächsten Sommer reisen wir nach Kolumbien.', ['vamos a viajar', 'viajamos ayer', 'viajábamos'], 0, 'Plan in der Zukunft → ir a + Infinitiv.', 'Plan → ir a.'),
        q('Todavía no ___ con el jefe.', 'Ich habe noch nicht mit dem Chef gesprochen.', ['hablé', 'he hablado', 'hablaba'], 1, 'todavía no → Perfekt.', 'Todavía no → perfecto.'),
        q('Antes la gente ___ más cartas.', 'Früher haben die Leute mehr Briefe geschrieben.', ['escribía', 'escribió', 'ha escrito'], 0, 'antes, Gewohnheit → Imperfecto.', 'Antes → imperfecto.'),
        q('¡Silencio! El bebé ___.', 'Ruhe! Das Baby schläft gerade.', ['duerme siempre', 'está durmiendo', 'durmió'], 1, 'gerade jetzt → estar + Gerundium.', 'Ahora → estar + gerundio.'),
        q('En 2015 ___ mi primer trabajo.', '2015 habe ich meine erste Arbeitsstelle bekommen.', ['conseguí', 'he conseguido', 'conseguía'], 0, 'Jahreszahl (abgeschlossen) → Indefinido.', 'Año concreto → indefinido.'),
        q('Hoy ___ a Carmen en el mercado.', 'Heute habe ich Carmen auf dem Markt gesehen.', ['veía', 'he visto', 'veo siempre'], 1, 'hoy → Perfekt.', 'Hoy → perfecto.'),
      ],
    },
  ],
  vocab: [
    v('ayer', 'gestern', 'Signalwort → Indefinido', 'Ayer fui al cine.', 'Gestern war ich im Kino.'),
    v('anoche', 'gestern Abend, letzte Nacht', 'Signalwort → Indefinido', 'Anoche cené con Ana.', 'Gestern Abend habe ich mit Ana gegessen.'),
    v('la semana pasada', 'letzte Woche', 'Signalwort → Indefinido', 'La semana pasada estuve enfermo.', 'Letzte Woche war ich krank.'),
    v('hace dos años', 'vor zwei Jahren', 'Signalwort → Indefinido', 'Hace dos años empecé a aprender español.', 'Vor zwei Jahren habe ich angefangen, Spanisch zu lernen.'),
    v('hoy', 'heute', 'Signalwort → Perfekt', 'Hoy he trabajado mucho.', 'Heute habe ich viel gearbeitet.'),
    v('esta semana', 'diese Woche', 'Signalwort → Perfekt', 'Esta semana he dormido poco.', 'Diese Woche habe ich wenig geschlafen.'),
    v('ya', 'schon', 'Signalwort → Perfekt', 'Ya he terminado.', 'Ich bin schon fertig.'),
    v('todavía no', 'noch nicht', 'Signalwort → Perfekt', 'Todavía no he comido.', 'Ich habe noch nicht gegessen.'),
    v('alguna vez', 'schon einmal (jemals)', 'Signalwort → Perfekt', '¿Has estado alguna vez en Chile?', 'Warst du schon mal in Chile?'),
    v('nunca', 'nie', 'Signalwort → Perfekt', 'Nunca he visto la nieve.', 'Ich habe noch nie Schnee gesehen.'),
    v('antes', 'früher', 'Signalwort → Imperfecto', 'Antes vivía en el campo.', 'Früher habe ich auf dem Land gewohnt.'),
    v('de niño', 'als Kind', 'Signalwort → Imperfecto (de niña: Mädchen)', 'De niño jugaba al fútbol.', 'Als Kind habe ich Fußball gespielt.'),
    v('mientras', 'während', 'Konjunktion → meist Imperfecto', 'Mientras cocinaba, escuchaba la radio.', 'Während ich kochte, hörte ich Radio.'),
    v('de repente', 'plötzlich', 'Signalwort → Indefinido', 'De repente se fue la luz.', 'Plötzlich fiel der Strom aus.'),
    v('ahora mismo', 'genau jetzt, gerade', 'Signalwort → estar + Gerundium', 'Ahora mismo estoy ocupado.', 'Gerade bin ich beschäftigt.'),
    v('el próximo año', 'nächstes Jahr', 'Signalwort → ir a + Infinitiv', 'El próximo año voy a estudiar en Madrid.', 'Nächstes Jahr studiere ich in Madrid.'),
  ],
  phrases: [
    ex('¿Qué hiciste ayer?', 'Was hast du gestern gemacht?'),
    ex('¿Qué has hecho hoy?', 'Was hast du heute gemacht?'),
    ex('¿Qué vas a hacer mañana?', 'Was machst du morgen?'),
    ex('¿Qué estás haciendo?', 'Was machst du gerade?'),
    ex('¿Cómo era tu vida antes?', 'Wie war dein Leben früher?'),
  ],
}
