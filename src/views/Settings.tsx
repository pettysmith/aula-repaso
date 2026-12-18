import { useEffect, useState, useSyncExternalStore } from 'react'
import { Check, CloudOff, Loader2, Plus, RotateCcw, Save, X } from 'lucide-react'
import { flush, onSaveState, saveState, cloudState } from '@/lib/cloud'
import { backupJson, offerFile, restoreBackup, vocabCsv } from '@/lib/exporter'
import { installPack, loadPacks, removePack } from '@/lib/packs'
import { PackagePlus, Trash2 } from 'lucide-react'
import { Download, Upload } from 'lucide-react'
import { ICONS } from '@/components/Icons'
import { Button } from '@/components/ui/button'
import { Segmented } from '@/components/ui/segmented'
import { UNITS, unitCode, unitName } from '@/data/units'
import { DEFAULTS, UNIT_STATE_LABEL, daysUntil, fmtDate, useSettings, type UnitState } from '@/lib/settings'
import { useLang, useT } from '@/lib/lang'
import { cn } from '@/lib/utils'

const STANDALONE = import.meta.env.MODE === 'pages'
const field = 'h-10 w-full min-w-0 rounded-xl border border-line bg-surface px-3 text-sm text-ink placeholder:text-muted'

function Block({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="grid grid-cols-1 gap-3 border-t border-line py-6 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-4">
        <h2 className="text-[17px] font-semibold">{title}</h2>
        {hint && <p className="text-[13px] text-muted">{hint}</p>}
      </div>
      <div className="lg:col-span-8 min-w-0 flex flex-col gap-3">{children}</div>
    </section>
  )
}

export function Settings() {
  const t = useT()
  const { mode } = useLang()
  const { s, update } = useSettings()
  const [rule, setRule] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)
  const [daily, setDaily] = useState(String(s.dailyCards))
  const [io, setIo] = useState<{ tone: 'ok' | 'bad'; text: string } | null>(null)
  const [packs] = useState(loadPacks)
  const [packMsg, setPackMsg] = useState<{ tone: 'ok' | 'bad'; text: string; list?: string[] } | null>(null)

  const addRule = () => {
    const r = rule.trim()
    if (r && !s.weakRules.includes(r)) update({ weakRules: [...s.weakRules, r] })
    setRule('')
  }

  return (
    <div className="flex min-w-0 flex-col">
      <header className="flex flex-col gap-1 pt-2 pb-6">
        <span className="eyebrow">{t('Lernplan, Darstellung, Daten', 'Plan, tema, datos')}</span>
        <h1 className="text-[28px] font-bold leading-tight">{t('Einstellungen', 'Ajustes')}</h1>
        <p className="text-muted max-w-[60ch]">{t('Alles hier ist persönlich und kann jede Person selbst einstellen. Es wird automatisch gespeichert, und nur du siehst es.', 'Todo es personal y cada persona lo ajusta. Se guarda automáticamente y solo lo ves tú.')}</p>
      </header>

      <Block title={t('Über mich', 'Sobre mí')}>
        <label className="flex flex-col gap-1.5 text-[13px] font-medium" htmlFor="set-name">{t('Vorname', 'Nombre')}
          <input id="set-name" className={field} value={s.name} placeholder={t('z. B. Ana', 'p. ej. Ana')} onChange={(e) => update({ name: e.target.value })} />
        </label>
      </Block>

      <Block title={t('Ziel', 'Objetivo')} hint={t('Zum Beispiel der Start deines nächsten Kurses.', 'Por ejemplo, el inicio de tu próximo curso.')}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-[13px] font-medium" htmlFor="set-goal">{t('Was steht an?', '¿Qué viene?')}
            <input id="set-goal" className={field} value={s.goalLabel} placeholder={t('z. B. Kursstart A2.2', 'p. ej. inicio del A2.2')} onChange={(e) => update({ goalLabel: e.target.value })} />
          </label>
          <label className="flex flex-col gap-1.5 text-[13px] font-medium" htmlFor="set-date">{t('Datum', 'Fecha')}
            <input id="set-date" type="date" className={field} value={s.goalDate} onChange={(e) => update({ goalDate: e.target.value })} />
          </label>
        </div>
        {(daysUntil(s.goalDate) ?? 0) < 0 && (
          <div role="status" className="flex w-fit max-w-full items-center gap-1 rounded-full bg-surface-2 py-1 pl-3.5 pr-1 text-[13px] text-muted">
            <span className="min-w-0 break-words">{t(`Abgelaufen: ${s.goalLabel || 'Ziel'} am ${fmtDate(s.goalDate, mode)}`, `Pasó: ${s.goalLabel || 'objetivo'} el ${fmtDate(s.goalDate, mode)}`)}</span>
            <button type="button" aria-label={t('Abgelaufenes Ziel entfernen', 'Quitar el objetivo pasado')} onClick={() => update({ goalDate: '', goalLabel: '' })}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink hover:bg-line"><X size={16} /></button>
          </div>
        )}
        <label className="flex flex-col gap-1.5 text-[13px] font-medium" htmlFor="set-daily">{t('Neue Karten pro Tag', 'Tarjetas nuevas al día')}
          <input id="set-daily" type="text" inputMode="numeric" pattern="[0-9]*" className={cn(field, 'w-28 tnum')} value={daily}
            onChange={(e) => { const v = e.target.value.replace(/\D/g, '').slice(0, 3); setDaily(v); if (v !== '') update({ dailyCards: Math.min(100, Number(v)) }) }}
            onBlur={() => setDaily(String(s.dailyCards))} />
        </label>
      </Block>

      <Block title={t('Kursstand', 'Estado del curso')} hint={t('Was ist erledigt, was lernst du gerade, was willst du wiederholen?', '¿Qué has hecho, qué estudias ahora, qué quieres repasar?')}>
        <ul className="flex flex-col divide-y divide-line rounded-2xl border border-line bg-surface">
          {UNITS.map((u) => (
            <li key={u.n} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-3 py-2.5 sm:px-4">
              <span className="min-w-0 break-words text-sm font-medium"><span className="tnum text-cobalt">{unitCode(u.n)}</span> · <span lang="es">{u.title}</span></span>
              <select aria-label={`Stand ${unitName(u.n)}`} value={s.units[u.n] ?? 'pendiente'} onChange={(e) => update({ units: { ...s.units, [u.n]: e.target.value as UnitState } })}
                className="h-9 w-[8.5rem] shrink-0 rounded-lg border border-line bg-surface px-2 text-sm sm:w-auto">
                {(Object.keys(UNIT_STATE_LABEL) as UnitState[]).map((k) => <option key={k} value={k}>{UNIT_STATE_LABEL[k][mode]}</option>)}
              </select>
            </li>
          ))}
        </ul>
      </Block>

      <Block title={t('Meine Problemregeln', 'Mis reglas difíciles')} hint={t('Regeln, die dir schwerfallen. Sie bekommen später ein eigenes Training.', 'Reglas que te cuestan. Tendrán su propio entrenamiento.')}>
        <div className="flex flex-wrap gap-2">
          {s.weakRules.length === 0 && <span className="text-[13px] text-muted">{t('Noch keine eingetragen.', 'Todavía no hay ninguna.')}</span>}
          {s.weakRules.map((r) => (
            <span key={r} lang="es" className="inline-flex items-center gap-1 rounded-full bg-saffron-soft py-1 pl-3 pr-1 text-[13px] font-medium">
              {r}<button type="button" aria-label={`${r} entfernen`} onClick={() => update({ weakRules: s.weakRules.filter((x) => x !== r) })} className="rounded-full p-1 hover:bg-surface"><X size={12} /></button>
            </span>
          ))}
        </div>
        <form className="grid grid-cols-[minmax(0,1fr)_auto] gap-2" onSubmit={(e) => { e.preventDefault(); addRule() }}>
          <input id="set-rule" className={field} value={rule} placeholder={t('z. B. ser / estar', 'p. ej. por / para')} onChange={(e) => setRule(e.target.value)} />
          <Button type="submit" variant="soft"><Plus size={16} /> {t('Hinzufügen', 'Añadir')}</Button>
        </form>
      </Block>

      <Block title={t('Erklärungen', 'Explicaciones')}>
        <Segmented label="Erklärsprache" value={s.mode} onChange={(m) => update({ mode: m })} items={[{ value: 'es', label: 'Español' }, { value: 'de', label: 'Mit Deutsch' }]} />
      </Block>

      <Block title={t('Darstellung', 'Tema')} hint={t('Automatisch folgt deinem Gerät. Oben rechts kannst du auch schnell umschalten.', 'Automático sigue a tu dispositivo.')}>
        <Segmented label="Darstellung" value={s.theme ?? 'auto'} onChange={(v) => update({ theme: v })} items={[{ value: 'light', label: t('Hell', 'Claro') }, { value: 'dark', label: t('Dunkel', 'Oscuro') }, { value: 'auto', label: t('Automatisch', 'Automático') }]} />
      </Block>

      <Block title={t('App-Icon', 'Icono')} hint={t('Drei Entwürfe. Deine Wahl erscheint oben links.', 'Tres propuestas. Tu elección aparece arriba a la izquierda.')}>
        <div role="radiogroup" aria-label="App-Icon" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {ICONS.map(({ id, name, de, C }, i) => (
            <button key={id} type="button" role="radio" aria-checked={s.icon === id} onClick={() => update({ icon: id })}
              className={cn('flex flex-col gap-3 rounded-2xl border-2 bg-surface p-4 text-left transition-colors', s.icon === id ? 'border-cobalt' : 'border-line hover:bg-surface-2')}>
              <div className="flex items-end gap-3"><C size={80} /><C size={40} /><C size={20} /></div>
              <div>
                <div className="font-semibold">{String.fromCharCode(65 + i)} · {name}</div>
                <p className="text-[13px] text-muted">{de}</p>
              </div>
            </button>
          ))}
        </div>
      </Block>

      <Block title={t('Auf dem iPhone speichern', 'Guardar en el iPhone')} hint={t('So liegt die App wie eine normale App auf deinem Home-Bildschirm.', 'Así la tienes en la pantalla de inicio como una app.')}>
        <ol className="flex flex-col gap-2 text-sm">
          {[
            STANDALONE ? t('Öffne den Link zur App in Safari.', 'Abre el enlace en Safari.') : t('Öffne den Link zur App in Safari und melde dich bei claude.ai an, falls nötig.', 'Abre el enlace en Safari e inicia sesión en claude.ai si hace falta.'),
            t('Tippe unten auf das Teilen-Symbol (Quadrat mit Pfeil nach oben).', 'Toca el icono de compartir (cuadrado con flecha).'),
            t('Scrolle und wähle „Zum Home-Bildschirm“.', 'Elige «Añadir a pantalla de inicio».'),
            t('Name „Repaso“ eintragen und „Hinzufügen“ tippen.', 'Escribe «Repaso» y toca «Añadir».'),
          ].map((step, i) => (
            <li key={i} className="grid grid-cols-[28px_minmax(0,1fr)] items-start gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-cobalt-soft text-[13px] font-semibold text-cobalt tnum">{i + 1}</span>
              <span className="pt-1">{step}</span>
            </li>
          ))}
        </ol>
        <p className="text-[13px] text-muted">{STANDALONE ? t('Die App funktioniert danach auch ohne Internet. Dein Fortschritt wird auf diesem Gerät gespeichert. Für ein anderes Gerät nimmst du die Datensicherung unten.', 'Después funciona también sin internet. Tu progreso se guarda en este dispositivo.') : t('Die App braucht Internet. Dein Fortschritt wird automatisch gespeichert und ist auf Handy und Laptop gleich.', 'La app necesita internet. Tu progreso se guarda automáticamente y es igual en el móvil y en el portátil.')}</p>
      </Block>

      <Block title={t('Inhalte nachladen', 'Cargar contenidos')} hint={t('Neue Kapitel oder schwierigere Themen als Datei (Inhaltspaket, .json) hinzufügen.', 'Añade unidades nuevas o temas más difíciles con un archivo (.json).')}>
        {packs.length > 0 && (
          <ul className="flex flex-col divide-y divide-line rounded-2xl border border-line bg-surface">
            {packs.map((p) => (
              <li key={p.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3">
                <span className="min-w-0">
                  <span className="block font-medium break-words">{p.title}{p.level && <span className="ml-2 rounded-full bg-cobalt-soft px-2 py-0.5 text-[11px] font-semibold text-cobalt">{p.level}</span>}</span>
                  <span className="block text-[13px] text-muted">{p.units.map((u) => `Unidad ${u.n}`).join(', ')} · {p.units.reduce((a, u) => a + (u.topics?.length ?? 0), 0)} {t('Themen', 'temas')}, {p.units.reduce((a, u) => a + (u.vocab?.length ?? 0), 0)} {t('Wörter', 'palabras')}</span>
                </span>
                <Button variant="ghost" size="icon" aria-label={t(`${p.title} entfernen`, `Quitar ${p.title}`)} onClick={() => { removePack(p.id); location.reload() }}><Trash2 size={16} className="text-bad" /></Button>
              </li>
            ))}
          </ul>
        )}
        <label className="inline-flex h-10 cursor-pointer items-center gap-2 self-start rounded-xl bg-cobalt-soft px-4 text-sm font-medium text-cobalt hover:brightness-95">
          <PackagePlus size={16} /> {t('Inhaltspaket laden', 'Cargar paquete')}
          <input type="file" accept=".json,application/json" className="sr-only" onChange={async (e) => {
            const f = e.target.files?.[0]; e.target.value = ''
            if (!f) return
            try {
              const p = installPack(JSON.parse(await f.text()))
              setPackMsg({ tone: 'ok', text: t(`„${p.title}“ ist geladen. Die App startet gleich neu.`, `«${p.title}» cargado. La app se reinicia.`) })
              setTimeout(() => location.reload(), 1200)
            } catch (err) {
              const list = (err as { errors?: string[] }).errors
              setPackMsg({ tone: 'bad', text: list ? t('Das Paket hat Fehler:', 'El paquete tiene errores:') : t('Die Datei ist kein gültiges JSON.', 'El archivo no es JSON válido.'), list })
            }
          }} />
        </label>
        {packMsg && (
          <div role="status" className={cn('rounded-xl px-3 py-2 text-sm', packMsg.tone === 'ok' ? 'bg-ok-soft text-ok' : 'bg-bad-soft text-bad')}>
            {packMsg.text}
            {packMsg.list && <ul className="mt-1 list-disc pl-5">{packMsg.list.map((x) => <li key={x}>{x}</li>)}</ul>}
          </div>
        )}
        <p className="text-[13px] text-muted">{t('Pakete bleiben auf diesem Gerät gespeichert und sind in der Datensicherung enthalten. Dein Fortschritt in den Kapiteln bleibt erhalten.', 'Los paquetes se guardan en este dispositivo y van en la copia de seguridad.')}</p>
      </Block>

      <Block title={t('Daten exportieren', 'Exportar datos')} hint={t('Für andere Lern-Apps oder als Sicherung.', 'Para otras apps o como copia de seguridad.')}>
        <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4">
          <div>
            <div className="font-medium">{t('Vokabeln für Anki, Quizlet & Co.', 'Vocabulario para Anki, Quizlet, etc.')}</div>
            <p className="text-[13px] text-muted">{t('Eine CSV-Datei mit Spanisch, Deutsch, Wortart, Beispielsatz und Kapitel. In Anki: Datei → Importieren. In Quizlet oder anderen Apps: Datei öffnen und die Spalten Spanisch und Deutsch übernehmen.', 'Un archivo CSV con español, alemán, tipo, ejemplo y unidad. En Anki: Archivo → Importar.')}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="soft" onClick={async () => { const { csv, count } = vocabCsv('all'); const r = await offerFile('repaso-vokabeln.csv', csv); setIo(r === 'declined' ? null : { tone: 'ok', text: t(`${count} Wörter exportiert.`, `${count} palabras exportadas.`) }) }}><Download size={16} /> {t('Alle Vokabeln', 'Todo el vocabulario')}</Button>
            <Button variant="outline" onClick={async () => { const { csv, count } = vocabCsv('mine'); if (!count) { setIo({ tone: 'bad', text: t('Du hast noch keine eigenen Wörter.', 'Todavía no tienes palabras propias.') }); return } const r = await offerFile('repaso-meine-woerter.csv', csv); setIo(r === 'declined' ? null : { tone: 'ok', text: t(`${count} eigene Wörter exportiert.`, `${count} palabras propias exportadas.`) }) }}><Download size={16} /> {t('Nur meine Wörter', 'Solo mis palabras')}</Button>
          </div>
        </div>
        <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4">
          <div>
            <div className="font-medium">{t('Datensicherung', 'Copia de seguridad')}</div>
            <p className="text-[13px] text-muted">{t('Alles in einer Datei: Einstellungen, Kartenfortschritt, Übungsergebnisse und eigene Wörter. Damit kannst du den Stand später wieder einspielen, auch auf einem anderen Gerät.', 'Todo en un archivo: ajustes, progreso y palabras propias.')}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="soft" onClick={async () => { const r = await offerFile(`repaso-sicherung-${new Date().toISOString().slice(0, 10)}.json`, backupJson(s)); if (r !== 'declined') setIo({ tone: 'ok', text: t('Sicherung erstellt.', 'Copia creada.') }) }}><Download size={16} /> {t('Sicherung speichern', 'Guardar copia')}</Button>
            <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-line px-4 text-sm font-medium hover:bg-surface-2">
              <Upload size={16} /> {t('Sicherung einspielen', 'Restaurar copia')}
              <input type="file" accept=".json,application/json" className="sr-only" onChange={async (e) => {
                const f = e.target.files?.[0]; e.target.value = ''
                if (!f) return
                try { const st = restoreBackup(await f.text()); update({ ...DEFAULTS, ...st, updatedAt: undefined }); setDaily(String(st.dailyCards ?? DEFAULTS.dailyCards)); setIo({ tone: 'ok', text: t('Sicherung eingespielt.', 'Copia restaurada.') }) }
                catch { setIo({ tone: 'bad', text: t('Das ist keine Sicherung aus dieser App.', 'Este archivo no es una copia de esta app.') }) }
              }} />
            </label>
          </div>
        </div>
        {io && <p role="status" className={cn('rounded-xl px-3 py-2 text-sm', io.tone === 'ok' ? 'bg-ok-soft text-ok' : 'bg-bad-soft text-bad')}>{io.text}</p>}
      </Block>

      <SaveBar />

      <Block title={t('Über diese App', 'Sobre esta app')}>
        {STANDALONE && <OfflineStatus />}
        <p className="text-sm max-w-[65ch]">{t('Aula Repaso ist eine inoffizielle Lernhilfe für Lernende mit dem Lehrbuch „Aula internacional Plus 2“. Sie steht in keiner Verbindung zum Verlag (Difusión / Klett). „Aula internacional“ ist eine Marke des Verlags. Alle Erklärungen, Beispielsätze, Übungen und Vokabeltexte sind eigene Texte. Aus dem Buch übernommen sind nur die Kapiteltitel und die Reihenfolge der Themen.', 'Aula Repaso es una ayuda no oficial para quienes estudian con «Aula internacional Plus 2». No tiene relación con la editorial (Difusión / Klett). «Aula internacional» es una marca de la editorial. Todas las explicaciones, frases, ejercicios y textos de vocabulario son propios; del libro solo se toman los títulos de las unidades y el orden de los temas.')}</p>
        <p className="text-[13px] text-muted">{t('Die App sammelt keine Daten. Alles, was du einträgst, bleibt bei dir gespeichert. Schriften: Inter und Bricolage Grotesque (SIL Open Font License), direkt in der App enthalten.', 'La app no recoge datos. Todo lo que escribes se queda guardado contigo. Fuentes: Inter y Bricolage Grotesque (SIL Open Font License), incluidas en la app.')}</p>
      </Block>

      <Block title={t('Zurücksetzen', 'Restablecer')}>
        {confirmReset ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm">{t('Alle Einstellungen löschen?', '¿Borrar todos los ajustes?')}</span>
            <Button variant="outline" size="sm" onClick={() => { update(DEFAULTS); setDaily(String(DEFAULTS.dailyCards)); setConfirmReset(false) }} className="text-bad">{t('Ja, löschen', 'Sí, borrar')}</Button>
            <Button variant="ghost" size="sm" onClick={() => setConfirmReset(false)}>{t('Abbrechen', 'Cancelar')}</Button>
          </div>
        ) : (
          <Button variant="outline" className="self-start" onClick={() => setConfirmReset(true)}><RotateCcw size={16} /> {t('Einstellungen zurücksetzen', 'Restablecer ajustes')}</Button>
        )}
      </Block>
    </div>
  )
}

let snap = saveState()
const sub = (fn: () => void) => onSaveState(() => { snap = saveState(); fn() })

/** Leiste unten: erscheint nur, solange etwas gespeichert wird (oder kurz als Bestätigung), dann verschwindet sie */
function SaveBar() {
  const t = useT()
  const { mode } = useLang()
  const cur = useSyncExternalStore(sub, () => snap)
  const { state, at } = cur
  const [busy, setBusy] = useState(false)
  const [first] = useState(cur)
  const [shown, setShown] = useState(false)
  const open = busy || state === 'pending' || state === 'saving' || state === 'error'
  useEffect(() => {
    if (cur === first) return
    setShown(true)
    if (open) return
    const id = setTimeout(() => setShown(false), 2000)
    return () => clearTimeout(id)
  }, [cur, first, open])
  if (!open && !shown) return null
  const local = state === 'local' || cloudState() === 'off'
  const time = at ? new Date(at).toLocaleTimeString(mode === 'es' ? 'es-ES' : 'de-DE', { hour: '2-digit', minute: '2-digit' }) : null
  const label = busy || state === 'saving' ? t('Wird gespeichert …', 'Guardando…')
    : state === 'pending' ? t('Änderungen werden gleich gespeichert', 'Los cambios se guardan enseguida')
    : state === 'error' ? t('Speichern hat nicht geklappt. Bitte noch einmal tippen.', 'No se pudo guardar. Toca otra vez.')
    : local ? t('Gespeichert auf diesem Gerät', 'Guardado en este dispositivo')
    : time ? t(`Gespeichert · ${time} Uhr`, `Guardado · ${time}`)
    : t('Alles gespeichert', 'Todo guardado')
  const Icon = busy || state === 'saving' ? Loader2 : state === 'error' ? CloudOff : state === 'pending' ? Save : Check
  const needsButton = state === 'pending' || state === 'error'
  return (
    <div role="status" className="sticky bottom-[calc(76px+env(safe-area-inset-bottom,0px))] z-20 -mx-1 my-2 lg:bottom-4">
      <div className={cn('grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border bg-surface px-4 py-3 shadow-lg',
        state === 'error' ? 'border-bad' : 'border-line')}>
        <span className={cn('flex min-w-0 items-center gap-2 text-[13px] font-medium', state === 'error' ? 'text-bad' : state === 'pending' || state === 'saving' || busy ? 'text-muted' : 'text-ok')}>
          <Icon size={16} className={cn('shrink-0', (busy || state === 'saving') && 'animate-spin')} /><span className="min-w-0">{label}</span>
        </span>
        {needsButton && (
          <Button size="sm" onClick={async () => { setBusy(true); await flush(); setBusy(false) }} disabled={busy}>
            <Save size={15} /> {t('Speichern', 'Guardar')}
          </Button>
        )}
      </div>
    </div>
  )
}

/** Nur Webapp: zeigt, ob die App auf dem Gerät gespeichert ist und ohne Internet startet */
function OfflineStatus() {
  const t = useT()
  const [ready, setReady] = useState<boolean | null>(null)
  useEffect(() => {
    if (!('serviceWorker' in navigator)) { setReady(false); return }
    let live = true
    const check = () => navigator.serviceWorker.getRegistration().then((r) => { if (live) setReady(!!r?.active) }).catch(() => live && setReady(false))
    check()
    navigator.serviceWorker.ready.then(check)
    return () => { live = false }
  }, [])
  if (ready === null) return null
  return (
    <p role="status" className={cn('flex items-center gap-2 rounded-xl px-3 py-2 text-sm', ready ? 'bg-ok-soft text-ok' : 'bg-surface-2 text-muted')}>
      {ready ? <Check size={16} /> : <CloudOff size={16} />}
      {ready
        ? t('Offline bereit: Die App ist auf diesem Gerät gespeichert und startet auch ohne Internet.', 'Lista sin conexión: la app está guardada en este dispositivo y funciona sin internet.')
        : t('Noch nicht offline bereit. Öffne die App einmal mit Internet.', 'Todavía no funciona sin conexión. Abre la app una vez con internet.')}
    </p>
  )
}
