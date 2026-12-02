import { ex, q, tbl, v, type UnitContent } from '../types'

// Unidad 9 · Antes y ahora — eigene Erklärungen und Sätze
export const U9: UnitContent = {
  n: 9,
  topics: [
    {
      id: 'imperfecto-formas',
      title: { es: 'Pretérito imperfecto: formas', de: 'Imperfecto: Formen' },
      rule: {
        es: 'El imperfecto es muy regular. Verbos en -ar: -aba, -abas, -aba, -ábamos, -abais, -aban. Verbos en -er e -ir: -ía, -ías, -ía, -íamos, -íais, -ían. Solo hay tres irregulares: ser (era), ir (iba) y ver (veía).',
        de: 'Das Imperfecto ist sehr regelmäßig. -ar-Verben: -aba, -abas, -aba, -ábamos, -abais, -aban. -er- und -ir-Verben: -ía, -ías, -ía, -íamos, -íais, -ían. Es gibt nur drei unregelmäßige Verben: ser (era – war), ir (iba – ging) und ver (veía – sah). yo und él haben dieselbe Form: yo jugaba, él jugaba.',
      },
      table: tbl(['Person', 'jugar', 'tener', 'ser', 'ir'], ['Persona', 'jugar', 'tener', 'ser', 'ir'], [
        ['yo', 'jugaba', 'tenía', 'era', 'iba'],
        ['tú', 'jugabas', 'tenías', 'eras', 'ibas'],
        ['él, ella, usted', 'jugaba', 'tenía', 'era', 'iba'],
        ['nosotros/-as', 'jugábamos', 'teníamos', 'éramos', 'íbamos'],
        ['vosotros/-as', 'jugabais', 'teníais', 'erais', 'ibais'],
        ['ellos, ellas, ustedes', 'jugaban', 'tenían', 'eran', 'iban'],
      ]),
      examples: [
        ex('De pequeño jugaba al fútbol todos los días.', 'Als Kind habe ich jeden Tag Fußball gespielt.'),
        ex('Mis abuelos vivían en un pueblo y no tenían coche.', 'Meine Großeltern lebten in einem Dorf und hatten kein Auto.'),
        ex('Antes íbamos a la playa todos los veranos.', 'Früher sind wir jeden Sommer an den Strand gefahren.'),
      ],
      trap: { de: 'Keine Stammänderung wie im Präsens: jugaba (nicht „juegaba“), tenía (nicht „tienía“).', es: 'Sin cambios de raíz: jugaba, tenía.' },
      exercises: [
        q('Cuando era niño, ___ en Bremen.', 'Als ich ein Kind war, wohnte ich in Bremen.', ['vivía', 'vivaba', 'viví'], 0, '-ir → -ía.', '-ir → -ía.'),
        q('Mi madre ___ profesora.', 'Meine Mutter war Lehrerin.', ['estaba', 'era', 'iba'], 1, 'Beruf → ser, Imperfecto: era.', 'Profesión → era.'),
        q('Nosotros ___ al colegio en bici.', 'Wir sind mit dem Rad zur Schule gefahren.', ['íbamos', 'ibamos', 'fuimos'], 0, 'ir → íbamos (mit Akzent).', 'ir → íbamos.'),
        q('¿Qué ___ en la tele de pequeño?', 'Was hast du als Kind im Fernsehen geschaut?', ['veías', 'vías', 'viste'], 0, 'ver → veías.', 'ver → veías.'),
        q('Antes la gente ___ más tiempo libre.', 'Früher hatten die Leute mehr Freizeit.', ['tenía', 'tuvo', 'tiene'], 0, 'früher, Beschreibung → tenía.', 'Antes → tenía.'),
      ],
    },
    {
      id: 'imperfecto-usos',
      title: { es: 'Usos del imperfecto', de: 'Wann Imperfecto?' },
      rule: {
        es: 'Usamos el imperfecto para describir el pasado: costumbres (Antes fumaba), cómo eran las personas, los lugares y las cosas (La casa era pequeña), y circunstancias (Hacía frío, era tarde). No cuenta acciones nuevas; describe el escenario.',
        de: 'Mit dem Imperfecto beschreibst du die Vergangenheit: Gewohnheiten (Antes fumaba – Früher habe ich geraucht), wie Menschen, Orte und Dinge waren (La casa era pequeña – Das Haus war klein) und Umstände (Hacía frío – Es war kalt; era tarde – es war spät). Es erzählt keine neue Handlung, sondern malt den Hintergrund.',
      },
      table: tbl(['Gebrauch', 'Signalwörter', 'Beispiel'], ['Uso', 'Marcadores', 'Ejemplo'], [
        ['Gewohnheit', 'antes, siempre, todos los días, a menudo', 'Antes cenábamos siempre juntos.'],
        ['Beschreibung', 'de pequeño, en aquella época', 'En aquella época no había internet.'],
        ['Umstände', 'cuando, mientras', 'Cuando vivía en Madrid, salía mucho.'],
      ]),
      examples: [
        ex('En los años 80 la gente escribía cartas.', 'In den 80ern schrieben die Leute Briefe.'),
        ex('Mi primer piso era muy oscuro, pero estaba en el centro.', 'Meine erste Wohnung war sehr dunkel, aber sie lag im Zentrum.'),
        ex('Cuando estudiaba, trabajaba los fines de semana.', 'Als ich studierte, arbeitete ich am Wochenende.'),
      ],
      trap: { de: '„Früher habe ich oft …“ → Imperfecto, auch wenn im Deutschen Perfekt steht.', es: 'Costumbres del pasado → imperfecto.' },
      exercises: [
        q('Antes ___ mucho, pero ahora no fumo.', 'Früher habe ich viel geraucht, aber jetzt rauche ich nicht.', ['fumaba', 'fumé', 'he fumado'], 0, 'Gewohnheit früher → Imperfecto.', 'Costumbre → imperfecto.'),
        q('En aquella época no ___ móviles.', 'Damals gab es keine Handys.', ['había', 'hubo', 'hay'], 0, 'hay → había (Beschreibung).', 'Descripción → había.'),
        q('La casa de mis abuelos ___ un jardín enorme.', 'Das Haus meiner Großeltern hatte einen riesigen Garten.', ['tuvo', 'tenía', 'ha tenido'], 1, 'Beschreibung → tenía.', 'Descripción → tenía.'),
        q('Cuando ___ joven, viajaba mucho.', 'Als ich jung war, bin ich viel gereist.', ['fui', 'era', 'estaba'], 1, 'Lebensphase → era joven.', 'Etapa → era joven.'),
      ],
    },
    {
      id: 'ya-no-todavia',
      title: { es: 'Ya no y todavía: antes y ahora', de: 'nicht mehr und immer noch' },
      rule: {
        es: 'Ya no + presente = algo que antes pasaba y ahora no pasa (Ya no vivo en Colonia). Todavía / aún + presente = algo que pasaba antes y sigue pasando (Todavía juego al tenis). Para comparar épocas: antes … y ahora …, en aquella época … y hoy en día …',
        de: 'ya no + Präsens = nicht mehr (Ya no vivo en Colonia – Ich wohne nicht mehr in Köln). todavía / aún + Präsens = immer noch (Todavía juego al tenis – Ich spiele immer noch Tennis). Um Zeiten zu vergleichen: antes … y ahora … (früher … und jetzt …), en aquella época … y hoy en día … (damals … und heute …).',
      },
      table: tbl(['Spanisch', 'Deutsch', 'Beispiel'], ['Español', 'Alemán', 'Ejemplo'], [
        ['ya no + Präsens', 'nicht mehr', 'Ya no como carne.'],
        ['todavía + Präsens', 'immer noch', 'Todavía vivo con mis padres.'],
        ['todavía no', 'noch nicht', 'Todavía no tengo coche.'],
        ['antes … ahora …', 'früher … jetzt …', 'Antes leía mucho; ahora leo poco.'],
        ['hoy en día', 'heutzutage', 'Hoy en día todo el mundo tiene móvil.'],
      ]),
      examples: [
        ex('Antes trabajaba en una oficina; ahora trabajo desde casa.', 'Früher habe ich im Büro gearbeitet; jetzt arbeite ich von zu Hause.'),
        ex('Ya no salgo tanto como antes.', 'Ich gehe nicht mehr so oft aus wie früher.'),
        ex('Mi abuela todavía cocina para toda la familia.', 'Meine Oma kocht immer noch für die ganze Familie.'),
      ],
      trap: { de: '„nicht mehr“ sagst du am einfachsten mit ya no vor dem Verb: „Ya no fumo.“ „No fumo más“ geht auch, ist aber seltener.', es: '«Nicht mehr» = ya no + verbo: «Ya no fumo».' },
      exercises: [
        q('___ no vivo en el centro, me he mudado.', 'Ich wohne nicht mehr im Zentrum, ich bin umgezogen.', ['Ya', 'Todavía', 'Antes'], 0, 'nicht mehr → ya no.', 'Ya no.'),
        q('¿___ tocas el piano?', 'Spielst du immer noch Klavier?', ['Ya', 'Todavía', 'Nunca'], 1, 'immer noch → todavía.', 'Todavía.'),
        q('Antes ___ en bici; ahora voy en coche.', 'Früher bin ich Rad gefahren; jetzt fahre ich Auto.', ['iba', 'voy', 'fui'], 0, 'früher, Gewohnheit → iba.', 'Antes → iba.'),
        q('Hoy en día la gente ___ menos cartas.', 'Heutzutage schreiben die Leute weniger Briefe.', ['escribía', 'escribe', 'escribió'], 1, 'heutzutage → Präsens.', 'Hoy en día → presente.'),
      ],
    },
  ],
  vocab: [
    v('la época', 'die Zeit, Epoche', 'f.', 'En aquella época no había internet.', 'Damals gab es kein Internet.'),
    v('el siglo', 'das Jahrhundert', 'm.', 'En el siglo XX todo cambió.', 'Im 20. Jahrhundert änderte sich alles.'),
    v('la infancia', 'die Kindheit', 'f.', 'Tuve una infancia feliz.', 'Ich hatte eine glückliche Kindheit.'),
    v('la juventud', 'die Jugend', 'f.', 'En mi juventud viajaba mucho.', 'In meiner Jugend reiste ich viel.'),
    v('de pequeño, -a', 'als Kind', 'Ausdruck', 'De pequeña quería ser astronauta.', 'Als Kind wollte ich Astronautin werden.'),
    v('el pueblo', 'das Dorf', 'm.', 'Mis abuelos vivían en un pueblo.', 'Meine Großeltern lebten in einem Dorf.'),
    v('el invento', 'die Erfindung', 'm.', 'El móvil es un gran invento.', 'Das Handy ist eine große Erfindung.'),
    v('el descubrimiento', 'die Entdeckung', 'm.', 'Fue un descubrimiento muy importante.', 'Es war eine sehr wichtige Entdeckung.'),
    v('la sociedad', 'die Gesellschaft', 'f.', 'La sociedad ha cambiado mucho.', 'Die Gesellschaft hat sich sehr verändert.'),
    v('la costumbre', 'die Gewohnheit, der Brauch', 'f.', 'Es una costumbre muy antigua.', 'Das ist ein sehr alter Brauch.'),
    v('cambiar', 'ändern, sich ändern', 'Verb, -ar', 'Todo cambia.', 'Alles ändert sich.'),
    v('recordar', 'sich erinnern', 'Verb, o → ue', 'Recuerdo mi primer día de colegio.', 'Ich erinnere mich an meinen ersten Schultag.'),
    v('el colegio', 'die Schule', 'm.', 'Iba al colegio andando.', 'Ich ging zu Fuß zur Schule.'),
    v('la carta', 'der Brief', 'f.', 'Antes escribíamos cartas.', 'Früher schrieben wir Briefe.'),
    v('hoy en día', 'heutzutage', 'Zeit', 'Hoy en día todo es digital.', 'Heutzutage ist alles digital.'),
    v('ya no', 'nicht mehr', 'Zeit', 'Ya no trabajo allí.', 'Ich arbeite dort nicht mehr.'),
    v('todavía', 'noch, immer noch', 'Zeit', 'Todavía me acuerdo.', 'Ich erinnere mich immer noch.'),
    v('a menudo', 'oft', 'Zeit', 'Íbamos a menudo al cine.', 'Wir gingen oft ins Kino.'),
  ],
  phrases: [
    ex('Cuando era pequeño, …', 'Als ich klein war, …'),
    ex('En mi época …', 'Zu meiner Zeit …'),
    ex('Antes era mejor / peor porque …', 'Früher war es besser / schlechter, weil …'),
    ex('Para mí, el invento más importante es …', 'Für mich ist die wichtigste Erfindung …'),
    ex('Estoy de acuerdo, pero …', 'Ich stimme zu, aber …'),
    ex('Yo no lo veo así.', 'Ich sehe das nicht so.'),
  ],
}
