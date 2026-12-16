import {type FormEvent, useState} from 'react';
import {ArrowUpRight, Check, Copy, Send} from 'lucide-react';
import {SOCIAL_CHANNELS} from '../data/portfolio';

type TopicOption = 'Hackathon' | 'AI Project' | 'Community' | 'Casual Chat';

const TOPICS: TopicOption[] = ['Hackathon', 'AI Project', 'Community', 'Casual Chat'];

const RECIPIENT_EMAIL = 'ayanmondal8098134@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;

interface SubmittedSummary {
  name: string;
  email: string;
  context: string;
  topic: TopicOption;
  message: string;
  needsActivation: boolean;
}

function buildMailtoHref(data: {
  name: string;
  email: string;
  context: string;
  topic: TopicOption;
  message: string;
}): string {
  const subject = `[Portfolio · ${data.topic}] Message from ${data.name || 'Visitor'}`;
  const lines = [
    `Name: ${data.name}`,
    `Reply Email: ${data.email}`,
    `How we met: ${data.context || 'Not specified'}`,
    `Topic: ${data.topic}`,
    '',
    data.message,
  ];
  return `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

export function ConnectSection() {
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [context, setContext] = useState('');
  const [topic, setTopic] = useState<TopicOption>('Hackathon');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [deliveryFailed, setDeliveryFailed] = useState(false);
  const [submittedData, setSubmittedData] = useState<SubmittedSummary | null>(null);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedLabel(label);
      window.setTimeout(() => {
        setCopiedLabel((current) => (current === label ? null : current));
      }, 1800);
    } catch {
      setCopiedLabel(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting || honeypot.trim() !== '') {
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedContext = context.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setDeliveryFailed(false);
      setErrorMsg('Please enter your name before sending.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setDeliveryFailed(false);
      setErrorMsg('Please enter a valid email address so I can reply.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setDeliveryFailed(false);
      setErrorMsg('Please write at least a short note (10+ characters).');
      return;
    }

    setErrorMsg(null);
    setDeliveryFailed(false);
    setIsSubmitting(true);

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          _replyto: trimmedEmail,
          context: trimmedContext || 'Portfolio website',
          topic,
          message: trimmedMessage,
          _subject: `Portfolio Message (${topic}) — ${trimmedName}`,
          _template: 'table',
          _captcha: 'false',
          _honey: honeypot,
        }),
      });

      let payload: {success?: boolean | string; message?: string} = {};
      try {
        payload = (await response.json()) as {
          success?: boolean | string;
          message?: string;
        };
      } catch {
        payload = {};
      }

      const apiMessage = typeof payload.message === 'string' ? payload.message : '';
      const needsActivation = /activat/i.test(apiMessage);
      const isSuccess =
        response.ok && (payload.success === true || payload.success === 'true');

      if (!isSuccess && !needsActivation) {
        throw new Error(
          apiMessage || 'Unable to send your message right now. Please try email directly.'
        );
      }

      setSubmittedData({
        name: trimmedName,
        email: trimmedEmail,
        context: trimmedContext,
        topic,
        message: trimmedMessage,
        needsActivation,
      });
      setName('');
      setEmail('');
      setContext('');
      setMessage('');
    } catch (err) {
      const reason =
        err instanceof Error && err.message
          ? err.message
          : 'Network error while sending message.';
      setDeliveryFailed(true);
      setErrorMsg(
        `${reason} You can also send this note directly using your email app below.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="connect"
      className="bg-black-crimson-mix scroll-mt-20 py-14 text-[#FFFFFF] sm:py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div>
          <p className="font-['JetBrains_Mono'] text-xs font-medium tabular-nums text-[#F87171]">
            05. Make a New Connection
          </p>
          <h2 className="mt-3 max-w-2xl text-balance font-['Cormorant_Garamond'] text-3xl font-semibold tracking-tight text-[#FFFFFF] sm:text-5xl">
            Let’s meet, talk, and build together.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#EADADA]/85 sm:text-base">
            Whether you want to team up for a hackathon, brainstorm an AI product, talk about startups, markets, or music, or just say hello — my inbox and DMs are always open.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            {SOCIAL_CHANNELS.map((channel) => {
              const isCopied = copiedLabel === channel.label;
              return (
                <div
                  key={channel.label}
                  className="flex items-center justify-between gap-4 rounded-xl border border-[#991B1B]/45 bg-gradient-to-r from-[#21080B] to-[#110607] px-5 py-4 transition-colors duration-150 hover:border-[#EF4444]/65"
                >
                  <a
                    href={channel.href}
                    target={channel.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={channel.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    className="group min-w-0 flex-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
                  >
                    <p className="text-xs font-medium text-[#F87171]">{channel.label}</p>
                    <p className="mt-0.5 flex items-center gap-1.5 truncate text-sm font-semibold text-[#FFFFFF] group-hover:text-[#F87171]">
                      <span className="truncate">{channel.handle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </p>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(channel.label, channel.copyValue)}
                    aria-label={`Copy ${channel.label} contact`}
                    className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/20 bg-[#0B0506] px-3 py-1.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:border-[#F87171] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#F87171]" aria-hidden="true" />
                        <span className="text-[#F87171]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#991B1B]/45 bg-gradient-to-br from-[#21080B] to-[#110607] p-6 sm:p-8 lg:col-span-7">
            <div className="border-b border-white/15 pb-5">
              <p className="text-xs font-medium text-[#F87171]">Quick connect</p>
              <h3 className="mt-1 font-['Cormorant_Garamond'] text-3xl font-semibold text-[#FFFFFF]">
                Start a conversation
              </h3>
            </div>

            {submittedData ? (
              <div
                role="status"
                className="mt-6 rounded-xl border border-white/20 bg-[#0B0506] p-6"
              >
                <p className="text-sm font-semibold text-[#F87171]">
                  {submittedData.needsActivation
                    ? 'One-time inbox activation sent'
                    : 'Message sent to Ayan’s Gmail'}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#FFFFFF]">
                  {submittedData.needsActivation ? (
                    <>
                      Thanks, {submittedData.name}. Because this is the first test message from this site, a one-time activation email was just sent to{' '}
                      <span className="font-semibold">{RECIPIENT_EMAIL}</span>. Open that email and click{' '}
                      <span className="font-semibold">Activate Form</span> once so all future messages arrive automatically.
                    </>
                  ) : (
                    <>
                      Thanks, {submittedData.name}. Your note about{' '}
                      <span className="font-semibold">{submittedData.topic}</span> has been emailed directly to{' '}
                      <a
                        href={`mailto:${RECIPIENT_EMAIL}`}
                        className="underline decoration-[#F87171] underline-offset-4 hover:text-[#F87171]"
                      >
                        {RECIPIENT_EMAIL}
                      </a>
                      .
                    </>
                  )}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="inline-flex min-h-[40px] items-center rounded-lg bg-[#7A0B0B] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#961010]"
                  >
                    Send another note
                  </button>
                  {submittedData.needsActivation && (
                    <a
                      href={buildMailtoHref(submittedData)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/25 bg-[#110607] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:border-[#F87171]"
                    >
                      Open in email app
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#FFFFFF]"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      maxLength={100}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Verma"
                      required
                      className="mt-1.5 w-full rounded-lg border border-white/20 bg-[#0B0506] px-3.5 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/45 focus:border-[#F87171] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#FFFFFF]"
                    >
                      Your email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      maxLength={160}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="mt-1.5 w-full rounded-lg border border-white/20 bg-[#0B0506] px-3.5 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/45 focus:border-[#F87171] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-context"
                    className="block text-xs font-medium text-[#FFFFFF]"
                  >
                    Where we met / How you found me
                  </label>
                  <input
                    id="contact-context"
                    type="text"
                    maxLength={160}
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                    placeholder="GitHub, Damru Fest, LinkedIn, mutual builder..."
                    className="mt-1.5 w-full rounded-lg border border-white/20 bg-[#0B0506] px-3.5 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/45 focus:border-[#F87171] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#FFFFFF]">Topic</span>
                  <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Message topic">
                    {TOPICS.map((option) => {
                      const active = topic === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setTopic(option)}
                          className={`min-h-[38px] whitespace-nowrap rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF] ${
                            active
                              ? 'border-[#7A0B0B] bg-[#7A0B0B] text-[#FFFFFF]'
                              : 'border-white/20 bg-[#0B0506] text-[#EADADA]/80 hover:border-white/40 hover:text-[#FFFFFF]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#FFFFFF]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    maxLength={2500}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share what you're building, a hackathon idea, or say hello..."
                    required
                    className="mt-1.5 w-full rounded-lg border border-white/20 bg-[#0B0506] px-3.5 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/45 focus:border-[#F87171] focus:outline-none"
                  />
                </div>

                <div className="hidden" aria-hidden="true">
                  <label htmlFor="leave-empty">Leave this field empty</label>
                  <input
                    id="leave-empty"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {errorMsg && (
                  <div role="alert" className="space-y-2 rounded-lg border border-[#FCA5A5]/35 bg-[#0B0506] p-3">
                    <p className="text-xs font-semibold text-[#FCA5A5]">
                      {errorMsg}
                    </p>
                    {deliveryFailed && (
                      <a
                        href={buildMailtoHref({
                          name: name.trim(),
                          email: email.trim(),
                          context: context.trim(),
                          topic,
                          message: message.trim(),
                        })}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFFFFF] underline decoration-[#F87171] underline-offset-4 hover:text-[#F87171]"
                      >
                        Send directly with your email app
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#7A0B0B] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] ring-1 ring-white/20 transition-colors duration-150 hover:bg-[#961010] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                  <p className="text-xs text-[#EADADA]/80">
                    Delivers straight to {RECIPIENT_EMAIL}
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
