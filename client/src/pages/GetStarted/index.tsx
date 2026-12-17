import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Reveal, RevealGroup } from '../../motion';
import { Section, Container } from '../../components/layout/Section';
import { Seo } from '../../components/common/Seo';
import { Card } from '../../components/common/Card';
import { AlertIcon, ArrowRight, Check } from '../../components/ui/Icon';
import { site } from '../../data/site';
import { postLead } from '../../services/api';

/**
 * §11.2 — the primary conversion.
 *
 * This was a five-step wizard. It asked for selling status, then business
 * details, then account details, then three separate free-text boxes, then
 * contact details — five gates, most of them required, before anyone could
 * submit. A prospect who had already decided to get in touch had to answer
 * fourteen questions to do it, and the ones who gave up part way left nothing
 * behind: an abandoned wizard sends no email, so a lead lost at step three is
 * indistinguishable from a visitor who never started.
 *
 * It is now one page, like /contact. Four things are required — whether they
 * sell on Amazon today, their name, their email, and consent — and everything
 * else is optional context that helps us prepare but never blocks the send.
 *
 * What was dropped: the marketplace checkboxes, the Seller/Vendor Central
 * question, the "where are you right now" stage question, and two of the three
 * textareas. All of it is a better question on the call than on a form, and
 * the 60-minute audit exists precisely to find those answers out. The API
 * still accepts every one of those fields, so nothing server-side changed and
 * the Express route is untouched; they simply arrive empty and drop out of the
 * notification email, which already filters blanks.
 *
 * Revenue and SKU count are kept, optional, and shown only to brands already
 * selling — they size the engagement before the call, which is why the privacy
 * policy explains them by name.
 */
type Selling = 'already_selling' | 'not_yet_selling' | '';

const REVENUE = ['Under $10k', '$10k–$50k', '$50k–$250k', '$250k–$1M', '$1M+'];
// Aligned to the pricing tiers so the answer maps straight onto a quote.
const SKUS = ['1–5', '10–25', '26–100', '101–250', '251–500', '500+'];

const DRAFT_KEY = 'blazon:get-started';

const AUDIT_VALUE = [
  'A review of your listings, titles, imagery and A+ content',
  'An advertising and contribution-margin assessment',
  'Account health, IPI and any live policy issues',
  'The programs your account is eligible for and isn’t using',
];
/** The "Five Keys" verbatim from the email campaign. */
const TRAINING_VALUE = [
  'Understanding the marketplace',
  'Strategic planning',
  'Listing optimisation',
  'Day-to-day operations',
  'Building a competitive advantage',
];

export default function GetStarted() {
  const [values, setValues] = useState({
    sellingStatus: '' as Selling,
    brandName: '', storeUrl: '',
    monthlyRevenueBand: '', skuCountBand: '',
    message: '',
    firstName: '', lastName: '', email: '', phone: '', consent: false,
    hp: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [banner, setBanner] = useState('');
  const liveRef = useRef<HTMLDivElement>(null);
  const startedAt = useRef(Date.now());

  // A refresh should not lose what has been typed.
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY);
      if (raw) setValues((v) => ({ ...v, ...JSON.parse(raw) }));
    } catch { /* a private window can throw — proceed with an empty form */ }
  }, []);
  useEffect(() => {
    try { sessionStorage.setItem(DRAFT_KEY, JSON.stringify(values)); } catch { /* ignore */ }
  }, [values]);

  const set = (k: string, v: unknown) => {
    setValues((s) => ({ ...s, [k]: v }));
    setErrors((e) => ({ ...e, [k]: '' }));
  };

  const selling = values.sellingStatus === 'already_selling';

  /**
   * Mirrors api/_lib/validate.ts. Nothing optional is checked here, because a
   * form that refuses to send over a field we do not need is the problem this
   * page was rewritten to remove.
   */
  function validate(): Record<string, string> {
    const e: Record<string, string> = {};
    if (!values.sellingStatus) e.sellingStatus = 'Choose one so we know what to prepare';
    if (!values.firstName.trim()) e.firstName = 'Enter your first name';
    if (!values.lastName.trim()) e.lastName = 'Enter your last name';
    if (!values.email.trim()) e.email = 'Enter your work email address';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      e.email = 'Enter a valid work email address';
    }
    if (!values.consent) e.consent = 'Please accept the privacy policy to continue';
    return e;
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (status === 'sending') return;

    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus('sending'); setBanner('');
    try {
      const res = await postLead({ ...values, elapsedMs: Date.now() - startedAt.current });
      if (!res.ok) {
        setStatus('error');
        setBanner(res.message ?? 'We could not send that just now.');
        if (res.fieldErrors) setErrors(res.fieldErrors);
        return;
      }
      setStatus('done');
      try { sessionStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ }
      requestAnimationFrame(() => liveRef.current?.focus());
    } catch {
      // Never a blank screen: the data is retained and the phone is offered.
      setStatus('error');
      setBanner('We could not reach the server. Your answers are saved — try again, or call us and we will take the details over the phone.');
    }
  }

  const err = (k: string) => errors[k]
    ? <p className="field__error"><AlertIcon />{errors[k]}</p> : null;
  const cls = (k: string) => `field${errors[k] ? ' field--error' : ''}`;

  if (status === 'done') {
    return (
      <>
        <Seo route="/get-started" title="Request received — BLAZON" noindex />
        <Section surface="obsidian" size="emphasis" className="wizard">
          <div className="ember-gradient wizard__ember" aria-hidden="true" />
          <Container>
            <div className="wizard__confirm form-card" ref={liveRef} tabIndex={-1} role="status" aria-live="polite">
              <span className="confirm__check" aria-hidden="true"><Check size={26} /></span>
              <h1 className="display-m">You’re booked in.</h1>
              <p className="body">
                {selling
                  ? `We’ll review your account and come back within one business day to arrange the 60-minute audit. ${site.founder} or the account manager who would run your account will be on the call.`
                  : `We’ll be in touch within one business day to arrange your 60-minute start-up training session.`}
              </p>
              <p className="body">
                If you would rather just talk now, call{' '}
                <a className="link link--inline" href={site.phoneHref}>{site.phone}</a>.
              </p>
              <div className="wizard__confirm-links">
                <Link className="link" to="/results">See client results<ArrowRight /></Link>
                <Link className="link" to="/pricing">See pricing<ArrowRight /></Link>
              </div>
            </div>
          </Container>
        </Section>
      </>
    );
  }

  return (
    <>
      <Seo
        route="/get-started" title="Get a free Amazon audit — BLAZON"
        description="A free 60-minute review of your listings, advertising, account health and catalogue. No commitment."
      />
      <Section surface="obsidian" className="wizard">
        <div className="ember-gradient wizard__ember" aria-hidden="true" />
        <Container>
          <div className="wizard__grid">
            <div className="wizard__main">
              <Reveal>
                <p className="eyebrow">Free audit</p>
                <h1 className="display-m wizard__title">
                  {values.sellingStatus === 'not_yet_selling'
                    ? 'Let’s get you started on Amazon.'
                    : 'Find out what your account is leaving on the table.'}
                </h1>
                <p className="body-s wizard__lede">
                  Four quick questions and we’ll be in touch within one business day.
                  Anything else you tell us just helps us arrive prepared.
                </p>
              </Reveal>

              <Reveal className="form-card card">
                <form onSubmit={onSubmit} noValidate>
                  <div className="visually-hidden" role="alert" aria-live="assertive">
                    {status === 'error' ? banner : ''}
                  </div>

                  {/* Honeypot — hidden from people, tempting to bots. */}
                  <div className="visually-hidden" aria-hidden="true">
                    <label htmlFor="hp">Company website</label>
                    <input id="hp" name="hp" tabIndex={-1} autoComplete="off"
                           value={values.hp} onChange={(e) => set('hp', e.target.value)} />
                  </div>

                  <fieldset className={`${cls('sellingStatus')} wizard__status`}>
                    <legend className="field__label">
                      Are you already selling on Amazon? <span className="field__req">(required)</span>
                    </legend>
                    <div className="wizard__choices">
                      {[['already_selling', 'Yes — we’re selling on Amazon now'],
                        ['not_yet_selling', 'Not yet — we want to start']].map(([v, l]) => (
                        <label className={`wizard__big-choice${values.sellingStatus === v ? ' is-selected' : ''}`} key={v}>
                          <input type="radio" name="sellingStatus" value={v}
                                 checked={values.sellingStatus === v}
                                 onChange={() => set('sellingStatus', v)} />
                          <span>{l}</span>
                        </label>
                      ))}
                    </div>
                    {err('sellingStatus')}
                  </fieldset>

                  <RevealGroup className="form-grid" stagger={60}>
                    <div className={cls('firstName')}>
                      <label className="field__label" htmlFor="firstName">First name <span className="field__req">(required)</span></label>
                      <input className="input" id="firstName" name="firstName" value={values.firstName}
                             onChange={(e) => set('firstName', e.target.value)} autoComplete="given-name"
                             aria-invalid={!!errors.firstName} />
                      {err('firstName')}
                    </div>

                    <div className={cls('lastName')}>
                      <label className="field__label" htmlFor="lastName">Last name <span className="field__req">(required)</span></label>
                      <input className="input" id="lastName" name="lastName" value={values.lastName}
                             onChange={(e) => set('lastName', e.target.value)} autoComplete="family-name"
                             aria-invalid={!!errors.lastName} />
                      {err('lastName')}
                    </div>

                    <div className={cls('email')}>
                      <label className="field__label" htmlFor="email">Work email <span className="field__req">(required)</span></label>
                      <input className="input" id="email" name="email" type="email" value={values.email}
                             onChange={(e) => set('email', e.target.value)} autoComplete="email"
                             aria-invalid={!!errors.email} />
                      {err('email')}
                    </div>

                    <div className="field">
                      <label className="field__label" htmlFor="phone">Phone <span className="optional">(optional)</span></label>
                      <input className="input" id="phone" name="phone" type="tel" value={values.phone}
                             onChange={(e) => set('phone', e.target.value)} autoComplete="tel" />
                    </div>

                    <div className="field">
                      <label className="field__label" htmlFor="brandName">Brand name <span className="optional">(optional)</span></label>
                      <input className="input" id="brandName" name="brandName" value={values.brandName}
                             onChange={(e) => set('brandName', e.target.value)} autoComplete="organization" />
                    </div>

                    <div className="field">
                      <label className="field__label" htmlFor="storeUrl">
                        {selling ? 'Storefront or website' : 'Website'} <span className="optional">(optional)</span>
                      </label>
                      <input className="input" id="storeUrl" name="storeUrl" value={values.storeUrl}
                             onChange={(e) => set('storeUrl', e.target.value)} placeholder="https://" />
                    </div>

                    {/* Only meaningful to a brand that is already selling. */}
                    {selling && (
                      <div className="field">
                        <label className="field__label" htmlFor="monthlyRevenueBand">Monthly Amazon revenue <span className="optional">(optional)</span></label>
                        <select className="select" id="monthlyRevenueBand" name="monthlyRevenueBand"
                                value={values.monthlyRevenueBand} onChange={(e) => set('monthlyRevenueBand', e.target.value)}>
                          <option value="">Select a range</option>
                          {REVENUE.map((r) => <option key={r} value={r}>{r}</option>)}
                        </select>
                      </div>
                    )}

                    {selling && (
                      <div className="field">
                        <label className="field__label" htmlFor="skuCountBand">Approximate SKU count <span className="optional">(optional)</span></label>
                        <select className="select" id="skuCountBand" name="skuCountBand"
                                value={values.skuCountBand} onChange={(e) => set('skuCountBand', e.target.value)}>
                          <option value="">Select a range</option>
                          {SKUS.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                    )}

                    <div className="field form-grid__full">
                      <label className="field__label" htmlFor="message">
                        What would you like us to look at first? <span className="optional">(optional)</span>
                      </label>
                      <textarea className="textarea" id="message" name="message" rows={4} value={values.message}
                                onChange={(e) => set('message', e.target.value)}
                                placeholder="Goals, concerns, or anything going wrong on Amazon or Walmart." />
                    </div>

                    <div className={`${cls('consent')} form-grid__full`}>
                      <label className="choice">
                        <input type="checkbox" name="consent" checked={values.consent}
                               onChange={(e) => set('consent', e.target.checked)} />
                        <span>I agree to BLAZON storing my details to respond to this request, as described in the{' '}
                          <Link className="link link--inline" to="/privacy">privacy policy</Link>.</span>
                      </label>
                      {err('consent')}
                    </div>
                  </RevealGroup>

                  {status === 'error' && banner && <p className="form-alert"><AlertIcon />{banner}</p>}

                  <div className="wizard__nav">
                    <button className="btn" type="submit" disabled={status === 'sending'}>
                      {status === 'sending'
                        ? <><span className="btn__spinner" aria-hidden="true" /><span>Sending…</span></>
                        : <>Request my free {values.sellingStatus === 'not_yet_selling' ? 'session' : 'audit'}<ArrowRight /></>}
                    </button>
                  </div>
                  <p className="caption wizard__reassure">
                    No commitment, and we reply within one business day.
                  </p>
                </form>
              </Reveal>
            </div>

            <aside className="wizard__value">
              <Card as="div" interactive className="wizard__value-inner">
                <p className="eyebrow">
                  {values.sellingStatus === 'not_yet_selling' ? 'Your free session covers' : 'Your free audit covers'}
                </p>
                <ul className="checklist">
                  {(values.sellingStatus === 'not_yet_selling' ? TRAINING_VALUE : AUDIT_VALUE).map((v) => (
                    <li key={v}><span className="body-s">{v}</span></li>
                  ))}
                </ul>
                <p className="caption wizard__value-note">
                  60 minutes · no commitment · you keep the findings either way
                </p>
                <p className="caption">
                  Prefer to talk? <a className="link link--inline" href={site.phoneHref}>{site.phone}</a>
                </p>
              </Card>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
