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
                  aria-label={"Enquire about " + name}
                >
                  Enquire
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
        {[...options, ""].map((value, i) => (
          <label key={value}>
            <input
              type="radio"
              name={title}
              value={value}
              defaultChecked={!value}
            />
            {mode && value && (i ? <Laptop /> : <MapPin />)}
            {value || "No preference"}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
function Contact({ index }: { index: number }) {
  const [program, setProgram] = useState<string>(programs[index]?.[3] ?? "");
  const greeting = `Hello Next Step IIT! I'd like to enquire about ${program || "your courses"}. Could you share the fees, upcoming batches and free demo class details?`;
  const whatsapp = (message: string) =>
    `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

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
        <form
          id="enquiry"
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            if (form.get("website")) return;
            const details = Array.from(form, ([key, value]) => {
              const text = value.toString().trim();
              return text && key !== "Program" ? key + ": " + text : "";
            }).filter(Boolean);
            window.open(
              whatsapp([greeting, "", ...details].join("\n")),
              "_blank",
              "noopener,noreferrer",
            );
            void fetch("/api/inquiry", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(Object.fromEntries(form)),
              keepalive: true,
            }).catch(() => console.warn("Could not record enquiry"));
          }}
        >
          <input hidden name="website" tabIndex={-1} autoComplete="off" />
          <div>
            <h4>Student Enquiry Form</h4>
            <p>
              Only full name and mobile number are required. All other details are optional.
            </p>
          </div>
          <div className="pair">
            <label>
              Full name *
              <input
                required
                name="Name"
                autoComplete="name"
                placeholder="e.g. Simranjeet Kaur"
                pattern=".*\S.*"
              />
            </label>
            <label>
              Mobile number *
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
              name="Email"
              autoComplete="email"
              placeholder="you@example.com"
            />
          </label>
          <label>
            Program of interest
            <select
              name="Program"
              value={program}
              onChange={(event) => setProgram(event.target.value)}
            >
              <option value="">Select a program</option>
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
            <p>We’ll record your enquiry and open WhatsApp. Tap Send there to message us.</p>
            <button className="btn" type="submit">
              Enquire on WhatsApp <ArrowRight />
            </button>
          </div>
        </form>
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
              <a href={whatsapp(greeting)} target="_blank" rel="noopener noreferrer">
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
    if (hash.startsWith("#contact/"))
      document.getElementById("enquiry")?.scrollIntoView();
    else if (hash === "#why" || hash === "#programs")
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
          <Contact key={hash} index={Number(hash.split("/")[1] ?? -1)} />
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
