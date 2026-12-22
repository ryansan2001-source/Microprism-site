import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Support | Microprism",
  description:
    "Get help with Microprism. Contact, frequently asked questions, and how to reach us.",
};

const faqs: { q: string; a: string; id?: string }[] = [
  {
    q: "How do I restore my purchase?",
    a: "Open Studio, tap the gear to open Settings, then tap Restore Purchase in the Purchase section. As long as you are signed in to the same Apple Account you bought with, your unlock will return at no charge.",
  },
  {
    q: "What's free, and what does the unlock include?",
    a: "Free: honest RAW capture, the Daylight, Silver and Portrait looks, the whole coach, face focus and the Lock Screen camera. The one-time unlock, never a subscription, adds the full look catalog, your own .cube LUTs, Studio editing and export, video and long exposure.",
  },
  {
    id: "lock-screen",
    q: "How do I shoot from the Lock Screen?",
    a: "First open Microprism once and allow camera and Photos access. Then touch and hold your Lock Screen, tap Customize, choose the Lock Screen, and replace one of the two bottom controls with Microprism. The control opens a quick camera in your current look, without unlocking. It takes photos only, and they save to your Photos library.",
  },
  {
    q: "How do I take 48 MP photos?",
    a: "Open Studio, tap the gear to open Settings, then turn on 48 MP Photos under Camera. The option appears only on iPhones that support it. These photos are saved as JPEGs and are not kept in Studio unless Apple ProRAW is on. Zoomed, manual exposure and burst shots use the standard size.",
  },
  {
    q: "Can I take a landscape selfie without turning my iPhone?",
    a: "Yes, on iPhones with the square Center Stage front camera. Switch to the front camera and tap the rotate button to turn the frame, or tap the people button to let it turn and zoom to fit everyone in.",
  },
  {
    q: "How do I turn the coach off?",
    a: "Tap the sparkles button at the top of the camera. Tap it again to bring the coach back.",
  },
  {
    q: "What is the difference between RAW and Apple ProRAW?",
    a: "RAW captures the sensor data with the heavy computational processing turned down, so photos look like what the lens actually saw. Apple ProRAW keeps more of Apple's tone mapping and detail work. You can switch to ProRAW in Settings on iPhones that support it.",
  },
  {
    q: "Where are my photos stored?",
    a: "On your device. Captures save to your Photos library, and the app keeps an on-device Studio library so you can re-look shots later. Nothing is uploaded, and your photos never leave your phone unless you choose to share or export them.",
  },
  {
    q: "Does the coaching feature send my photos anywhere?",
    a: "No. The optional composition and exposure guidance runs locally using Apple's on-device frameworks. No image or analysis result is ever sent to us or anyone else.",
  },
  {
    q: "How do I lock focus on a face?",
    a: "Tap the box around a face on the camera screen. Focus and exposure follow that face as it moves; tap it again to release. You can hide the face boxes in Settings, then Camera, and tapping a face still works.",
  },
  {
    q: "Why do some looks make my photos softer?",
    a: "On purpose. The retro looks recreate how early phone photos were shared, softer detail included. The cinematic looks and the honest no-look mode keep full detail. In Studio you can re-look any RAW shot in a different style at any time.",
  },
  {
    q: "How do I import my own LUTs?",
    a: "Tap the look swatch at the bottom left of the camera, scroll to the end of the list, tap Import LUT and choose one or more .cube files from Files. They appear alongside the built-in looks in the camera and in Studio. Touch and hold an imported LUT to rename or delete it. Microprism supports 3D LUTs up to 65×65×65 made for standard (Rec.709 or sRGB) footage; 1D LUTs and log-input LUTs are not supported. LUT import is part of the unlock.",
  },
  {
    q: "Why does the camera reopen with my last look?",
    a: "That's Preserve Settings: the camera remembers your look, Photo or Video mode, lens and readouts. To start fresh every time, turn it off in Settings, under Camera.",
  },
  {
    q: "How do I turn the creative prompts on or off?",
    a: "The twice-daily creative prompts are optional. You can enable or disable them, and adjust their timing, in the app's Settings.",
  },
  {
    q: "What iPhone and iOS version do I need?",
    a: "Microprism is an iPhone app and requires iOS 26 or later. Some features, such as the Camera Control button, need newer hardware. The App Store listing shows the exact requirements for your device.",
  },
  {
    q: "I found a bug or have a feature request. How do I reach you?",
    a: "Email developer.ryan.mcgee@icloud.com with as much detail as you can, including your iPhone model and iOS version. We read every message.",
  },
];

export default function Support() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-20">
      <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
        How can we help?
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-fog">
        Microprism is made by an independent developer who reads every message.
        The fastest way to get help is email, and most questions are answered
        below.
      </p>

      <div className="mt-8 rounded-[var(--radius-card)] border border-line bg-panel p-6 sm:p-8">
        <h2 className="text-[15px] font-semibold text-paper">Contact</h2>
        <p className="mt-2 text-fog">
          Email us at{" "}
          <a
            href="mailto:developer.ryan.mcgee@icloud.com"
            className="font-semibold text-ember hover:text-halation"
          >
            developer.ryan.mcgee@icloud.com
          </a>
          . We aim to reply within a couple of days. Including your iPhone model
          and iOS version helps us help you faster.
        </p>
      </div>

      <h2 className="mt-16 text-2xl font-semibold tracking-tight">
        Frequently asked questions
      </h2>
      <dl className="mt-6 divide-y divide-line/70 border-y border-line/70">
        {faqs.map((item) => (
          <div key={item.q} id={item.id} className="py-6">
            <dt className="text-[16px] font-semibold text-paper">{item.q}</dt>
            <dd className="mt-2 leading-relaxed text-fog">{item.a}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 flex flex-wrap gap-6 text-[15px]">
        <Link href="/privacy/" className="font-semibold text-ember hover:text-halation">
          Privacy Policy
        </Link>
        <Link href="/" className="font-semibold text-fog hover:text-paper">
          Back to home
        </Link>
      </div>
    </div>
  );
}
