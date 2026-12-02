import { ex, q, tbl, v, type UnitContent } from '../types'

// Unidad 3 · Yo soy así — eigene Erklärungen und Sätze
export const U3: UnitContent = {
  n: 3,
  topics: [
    {
      id: 'describir',
      title: { es: 'Describir a personas: ser, tener, llevar', de: 'Personen beschreiben: ser, tener, llevar' },
      rule: {
        es: 'Ser + adjetivo para el físico general y el carácter (Es alto, es simpática). Tener + sustantivo para partes del cuerpo (Tiene los ojos azules, tiene el pelo rizado). Llevar para ropa, gafas, barba o un peinado (Lleva gafas, lleva barba). Parecerse a alguien = ser similar.',
        de: 'ser + Adjektiv für Statur und Charakter (Es alto – Er ist groß; es simpática – sie ist nett). tener + Nomen für Körpermerkmale (Tiene los ojos azules – Er hat blaue Augen; tiene el pelo rizado – sie hat lockige Haare). llevar für Kleidung, Brille, Bart oder Frisur (Lleva gafas – Er trägt eine Brille). parecerse a alguien = jemandem ähnlich sehen (me parezco a mi madre).',
      },
      table: tbl(['Verb', 'wofür', 'Beispiel'], ['Verbo', 'uso', 'Ejemplo'], [
        ['ser', 'Statur, Charakter', 'Es bajo, delgado y muy divertido.'],
        ['tener', 'Augen, Haare, Alter', 'Tiene el pelo largo y los ojos marrones.'],
        ['llevar', 'Kleidung, Brille, Bart', 'Lleva gafas y una chaqueta negra.'],
        ['parecerse a', 'ähnlich sein', 'Me parezco mucho a mi padre.'],
      ]),
      examples: [
        ex('Mi hermana es alta y morena, y tiene los ojos verdes.', 'Meine Schwester ist groß und dunkelhaarig und hat grüne Augen.'),
        ex('Mi jefe lleva barba y siempre va en traje.', 'Mein Chef hat einen Bart und trägt immer einen Anzug.'),
        ex('¿A quién te pareces más, a tu madre o a tu padre?', 'Wem ähnelst du mehr, deiner Mutter oder deinem Vater?'),
      ],
      trap: { de: 'Augen und Haare mit tener und bestimmtem Artikel: „Tiene los ojos azules“, nicht „Es ojos azules“.', es: 'Ojos y pelo con tener + artículo: «Tiene los ojos azules».' },
      exercises: [
        q('Mi novio ___ los ojos marrones.', 'Mein Freund hat braune Augen.', ['es', 'tiene', 'lleva'], 1, 'Augen → tener.', 'Ojos → tener.'),
        q('Mi abuela ___ muy simpática.', 'Meine Oma ist sehr nett.', ['es', 'tiene', 'lleva'], 0, 'Charakter → ser.', 'Carácter → ser.'),
        q('El chico de la foto ___ gafas.', 'Der Junge auf dem Foto trägt eine Brille.', ['es', 'tiene', 'lleva'], 2, 'Brille → llevar.', 'Gafas → llevar.'),
        q('Yo me ___ mucho a mi madre.', 'Ich sehe meiner Mutter sehr ähnlich.', ['parezco', 'parezo', 'parece'], 0, 'parecerse: yo me parezco.', 'parecerse: me parezco.'),
      ],
    },
    {
      id: 'zc',
      title: { es: 'Presente: verbos en -zco', de: 'Präsens: Verben mit -zco' },
      rule: {
        es: 'Los verbos que terminan en -ecer, -ocer y -ucir tienen -zc- en la forma yo: conocer → conozco, parecer → parezco, traducir → traduzco, conducir → conduzco. Las otras personas son regulares: conoces, conoce…',
        de: 'Verben auf -ecer, -ocer und -ucir bekommen bei yo ein -zc-: conocer → conozco (ich kenne), parecer → parezco (ich scheine), traducir → traduzco (ich übersetze), conducir → conduzco (ich fahre Auto). Alle anderen Personen sind regelmäßig: conoces, conoce, conocemos …',
      },
      table: tbl(['Infinitiv', 'yo', 'tú', 'Deutsch'], ['Infinitivo', 'yo', 'tú', 'Alemán'], [
        ['conocer', 'conozco', 'conoces', 'kennen'],
        ['parecer(se)', '(me) parezco', '(te) pareces', 'scheinen, ähneln'],
        ['traducir', 'traduzco', 'traduces', 'übersetzen'],
        ['conducir', 'conduzco', 'conduces', 'Auto fahren'],
        ['ofrecer', 'ofrezco', 'ofreces', 'anbieten'],
      ]),
      examples: [
        ex('No conozco a nadie en esta fiesta.', 'Ich kenne niemanden auf dieser Party.'),
        ex('Traduzco textos del inglés al alemán.', 'Ich übersetze Texte aus dem Englischen ins Deutsche.'),
        ex('En la ciudad no conduzco, voy en bici.', 'In der Stadt fahre ich nicht Auto, ich fahre Rad.'),
      ],
      trap: { de: 'Personen kennen mit a: „Conozco a Marta“. Orte ohne a: „Conozco Madrid“.', es: 'Conocer a + persona: «Conozco a Marta». Lugar sin a: «Conozco Madrid».' },
      exercises: [
        q('Yo no ___ a tus padres.', 'Ich kenne deine Eltern nicht.', ['conoco', 'conozco', 'conosco'], 1, 'conocer → conozco.', 'conocer → conozco.'),
        q('¿Tú ___ bien?', 'Fährst du gut Auto?', ['conduces', 'conduzces', 'conduzco'], 0, 'tú ist regelmäßig: conduces.', 'tú: conduces.'),
        q('Yo ___ libros del francés.', 'Ich übersetze Bücher aus dem Französischen.', ['traduzco', 'traduco', 'traduce'], 0, 'traducir → traduzco.', 'traducir → traduzco.'),
        q('¿Conoces ___ Pedro?', 'Kennst du Pedro?', ['—', 'a', 'de'], 1, 'Person → conocer a.', 'Persona → a.'),
      ],
    },
    {
      id: 'demostrativos',
      title: { es: 'Este, ese, aquel', de: 'Dieser, der da, jener dort' },
      rule: {
        es: 'Este/esta/estos/estas: algo cerca de quien habla (aquí). Ese/esa/esos/esas: algo cerca de quien escucha o a media distancia (ahí). Aquel/aquella/aquellos/aquellas: algo lejos de los dos (allí). Sin sustantivo: esto, eso, aquello para cosas que no nombramos.',
        de: 'este/esta/estos/estas: nah bei mir (aquí – hier). ese/esa/esos/esas: nah bei dir oder etwas weiter weg (ahí – da). aquel/aquella/aquellos/aquellas: weit weg von uns beiden (allí – dort). Ohne Nomen für Unbekanntes: esto (das hier), eso (das da), aquello (das dort).',
      },
      table: tbl(['Abstand', 'männl.', 'weibl.', 'Plural m. / f.'], ['Distancia', 'masc.', 'fem.', 'plural m. / f.'], [
        ['aquí (bei mir)', 'este', 'esta', 'estos / estas'],
        ['ahí (bei dir)', 'ese', 'esa', 'esos / esas'],
        ['allí (weit weg)', 'aquel', 'aquella', 'aquellos / aquellas'],
      ]),
      examples: [
        ex('¿Quién es esta chica de la foto?', 'Wer ist dieses Mädchen auf dem Foto?'),
        ex('¿Me pasas ese libro, por favor?', 'Reichst du mir bitte das Buch da?'),
        ex('Aquel señor del fondo es mi profesor.', 'Der Herr dort hinten ist mein Lehrer.'),
      ],
      trap: { de: 'este ist männlich, esta weiblich, esto ist neutral (für Unbekanntes): „¿Qué es esto?“', es: 'Este (m.), esta (f.), esto (neutro): «¿Qué es esto?».' },
      exercises: [
        q('___ chaqueta que llevo es nueva.', 'Diese Jacke, die ich trage, ist neu.', ['Este', 'Esta', 'Esto'], 1, 'la chaqueta, bei mir → esta.', 'Cerca, femenino → esta.'),
        q('¿Qué es ___? No lo conozco.', 'Was ist das hier? Kenne ich nicht.', ['este', 'esto', 'esta'], 1, 'Unbekanntes → esto.', 'Algo desconocido → esto.'),
        q('¿Ves ___ montañas de allí?', 'Siehst du die Berge dort?', ['estas', 'esas', 'aquellas'], 2, 'weit weg, weiblich Plural → aquellas.', 'Lejos → aquellas.'),
        q('¿Cuánto cuesta ___ bolso que tienes en la mano?', 'Wie viel kostet die Tasche, die du in der Hand hast?', ['ese', 'este', 'aquel'], 0, 'bei dir → ese.', 'Cerca de ti → ese.'),
      ],
    },
    {
      id: 'relaciones',
      title: { es: 'Relaciones: caer bien, llevarse bien, el que…', de: 'Beziehungen: caer bien, llevarse bien, der, der …' },
      rule: {
        es: 'Caer bien/mal funciona como gustar: Me cae bien tu hermano (me resulta simpático). Llevarse bien/mal con alguien es reflexivo y describe una relación mutua: Me llevo bien con mis compañeros. Para identificar personas: el/la/los/las + que + verbo: El que lleva gafas es mi primo.',
        de: 'caer bien/mal funktioniert wie gustar: Me cae bien tu hermano (Ich finde deinen Bruder sympathisch). llevarse bien/mal con alguien ist reflexiv und beschreibt eine gegenseitige Beziehung: Me llevo bien con mis compañeros (Ich verstehe mich gut mit meinen Kollegen). Um Personen zu zeigen: el/la/los/las + que + Verb: El que lleva gafas es mi primo (Der mit der Brille ist mein Cousin).',
      },
      table: tbl(['Spanisch', 'Deutsch', 'Beispiel'], ['Español', 'Alemán', 'Ejemplo'], [
        ['me cae bien / mal', 'ich finde ihn/sie sympathisch / unsympathisch', 'Tu amiga me cae muy bien.'],
        ['me caen bien / mal', '… sind mir sympathisch', 'Tus vecinos me caen fatal.'],
        ['llevarse bien / mal con', 'sich gut / schlecht verstehen mit', 'Me llevo bien con mi suegra.'],
        ['el / la que + Verb', 'der / die, der/die …', 'La que habla ahora es mi jefa.'],
        ['los / las que + Verb', 'die, die …', 'Los que viven aquí son muy amables.'],
      ]),
      examples: [
        ex('Al principio no me caía bien, pero ahora somos amigos.', 'Am Anfang fand ich ihn nicht sympathisch, aber jetzt sind wir Freunde.'),
        ex('Mi hermano y yo nos llevamos muy bien.', 'Mein Bruder und ich verstehen uns sehr gut.'),
        ex('¿Quién es tu novia? — La que lleva el vestido rojo.', 'Wer ist deine Freundin? — Die im roten Kleid.'),
      ],
      trap: { de: 'Bei caer bien ist die Person das Subjekt: „Me caen bien tus amigos“ (Mehrzahl → caen).', es: 'Con caer bien, la persona es el sujeto: «Me caen bien tus amigos».' },
      exercises: [
        q('Tus compañeros me ___ muy bien.', 'Deine Kollegen sind mir sehr sympathisch.', ['cae', 'caen', 'llevo'], 1, 'Mehrzahl → caen.', 'Plural → caen.'),
        q('Me ___ bien con mis vecinos.', 'Ich verstehe mich gut mit meinen Nachbarn.', ['caigo', 'llevo', 'cae'], 1, 'sich verstehen → llevarse.', 'Relación mutua → llevarse.'),
        q('¿Quién es tu jefe? — El ___ está al lado de la ventana.', 'Wer ist dein Chef? — Der, der neben dem Fenster steht.', ['que', 'quien', 'cual'], 0, 'el que + Verb.', 'El que + verbo.'),
        q('A mi madre le ___ mal mi novio.', 'Meine Mutter findet meinen Freund unsympathisch.', ['cae', 'lleva', 'caen'], 0, 'Einzahl → cae.', 'Singular → cae.'),
      ],
    },
  ],
  vocab: [
    v('alto, -a', 'groß (Person)', 'adj.', 'Mi hermano es muy alto.', 'Mein Bruder ist sehr groß.'),
    v('bajo, -a', 'klein (Person)', 'adj.', 'Soy más bajo que mi padre.', 'Ich bin kleiner als mein Vater.'),
    v('delgado, -a', 'schlank', 'adj.', 'Es alta y delgada.', 'Sie ist groß und schlank.'),
    v('moreno, -a', 'dunkelhaarig; braun gebrannt', 'adj.', 'Es moreno y tiene barba.', 'Er ist dunkelhaarig und hat einen Bart.'),
    v('rubio, -a', 'blond', 'adj.', 'Mi hija es rubia.', 'Meine Tochter ist blond.'),
    v('pelirrojo, -a', 'rothaarig', 'adj.', 'Su novio es pelirrojo.', 'Ihr Freund ist rothaarig.'),
    v('el pelo', 'die Haare', 'm.', 'Tiene el pelo largo.', 'Sie hat lange Haare.'),
    v('rizado, -a', 'lockig', 'adj.', 'Tengo el pelo rizado.', 'Ich habe lockige Haare.'),
    v('liso, -a', 'glatt', 'adj.', 'Lleva el pelo liso.', 'Sie trägt die Haare glatt.'),
    v('los ojos', 'die Augen', 'm. Pl.', 'Tiene los ojos azules.', 'Er hat blaue Augen.'),
    v('la barba', 'der Bart', 'f.', 'Lleva barba desde hace años.', 'Er trägt seit Jahren einen Bart.'),
    v('las gafas', 'die Brille', 'f. Pl.', 'Llevo gafas para leer.', 'Ich trage zum Lesen eine Brille.'),
    v('simpático, -a', 'nett, sympathisch', 'adj.', 'Tu prima es muy simpática.', 'Deine Cousine ist sehr nett.'),
    v('divertido, -a', 'lustig', 'adj.', 'Es una persona muy divertida.', 'Er ist ein sehr lustiger Mensch.'),
    v('serio, -a', 'ernst', 'adj.', 'Parece serio, pero es muy majo.', 'Er wirkt ernst, ist aber sehr nett.'),
    v('cariñoso, -a', 'liebevoll', 'adj.', 'Mi abuela es muy cariñosa.', 'Meine Oma ist sehr liebevoll.'),
    v('la pareja', 'der Partner, die Partnerin; das Paar', 'f.', 'Vivo con mi pareja.', 'Ich wohne mit meiner Partnerin zusammen.'),
    v('el novio / la novia', 'der Freund / die Freundin (Partner)', 'm./f.', 'Mi novia es de Valencia.', 'Meine Freundin ist aus Valencia.'),
    v('enamorarse de', 'sich verlieben in', 'Verb, refl.', 'Se enamoró de su profesora.', 'Er verliebte sich in seine Lehrerin.'),
    v('parecerse a', 'jemandem ähneln', 'Verb, refl., -zc-', 'Te pareces a tu madre.', 'Du siehst deiner Mutter ähnlich.'),
  ],
  phrases: [
    ex('¿Cómo es tu mejor amigo?', 'Wie ist dein bester Freund?'),
    ex('Es una persona muy abierta.', 'Er/Sie ist ein sehr offener Mensch.'),
    ex('Nos conocimos en la universidad.', 'Wir haben uns an der Uni kennengelernt.'),
    ex('Tenemos mucho en común.', 'Wir haben viel gemeinsam.'),
    ex('Me cae genial.', 'Ich finde sie/ihn total sympathisch.'),
    ex('No nos llevamos nada bien.', 'Wir verstehen uns überhaupt nicht.'),
  ],
}
