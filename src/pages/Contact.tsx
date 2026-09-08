import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import emailjs from "@emailjs/browser";
import { toast } from "@/hooks/use-toast";
import { SEOBreadcrumb } from "@/components/SEOBreadcrumb";
import { SEOHead } from "@/components/SEOHead";
import { HackerToast } from "@/components/HackerToast";
import { Stamp } from "@/components/dossier";
import { cn } from "@/lib/utils";

/**
 * FORM INT-24 — the /contact page is ONE object: a pre-printed field
 * incident intake slip. Numbered field rails, bare ruled blanks that read
 * dotted when empty, an "office use only" desk block with a live NPT clock,
 * and the site's only perforation: the tear line over the visitor's cc copy.
 * On success a RECEIVED stamp slams onto the slip and the cc-strip fills in.
 */

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address")
    .max(255, "Email must be less than 255 characters")
    .refine(
      (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        return emailRegex.test(email);
      },
      { message: "Please enter a valid email with a real domain" }
    ),
  subject: z.string().trim().max(150, "Subject must be less than 150 characters").optional(),
  message: z.string().trim().min(1, "Message is required").max(1000, "Message must be less than 1000 characters"),
  honeypot: z.string().max(0, "Invalid submission"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const RATE_LIMIT_KEY = "contact_form_last_submission";
const RATE_LIMIT_DURATION = 60000;
const MIN_TIME_ON_PAGE = 3000;

const EMAIL = "lamichhanesujal18@gmail.com";

const nptFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kathmandu",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});
const nptDate = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kathmandu",
  day: "2-digit",
  month: "short",
  year: "numeric",
});

// Own component so the 1s tick never re-renders the form.
function WatchClock({ reduce }: { reduce: boolean }) {
  const [now, setNow] = useState(() => nptFmt.format(new Date()));
  useEffect(() => {
    const i = setInterval(() => setNow(nptFmt.format(new Date())), reduce ? 30000 : 1000);
    return () => clearInterval(i);
  }, [reduce]);
  return <span className="watch-clock">{reduce ? now.slice(0, 5) : now}</span>;
}

const fields = [
  { n: "01", id: "name", label: "Reporting party — block capitals" },
  { n: "02", id: "email", label: "Return address" },
  { n: "03", id: "subject", label: "Subject / classification — opt · 150 max" },
  { n: "04", id: "message", label: "Narrative" },
] as const;

const acLinks = [
  { platform: "Instagram", handle: "@sujallamichhane_", url: "https://www.instagram.com/sujallamichhane_" },
  { platform: "Facebook", handle: "Sujal Lamichhane", url: "https://www.facebook.com/share/191jnCtAt5/" },
  { platform: "X", handle: "@sujalsixnine", url: "https://x.com/sujalsixnine" },
  { platform: "LinkedIn", handle: "in/sujal-lamichhane", url: "https://www.linkedin.com/in/sujal-lamichhane/" },
];

const Contact = () => {
  const navigate = useNavigate();
  const reduce = !!useReducedMotion();
  const [isSending, setIsSending] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showHackerToast, setShowHackerToast] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | undefined>(undefined);
  const pageLoadTime = useRef(Date.now());

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { honeypot: "" }
  });

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Sujal Lamichhane",
    "description": "Get in touch with Sujal Lamichhane for cybersecurity consultations, collaborations, or inquiries.",
    "mainEntity": {
      "@type": "Person",
      "@id": "https://sujalamichhane.com.np/#person",
      "name": "Sujal Lamichhane",
      "email": EMAIL,
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "Professional Inquiry",
        "availableLanguage": ["English", "Nepali"]
      }
    }
  };

  const onSubmit = async (data: ContactFormData) => {
    const lastSubmission = localStorage.getItem(RATE_LIMIT_KEY);
    if (lastSubmission) {
      const timeSinceLastSubmission = Date.now() - parseInt(lastSubmission);
      if (timeSinceLastSubmission < RATE_LIMIT_DURATION) {
        const remainingTime = Math.ceil((RATE_LIMIT_DURATION - timeSinceLastSubmission) / 1000);
        toast({ title: "Please wait", description: `You can send another message in ${remainingTime} seconds.`, variant: "destructive" });
        return;
      }
    }

    const timeOnPage = Date.now() - pageLoadTime.current;
    if (timeOnPage < MIN_TIME_ON_PAGE) {
      toast({ title: "Submission too fast", description: "Please take a moment to fill out the form properly.", variant: "destructive" });
      return;
    }

    if (data.honeypot) return;

    setIsSending(true);

    try {
      const templateParams = {
        from_name: data.name,
        from_email: data.email,
        subject: data.subject || "No subject",
        message: data.message,
        to_email: EMAIL,
      };

      await emailjs.send("service_dz53e8r", "template_ofdxohk", templateParams, "_EzakFCpZXcRHce0W");

      localStorage.setItem(RATE_LIMIT_KEY, Date.now().toString());
      setShowSuccess(true);
      setShowHackerToast(true);
      reset();
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    } catch (error) {
      console.error("Failed to send email:", error);
      toast({ title: "Failed to send message", description: "Please try again or contact me directly via email.", variant: "destructive" });
    } finally {
      setIsSending(false);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1500);
    }).catch(() => {});
  };

  const slip = (
    <section className="intake-slip">
      <div className="slip-head" aria-hidden="true">
        <span>Form INT-24 · Inbound Request</span>
        <span>SLIP NO. ____-SLL-06</span>
      </div>

      <div className="office-box">
        <p className="office-head" aria-hidden="true">Office use only</p>
        <dl>
          <div><dt>Desk officer</dt><dd>Sujal Lamichhane · CEH v13</dd></div>
          <div>
            <dt>Inquiries</dt>
            <dd>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <button type="button" className="btn-copy" onClick={copyEmail} aria-label="Copy email address">
                {copied ? "Copied" : "Copy"}
              </button>
            </dd>
          </div>
          <div><dt>Desk clock</dt><dd><WatchClock reduce={reduce} /> NPT</dd></div>
          <div><dt>Response</dt><dd>Within 24 hours</dd></div>
          <div><dt>Status</dt><dd>Open · Chitwan / Kathmandu, NP</dd></div>
        </dl>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="slip-form">
        <div className="field-row">
          <span className="field-num" aria-hidden="true">{fields[0].n}</span>
          <div className="min-w-0">
            <Label htmlFor="name" className="slip-label">{fields[0].label}</Label>
            <Input id="name" {...register("name")} placeholder="Your name" className="slip-input--block" />
            {errors.name && <p className="slip-error">✗ RE:01 · {errors.name.message}</p>}
          </div>
        </div>

        <div className="field-row">
          <span className="field-num" aria-hidden="true">{fields[1].n}</span>
          <div className="min-w-0">
            <Label htmlFor="email" className="slip-label">{fields[1].label}</Label>
            <Input id="email" type="email" {...register("email")} placeholder="your@email.com" />
            {errors.email && <p className="slip-error">✗ RE:02 · {errors.email.message}</p>}
          </div>
        </div>

        <div className="field-row">
          <span className="field-num" aria-hidden="true">{fields[2].n}</span>
          <div className="min-w-0">
            <Label htmlFor="subject" className="slip-label">{fields[2].label}</Label>
            <Input id="subject" {...register("subject")} placeholder="What's this about?" />
            {errors.subject && <p className="slip-error">✗ RE:03 · {errors.subject.message}</p>}
          </div>
        </div>

        <div className="field-row">
          <span className="field-num" aria-hidden="true">{fields[3].n}</span>
          <div className="min-w-0">
            <p className="do-not-write" aria-hidden="true">Do not write above this line — field 04 begins below</p>
            <Label htmlFor="message" className="slip-label">{fields[3].label}</Label>
            <Textarea
              id="message"
              {...register("message")}
              placeholder="Your message here..."
              rows={6}
              className="slip-input--ruled"
            />
            {errors.message && <p className="slip-error">✗ RE:04 · {errors.message.message}</p>}
          </div>
        </div>

        <div className="hidden" aria-hidden="true">
          <Input {...register("honeypot")} tabIndex={-1} autoComplete="off" />
        </div>

        <div className="field-row field-row--action">
          <p className="clerk-legend">sign at desk · one slip per 60 s · 3 s filing minimum</p>
          <button type="submit" disabled={isSending || showSuccess} className="btn-stamp disabled:pointer-events-none disabled:opacity-50">
            <AnimatePresence mode="wait">
              {showSuccess ? (
                <motion.span key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center justify-center">
                  Dispatched
                </motion.span>
              ) : isSending ? (
                <motion.span key="sending" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center justify-center">
                  Sealing —{reduce ? " …" : <span className="ob-caret" aria-hidden="true" />}
                </motion.span>
              ) : (
                <motion.span key="default" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center justify-center">
                  Seal &amp; Dispatch
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </form>

      <div className="perf-tear" aria-hidden="true">Tear here</div>

      <div className={cn("cc-strip", showSuccess && "cc-strip--filed")} role="status" aria-live="polite">
        {showSuccess ? (
          <>
            <span className="sr-only">Report received and filed.</span>
            Your copy — keep this slip · No. INT-{String(Date.now()).slice(-6)} · REC&apos;D {nptFmt.format(new Date())} NPT (your clock) ·
            Disposition: pending review · RESP &lt; 24 H
          </>
        ) : (
          <>Your copy — keep this slip · No. ____ · REC&apos;D ______ · Disposition ________</>
        )}
      </div>

      <AnimatePresence>
        {showSuccess &&
          (reduce ? (
            <div className="stamp-land" aria-hidden="true">
              <Stamp tone="accent" tilt={-2.5}><span className="stamp-received">Received</span></Stamp>
              <span className="stamp stamp--sm text-accent">Duty desk · {nptDate.format(new Date())}</span>
            </div>
          ) : (
            <motion.div
              className="stamp-land"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 1.4, rotate: -6, filter: "blur(3px)" }}
              animate={{ opacity: 1, scale: 1, rotate: -2.5, filter: "blur(0px)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.2, 0.9, 0.3, 1.1] }}
            >
              <Stamp tone="accent" tilt={0}><span className="stamp-received">Received</span></Stamp>
              <span className="stamp stamp--sm text-accent">Duty desk · {nptDate.format(new Date())}</span>
            </motion.div>
          ))}
      </AnimatePresence>
    </section>
  );

  return (
    <>
      <HackerToast
        show={showHackerToast}
        onClose={() => setShowHackerToast(false)}
        title="Message sent successfully!"
        description="I'll get back to you within 24 hours."
      />
      <div className="min-h-screen case-ground relative overflow-hidden">
        <SEOHead
          title="Contact | Sujal Lamichhane (CEH) - Get in Touch"
          description="Contact Sujal Lamichhane for cybersecurity consultations, penetration testing services, or professional collaborations. Response within 24 hours."
          canonicalPath="/contact"
          jsonLd={contactJsonLd}
        />

        <Navigation />

        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-10 pt-24 sm:pt-32 pb-16 relative z-10">
          <div className="mb-8">
            <SEOBreadcrumb />
            <Button variant="ghost" className="text-muted-foreground hover:text-accent px-0" onClick={() => navigate(-1)}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
          </div>

          {/* Header */}
          <div className="file-rule-double mb-4" aria-hidden="true" />
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="pb-8 mb-10">
            <div className="exhibit-tab px-4 py-1.5 text-[0.68rem] mb-4" aria-hidden="true">
              Exhibit &mdash; open channel
            </div>
            <h1 className="font-display font-semibold lowercase tracking-[-0.035em] text-5xl sm:text-6xl md:text-7xl text-foreground mb-5">
              let's talk<span className="text-accent">.</span>
            </h1>
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
              inbound channel open · desk clock <WatchClock reduce={reduce} /> npt · avg disposition &lt; 24 h
            </p>
            <div className="evidence-id mt-4">EX-06-CHANNEL</div>
          </motion.div>

          {/* The slip */}
          {reduce ? (
            slip
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={showSuccess ? { opacity: 1, y: [0, 1, 0] } : { opacity: 1, y: 0 }}
              transition={{ duration: showSuccess ? 0.12 : 0.5 }}
            >
              {slip}
            </motion.div>
          )}

          {/* A/C c — addresses of record */}
          <section className="ac-band" aria-label="Other channels of record">
            <p className="ac-head">A/C C — Addresses of record · also filed:</p>
            <div className="ac-grid">
              {acLinks.map((l) => (
                <a
                  key={l.platform}
                  className="ac-cell"
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${l.platform} — ${l.handle}`}
                >
                  <span className="ac-platform">{l.platform}</span>
                  <span className="ac-handle">{l.handle}</span>
                </a>
              ))}
            </div>
          </section>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default Contact;
