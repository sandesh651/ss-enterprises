const services=[['Excavation & foundations','Ground preparation for building foundations, pits and site excavation.','excavation'],['Trenching & drainage','Trenches for drainage and utility work, with scope agreed for the site.','trenching'],['Backfilling & levelling','Move earth back into place and prepare the site for its next stage.','levelling'],['Soil loading & shifting','Load loose material into trucks and shift soil around your worksite.','loading'],['Site clearing','Prepare accessible work areas by moving loose earth and site material.','clearing'],['Demolition','Enquire about taking down masonry walls and clearing demolition debris, with the scope agreed for your site.','demolition']];
document.querySelector('#service-grid').innerHTML=services.map(([title,copy,img])=>`<article class="service-card"><div class="service-img"><img src="assets/excavator-${img}.webp" alt="AI-generated illustration: ${title}" loading="lazy"><img class="service-alt" src="assets/excavator-${img}-alt.webp" alt="" loading="lazy"></div><h3>${title}</h3><p>${copy}</p><a href="#enquiry" data-service="${title}">Discuss this service</a></article>`).join('');
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{const select=document.querySelector('[name="service"]');const opt=[...select.options].find(x=>x.value===a.dataset.service);select.value=opt?opt.value:'Excavator hire'}));
const motion={checked:matchMedia("(prefers-reduced-motion: reduce)").matches};
let downloadUrl;document.querySelector('#enquiry-form').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.target);const message=`PROJECT ENQUIRY\n\nName: ${data.get('name')}\nPhone: ${data.get('phone')}\nSite: ${data.get('location')}\nService: ${data.get('service')}\nExpected start: ${data.get('date')||'To discuss'}\n\nWork details:\n${data.get('message')||'To discuss'}\n\nPlease confirm availability, equipment, pricing and contract terms.`;document.querySelector('#summary').textContent=message;document.querySelector('#enquiry-result').hidden=false;if(downloadUrl)URL.revokeObjectURL(downloadUrl);downloadUrl=URL.createObjectURL(new Blob([message],{type:'text/plain'}));document.querySelector('#download').href=downloadUrl;document.querySelector('#enquiry-result').scrollIntoView({behavior:motion.checked?'instant':'smooth',block:'nearest'})});document.querySelector('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(document.querySelector('#summary').textContent);document.querySelector('#copy-status').textContent='Enquiry copied. Share it with the business once contact details are available.'}catch{document.querySelector('#copy-status').textContent='Use Save enquiry to download your message.'}});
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
}
if ("IntersectionObserver" in window) { const captionObserver = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { entry.target.classList.add("reveal"); captionObserver.disconnect(); } }); captionObserver.observe(document.querySelector(".film-caption")); }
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
const tickerGroup = document.createElement("ul");
tickerGroup.className = "ticker-group";
const tickerNames = ["Excavator hire", ...services.map(([name]) => name), "On-site supervision"];
for (const name of tickerNames) {
  const item = document.createElement("li");
  item.textContent = name;
  tickerGroup.append(item);
}
const repeatGroup = tickerGroup.cloneNode(true);
repeatGroup.setAttribute("aria-hidden", "true");
serviceTrack.append(tickerGroup, repeatGroup);

if ("IntersectionObserver" in window) {
  const photoTimers = new Map();
  const photoObserver = new IntersectionObserver(entries => {
    for (const { target: photo, isIntersecting } of entries) {
      clearInterval(photoTimers.get(photo));
      photoTimers.delete(photo);
      if (!isIntersecting) continue;

      const alternate = photo.querySelector(".service-alt");
      photoTimers.set(photo, setInterval(() => {
        if (!document.hidden && !reducedMotion.matches && alternate.naturalWidth) {
          photo.classList.toggle("show-alternate");
        }
      }, 3000));
    }
  }, { threshold: 0.35 });

  document.querySelectorAll(".service-img").forEach(photo => photoObserver.observe(photo));
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) {
      document.querySelectorAll(".service-img.show-alternate").forEach(photo => {
        photo.classList.remove("show-alternate");
      });
    }
  });
}

const excavatorVideo = document.querySelector(".film video");
let videoOnScreen = false;
function syncExcavatorVideo() {
  if (!videoOnScreen || document.hidden || reducedMotion.matches) {
    excavatorVideo.pause();
    return;
  }
  excavatorVideo.play().catch(() => {});
}

if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    videoOnScreen = entry.isIntersecting;
    syncExcavatorVideo();
  }, { threshold: 0.25 }).observe(excavatorVideo);
} else {
  videoOnScreen = true;
  syncExcavatorVideo();
}
document.addEventListener("visibilitychange", syncExcavatorVideo);
reducedMotion.addEventListener("change", syncExcavatorVideo);
