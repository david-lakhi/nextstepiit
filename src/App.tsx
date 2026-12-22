import { useState, useEffect } from "react";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Phone,
  Search,
  Laptop,
} from "lucide-react";
import { filters, programs } from "./programs";

const campus = "SCF 573, First Floor, Sector 123, Kharar, Mohali";
const phone = "+91 84379 05128",
  email = "info.nextstepiit@gmail.com";
const call = "tel:" + phone.replace(/ /g, "");
function Brand({ subtitle = false }) {
  return (
    <a href="#" className="brand">
      <b>NS</b>
      <span>
        NEXT STEP IIT
        {subtitle && <small>Institute of Information & Technology</small>}
      </span>
    </a>
  );
}
function Photo({ mentor = false }) {
  return (
    <div
      role="img"
      aria-label={
        mentor
          ? "Instructor guiding students through a design project"
          : "Students working in the computer lab"
      }
      className={mentor ? "photo mentor" : "photo"}
    />
  );
}
function Checklist({ items }: { items: string }) {
  return (
    <ul>
      {items.split("|").map((item) => (
        <li key={item}>
          <CheckCircle2 />
          {item}
        </li>
      ))}
    </ul>
  );
}
function Landing() {
  const [filter, setFilter] = useState(0),
    [query, setQuery] = useState("");
  const results = programs.filter(
    ([group, , ...text]) =>
      (!filter || filter === group) &&
      text.join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <section className="blue">
        <div className="wrap split hero">
          <div>
            <strong className="badge">
              <GraduationCap size={16} /> Computer • Design & Development
              Training
            </strong>
            <h1>
              Building Skills.
              <br />
              Creating Futures.
            </h1>
            <p>
              Job-oriented practical training in UI/UX Design, Full Stack Web,
              Python, AI & Machine Learning, Data Analytics, Advanced Excel, and
              Digital Marketing — in small batches at Sector 123, Kharar, Mohali
              or live online.
            </p>
            <div className="actions">
              <a className="btn orange" href="#programs">
                Explore All Programs <ArrowDown />
              </a>
              <a className="btn white" href="#contact">
                Talk to a Counselor
              </a>
            </div>
          </div>
          <div className="frame">
            <Photo />
            <div className="caption">
              <MapPin />
              {campus}
              <strong>100% Practical</strong>
            </div>
          </div>
        </div>
      </section>
      <section id="programs" className="wrap">
        <div className="row heading">
          <div>
            <h2>Course Catalog & Career Tracks</h2>
            <p>
              Filter by discipline or search any tool, language, or
              certification.
            </p>
          </div>
          <label className="search">
            <Search />
            <input
              type="search"
              aria-label="Search programs"
              placeholder="Search Figma, MERN, Python, Tally..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>
        <div className="filters">
          {filters.map((label, i) => (
            <button
              key={label}
              aria-pressed={i === filter}
              onClick={() => setFilter(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="cards">
          {results.map(([, Icon, tag, name, time, items]) => (
            <article key={name}>
              <div className="row">
                <span
                  className={
                    tag === "GenAI & ML" || tag === "Placement Focused"
                      ? "peach"
                      : ""
                  }
                >
                  {tag}
                </span>
                <Icon />
              </div>
              <h3>{name}</h3>
              <Checklist items={items} />
              <div className="row bottom">
                <small>{time}</small>
                <a
                  href={"#contact/" + programs.findIndex((p) => p[3] === name)}
                  aria-label={"Inquire about " + name}
                >
                  Inquire
                </a>
              </div>
            </article>
          ))}
        </div>
        {!results.length && (
          <p role="status">
            No matching programs.{" "}
            <button
              onClick={() => {
                setFilter(0);
                setQuery("");
              }}
            >
              Reset search and filters
            </button>
          </p>
        )}
      </section>
      <section id="why">
        <div className="wrap split reverse">
          <Photo mentor />
          <div>
            <h2>Why Choose Next Step IIT?</h2>
            <p>
              Every batch is structured around real tools, mentored practice,
              and portfolio outcomes rather than passive slides.
            </p>
            <Checklist items="100% Practical Training|Expert Trainers|Live Projects|Portfolio Building|Small Batches|Online Classes Available" />
          </div>
        </div>
      </section>
    </>
  );
}
function Choices({
  title,
  options,
  mode = false,
}: {
  title: string;
  options: string[];
  mode?: boolean;
}) {
  return (
    <fieldset>
      <legend>{title}</legend>
      <div className="options">
        {options.map((value, i) => (
          <label key={value}>
            <input
              type="radio"
              name={title}
              value={value}
              defaultChecked={!i}
            />
            {mode && (i ? <Laptop /> : <MapPin />)}
            {value}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
function Contact({ index }: { index: number }) {
  const [status, setStatus] = useState<"ready" | "sending" | "saved" | "error">(
    "ready",
  );

  return (
    <>
      <section className="blue">
        <div className="wrap intro">
          <strong className="badge">Admissions & Career Counseling</strong>
          <h2>Book a Free Demo Class or Request Syllabus</h2>
          <p>
            Visit our Sector 123, Kharar, Mohali training lab or join a live
            online counseling session to choose the right batch and career
            track.
          </p>
        </div>
      </section>
      <div className="wrap split contact">
        {status === "saved" ? (
          <section className="frame" role="status" style={{ padding: 32 }}>
            <h4>Thank you!</h4>
            <p>
              Your demo request has been received. Our counselor will contact
              you shortly.
            </p>
            <a className="btn" href="#programs">
              Browse programs
            </a>
          </section>
        ) : (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (status === "sending") return;
              const data = Object.fromEntries(new FormData(e.currentTarget));
              setStatus("sending");
              try {
                const response = await fetch("/api/inquiry", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(data),
                  signal: AbortSignal.timeout(25000),
                });
                if (!response.ok || (await response.json()).saved !== true)
                  throw Error();
                setStatus("saved");
              } catch {
                setStatus("error");
              }
            }}
          >
            <input hidden name="website" tabIndex={-1} autoComplete="off" />
            <div>
              <h4>Student Inquiry Form</h4>
              <p>
                Share your details and preferred program. Our trainer team
                responds within a few hours.
              </p>
            </div>
            <div className="pair">
              <label>
                Full name
                <input
                  required
                  name="Name"
                  autoComplete="name"
                  placeholder="e.g. Simranjeet Kaur"
                  pattern=".*\S.*"
                />
              </label>
              <label>
                Phone / WhatsApp number
                <input
                  type="tel"
                  required
                  name="Phone"
                  autoComplete="tel"
                  pattern="[+]?[0-9]([ ]?[0-9]){9,11}"
                  placeholder="+91 98765 43210"
                />
              </label>
            </div>
            <label>
              Email address
              <input
                type="email"
                required
                name="Email"
                autoComplete="email"
                placeholder="you@example.com"
              />
            </label>
            <label>
              Program of interest
              <select name="Program" defaultValue={programs[index]?.[3]}>
                {programs.map(([, , , name, time]) => (
                  <option key={name} value={name}>
                    {name} — {time}
                  </option>
                ))}
              </select>
            </label>
            <Choices
              title="Preferred learning mode"
              mode
              options={["Kharar, Mohali Classroom", "Online Live Classes"]}
            />
            <Choices
              title="Preferred batch timing"
              options={[
                "Morning (9 AM – 12 PM)",
                "Afternoon (12 PM – 4 PM)",
                "Evening (4 PM – 7 PM)",
                "Weekend Batch",
              ]}
            />
            <div className="row submit">
              {status === "error" ? (
                <p role="alert">
                  We couldn’t confirm your request. Please retry,{" "}
                  <a href={call}>
                    <u>call {phone}</u>
                  </a>{" "}
                  or{" "}
                  <a href={"mailto:" + email}>
                    <u>email admissions</u>
                  </a>
                  .
                </p>
              ) : (
                <p>Small batches • Free demo session included</p>
              )}
              <button className="btn" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Request Callback & Demo"}{" "}
                <ArrowRight />
              </button>
            </div>
          </form>
        )}
        <aside>
          <section className="orange">
            <h4>
              <Phone />
              Direct Admissions Desk
            </h4>
            <p>
              Call or WhatsApp directly to check upcoming batch dates and fee
              structures.
            </p>
            <div>
              <h3>
                <a href={call}>{phone}</a>
              </h3>
              <a href={"https://wa.me/" + phone.replace(/\D/g, "")}>
                WhatsApp admissions
              </a>
              <hr />
              <a href={"mailto:" + email}>{email}</a>
              <br />
              <a href="https://www.nextstepiit.com">www.nextstepiit.com</a>
            </div>
          </section>
          <section>
            <Photo />
            <small>Visit Our Training Lab</small>
            <h3>{campus}</h3>
            <p>Punjab, India • Open Monday to Saturday</p>
            <hr />
            <Checklist items="1-on-1 curriculum counseling with trainers|Review live student projects & portfolios|Attend a free practical demo session" />
          </section>
        </aside>
      </div>
    </>
  );
}
export default function App() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const change = () => setHash(location.hash);
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    if (hash === "#why" || hash === "#programs")
      document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash]);
  const contact = hash.startsWith("#contact");
  return (
    <>
      <header>
        <div className="wrap row">
          <Brand subtitle />
          <nav>
            {[
              ["#programs", "Programs"],
              ["#why", "Why Next Step IIT"],
              ["#contact", "Admissions & Contact"],
            ].map(([url, label]) => (
              <a
                key={url}
                aria-current={
                  (contact ? "#contact" : hash || "#programs") === url
                    ? "page"
                    : undefined
                }
                href={url}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="row">
            <a className="tel" href={call}>
              <Phone />
              {phone}
            </a>
            <a className="btn" href="#contact">
              Book a Free Demo
            </a>
          </div>
        </div>
      </header>
      <main>
        {contact ? (
          <Contact key={hash} index={Number(hash.split("/")[1] || 0)} />
        ) : (
          <Landing />
        )}
      </main>
      <footer className="blue">
        <div className="wrap">
          <div>
            <Brand />
            Building Skills. Creating Futures. Institute of Information &
            Technology — Computer • Design & Development Training in Mohali and
            Online.
          </div>
          <div>
            <b>Kharar, Mohali Campus</b>
            {campus}, 140301
            <br />
            <a href={call}>{phone}</a>
          </div>
          <div>
            <b>Connect</b>
            <a href={"mailto:" + email}>{email}</a>
            <br />
            <a href="https://www.nextstepiit.com">www.nextstepiit.com</a>
          </div>
        </div>
        <div className="orange">
          <div className="wrap row">
            New batches starting soon — Sector 123, Kharar, Mohali & Live Online
            <a href={contact ? "#programs" : "#contact"}>
              {contact
                ? "Browse All 12 Programs"
                : "Reserve Your Free Demo Class"}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
