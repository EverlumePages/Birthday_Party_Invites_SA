import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, X, Loader2, Heart, PhoneCall } from 'lucide-react'
import { party } from '../data/party'
import Reveal from './Reveal'
import { bigCelebration } from '../lib/celebrate'

const field =
  'w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-cream placeholder-cream/40 outline-none transition focus:border-coral focus:bg-white/10 focus:ring-2 focus:ring-coral/30'

export default function RSVP() {
  const [form, setForm] = useState({
    name: '',
    contact: '',
    attending: 'yes',
    guests: 1,
    dietary: '',
    message: '',
  })
  const [status, setStatus] = useState('idle') // idle | sending | done | error

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  async function submit(e) {
    e.preventDefault()
    if (!form.name.trim()) return
    setStatus('sending')
    try {
      if (party.rsvp.endpoint) {
        const res = await fetch(party.rsvp.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        })
        if (!res.ok) throw new Error('bad response')
      } else {
        // Demo mode — no backend wired up yet
        // eslint-disable-next-line no-console
        console.log('RSVP submitted (demo mode):', form)
        await new Promise((r) => setTimeout(r, 900))
      }
      setStatus('done')
      if (form.attending === 'yes') bigCelebration(2600)
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <section id="rsvp" className="relative px-6 py-24">
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.35em] text-coral">
            Will we see you there?
          </p>
          <h2 className="mb-2 text-center font-display text-4xl font-light sm:text-5xl">
            Save your <span className="text-gradient italic">spot</span>
          </h2>
          <p className="mb-10 text-center text-cream/60">{party.rsvp.deadlineLabel}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass relative overflow-hidden rounded-[2rem] p-7 sm:p-10">
            <AnimatePresence mode="wait">
              {status === 'done' ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                    className="mx-auto flex h-20 w-20 items-center justify-center rounded-full text-night"
                    style={{ background: 'linear-gradient(135deg,#ffce6b,#ff6fb5)' }}
                  >
                    {form.attending === 'yes' ? <Heart className="h-9 w-9" /> : <Check className="h-9 w-9" />}
                  </motion.div>
                  <h3 className="mt-6 font-display text-3xl">
                    {form.attending === 'yes'
                      ? `Yes! See you there, ${form.name.split(' ')[0]} 🥂`
                      : `Thanks for letting us know, ${form.name.split(' ')[0]}`}
                  </h3>
                  <p className="mt-3 text-cream/70">
                    {form.attending === 'yes'
                      ? 'Your spot under the stars is reserved. We can hardly wait.'
                      : "We'll miss you — there'll be cake in spirit. 💛"}
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-6 text-sm text-cream/50 underline-offset-4 hover:underline"
                  >
                    Edit my response
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-5"
                >
                  {/* Attending toggle */}
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { v: 'yes', label: "I'm in!", Icon: Check },
                      { v: 'no', label: "Can't make it", Icon: X },
                    ].map(({ v, label, Icon }) => {
                      const active = form.attending === v
                      return (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, attending: v }))}
                          className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3.5 font-semibold transition ${
                            active
                              ? 'border-transparent text-night'
                              : 'border-white/15 text-cream/70 hover:bg-white/5'
                          }`}
                          style={active ? { background: 'linear-gradient(110deg,#ffce6b,#ff6fb5)' } : undefined}
                        >
                          <Icon className="h-4 w-4" /> {label}
                        </button>
                      )
                    })}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-sm text-cream/70">Your name *</span>
                      <input className={field} value={form.name} onChange={set('name')} placeholder="Jordan Rivera" required />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-sm text-cream/70">Email or phone</span>
                      <input className={field} value={form.contact} onChange={set('contact')} placeholder="So we can reach you" />
                    </label>
                  </div>

                  <AnimatePresence>
                    {form.attending === 'yes' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="grid gap-5 overflow-hidden sm:grid-cols-2"
                      >
                        {party.details.plusOnes && (
                          <label className="block">
                            <span className="mb-1.5 block text-sm text-cream/70">Total guests (incl. you)</span>
                            <input
                              type="number"
                              min="1"
                              max="6"
                              className={field}
                              value={form.guests}
                              onChange={set('guests')}
                            />
                          </label>
                        )}
                        <label className="block">
                          <span className="mb-1.5 block text-sm text-cream/70">Dietary needs</span>
                          <input className={field} value={form.dietary} onChange={set('dietary')} placeholder="Veg, allergies, etc." />
                        </label>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <label className="block">
                    <span className="mb-1.5 block text-sm text-cream/70">A note for {party.celebrant}</span>
                    <textarea
                      rows={3}
                      className={`${field} resize-none`}
                      value={form.message}
                      onChange={set('message')}
                      placeholder="Leave a birthday wish…"
                    />
                  </label>

                  {status === 'error' && (
                    <p className="text-sm text-coral">Something went wrong — please try again or text {party.rsvp.contactName}.</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-6 py-4 font-semibold text-night shadow-glow transition-transform hover:scale-[1.02] disabled:opacity-70"
                    style={{ background: 'linear-gradient(110deg,#ffce6b,#ff6fb5 60%,#b388ff)' }}
                  >
                    {status === 'sending' ? (
                      <><Loader2 className="h-5 w-5 animate-spin" /> Sending…</>
                    ) : (
                      <>Send my RSVP ✦</>
                    )}
                  </button>

                  <p className="flex items-center justify-center gap-2 pt-1 text-center text-xs text-cream/45">
                    <PhoneCall className="h-3.5 w-3.5" />
                    Questions? Text {party.rsvp.contactName} at {party.rsvp.contactPhone}
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
