// Sample data only. All contact details are made up for the demo.
const resources = {
  southwark: {
    type: "Help paying rent", borough: "Southwark",
    title: "Southwark rent support",
    desc: "Explore possible help with rent arrears or a short-term gap in payments.",
    who: "Southwark tenants behind on rent or worried about their next payment.",
    access: "Online and by phone",
    phone: "020 7946 0101", email: "rentsupport@example.org",
    site: "https://www.example.org/southwark-rent-support", hours: "Mon–Fri, 9am–5pm",
    steps: [
      "Gather your tenancy agreement, recent rent statements and proof of income.",
      "Contact the service and explain how much rent you owe and since when.",
      "Ask whether you can apply for help with arrears or a short-term payment.",
      "Ask what happens next and how long a decision usually takes."
    ],
    source: "Example council hardship page (sample)", reviewed: "12 November 2026"
  },
  camden: {
    type: "Tenant rights", borough: "Camden",
    title: "Tenant advice & legal support",
    desc: "Understand your rights if you’re behind on rent or facing eviction.",
    who: "Camden tenants with rent problems, an eviction notice or questions about their rights.",
    access: "Online and in person",
    phone: "020 7946 0202", email: "advice@example.org",
    site: "https://www.example.org/camden-tenant-advice", hours: "Mon–Thu, 10am–4pm",
    steps: [
      "Keep any letters or notices you have received, including dates.",
      "Contact the service and say whether you have an eviction notice.",
      "Ask what your rights are and what deadlines apply to you.",
      "Ask if they can book an appointment, online or in person."
    ],
    source: "Example tenant advice charity website (sample)", reviewed: "5 November 2026"
  },
  lambeth: {
    type: "Housing advice", borough: "Lambeth",
    title: "Housing support & guidance",
    desc: "Talk through your housing situation and explore your next steps.",
    who: "Lambeth residents unsure how to stay in their home or find housing advice.",
    access: "In person, with a phone line",
    phone: "020 7946 0303", email: "housing@example.org",
    site: "https://www.example.org/lambeth-housing-guidance", hours: "Tue–Fri, 9.30am–3.30pm",
    steps: [
      "Write down your housing situation and what you want to find out.",
      "Contact the service to book a drop-in or phone appointment.",
      "Ask which documents to bring, such as ID and your tenancy agreement.",
      "Ask about follow-up support if you need more help after the first meeting."
    ],
    source: "Example local advice centre listing (sample)", reviewed: "19 November 2026"
  }
};

const id = new URLSearchParams(location.search).get("id");
const r = resources[id];
const root = document.getElementById("detail");

if (!r) {
  document.getElementById("not-found").hidden = false;
} else {
  document.title = `${r.title} – rentogether`;
  const tel = r.phone.replace(/\s/g, "");
  root.insertAdjacentHTML("afterbegin", `
    <a href="index.html" class="back">← Back to all support</a>
    <div class="detail-tags"><span class="tag">${r.type}</span><span class="tag">${r.borough}</span><span class="sample">Sample listing</span></div>
    <h1 class="detail-title">${r.title}</h1>
    <p class="detail-desc">${r.desc}</p>

    <div class="demo-banner"><strong>Demo directory</strong><span>These contact details are examples and do not connect to a real service.</span></div>

    <div class="detail-grid">
      <div>
        <section class="panel">
          <h2>Who this may help</h2>
          <p>${r.who}</p>
        </section>
        <section class="panel">
          <h2>Next steps</h2>
          <ol class="next-steps">${r.steps.map(s => `<li>${s}</li>`).join("")}</ol>
        </section>
      </div>
      <div>
        <section class="panel">
          <h2>Contact details</h2>
          <dl class="contact">
            <dt>Phone</dt><dd><a href="tel:${tel}">${r.phone}</a></dd>
            <dt>Email</dt><dd><a href="mailto:${r.email}">${r.email}</a></dd>
            <dt>Opening hours</dt><dd>${r.hours}</dd>
            <dt>How to access</dt><dd>${r.access}</dd>
          </dl>
          <a href="${r.site}" class="official" target="_blank" rel="noopener">Visit official website <span aria-hidden="true">→</span></a>
        </section>
        <section class="panel">
          <h2>Information source</h2>
          <dl class="contact">
            <dt>Source</dt><dd>${r.source}</dd>
            <dt>Last reviewed</dt><dd>${r.reviewed}</dd>
          </dl>
          <p class="note">Check details with the service before you rely on them.</p>
        </section>
      </div>
    </div>
  `);
}
