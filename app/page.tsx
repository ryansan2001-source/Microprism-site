import Link from "next/link";
import { LookViewer } from "@/components/LookViewer";
import { asset } from "@/lib/base";
import { APP_STORE_URL } from "@/lib/site";

function Screen({ name, alt }: { name: string; alt: string }) {
  return (
    <div className="screen">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(`/screenshots/${name}.webp`)}
        alt={alt}
        width={660}
        height={1434}
        loading="lazy"
      />
    </div>
  );
}

// Real coach tips, word for word (CoachHint.swift).
const tips = [
  "Eyes closed, wait a beat",
  "Wipe your lens",
  "Face in shadow, tap their face",
  "Blown highlights, tap the bright area",
  "Busy background, change your angle",
  "Don't crop at the joints",
];

const camera = [
  ["RAW and ProRAW", "Plain RAW by default. Apple ProRAW is one toggle away on iPhones that support it."],
  ["Manual controls", "Shutter speed and zoom, plus aperture on iPhone 18 Pro. Focus, ISO and exposure come from the Camera Control button on iPhones that have it."],
  ["Face focus", "Tap a face to lock focus and exposure on it. It follows as they move."],
  ["Live readouts", "Histogram, focus peaking and zebra stripes, only when you want them."],
  ["Long exposure", "Light trails and silky water, made by blending frames."],
  ["Video in your look", "Clips record with your look applied, just as you see it."],
  ["Creative prompts", "Two small photo challenges a day, if you want a push to go out and shoot."],
  ["Works with iOS", "Open it from Shortcuts, widgets and Control Center."],
] as const;

const plans: [string, boolean][] = [
  ["Honest RAW photos", true],
  ["The whole coach", true],
  ["Face focus", true],
  ["Lock Screen camera", true],
  ["Daylight, Silver and Portrait looks", true],
  ["Every other look", false],
  ["Your own .cube LUTs", false],
  ["Studio editing and export", false],
  ["Video", false],
  ["Long exposure", false],
];

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div className="hero-copy">
          <h1>Your photos, honest.</h1>
          <p className="lede">
            Microprism is a RAW camera for iPhone. It skips the heavy processing,
            coaches you before you press the shutter, and gives you film looks
            drawn by hand for when you want them.
          </p>
          <div className="actions">
            <a href={APP_STORE_URL} className="button">
              Get it on the App Store
            </a>
          </div>
          <p className="fine">
            Free to start, with one optional purchase and no subscription. No
            account, no tracking.
          </p>
        </div>
        <LookViewer />
      </section>

      <section id="coach" className="band">
        <div className="wrap split">
          <div>
            <h2>A coach that catches it before you shoot</h2>
            <p className="lede">
              It watches the frame and the light with you, and tells you the one
              thing worth fixing right now. When you&rsquo;ve fixed it, it says so.
            </p>
            <ul className="tips" aria-label="Examples of coach tips">
              {tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className="fine">
              The coach never edits your photo, runs entirely on your iPhone, and
              turns off with one tap.
            </p>
          </div>
          <Screen
            name="coach"
            alt="The camera pointed at a tilted sea horizon, with a coach tip to level it"
          />
        </div>
      </section>

      <section className="wrap">
        <h2>New in version 1.5</h2>
        <div className="news">
          <div>
            <h3>Shoot from the Lock Screen</h3>
            <p>
              Add the Microprism control and it opens a quick camera in your
              current look, no unlocking needed.
            </p>
            <Link href="/support/#lock-screen">How to add it</Link>
          </div>
          <div>
            <h3>48 MP photos</h3>
            <p>
              The finest detail your lens can record, on iPhones that support it.
              Turn it on in Settings.
            </p>
          </div>
          <div>
            <h3>Center Stage front camera</h3>
            <p>
              Turn the frame to landscape without turning your iPhone, or let it
              fit everyone in, on iPhones with the square front camera.
            </p>
          </div>
        </div>
      </section>

      <section id="camera" className="band">
        <div className="wrap split split-reverse">
          <Screen
            name="looks"
            alt="The camera with the look drawer open over a busy street"
          />
          <div>
            <h2>Everything you reach for, right where you need it</h2>
            <dl className="features">
              {camera.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="studio" className="wrap split split-wide">
        <div>
          <h2>Come back later and develop it again</h2>
          <p className="lede">
            Studio keeps your RAW shots so you can change the look, crop,
            straighten and fine-tune at any time. Your original is never touched.
          </p>
          <ul className="plain">
            <li>Use any built-in look, or your own .cube LUTs from Files.</li>
            <li>Turn a shot into a screen-print halftone or a two-ink riso print.</li>
            <li>Import older photos and give them a new look.</li>
            <li>Save to Photos, or export to iCloud Drive.</li>
          </ul>
        </div>
        <div className="pair">
          <Screen name="studio-grid" alt="The Studio library with six photos" />
          <Screen name="studio-print" alt="A portrait turned into a red and black riso print" />
        </div>
      </section>

      <section id="pricing" className="band">
        <div className="wrap pricing">
          <div>
            <h2>Free to start. One purchase for the rest.</h2>
            <p className="lede">
              The unlock is a single purchase you keep. There is no subscription.
            </p>
            <a href={APP_STORE_URL} className="button">
              Get it on the App Store
            </a>
          </div>
          <table>
            <thead>
              <tr>
                <th scope="col">What you get</th>
                <th scope="col">Free</th>
                <th scope="col">Unlock</th>
              </tr>
            </thead>
            <tbody>
              {plans.map(([label, free]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{free ? <Check label="Included" /> : <span className="sr-only">Not included</span>}</td>
                  <td><Check label="Included" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="wrap intro">
        <h2>Nothing leaves your iPhone unless you share it</h2>
        <p className="lede">
          No account, no sign-up, no tracking, and nothing is collected. The coach
          runs on your device too.
        </p>
        <Link href="/privacy/">Read the privacy policy</Link>
      </section>

      <section className="horizon">
        <div className="wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/app-icon.webp")} alt="" width={112} height={112} loading="lazy" />
          <h2>Shoot honest. Finish with feeling.</h2>
          <a href={APP_STORE_URL} className="button button-light">
            Get it on the App Store
          </a>
        </div>
      </section>
    </>
  );
}

function Check({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" role="img" aria-label={label}>
      <path
        d="M4 10.5 8.2 14.7 16 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
