import { ex, q, tbl, v, type UnitContent } from '../types'

// Extra 1 · lo, la, le … — Objektpronomen verständlich (eigene Erklärungen und Sätze)
export const X1: UnitContent = {
  n: 91,
  topics: [
    {
      id: 'quien-que',
      title: { es: '¿Lo o le? La pregunta clave', de: 'lo oder le? Die eine Frage, die hilft' },
      rule: {
        es: 'Primero busca el verbo y pregunta: ¿qué? o ¿a quién? Si la respuesta es lo que recibe la acción directamente (veo el coche, compro la fruta), usas lo, la, los, las (objeto directo). Si la persona recibe algo (doy un regalo a Ana, digo la verdad a Pedro), usas le, les (objeto indirecto). Truco: en alemán el objeto directo suele ser Akkusativ (wen? was?) y el indirecto Dativ (wem?).',
        de: 'Such zuerst das Verb und frag wie im Deutschen: „wen oder was?“ (Akkusativ) → lo, la, los, las. „Wem?“ (Dativ) → le, les. Beispiele: Ich sehe den Bus → wen/was? → den Bus → lo veo (ich sehe ihn). Ich gebe Ana ein Geschenk → wem? → Ana → le doy un regalo (ich gebe ihr ein Geschenk). Bei le und les ist es egal, ob Mann oder Frau: le = ihm oder ihr.',
      },
      table: tbl(['Frage', 'Fall', 'Spanisch', 'Beispiel'], ['Pregunta', 'Caso', 'Español', 'Ejemplo'], [
        ['wen? was?', 'Akkusativ (direkt)', 'lo · la · los · las', '¿El bus? Lo veo. · ¿La carta? La leo.'],
        ['wem?', 'Dativ (indirekt)', 'le · les', 'A Ana le doy un libro. · A mis padres les escribo.'],
        ['ich, du, wir, ihr', 'beides gleich', 'me · te · nos · os', 'Me ves. (Du siehst mich.) · Me das el libro. (Du gibst mir das Buch.)'],
      ]),
      examples: [
        ex('¿Conoces a Lucía? — Sí, la conozco del trabajo.', 'Kennst du Lucía? — Ja, ich kenne sie von der Arbeit. (wen? → la)'),
        ex('¿Qué le regalas a Lucía? — Le regalo un libro.', 'Was schenkst du Lucía? — Ich schenke ihr ein Buch. (wem? → le)'),
        ex('Las llaves no las encuentro.', 'Die Schlüssel finde ich nicht. (was? → las)'),
        ex('A mis abuelos les llamo los domingos.', 'Meine Großeltern rufe ich sonntags an. (In Spanien oft so gesagt; „los llamo“ ist auch richtig.)'),
      ],
      trap: {
        de: 'Nicht nach dem deutschen Geschlecht gehen. le heißt „ihm“ UND „ihr“. lo/la richtet sich nach dem spanischen Wort: la mesa → la, el coche → lo. Und: In Spanien hörst du bei Männern oft „le veo“ statt „lo veo“ (ich sehe ihn). Das ist dort normal, „lo veo“ ist aber nie falsch.',
        es: 'Le sirve para hombre y mujer. Lo/la concuerda con la palabra española. En España se oye «le veo» para un hombre; «lo veo» siempre es correcto.',
      },
      exercises: [
        q('¿La película? Ya ___ he visto.', 'Den Film? Den habe ich schon gesehen.', ['la', 'le', 'lo'], 0, 'was gesehen? → la película → la.', '¿Qué? → la película → la.'),
        q('A Carmen ___ escribo un mensaje.', 'Carmen schreibe ich eine Nachricht.', ['la', 'le', 'lo'], 1, 'wem schreibe ich? → Carmen (Dativ) → le.', '¿A quién escribo? → le.'),
        q('¿Los zapatos? ___ compré ayer.', 'Die Schuhe? Die habe ich gestern gekauft.', ['Les', 'Los', 'Le'], 1, 'was? → los zapatos → los.', '¿Qué? → los.'),
        q('A mis amigos ___ explico el camino.', 'Meinen Freunden erkläre ich den Weg.', ['les', 'los', 'le'], 0, 'wem? → meinen Freunden (Mehrzahl) → les.', '¿A quién? Plural → les.'),
        q('¿Tú ___ entiendes? (zu mir)', 'Verstehst du mich?', ['me', 'le', 'lo'], 0, 'mich → me. Bei ich/du/wir/ihr gibt es nur eine Form.', 'A mí → me.'),
      ],
    },
    {
      id: 'directo',
      title: { es: 'Lo, la, los, las: el objeto directo', de: 'lo, la, los, las: „ihn, sie, es“' },
      rule: {
        es: 'Lo, la, los, las sustituyen una cosa o una persona que ya conocemos. Concuerdan en género y número con la palabra: el libro → lo, la casa → la, los platos → los, las fotos → las. Van delante del verbo conjugado: Lo compro. Con infinitivo o gerundio pueden ir detrás, unidos: Voy a comprarlo, Estoy leyéndola.',
        de: 'lo, la, los, las ersetzen ein Ding oder eine Person, die schon genannt wurde (Akkusativ: ihn, sie, es). Sie richten sich nach dem spanischen Wort: el libro → lo, la casa → la, los platos → los, las fotos → las. Stellung: vor dem konjugierten Verb (Lo compro = Ich kaufe es). Beim Infinitiv oder Gerundium dürfen sie auch hinten dranhängen: Voy a comprarlo = Lo voy a comprar (Ich werde es kaufen).',
      },
      table: tbl(['Wort', 'Pronomen', 'Deutsch', 'Beispiel'], ['Palabra', 'Pronombre', 'Alemán', 'Ejemplo'], [
        ['el móvil', 'lo', 'ihn / es', '¿El móvil? Lo tengo en el bolso.'],
        ['la maleta', 'la', 'sie / ihn', '¿La maleta? La llevo yo.'],
        ['los billetes', 'los', 'sie (Mz.)', '¿Los billetes? Los he comprado por internet.'],
        ['las gafas', 'las', 'sie (Mz.)', '¿Las gafas? No las encuentro.'],
        ['eine Aussage', 'lo', 'das / es', 'No lo sé. · Ya lo sé.'],
      ]),
      examples: [
        ex('¿Dónde está la llave? — La tienes en la mano.', 'Wo ist der Schlüssel? — Du hast ihn in der Hand.'),
        ex('Este vestido lo compré en Madrid.', 'Dieses Kleid habe ich in Madrid gekauft.'),
        ex('¿Las fotos? Te las voy a enviar esta noche.', 'Die Fotos? Die schicke ich dir heute Abend.'),
        ex('¿Es verdad? — No lo sé.', 'Stimmt das? — Das weiß ich nicht.'),
      ],
      trap: {
        de: 'Verneinung: no steht vor dem Pronomen: No lo sé (nicht: Lo no sé). Und: „Das weiß ich“ heißt Lo sé, das „das“ ist hier lo.',
        es: 'El no va delante del pronombre: No lo sé.',
      },
      exercises: [
        q('¿La maleta? Ya ___ he hecho.', 'Den Koffer? Den habe ich schon gepackt.', ['lo', 'la', 'le'], 1, 'la maleta (weiblich) → la. Im Deutschen „der Koffer“, egal.', 'la maleta → la.'),
        q('¿Las entradas? ___ tengo yo.', 'Die Eintrittskarten? Die habe ich.', ['Los', 'Las', 'Les'], 1, 'las entradas → las.', 'las entradas → las.'),
        q('¿El pan? Voy a comprar___ ahora.', 'Das Brot? Ich kaufe es gleich.', ['lo', 'la', 'le'], 0, 'el pan → lo, am Infinitiv angehängt: comprarlo.', 'comprarlo.'),
        q('¿Sabes dónde vive Pedro? — No, no ___ sé.', 'Weißt du, wo Pedro wohnt? — Nein, das weiß ich nicht.', ['le', 'la', 'lo'], 2, '„das“ (eine Aussage) → lo: No lo sé.', 'No lo sé.'),
        q('¿Y los platos? — ___ estoy lavando.', 'Und das Geschirr? — Das spüle ich gerade.', ['Los', 'Les', 'Lo'], 0, 'los platos → los.', 'los platos → los.'),
      ],
    },
    {
      id: 'indirecto',
      title: { es: 'Le, les: el objeto indirecto', de: 'le, les: „ihm, ihr, ihnen“' },
      rule: {
        es: 'Le y les indican a quién va algo: a quién das, dices, escribes, explicas, regalas o preguntas algo. Le vale para él, ella y usted; les para ellos, ellas y ustedes. Muy a menudo en español se dice el pronombre y además la persona: Le doy el libro a Ana. Les escribo a mis padres. Eso es normal y no es doble.',
        de: 'le und les sagen, wem etwas gilt (Dativ): wem du etwas gibst, sagst, schreibst, erklärst, schenkst oder wen du etwas fragst. le = ihm, ihr, Ihnen (Sie-Form). les = ihnen (Mehrzahl). Auf Spanisch nennt man oft beides, Pronomen UND Person: Le doy el libro a Ana (wörtlich: Ich gebe ihr das Buch der Ana). Das ist normal und kein Fehler.',
      },
      table: tbl(['Verb', 'Deutsch', 'Beispiel'], ['Verbo', 'Alemán', 'Ejemplo'], [
        ['dar algo a alguien', 'jemandem etwas geben', 'Le doy mi número a Luis.'],
        ['decir algo a alguien', 'jemandem etwas sagen', '¿Qué le has dicho?'],
        ['preguntar algo a alguien', 'jemanden etwas fragen', 'Le pregunto la hora al camarero.'],
        ['explicar algo a alguien', 'jemandem etwas erklären', 'Les explico el ejercicio.'],
        ['regalar algo a alguien', 'jemandem etwas schenken', 'Le regalamos flores a la abuela.'],
        ['gustar, doler, pasar', 'gefallen, wehtun, passieren', 'Le gusta el mar. · ¿Qué le pasa?'],
      ]),
      examples: [
        ex('A Pedro le duele la cabeza.', 'Pedro tut der Kopf weh. (wörtlich: ihm tut der Kopf weh)'),
        ex('¿Les has dicho la hora a los niños?', 'Hast du den Kindern die Uhrzeit gesagt?'),
        ex('Perdone, ¿le puedo hacer una pregunta?', 'Entschuldigen Sie, darf ich Ihnen eine Frage stellen?'),
        ex('A mi hermana le encanta bailar.', 'Meine Schwester tanzt total gern.'),
      ],
      trap: {
        de: '„fragen“ ist im Deutschen Akkusativ (ich frage ihn), auf Spanisch aber le: Le pregunto. Merk dir die Verben aus der Tabelle als Paket mit le.',
        es: 'Preguntar lleva le: Le pregunto.',
      },
      exercises: [
        q('A Lucía ___ gusta mucho el café.', 'Lucía mag Kaffee sehr.', ['la', 'le', 'lo'], 1, 'gustar → wem gefällt es? → le.', 'Gustar → le.'),
        q('¿Qué ___ vas a regalar a tus padres?', 'Was schenkst du deinen Eltern?', ['les', 'los', 'le'], 0, 'wem? → deinen Eltern (Mehrzahl) → les.', 'Plural → les.'),
        q('Voy a preguntar___ al profesor.', 'Ich frage den Lehrer.', ['lo', 'le', 'la'], 1, 'preguntar a alguien → le (auch wenn es im Deutschen „ihn“ ist): preguntarle.', 'preguntarle.'),
        q('A Ana ___ duelen los pies.', 'Ana tun die Füße weh.', ['la', 'le', 'les'], 1, 'doler → wem tut es weh? → Ana (eine Person) → le.', 'Doler → le.'),
        q('Señora, ¿___ pasa algo?', 'Ist etwas mit Ihnen? (zu einer Frau, höflich)', ['la', 'le', 'lo'], 1, 'pasar → wem passiert etwas? → Ihnen → le (auch bei einer Frau).', 'Pasar → le.'),
      ],
    },
    {
      id: 'todas-formas',
      title: { es: 'Todos los pronombres de un vistazo', de: 'Alle Pronomen auf einen Blick' },
      rule: {
        es: 'Para yo, tú, nosotros y vosotros no hay que elegir: me, te, nos, os sirven como objeto directo y como objeto indirecto. Solo en la tercera persona hay dos formas: lo/la/los/las (directo) y le/les (indirecto). Después de una preposición se usa mí, ti, él, ella…: para mí, con él. Ojo: conmigo, contigo.',
        de: 'Bei ich, du, wir, ihr musst du nicht wählen: me, te, nos, os sind „mich/mir“, „dich/dir“, „uns“, „euch“. Nur bei er/sie/es und sie (Mz.) gibt es zwei Formen: lo/la/los/las (wen?) und le/les (wem?). Nach einer Präposition (para, con, a, de) kommen andere Formen: para mí (für mich), con él (mit ihm). Sonderformen: conmigo (mit mir), contigo (mit dir).',
      },
      table: tbl(['Person', 'wen? (Akk.)', 'wem? (Dat.)', 'nach Präposition'], ['Persona', 'Directo', 'Indirecto', 'Con preposición'], [
        ['yo', 'me', 'me', 'mí (conmigo)'],
        ['tú', 'te', 'te', 'ti (contigo)'],
        ['él / ella / usted', 'lo / la', 'le', 'él / ella / usted'],
        ['nosotros/-as', 'nos', 'nos', 'nosotros/-as'],
        ['vosotros/-as', 'os', 'os', 'vosotros/-as'],
        ['ellos / ellas / ustedes', 'los / las', 'les', 'ellos / ellas / ustedes'],
      ]),
      examples: [
        ex('¿Me ayudas? — Sí, te ayudo.', 'Hilfst du mir? — Ja, ich helfe dir.'),
        ex('Nos invitan a la boda.', 'Sie laden uns zur Hochzeit ein.'),
        ex('Este regalo es para ti.', 'Dieses Geschenk ist für dich.'),
        ex('¿Vienes conmigo al cine?', 'Kommst du mit mir ins Kino?'),
      ],
      trap: {
        de: 'Nicht „con mí“ oder „con ti“ sagen, sondern conmigo und contigo. Und mí mit Akzent (mir/mich), mi ohne Akzent heißt „mein“.',
        es: 'Conmigo, contigo. Mí (pronombre) lleva tilde; mi (posesivo) no.',
      },
      exercises: [
        q('¿___ llamas mañana? (mich)', 'Rufst du mich morgen an?', ['Me', 'Mi', 'Le'], 0, 'mich → me.', 'A mí → me.'),
        q('¿Quieres venir ___?', 'Willst du mit mir kommen?', ['con mí', 'conmigo', 'con me'], 1, 'mit mir → conmigo (Sonderform).', 'Conmigo.'),
        q('Mis amigos ___ esperan en la plaza. (uns)', 'Meine Freunde warten auf dem Platz auf uns.', ['nos', 'les', 'los'], 0, 'uns → nos (für wen und wem gleich).', 'A nosotros → nos.'),
        q('Esta carta es para ___.', 'Dieser Brief ist für dich.', ['te', 'ti', 'tú'], 1, 'nach para → ti.', 'Después de preposición → ti.'),
        q('Chicos, ¿___ gusta la música? (euch)', 'Leute, gefällt euch die Musik?', ['os', 'les', 'nos'], 0, 'euch → os.', 'A vosotros → os.'),
      ],
    },
    {
      id: 'se-lo',
      level: 'A2+',
      title: { es: 'Dos pronombres juntos: se lo', de: 'Zwei Pronomen zusammen: me lo, se lo' },
      rule: {
        es: 'Si hay dos pronombres, primero va el indirecto (a quién) y después el directo (qué): Me lo das. Te la explico. Cuando se juntan le/les + lo/la/los/las, le y les se convierten en se: Le doy el libro → Se lo doy. Con infinitivo van detrás y la palabra lleva tilde: dármelo, explicárselo.',
        de: 'Bei zwei Pronomen gilt: zuerst wem, dann was. Me lo das (Du gibst es mir). Te la explico (Ich erkläre sie dir). Treffen le oder les auf lo/la/los/las, wird aus le/les einfach se: Le doy el libro (Ich gebe ihm das Buch) → Se lo doy (Ich gebe es ihm). Am Infinitiv hängen beide hinten dran, dann kommt ein Akzent dazu: dármelo, explicárselo.',
      },
      table: tbl(['Satz', 'mit Pronomen', 'Deutsch'], ['Frase', 'Con pronombres', 'Alemán'], [
        ['Me das la llave.', 'Me la das.', 'Du gibst ihn mir.'],
        ['Te explico el problema.', 'Te lo explico.', 'Ich erkläre es dir.'],
        ['Le doy el libro a Ana.', 'Se lo doy.', 'Ich gebe es ihr.'],
        ['Les envío las fotos.', 'Se las envío.', 'Ich schicke sie ihnen.'],
        ['Voy a darle el dinero.', 'Voy a dárselo.', 'Ich werde es ihm geben.'],
      ]),
      examples: [
        ex('¿Me prestas tu bici? — Sí, te la presto.', 'Leihst du mir dein Fahrrad? — Ja, ich leihe es dir.'),
        ex('¿Le has dicho la verdad a Carmen? — Sí, se la he dicho.', 'Hast du Carmen die Wahrheit gesagt? — Ja, ich habe sie ihr gesagt.'),
        ex('¿Las fotos? Os las mando mañana.', 'Die Fotos? Die schicke ich euch morgen.'),
      ],
      trap: {
        de: 'Nie „le lo“ sagen. Sobald zwei Pronomen mit l- aufeinandertreffen, wird das erste zu se: se lo, se la, se los, se las.',
        es: 'Nunca «le lo»: se lo.',
      },
      exercises: [
        q('¿El regalo? Ya ___ he dado a Luis.', 'Das Geschenk? Ich habe es Luis schon gegeben.', ['le lo', 'se lo', 'lo le'], 1, 'le + lo → se lo.', 'Le + lo → se lo.'),
        q('¿La receta? Te ___ escribo.', 'Das Rezept? Ich schreibe es dir auf.', ['lo', 'la', 'le'], 1, 'la receta → la: Te la escribo.', 'La receta → la.'),
        q('¿Me das tu número? — Sí, ___ doy.', 'Gibst du mir deine Nummer? — Ja, ich gebe sie dir.', ['te lo', 'me lo', 'se lo'], 0, 'dir + es (el número) → te lo.', 'A ti + el número → te lo.'),
        q('¿Las llaves? Voy a dár___ a mis vecinos.', 'Die Schlüssel? Ich gebe sie meinen Nachbarn.', ['selas', 'leslas', 'seles'], 0, 'les + las → se las, am Infinitiv: dárselas.', 'dárselas.'),
      ],
    },
  ],
  vocab: [
    v('dar', 'geben', 'Verb, mit le (wem?) · yo doy', 'Le doy un abrazo.', 'Ich umarme ihn/sie.'),
    v('decir', 'sagen', 'Verb, mit le · yo digo', '¿Qué le digo?', 'Was sage ich ihm/ihr?'),
    v('preguntar', 'fragen', 'Verb, mit le (anders als im Deutschen)', 'Le pregunto el camino.', 'Ich frage ihn/sie nach dem Weg.'),
    v('explicar', 'erklären', 'Verb, mit le', '¿Me lo explicas otra vez?', 'Erklärst du es mir noch einmal?'),
    v('regalar', 'schenken', 'Verb, mit le', 'Le regalo un libro.', 'Ich schenke ihm/ihr ein Buch.'),
    v('prestar', 'leihen, ausleihen', 'Verb, mit le', '¿Me prestas un boli?', 'Leihst du mir einen Kuli?'),
    v('enviar', 'schicken', 'Verb, mit le · yo envío', 'Te lo envío por correo.', 'Ich schicke es dir per E-Mail.'),
    v('contestar', 'antworten', 'Verb, mit le', 'Todavía no le he contestado.', 'Ich habe ihm/ihr noch nicht geantwortet.'),
    v('ayudar', 'helfen', 'Verb · ¿Te ayudo?', '¿Te ayudo con la maleta?', 'Soll ich dir mit dem Koffer helfen?'),
    v('conmigo', 'mit mir', 'Sonderform (nicht con mí)', '¿Vienes conmigo?', 'Kommst du mit mir?'),
    v('contigo', 'mit dir', 'Sonderform (nicht con ti)', 'Quiero hablar contigo.', 'Ich will mit dir reden.'),
  ],
  phrases: [
    ex('No lo sé.', 'Das weiß ich nicht.'),
    ex('Ya lo sé.', 'Das weiß ich schon.'),
    ex('¿Me lo puedes repetir?', 'Kannst du es mir noch einmal sagen?'),
    ex('Te lo explico.', 'Ich erkläre es dir.'),
    ex('¿Qué le pasa?', 'Was hat er/sie? / Was ist mit ihm/ihr los?'),
  ],
}
