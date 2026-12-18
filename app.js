(function () {
  var h = React.createElement, useState = React.useState, useEffect = React.useEffect, useRef = React.useRef;
  var LINKEDIN = "https://www.linkedin.com/in/om-mishra-56849628a/";
  var GITHUB = "https://github.com/ommishra31";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var nav = [["about", "About"], ["projects", "Projects"], ["stack", "Stack"], ["certificates", "Certificates"], ["journey", "Journey"], ["contact", "Contact"]];

  var stats = [[2, "Projects built"], [1, "Research paper"], [5, "Certificates"], [2, "Internships"]];

  var focus = [
    ["LLM apps and RAG", "Chatbots that answer from a knowledge base using LangChain"],
    ["AI agents and workflows", "Certified through OpenAI Academy"],
    ["Backend and APIs", "Python, Flask and REST APIs, with MongoDB, MySQL and SQL"],
    ["Cloud deployment", "Deploying AI apps on AWS"]
  ];

  var certs = [
    { name: "AI Foundations", by: "OpenAI Academy", date: "15 Dec 2026", url: "https://oaiacademy.credential.net/c786490e-d98c-49db-aaa4-6426c50a4927" },
    { name: "Applied AI Foundations", by: "OpenAI Academy", date: "15 Dec 2026", url: "https://oaiacademy.credential.net/c786490e-d98c-49db-aaa4-6426c50a4927" },
    { name: "Agents and Workflows", by: "OpenAI Academy", date: "15 Dec 2026", url: "https://oaiacademy.credential.net/c786490e-d98c-49db-aaa4-6426c50a4927" },
    { name: "CCNA: Introduction to Networks", by: "Cisco Networking Academy via Galgotias University", date: "Apr 2025" },
    { name: "Database Programming with SQL", by: "Oracle Academy", date: "Dec 2024" }
  ];

  var projects = [
    { name: "Medical AI Chatbot", kind: "AI / LLM · RAG",
      text: "A medical chatbot that answers health questions with retrieval-augmented generation (RAG). It finds relevant information in a knowledge base and gives it to a large language model, so answers are grounded in that source instead of guessed.",
      points: ["Built the RAG pipeline with LangChain and Python.", "Deployed on AWS so it can be used from anywhere."],
      tags: ["Python", "LangChain", "RAG", "LLM", "AWS"], url: GITHUB + "/Meddical-ChatBot" },
    { name: "Travel Pal", kind: "Web platform · Ride pooling",
      text: "A ride-pooling platform that helps people share rides and travel together, saving cost and making city travel easier.",
      points: ["Lets riders find and join shared trips.", "Connects to my research on trust in urban mobility."],
      tags: ["Ride pooling", "Web app", "Backend", "Database"], url: GITHUB + "/TravelPal" },
    { name: "Trust-aware urban mobility", kind: "Research · Springer Nature, 2026",
      text: "Published a paper on trust-aware urban mobility modeling for women in a Springer Nature journal.",
      tags: ["Research", "Modeling", "Springer Nature"] }
  ];

  var stack = [
    ["AI and LLMs", ["LangChain", "RAG", "LLMs", "Pinecone", "Hugging Face", "AI agents", "AI coding assistants"]],
    ["Languages", ["Python", "Java", "JavaScript", "SQL", "HTML", "CSS"]],
    ["Frameworks and web", ["Flask", "React", "Laravel", "ASP.NET MVC", "jQuery", "REST APIs"]],
    ["Databases", ["MongoDB", "MySQL", "SQL", "Pinecone (vector)"]],
    ["Cloud and tools", ["AWS", "Git", "GitHub"]],
    ["Networking", ["CCNA fundamentals"]]
  ];

  var journey = [
    { when: "Oct 2026 – Present", title: "AI Intern", where: "Posistrength Software Solution Pvt. Ltd. · New Delhi",
      points: ["Work on AI-based solutions and AI-powered features.", "Test websites and debug front-end and back-end issues with PHP, Laravel, JavaScript and jQuery."] },
    { when: "2026", title: "Published a research paper", where: "Springer Nature journal",
      points: ["Trust-aware urban mobility modeling for women."] },
    { when: "5 Jul – 5 Aug 2025", title: "Web Development Intern", where: "Unified Mentor",
      points: ["Built responsive pages with HTML, CSS and JavaScript and debugged UI issues.", "Built a personal portfolio website as the internship project."] },
    { when: "Aug 2023 – Jul 2026", title: "B.Tech, Computer Science (Artificial Intelligence)", where: "Galgotias College of Engineering and Technology, Greater Noida" },
    { when: "2020 – 2023", title: "Diploma, Computer Science and Engineering", where: "Government Polytechnic Prem Dhar Patti" }
  ];

  function useReveal() {
    var ref = useRef(null), s = useState(false), seen = s[0], setSeen = s[1];
    useEffect(function () {
      if (reduce || !("IntersectionObserver" in window)) { setSeen(true); return; }
      var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.12 });
      io.observe(ref.current);
      return function () { io.disconnect(); };
    }, []);
    return [ref, seen];
  }

  function Reveal(p) {
    var r = useReveal();
    return h(p.tag || "div", { ref: r[0], className: (p.className || "") + " rv" + (r[1] ? " in" : "") }, p.children);
  }

  function Count(p) {
    var r = useReveal(), s = useState(0), n = s[0], setN = s[1];
    useEffect(function () {
      if (!r[1]) return;
      if (reduce) { setN(p.to); return; }
      var t0 = null, raf;
      function step(t) { if (!t0) t0 = t; var k = Math.min((t - t0) / 900, 1); setN(Math.round(p.to * k)); if (k < 1) raf = requestAnimationFrame(step); }
      raf = requestAnimationFrame(step);
      return function () { cancelAnimationFrame(raf); };
    }, [r[1]]);
    return h("div", { ref: r[0], className: "stat" }, h("b", null, n), h("span", null, p.label));
  }

  function Nav() {
    var s = useState("about"), on = s[0], setOn = s[1];
    useEffect(function () {
      if (!("IntersectionObserver" in window)) return;
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) setOn(e.target.id); }); }, { rootMargin: "-40% 0px -55% 0px" });
      nav.forEach(function (x) { var el = document.getElementById(x[0]); if (el) io.observe(el); });
      return function () { io.disconnect(); };
    }, []);
    return h("header", { className: "nav" }, h("div", { className: "wrap" },
      h("a", { className: "logo", href: "#top" }, "om", h("b", null, ".dev")),
      h("nav", { "aria-label": "Sections" }, h("ul", null, nav.map(function (x) {
        return h("li", { key: x[0] }, h("a", { className: "l" + (on === x[0] ? " on" : ""), href: "#" + x[0] }, x[1]));
      })))));
  }

  function Hero() {
    return h("div", { className: "wrap hero", id: "top" },
      h("span", { className: "badge" }, h("i"), "OPEN TO WORK · AI ENGINEER"),
      h("p", { className: "hello mono" }, "// hello, world"),
      h("h1", null, "I’m ", h("em", null, "Om Mishra")),
      h("p", { className: "lead" }, "B.Tech Computer Science (AI) graduate and AI intern in Delhi, looking for an AI Engineer role. I build LLM apps with LangChain and RAG, deploy them on AWS, and publish research."),
      h("div", { className: "row" },
        h("a", { className: "btn main", href: "#projects" }, "View projects"),
        h("a", { className: "btn", href: LINKEDIN, target: "_blank", rel: "noopener" }, "LinkedIn"),
        h("a", { className: "btn", href: GITHUB, target: "_blank", rel: "noopener" }, "GitHub"),
        h("a", { className: "btn", href: "#contact" }, "Get in touch")),
      h("div", { className: "stats" }, stats.map(function (x) { return h(Count, { key: x[1], to: x[0], label: x[1] }); })));
  }

  function About() {
    return h("section", { className: "wrap s", id: "about" },
      h("span", { className: "tag mono" }, "01 / ABOUT"),
      h("h2", null, "Building AI systems that actually ship."),
      h(Reveal, { className: "about" },
        h("div", null,
          h("p", null, "I finished my ", h("strong", null, "B.Tech in Computer Science (Artificial Intelligence)"), " at Galgotias College of Engineering and Technology, Greater Noida (2023–2026), after a Diploma in Computer Science and Engineering."),
          h("p", null, "I work mainly in ", h("strong", null, "Python and Java"), ", build LLM apps with ", h("strong", null, "LangChain, RAG and Pinecone"), ", and make web products with Flask, Laravel and JavaScript."),
          h("p", null, "Right now I’m an ", h("strong", null, "AI intern"), " at Posistrength in New Delhi, working on AI features and fixing bugs across the front end and back end. I’m looking for an ", h("strong", null, "AI Engineer"), " role.")),
        h("div", { className: "panel" }, h("h3", null, "FOCUS AREAS"),
          h("ul", null, focus.map(function (c) {
            return h("li", { key: c[0] }, c[0], h("small", null, c[1]));
          })))));
  }

  function Projects() {
    return h("section", { className: "wrap s", id: "projects" },
      h("span", { className: "tag mono" }, "02 / PROJECTS"),
      h("h2", null, "Selected work"),
      h("div", { className: "grid" }, projects.map(function (x) {
        return h(Reveal, { key: x.name, tag: "article", className: "proj" },
          h("span", { className: "tag mono" }, x.kind), h("h3", null, x.name), h("p", null, x.text),
          x.points && h("ul", null, x.points.map(function (t, i) { return h("li", { key: i }, t); })),
          h("div", { className: "chips" }, x.tags.map(function (t) { return h("span", { key: t }, t); })),
          x.url && h("a", { className: "go", href: x.url, target: "_blank", rel: "noopener" }, "View on GitHub →"));
      })));
  }

  function Stack() {
    return h("section", { className: "wrap s", id: "stack" },
      h("span", { className: "tag mono" }, "03 / STACK"),
      h("h2", null, "Tools I work with"),
      h("div", { className: "stack" }, stack.map(function (g) {
        return h(Reveal, { key: g[0], className: "panel" }, h("h3", null, g[0].toUpperCase()),
          h("div", { className: "chips" }, g[1].map(function (t) { return h("span", { key: t }, t); })));
      })));
  }

  function Certificates() {
    return h("section", { className: "wrap s", id: "certificates" },
      h("span", { className: "tag mono" }, "04 / CERTIFICATES"),
      h("h2", null, "Learning, verified"),
      h("div", { className: "grid" }, certs.map(function (c) {
        return h(Reveal, { key: c.name, tag: "article", className: "proj" },
          h("span", { className: "tag mono" }, c.date), h("h3", null, c.name), h("p", null, c.by),
          c.url && h("a", { className: "go", href: c.url, target: "_blank", rel: "noopener" }, "Verify credential →"));
      })));
  }

  function Journey() {
    return h("section", { className: "wrap s", id: "journey" },
      h("span", { className: "tag mono" }, "05 / JOURNEY"),
      h("h2", null, "Experience & education"),
      h("div", { className: "tl" }, journey.map(function (e) {
        return h(Reveal, { key: e.title, className: "ev" },
          h("div", { className: "when mono" }, e.when), h("h3", null, e.title), h("div", { className: "where" }, e.where),
          e.points && h("ul", null, e.points.map(function (t, i) { return h("li", { key: i }, t); })));
      })));
  }

  function Contact() {
    return h("section", { className: "wrap s contact", id: "contact" },
      h("span", { className: "tag mono" }, "06 / CONTACT"),
      h("h2", null, "Let’s build something."),
      h("p", null, "I’m looking for an AI Engineer role. The best way to reach me is on LinkedIn or GitHub."),
      h("div", { className: "row" },
        h("a", { className: "btn main", href: LINKEDIN, target: "_blank", rel: "noopener" }, "Message on LinkedIn →"),
        h("a", { className: "btn", href: GITHUB, target: "_blank", rel: "noopener" }, "GitHub")));
  }

  function App() {
    return h(React.Fragment, null, h(Nav), h("main", null, h(Hero), h(About), h(Projects), h(Stack), h(Certificates), h(Journey), h(Contact)),
      h("div", { className: "wrap" }, h("footer", null, h("span", null, "© 2026 Om Mishra · Delhi, India"), h("span", { className: "mono" }, "built with React"))));
  }

  ReactDOM.createRoot(document.getElementById("root")).render(h(App));
})();
