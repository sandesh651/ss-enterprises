const services=[['Excavation & foundations','Ground preparation for building foundations, pits and site excavation.','excavation'],['Trenching & drainage','Trenches for drainage and utility work, with scope agreed for the site.','trenching'],['Backfilling & levelling','Move earth back into place and prepare the site for its next stage.','levelling'],['Soil loading & shifting','Load loose material into trucks and shift soil around your worksite.','loading'],['Site clearing','Prepare accessible work areas by moving loose earth and site material.','clearing'],['Demolition','Enquire about taking down masonry walls and clearing demolition debris, with the scope agreed for your site.','demolition']];
document.querySelector('#service-grid').innerHTML=services.map(([title,copy,img])=>`<article class="service-card"><div class="service-img"><img src="assets/${img}.png" alt="AI-generated illustration: ${title}" loading="lazy"><img class="service-alt" src="assets/${img}-alternate.webp" alt="" loading="lazy"><button class="service-photo-toggle" type="button" aria-label="Switch photo for ${title}" aria-pressed="false">1 / 2</button></div><h3>${title}</h3><p>${copy}</p><a href="#enquiry" data-service="${title}">Discuss this service</a></article>`).join('');
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{const select=document.querySelector('[name="service"]');const opt=[...select.options].find(x=>x.value===a.dataset.service);select.value=opt?opt.value:'JCB machine hire'}));
const motion={checked:matchMedia("(prefers-reduced-motion: reduce)").matches};
let downloadUrl;document.querySelector('#enquiry-form').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.target);const message=`PROJECT ENQUIRY\n\nName: ${data.get('name')}\nPhone: ${data.get('phone')}\nSite: ${data.get('location')}\nService: ${data.get('service')}\nExpected start: ${data.get('date')||'To discuss'}\n\nWork details:\n${data.get('message')||'To discuss'}\n\nPlease confirm availability, equipment, pricing and contract terms.`;document.querySelector('#summary').textContent=message;document.querySelector('#enquiry-result').hidden=false;if(downloadUrl)URL.revokeObjectURL(downloadUrl);downloadUrl=URL.createObjectURL(new Blob([message],{type:'text/plain'}));document.querySelector('#download').href=downloadUrl;document.querySelector('#enquiry-result').scrollIntoView({behavior:motion.checked?'instant':'smooth',block:'nearest'})});document.querySelector('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(document.querySelector('#summary').textContent);document.querySelector('#copy-status').textContent='Enquiry copied. Share it with the business once contact details are available.'}catch{document.querySelector('#copy-status').textContent='Use Save enquiry to download your message.'}});
const film = document.querySelector(".film video");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("arrived");
      reveal.unobserve(entry.target);
    }
  }, {threshold: 0.12});
  document.querySelectorAll(".service-card").forEach((card, index) => {
    card.style.setProperty("--delay", (index % 3) * 55 + "ms");
    reveal.observe(card);
  });

  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) film.pause();
    else if (!reducedMotion.matches) {

      film.play().catch(() => {});
    }
  }, {threshold: 0.45}).observe(film);
}
if ("IntersectionObserver" in window) { const captionObserver = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { entry.target.classList.add("reveal"); captionObserver.disconnect(); } }); captionObserver.observe(document.querySelector(".film-caption")); }
const adCaption = document.querySelector(".film-caption");
film.addEventListener("timeupdate", () => {
  if (reducedMotion.matches) return;
  const line = film.currentTime < 2.6
    ? "Digging, levelling and truck loading."
    : "Planning a project? Ask for a site quote.";
  if (adCaption.textContent === line) return;
  adCaption.textContent = line;
  adCaption.animate([{opacity: 0, transform: "translateY(4px)"}, {opacity: 1, transform: "none"}], {duration: 280});
});
const openingHero = document.querySelector(".hero");
const pointerDepth = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
openingHero.addEventListener("pointermove", event => {
  if (!pointerDepth.matches) return;
  const bounds = openingHero.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  openingHero.style.setProperty("--yaw", x * 8 + "deg");
  openingHero.style.setProperty("--pitch", -y * 5 + "deg");
});
openingHero.addEventListener("pointerleave", () => {
  openingHero.style.removeProperty("--yaw");
  openingHero.style.removeProperty("--pitch");
});
const supervision = document.querySelector("#approach");
if (supervision && "IntersectionObserver" in window) {
  const content = supervision.querySelectorAll(
    ".approach-intro > *, .approach-body > h3, .approach-body > p, .support-terms > *, .approach-body > a"
  );
  const entrance = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("support-enter");
      entrance.unobserve(entry.target);
    }
  }, {threshold: 0.18});
  content.forEach((element, index) => {
    const beat = index < 4 ? index : 4 + Math.floor((index - 4) / 2);
    element.style.setProperty("--support-delay", Math.min(beat * 55, 385) + "ms");
    entrance.observe(element);
  });
}
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const sections = [
    ".service-strip > span", ".section-intro > *", ".film-copy > :not(.film-caption)",
    ".quote-intro > :not(.contact-details)", ".contact-details > p",
    "#enquiry-form > :not(#enquiry-result)", ".faq > *", "footer > *"
  ];
  const revealContent = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("page-enter");
      revealContent.unobserve(entry.target);
    }
  }, { threshold: 0.15 });
  for (const selector of sections) {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.style.setProperty("--enter-delay", Math.min(index, 4) * 55 + "ms");
      revealContent.observe(element);
    });
  }
}
const serviceTrack = document.querySelector(".service-track");
const tickerToggle = document.querySelector(".ticker-toggle");
const tickerGroup = document.createElement("ul");
tickerGroup.className = "ticker-group";
const tickerNames = ["JCB machine hire", ...services.map(([name]) => name), "On-site supervision"];
for (const name of tickerNames) {
  const item = document.createElement("li");
  item.textContent = name;
  tickerGroup.append(item);
}
const repeatGroup = tickerGroup.cloneNode(true);
repeatGroup.setAttribute("aria-hidden", "true");
serviceTrack.append(tickerGroup, repeatGroup);
tickerToggle.addEventListener("click", () => {
  const paused = serviceTrack.classList.toggle("is-paused");
  tickerToggle.textContent = paused ? "▶" : "Ⅱ";
  tickerToggle.setAttribute("aria-label", paused ? "Resume service ticker" : "Pause service ticker");
});
const servicePhotos = document.querySelectorAll(".service-img");
for (const photo of servicePhotos) {
  const toggle = photo.querySelector(".service-photo-toggle");
  const alternate = photo.querySelector(".service-alt");
  const flip = () => {
    if (!alternate.complete || !alternate.naturalWidth) return;
    const showingAlternate = photo.classList.toggle("show-alternate");
    toggle.textContent = showingAlternate ? "2 / 2" : "1 / 2";
    toggle.setAttribute("aria-pressed", String(showingAlternate));
  };
  let timer;
  let manual = false;
  toggle.addEventListener("click", () => {
    manual = true;
    clearInterval(timer);
    flip();
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (!entry.isIntersecting || manual || reducedMotion.matches) return;
      timer = setInterval(() => {
        if (!document.hidden && !reducedMotion.matches && !photo.matches(":focus-within")) flip();
      }, 4500 + Array.from(servicePhotos).indexOf(photo) * 420);
    }, { threshold: 0.35 }).observe(photo);
  }
}
