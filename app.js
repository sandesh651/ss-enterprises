const services=[['Excavation & foundations','Ground preparation for building foundations, pits and site excavation.','excavation'],['Trenching & drainage','Trenches for drainage and utility work, with scope agreed for the site.','trenching'],['Backfilling & levelling','Move earth back into place and prepare the site for its next stage.','levelling'],['Soil loading & shifting','Load loose material into trucks and shift soil around your worksite.','loading'],['Site clearing','Prepare accessible work areas by moving loose earth and site material.','clearing'],['Demolition','Enquire about taking down masonry walls and clearing demolition debris, with the scope agreed for your site.','demolition']];
document.querySelector('#service-grid').innerHTML=services.map(([title,copy,img])=>`<article class="service-card"><div class="service-img"><img class="service-photo is-current" src="assets/excavator-${img}.webp?v=card-fix" alt="AI-generated illustration: ${title}" loading="lazy"><img class="service-photo service-alt" src="assets/excavator-${img}-alt.webp" alt="" loading="lazy"><img class="service-photo service-alt" src="assets/excavator-${img}-third.webp" alt="" loading="lazy"></div><h3>${title}</h3><p>${copy}</p><a href="#enquiry" data-service="${title}">Discuss this service</a></article>`).join('');
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{const select=document.querySelector('[name="service"]');const opt=[...select.options].find(x=>x.value===a.dataset.service);select.value=opt?opt.value:'Poclain excavator hire'}));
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
const tickerNames = ["Poclain excavator hire", ...services.map(([name]) => name), "On-site supervision"];
for (const name of tickerNames) {
  const item = document.createElement("li");
  item.textContent = name;
  tickerGroup.append(item);
}
const repeatGroup = tickerGroup.cloneNode(true);
repeatGroup.setAttribute("aria-hidden", "true");
serviceTrack.append(tickerGroup, repeatGroup);

const mobileServices = matchMedia("(max-width: 600px)");
const servicePhotoControls = [];
let mobilePhotoSet = 0;
const serviceCards = document.querySelectorAll(".service-img");
for (const card of serviceCards) {
  const photos = [...card.querySelectorAll(".service-photo")];
  let current = 0;
  let timer;

  function showPhoto(index) {
    photos[current].classList.remove("is-current");
    current = index;
    photos[current].classList.add("is-current");
  }

  servicePhotoControls.push(index => {
    if (photos[index].naturalWidth) showPhoto(index);
  });

  function recoverPhoto() {
    if (mobileServices.matches && photos[mobilePhotoSet].naturalWidth) {
      showPhoto(mobilePhotoSet);
      return;
    }
    if (photos[current].naturalWidth) return;
    const available = photos.findIndex(photo => photo.naturalWidth > 0);
    if (available >= 0) showPhoto(available);
  }

  for (const photo of photos) {
    photo.addEventListener("error", recoverPhoto);
    photo.addEventListener("load", recoverPhoto);
  }
  recoverPhoto();

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (!entry.isIntersecting) return;
      timer = setInterval(() => {
        if (mobileServices.matches || document.hidden || reducedMotion.matches) return;
        for (let step = 1; step < photos.length; step++) {
          const next = (current + step) % photos.length;
          if (photos[next].naturalWidth) {
            showPhoto(next);
            break;
          }
        }
      }, 3000);
    }, { threshold: 0.35 }).observe(card);
  }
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

const soilCanvas = openingHero.querySelector(".hero-soil");
const heroPhoto = openingHero.querySelector("img");
const soilContext = soilCanvas?.getContext("2d");

if (soilContext && "IntersectionObserver" in window && "ResizeObserver" in window) {
  const soilColors = ["#4b2b13", "#613a1e", "#7e502d", "#ac7749", "#c69461"];
  const grains = Array.from({ length: 120 }, () => ({
    age: Math.random(),
    speed: 0.85 + Math.random() * 1.15,
    offset: Math.random() * 2 - 1,
    radius: 0.4 + Math.random() * 1.5,
    color: soilColors[Math.floor(Math.random() * soilColors.length)]
  }));

  let frame = 0;
  let lastTime = 0;
  let inView = false;
  let crop;

  function resizeSoil() {
    const { clientWidth: width, clientHeight: height, naturalWidth, naturalHeight } = heroPhoto;
    if (!width || !height || !naturalWidth || !naturalHeight) return;
    const scale = Math.max(width / naturalWidth, height / naturalHeight);
    const position = getComputedStyle(heroPhoto).objectPosition.split(" ");
    const ratio = Math.min(devicePixelRatio || 1, 2);
    soilCanvas.width = Math.round(width * ratio);
    soilCanvas.height = Math.round(height * ratio);
    crop = {
      ratio,
      scale: naturalWidth * scale / 750,
      x: (width - naturalWidth * scale) * parseFloat(position[0]) / 100,
      y: (height - naturalHeight * scale) * parseFloat(position[1]) / 100
    };
    syncSoil();
  }

  function drawSoil(time) {
    frame = 0;
    const elapsed = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0;
    lastTime = time;
    const { ratio, scale, x, y } = crop;
    soilContext.resetTransform();
    soilContext.clearRect(0, 0, soilCanvas.width, soilCanvas.height);
    soilContext.setTransform(scale * ratio, 0, 0, scale * ratio, x * ratio, y * ratio);

    // Coordinates follow the stream in the 750 × 375 reference image.
    for (const grain of grains) {
      grain.age = (grain.age + elapsed * grain.speed) % 1;
      const t = grain.age;
      const px = 631 - 53 * t + grain.offset * (4 + 13 * t);
      const py = 151 + 14 * t + 42 * t * t;
      soilContext.globalAlpha = Math.min(t * 12, (1 - t) * 8, 0.93);
      soilContext.fillStyle = grain.color;
      soilContext.beginPath();
      soilContext.ellipse(px, py, grain.radius, grain.radius * (1 + t), 0.55, 0, Math.PI * 2);
      soilContext.fill();
    }
    frame = requestAnimationFrame(drawSoil);
  }

  function syncSoil() {
    if (inView && crop && !document.hidden && !reducedMotion.matches) {
      if (!frame) frame = requestAnimationFrame(drawSoil);
      return;
    }
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    soilContext.resetTransform();
    soilContext.clearRect(0, 0, soilCanvas.width, soilCanvas.height);
  }

  new ResizeObserver(resizeSoil).observe(openingHero);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncSoil();
  }).observe(openingHero);
  heroPhoto.addEventListener("load", resizeSoil);
  document.addEventListener("visibilitychange", syncSoil);
  reducedMotion.addEventListener("change", syncSoil);
}

const estimateForm = document.querySelector("#estimate-form");
if (estimateForm) {
  const number = new Intl.NumberFormat("en-IN", {maximumFractionDigits: 2});
  function updateEstimate() {
    const {length, width, depth, swell, capacity} = estimateForm.elements;
    const bank = length.valueAsNumber * width.valueAsNumber * depth.valueAsNumber;
    const loose = bank * (1 + Number(swell.value) / 100);
    const values = {
      bank,
      loose,
      brass: loose / (100 * 0.3048 ** 3),
      trips: Math.ceil(Number((loose / capacity.valueAsNumber).toPrecision(14)))
    };
    const valid = estimateForm.checkValidity() && Object.values(values).every(Number.isFinite);
    for (const [key, value] of Object.entries(values)) {
      document.querySelector("#estimate-" + key).value = valid ? number.format(value) : "—";
    }
    estimateForm.querySelector("button").disabled = !valid;
    return valid ? values : null;
  }

  estimateForm.addEventListener("input", updateEstimate);
  estimateForm.addEventListener("submit", event => {
    event.preventDefault();
    const values = updateEstimate();
    if (!values) return;
    const enquiry = document.querySelector("#enquiry-form");
    enquiry.elements.service.value = "Excavation & foundations";
    const message = enquiry.elements.message;
    const {length, width, depth, swell, capacity} = estimateForm.elements;
    const summary = `Excavation estimate: ${length.value} × ${width.value} × ${depth.value} m, ${swell.value}% expansion, ${capacity.value} m³ per trip. In-ground volume ${number.format(values.bank)} m³. Loose volume ${number.format(values.loose)} m³ (${number.format(values.brass)} brass). Estimated tipper trips: ${number.format(values.trips)}.`;
    const existing = message.value.split("\n").filter(line => !line.startsWith("Excavation estimate:")).join("\n").trimEnd();
    message.value = [existing, summary].filter(Boolean).join("\n");
    location.hash = "enquiry";
    enquiry.elements.name.focus({preventScroll: true});
  });
  updateEstimate();
}

const heroDrone = document.querySelector(".hero-drone");
if (heroDrone) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  function updateHeroPlayback() {
    if (reducedMotion.matches) {
      heroDrone.pause();
      heroDrone.classList.remove("is-playing");
      return;
    }
    if (!heroDrone.hasAttribute("src")) heroDrone.src = heroDrone.dataset.src;
    heroDrone.play().then(() => {
      if (!reducedMotion.matches) heroDrone.classList.add("is-playing");
    }).catch(() => {});
  }
  reducedMotion.addEventListener("change", updateHeroPlayback);
  updateHeroPlayback();
}

const serviceSlider = document.querySelector("#service-grid");
const servicePosition = document.querySelector("#service-position");
const serviceArrows = Array.from(document.querySelectorAll("[data-service-step]"));
if (serviceSlider && servicePosition) {
  const slides = Array.from(serviceSlider.children);
  function currentService() {
    return Math.min(slides.length - 1, Math.round(serviceSlider.scrollLeft / serviceSlider.clientWidth));
  }
  function updateServicePosition() {
    const index = currentService();
    const position = `${index + 1} / ${slides.length}`;
    if (servicePosition.textContent !== position) servicePosition.textContent = position;
    serviceArrows[0].disabled = index === 0;
    serviceArrows[1].disabled = index === slides.length - 1;
  }
  for (const arrow of serviceArrows) {
    arrow.addEventListener("click", () => {
      const next = currentService() + Number(arrow.dataset.serviceStep);
      serviceSlider.scrollTo({
        left: next * serviceSlider.clientWidth,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      });
    });
  }
  let resumeAt = 0;
  function deferAutoplay() {
    resumeAt = Date.now() + 6500;
  }
  serviceSlider.addEventListener("pointerdown", deferAutoplay, {passive: true});
  for (const arrow of serviceArrows) arrow.addEventListener("click", deferAutoplay);
  setInterval(() => {
    if (!mobileServices.matches || reducedMotion.matches || document.hidden ||
        Date.now() < resumeAt || document.activeElement?.closest("#services")) return;
    const bounds = serviceSlider.getBoundingClientRect();
    if (bounds.bottom <= 0 || bounds.top >= innerHeight) return;
    const next = (currentService() + 1) % slides.length;
    if (next === 0) mobilePhotoSet = (mobilePhotoSet + 1) % 3;
    servicePhotoControls.forEach(showPhoto => showPhoto(mobilePhotoSet));
    serviceSlider.scrollTo({
      left: next * serviceSlider.clientWidth,
      behavior: next === 0 ? "instant" : "smooth"
    });
  }, 5500);
  serviceSlider.addEventListener("scroll", updateServicePosition, {passive: true});
  updateServicePosition();
}
