(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))n(c);new MutationObserver(c=>{for(const o of c)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(c){const o={};return c.integrity&&(o.integrity=c.integrity),c.referrerPolicy&&(o.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?o.credentials="include":c.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(c){if(c.ep)return;c.ep=!0;const o=e(c);fetch(c.href,o)}})();const U=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],St={chromeStore:"https://chromewebstore.google.com/detail/ofcbhdmpniljcdlihoheamonblljdbid",founderCheckout:"https://payments.cashfree.com/forms/milestery-founder",standardCheckout:"https://payments.cashfree.com/forms/milestery-annual",passStatsUrl:"https://nlzywxazddndmjgrplle.supabase.co/functions/v1/pass-stats",youtubeId:"6Rb-VeYKbAw",email:"hello@milestery.com"},V=[{id:"virgin",shortName:"Virgin Atlantic",name:"Virgin Atlantic",program:"Flying Club",tier:"Free",loginRequired:!1,loginLabel:"No login needed",routeCode:"DEL → LHR",origin:"DEL",destination:"LHR",originCity:"New Delhi",destinationCity:"London Heathrow",tagline:"Free forever. Full-year Saver scanning in seconds.",summary:"Test Milestery with zero commitment. Scan Virgin Atlantic Flying Club across all 12 months or pick specific travel windows without even signing in to an account.",highlights:["No airline login required to scan","Full-year or Pick Months range selector","3-cabin expandable drawer (Economy, Premium, Upper Class)","One-click Copy summary and clean CSV export"],guardrailTitle:"Public calendar friendly",guardrailCopy:"Reads award availability directly from the open Virgin Atlantic tab with zero credential touch.",scanDurationLabel:"0.8s local pass",monthsActive:[0,1,2,3,4,8,9,10,11],heatmap:{economy:[3,3,2,2,3,1,1,2,3,3,2,1],premium:[2,3,2,1,2,0,1,1,2,3,2,1],business:[1,2,1,0,2,0,0,1,2,1,2,0]},bestMonthLabel:{economy:"Jan, Feb, May, Sep, Oct",premium:"Feb, Oct",business:"Feb, May, Sep, Nov"},lowestPoints:{economy:"12,000 pts",premium:"22,500 pts",business:"47,500 pts"},sampleFlights:{economy:[{date:"Feb 14",monthIndex:1,flightNo:"VS 301",route:"DEL → LHR",aircraft:"A350-1000",duration:"9h 40m",stops:"Nonstop",points:"12,000 pts",taxes:"£88",badge:"Saver"},{date:"May 09",monthIndex:4,flightNo:"VS 301",route:"DEL → LHR",aircraft:"A350-1000",duration:"9h 35m",stops:"Nonstop",points:"12,000 pts",taxes:"£88",badge:"Saver"},{date:"Oct 21",monthIndex:9,flightNo:"VS 301",route:"DEL → LHR",aircraft:"B787-9",duration:"9h 50m",stops:"Nonstop",points:"14,500 pts",taxes:"£94"}],premium:[{date:"Feb 18",monthIndex:1,flightNo:"VS 301",route:"DEL → LHR",aircraft:"A350-1000",duration:"9h 40m",stops:"Nonstop",points:"22,500 pts",taxes:"£192",badge:"Saver"},{date:"Oct 12",monthIndex:9,flightNo:"VS 301",route:"DEL → LHR",aircraft:"A350-1000",duration:"9h 45m",stops:"Nonstop",points:"24,000 pts",taxes:"£198",badge:"Low Seat"}],business:[{date:"May 14",monthIndex:4,flightNo:"VS 301",route:"DEL → LHR",aircraft:"A350-1000",duration:"9h 35m",stops:"Nonstop",points:"47,500 pts",taxes:"£418",badge:"Upper Class"},{date:"Sep 22",monthIndex:8,flightNo:"VS 301",route:"DEL → LHR",aircraft:"B787-9",duration:"9h 50m",stops:"Nonstop",points:"52,500 pts",taxes:"£432",badge:"Saver"}]}},{id:"qatar",shortName:"Qatar Airways",name:"Qatar Airways",program:"Privilege Club",tier:"Pass",loginRequired:!0,loginLabel:"Your Chrome login",routeCode:"BOM → JFK",origin:"BOM",destination:"JFK",originCity:"Mumbai",destinationCity:"New York JFK",tagline:"Spot Qsuite Saver dates without clicking 365 days one by one.",summary:"Runs right inside your signed-in Privilege Club browser session. Surfaces standard Avios awards and flags Qsuite-equipped cabins so you never miss the best redemption days.",highlights:["Automatic Qsuite cabin badges in flight drawer","Filters out inflated 2x Flexi Avios clutter","Uses your active browser tab — zero password sharing","Pick Months mode keeps logged-in sessions calm"],guardrailTitle:"Qsuite detection built in",guardrailCopy:"Flags true Saver Avios seats separately from double-priced Flexi inventory so you evaluate value at a glance.",scanDurationLabel:"1.1s local pass",monthsActive:[0,1,2,4,8,9,10],heatmap:{economy:[3,3,2,1,2,1,1,2,3,3,2,1],premium:[2,2,1,0,1,0,0,1,2,2,1,0],business:[2,3,1,0,2,0,0,0,2,3,1,0]},bestMonthLabel:{economy:"Jan, Feb, Sep, Oct",premium:"Jan, Feb, Sep, Oct",business:"Feb, Oct"},lowestPoints:{economy:"40,000 Avios",premium:"62,500 Avios",business:"80,000 Avios"},sampleFlights:{economy:[{date:"Jan 27",monthIndex:0,flightNo:"QR 557 / QR 701",route:"BOM → DOH → JFK",aircraft:"B777-300ER",duration:"21h 15m",stops:"1 stop (DOH)",points:"40,000 Avios",taxes:"₹14,200",badge:"Saver"},{date:"Sep 16",monthIndex:8,flightNo:"QR 557 / QR 703",route:"BOM → DOH → JFK",aircraft:"A350-1000",duration:"20h 40m",stops:"1 stop (DOH)",points:"40,000 Avios",taxes:"₹14,450",badge:"Saver"}],premium:[{date:"Feb 11",monthIndex:1,flightNo:"QR 557 / QR 701",route:"BOM → DOH → JFK",aircraft:"B777-300ER",duration:"21h 15m",stops:"1 stop (DOH)",points:"62,500 Avios",taxes:"₹19,800",badge:"Saver"},{date:"Oct 08",monthIndex:9,flightNo:"QR 557 / QR 705",route:"BOM → DOH → JFK",aircraft:"A350-900",duration:"21h 05m",stops:"1 stop (DOH)",points:"65,000 Avios",taxes:"₹20,100"}],business:[{date:"Feb 06",monthIndex:1,flightNo:"QR 557 / QR 701",route:"BOM → DOH → JFK",aircraft:"B777-300ER",duration:"21h 15m",stops:"1 stop (DOH)",points:"80,000 Avios",taxes:"₹26,900",badge:"Qsuite",note:"Flagged Saver Avios (non-Flexi)"},{date:"Oct 19",monthIndex:9,flightNo:"QR 557 / QR 703",route:"BOM → DOH → JFK",aircraft:"A350-1000",duration:"20h 40m",stops:"1 stop (DOH)",points:"80,000 Avios",taxes:"₹27,400",badge:"Qsuite",note:"Both segments equipped"}]}},{id:"qantas",shortName:"Qantas · Oneworld",name:"Qantas · Oneworld",program:"Frequent Flyer",tier:"Pass",loginRequired:!1,loginLabel:"No login needed",routeCode:"BLR → SYD",origin:"BLR",destination:"SYD",originCity:"Bengaluru",destinationCity:"Sydney",tagline:"True Classic Flight Rewards across Qantas, Oneworld & Emirates.",summary:"Skip bloated Classic Plus pricing and misleading Jetstar “Business” rows automatically. Scan a full year across Qantas, partner Oneworld carriers, and Emirates links without logging in.",highlights:["No airline login required — Full Year or Pick Months","Classic Only toggle strips inflated Classic Plus awards","Smart Jetstar Business skip reduces false positives","Partner visibility across Qantas, Oneworld & Emirates (30-min cache)"],guardrailTitle:"Classic Only & Jetstar skip",guardrailCopy:"Keeps long-haul flat-bed searches clean by automatically filtering Classic Plus spikes and non-lie-flat Jetstar Business.",scanDurationLabel:"0.9s local pass",monthsActive:[1,2,3,4,5,7,8,9,10],heatmap:{economy:[2,3,3,2,2,1,1,2,3,3,2,1],premium:[1,2,2,1,1,0,1,1,2,2,1,0],business:[1,2,1,1,2,0,0,1,1,2,1,0]},bestMonthLabel:{economy:"Feb, Mar, Sep, Oct",premium:"Feb, Mar, Sep, Oct",business:"Feb, May, Oct"},lowestPoints:{economy:"31,500 pts",premium:"53,500 pts",business:"75,000 pts"},sampleFlights:{economy:[{date:"Mar 04",monthIndex:2,flightNo:"QF 68",route:"BLR → SYD",aircraft:"A330-200",duration:"11h 15m",stops:"Nonstop",points:"31,500 pts",taxes:"A$162",badge:"Classic Only"},{date:"Sep 11",monthIndex:8,flightNo:"QF 68",route:"BLR → SYD",aircraft:"A330-200",duration:"11h 15m",stops:"Nonstop",points:"31,500 pts",taxes:"A$162",badge:"Classic Only"}],premium:[{date:"Feb 25",monthIndex:1,flightNo:"QF 68 / partner",route:"BLR → SYD",aircraft:"B787-9",duration:"14h 20m",stops:"1 stop",points:"53,500 pts",taxes:"A$248",badge:"Classic Only"}],business:[{date:"May 19",monthIndex:4,flightNo:"QF 68",route:"BLR → SYD",aircraft:"A330-200",duration:"11h 15m",stops:"Nonstop",points:"75,000 pts",taxes:"A$312",badge:"Classic Only",note:"Jetstar Business automatically skipped"},{date:"Oct 15",monthIndex:9,flightNo:"QF 68",route:"BLR → SYD",aircraft:"A330-200",duration:"11h 15m",stops:"Nonstop",points:"75,000 pts",taxes:"A$318",badge:"Lie-Flat"}]}},{id:"flyingblue",shortName:"Air France & KLM",name:"Air France & KLM",program:"Flying Blue",tier:"Pass",loginRequired:!0,loginLabel:"Your Chrome login",routeCode:"DEL → CDG",origin:"DEL",destination:"CDG",originCity:"New Delhi",destinationCity:"Paris CDG",tagline:"Catch monthly Promo Rewards with built-in rate-limit care.",summary:"Designed specifically for Flying Blue’s monthly Promo Reward drops. Scans calmly inside your own session with an automatic cooldown guard so browsing stays smooth and respectful.",highlights:["Direct Full-Year & Pick Months calendar scanning inside Chrome","Promo Reward badges highlight discounted miles dates","Built-in rate-limit cooldown guard paces requests","Runs across Air France & KLM (1–4 pax, CSV export)"],guardrailTitle:"Direct Full-Year & Pick Months · Cooldown guard",guardrailCopy:"Scans directly across 12 months or selected windows with gentle pacing whenever Flying Blue refreshes monthly promos.",scanDurationLabel:"1.2s local pass",monthsActive:[0,1,2,3,4,5,8,9,10],heatmap:{economy:[3,3,2,2,3,1,1,1,3,3,2,1],premium:[2,3,2,1,2,1,0,1,2,3,2,0],business:[1,2,2,1,2,0,0,0,2,2,1,0]},bestMonthLabel:{economy:"Jan, Feb, May, Sep, Oct",premium:"Feb, Oct",business:"Feb, Mar, May, Sep, Oct"},lowestPoints:{economy:"18,750 mi",premium:"30,000 mi",business:"50,000 mi"},sampleFlights:{economy:[{date:"Jan 21",monthIndex:0,flightNo:"AF 225",route:"DEL → CDG",aircraft:"A350-900",duration:"9h 25m",stops:"Nonstop",points:"18,750 mi",taxes:"€112",badge:"Promo Reward"},{date:"May 06",monthIndex:4,flightNo:"AF 217",route:"DEL → CDG",aircraft:"A350-900",duration:"9h 30m",stops:"Nonstop",points:"18,750 mi",taxes:"€112",badge:"Promo Reward"}],premium:[{date:"Feb 12",monthIndex:1,flightNo:"AF 217",route:"DEL → CDG",aircraft:"A350-900",duration:"9h 30m",stops:"Nonstop",points:"30,000 mi",taxes:"€186",badge:"Promo Reward"},{date:"Oct 28",monthIndex:9,flightNo:"KL 872",route:"DEL → AMS",aircraft:"B777-300ER",duration:"9h 20m",stops:"Nonstop",points:"35,000 mi",taxes:"€195",badge:"Saver"}],business:[{date:"Mar 18",monthIndex:2,flightNo:"AF 217",route:"DEL → CDG",aircraft:"A350-900",duration:"9h 30m",stops:"Nonstop",points:"50,000 mi",taxes:"€289",badge:"Saver",note:"Cooldown guard: paced gently"},{date:"Sep 24",monthIndex:8,flightNo:"AF 225",route:"DEL → CDG",aircraft:"B777-200ER",duration:"9h 25m",stops:"Nonstop",points:"50,000 mi",taxes:"€292",badge:"Saver"}]}},{id:"singapore",shortName:"Singapore Airlines",name:"Singapore Airlines",program:"KrisFlyer · Star Alliance",tier:"Pass",loginRequired:!0,loginLabel:"Your Chrome login",routeCode:"BOM → SIN",origin:"BOM",destination:"SIN",originCity:"Mumbai",destinationCity:"Singapore",tagline:"Spot KrisFlyer Saver seats, A380 Suites & live Waitlist status.",summary:"Uses your live KrisFlyer browser session (1-click optional site access in Chrome; zero credentials leave your browser). Pick Months (default) or Full Year across Singapore Airlines Group & Star Alliance partners with custom From/To search, instant route swap, 4 cabins (Business, First / Suites, Premium Economy, Economy), 1–4 pax, and SQ ↔ Star Alliance toggle.",highlights:["Saver Only, No Access (strips dynamic KrisFlyer Access), Max Miles / Pax & Lowest First","A380 Suites & Spontaneous Escapes Promo badges in click-to-expand drawer","Live remaining seat counts vs. Waitlist with 30-minute local caching","Pick Months (default) or Full Year · Singapore Airlines ↔ Star Alliance toggle"],guardrailTitle:"No Access filter & live Waitlist clarity",guardrailCopy:"Separates true KrisFlyer Saver awards and remaining seats from dynamic KrisFlyer Access pricing and Waitlist rows inside your own Chrome session.",scanDurationLabel:"1.1s local pass",monthsActive:[0,1,2,4,7,8,9,10],heatmap:{economy:[3,3,2,2,3,1,1,2,3,3,2,1],premium:[2,2,2,1,2,0,1,1,2,3,2,1],business:[2,3,2,1,2,0,1,2,3,2,2,0]},bestMonthLabel:{economy:"Jan, Feb, May, Sep, Oct",premium:"Feb, Oct",business:"Feb, Sep"},lowestPoints:{economy:"20,000 mi",premium:"34,500 mi",business:"45,000 mi"},sampleFlights:{economy:[{date:"Feb 12",monthIndex:1,flightNo:"SQ 423",route:"BOM → SIN",aircraft:"Airbus A380-800",duration:"5h 40m",stops:"Nonstop",points:"20,000 mi",taxes:"₹5,420",badge:"Saver",note:"Live seats available · 30-min local cache"},{date:"Sep 18",monthIndex:8,flightNo:"SQ 421",route:"BOM → SIN",aircraft:"Boeing 787-10",duration:"5h 45m",stops:"Nonstop",points:"20,000 mi",taxes:"₹5,420",badge:"Promo",note:"Spontaneous Escapes Promo · 2 seats left"}],premium:[{date:"Feb 19",monthIndex:1,flightNo:"SQ 423",route:"BOM → SIN",aircraft:"Airbus A380-800",duration:"5h 40m",stops:"Nonstop",points:"34,500 mi",taxes:"₹7,180",badge:"Saver",note:"3 seats left · 30-min local cache"},{date:"Oct 09",monthIndex:9,flightNo:"SQ 423",route:"BOM → SIN",aircraft:"Airbus A380-800",duration:"5h 40m",stops:"Nonstop",points:"34,500 mi",taxes:"₹7,180",badge:"Promo",note:"Spontaneous Escapes Promo"}],business:[{date:"Feb 14",monthIndex:1,flightNo:"SQ 423",route:"BOM → SIN",aircraft:"Airbus A380-800",duration:"5h 40m",stops:"Nonstop",points:"45,000 mi",taxes:"₹8,940",badge:"Saver · 1 seat",note:"A380 Suites cabin available on First/Suites tab · 30-min cache"},{date:"Sep 25",monthIndex:8,flightNo:"SQ 421",route:"BOM → SIN",aircraft:"Boeing 787-10",duration:"5h 45m",stops:"Nonstop",points:"45,000 mi",taxes:"₹8,940",badge:"Waitlist",note:"Waitlist only · No Access pricing stripped"}]}}],Rt={privacy:{kicker:"Policy · Local-First Commitment",title:"Privacy Policy",body:`
      <p>Milestery is built to minimize data collection by architecture. When you scan Virgin Atlantic, Qatar Airways, Qantas · Oneworld, Air France–KLM Flying Blue, or Singapore Airlines (KrisFlyer · Star Alliance), all requests execute strictly inside your local desktop Chrome session.</p>
      <h4>What we never collect</h4>
      <ul>
        <li>Airline usernames, passwords, OTPs, or authentication cookies.</li>
        <li>Your award search routes, travel dates, passenger counts, or CSV exports.</li>
        <li>Browsing history outside the active airline tab you manually trigger.</li>
      </ul>
      <h4>License verification</h4>
      <p>Paid Founder’s Pass activations send only the license key and a randomly generated anonymous <code>deviceId</code> over HTTPS to confirm your 2-browser seat limit. No personally identifiable browsing data is attached.</p>
      <h4>Questions</h4>
      <p>Contact <a href="mailto:hello@milestery.com">hello@milestery.com</a> for any privacy questions or data deletion requests relating to your purchase email.</p>
    `},terms:{kicker:"Legal · Independent Software",title:"Terms & Conditions",body:`
      <p>Milestery is an independent desktop Chrome extension operated by Meet Devmurari (Mayur Bhuvan, Dhrangadhra, Gujarat, 363310, India). Milestery is not affiliated with, endorsed by, or sponsored by Virgin Atlantic, Qatar Airways, Qantas, Emirates, Air France, KLM, Singapore Airlines, or any loyalty program.</p>
      <h4>Responsible use</h4>
      <p>Use Milestery strictly for personal travel planning inside your own browser. Respect airline websites’ rate limits — especially on logged-in programs such as Qatar Airways and Flying Blue — and always confirm final award pricing, taxes, and terms on the airline’s official checkout page before transferring points.</p>
      <h4>Pass scope</h4>
      <p>The Founder’s Pass grants 12 months of access on up to 2 desktop Chrome browsers from the date of purchase. It is sold as a one-time annual pass with no automatic renewal.</p>
    `},refund:{kicker:"Billing · Straightforward Policy",title:"Refund Policy",body:`
      <p>We encourage every traveler to test Milestery’s free Virgin Atlantic module before upgrading so you can verify performance and workflow inside your own Chrome browser.</p>
      <h4>Need assistance or a refund review?</h4>
      <p>Because airline websites occasionally change page markup, we actively maintain scanner modules during your 12-month pass term. If you run into a persistent technical issue we cannot resolve, or purchased by mistake, write to <a href="mailto:hello@milestery.com">hello@milestery.com</a> with your order email within a reasonable window so we can review and assist promptly (Mon–Sat IST).</p>
    `},contact:{kicker:"Support · Direct from the Builder",title:"Contact Support",body:`
      <p>Milestery is built and supported independently by <strong>Meet Devmurari</strong>. Expect a direct human reply within 24 hours, Monday through Saturday (IST).</p>
      <div class="dialog-contact-card">
        <div>
          <span class="dialog-meta-label">Email Support</span>
          <strong>hello@milestery.com</strong>
        </div>
        <button type="button" class="btn btn--secondary btn--sm" data-copy-email>Copy Email</button>
      </div>
      <div class="dialog-address">
        <span class="dialog-meta-label">Operator Address</span>
        <p>Mayur Bhuvan, Dhrangadhra, Gujarat, 363310, India</p>
      </div>
      <p>Include your browser version, airline module, and route when reporting a scanner issue so we can reproduce and patch it quickly.</p>
    `}};let Z=null,_=null,lt=null,ct=null;function Dt(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function qt(t){const{dialog:s}=t;t.opener=document.activeElement instanceof HTMLElement?document.activeElement:null,t.closing=!1,s.classList.remove("is-closing"),s.showModal(),window.requestAnimationFrame(()=>{s.classList.add("is-open")}),Dt()||s.animate([{opacity:0,transform:"translate3d(0, 14px, 0) scale(0.97)"},{opacity:1,transform:"translate3d(0, 0, 0) scale(1)"}],{duration:260,easing:"cubic-bezier(0.16, 1, 0.3, 1)"}),s.querySelector("[data-dialog-close]")?.focus({preventScroll:!0})}function ft(t){const{dialog:s}=t;if(!s.open||t.closing)return;t.closing=!0,s.classList.remove("is-open"),s.classList.add("is-closing");const e=()=>{s.classList.remove("is-closing"),t.closing=!1,s.open&&s.close(),t.opener&&t.opener.isConnected&&t.opener.focus({preventScroll:!0}),t.opener=null};if(Dt()){e();return}const n=s.animate([{opacity:1,transform:"translate3d(0, 0, 0) scale(1)"},{opacity:0,transform:"translate3d(0, 10px, 0) scale(0.975)"}],{duration:180,easing:"cubic-bezier(0.4, 0, 1, 1)",fill:"forwards"});n.onfinish=()=>{e(),n.cancel()},n.oncancel=e}function Nt(t){const{dialog:s}=t;let e=!1;s.addEventListener("pointerdown",n=>{e=n.target===s}),s.addEventListener("click",n=>{n.target===s&&e&&ft(t),e=!1}),s.addEventListener("cancel",n=>{n.preventDefault(),ft(t)}),s.querySelector("[data-dialog-close]")?.addEventListener("click",()=>{ft(t)})}function Ut(){if(Z)return Z;const t=document.createElement("dialog");return t.className="editorial-dialog",t.setAttribute("aria-labelledby","dialog-title"),t.innerHTML=`
    <div class="dialog-inner">
      <div class="dialog-head">
        <div>
          <span class="eyebrow" id="dialog-kicker"></span>
          <h3 id="dialog-title" class="dialog-title font-serif"></h3>
        </div>
        <button type="button" class="dialog-close" data-dialog-close aria-label="Close dialog">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="m4 4 8 8M12 4l-8 8"/></svg>
        </button>
      </div>
      <div class="dialog-body" id="dialog-body"></div>
    </div>
  `,document.body.appendChild(t),Z={dialog:t,opener:null,closing:!1},Nt(Z),Z}function Vt(t){const s=Rt[t],e=Ut(),n=e.dialog.querySelector("#dialog-kicker"),c=e.dialog.querySelector("#dialog-title"),o=e.dialog.querySelector("#dialog-body");n&&(n.textContent=s.kicker),c&&(c.textContent=s.title),o&&(o.innerHTML=s.body);const a=e.dialog.querySelector("[data-copy-email]");a&&a.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(St.email)}catch{}lt!==null&&window.clearTimeout(lt),a.textContent="Copied!",a.classList.add("is-copied"),lt=window.setTimeout(()=>{a.textContent="Copy Email",a.classList.remove("is-copied"),lt=null},1500)}),qt(e)}function jt(t,s){if(!_){const a=document.createElement("dialog");a.className="editorial-dialog editorial-dialog--wide",a.setAttribute("aria-labelledby","csv-dialog-title"),a.innerHTML=`
      <div class="dialog-inner">
        <div class="dialog-head">
          <div>
            <span class="eyebrow">Illustrative Export Preview</span>
            <h3 id="csv-dialog-title" class="dialog-title font-serif">Export to CSV</h3>
          </div>
          <button type="button" class="dialog-close" data-dialog-close aria-label="Close dialog">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="m4 4 8 8M12 4l-8 8"/></svg>
          </button>
        </div>
        <div class="dialog-body">
          <p class="csv-meta font-mono" id="csv-filename"></p>
          <pre class="csv-code font-mono" id="csv-preview"></pre>
          <div class="csv-actions">
            <button type="button" class="btn btn--primary btn--sm" id="csv-download-btn">Download .csv</button>
            <button type="button" class="btn btn--secondary btn--sm" id="csv-copy-btn">Copy CSV</button>
          </div>
        </div>
      </div>
    `,document.body.appendChild(a),_={dialog:a,opener:null,closing:!1},Nt(_)}const e=_.dialog.querySelector("#csv-filename"),n=_.dialog.querySelector("#csv-preview"),c=_.dialog.querySelector("#csv-download-btn"),o=_.dialog.querySelector("#csv-copy-btn");e&&(e.textContent=t),n&&(n.textContent=s),c&&(c.onclick=()=>{const a=new Blob([s],{type:"text/csv;charset=utf-8;"}),d=URL.createObjectURL(a),u=document.createElement("a");u.href=d,u.download=t,u.click(),URL.revokeObjectURL(d)}),o&&(o.onclick=async()=>{try{await navigator.clipboard.writeText(s)}catch{}ct!==null&&window.clearTimeout(ct),o.textContent="Copied!",o.classList.add("is-copied"),ct=window.setTimeout(()=>{o.textContent="Copy CSV",o.classList.remove("is-copied"),ct=null},1500)}),qt(_)}function Gt(){document.querySelectorAll("[data-legal]").forEach(t=>{t.addEventListener("click",s=>{const e=t.dataset.legal;!e||!(e in Rt)||(s.preventDefault(),Vt(e))})})}const Jt="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",tt=new WeakMap;function Wt(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Xt(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function yt(t){return Array.from(t).map(s=>s===" "?'<span class="flap-char flap-char--space" aria-hidden="true">&nbsp;</span>':`<span class="solari-cell flap-char" aria-hidden="true">${Xt(s)}</span>`).join("")}function H(t,s,e={}){const n=tt.get(t);n!==void 0&&(window.cancelAnimationFrame(n),tt.delete(t));const c=e.mode??"inline";if(Wt()||s.length===0){t.classList.remove("is-flapping"),c==="tiles"?(t.setAttribute("aria-label",s),t.innerHTML=yt(s)):t.textContent=s,e.onComplete?.();return}const o=Array.from(s),a=e.charset??Jt,d=e.duration??Math.min(540,Math.max(260,210+o.length*24)),u=e.stagger??22,r=e.cycles??5,f=e.preserveSpaces??!0,m=d+o.length*u,p=C=>!!(f&&(C===" "||C==="→"||C==="·"||C==="/"));let l=null;c==="tiles"&&(t.setAttribute("aria-label",s),t.innerHTML=yt(s),l=Array.from(t.querySelectorAll(".flap-char"))),t.classList.add("is-flapping");const h=performance.now();let y=-1;const x=C=>{const M=C-h,I=Math.floor(M/32);if(I!==y){y=I;const F=new Array(o.length);for(let E=0;E<o.length;E++){const B=o[E],O=E*u,R=(M-O)/d;if(R>=1||p(B)){if(F[E]=B,l?.[E]){const q=l[E];q.textContent!==B&&B!==" "&&(q.textContent=B),q.classList.remove("is-flipping")}}else if(R>=0){const q=Math.floor(R*r*1.4)+E*3+I,j=a[Math.abs(q)%a.length];if(F[E]=j,l?.[E]){const at=l[E];at.textContent=j,at.classList.add("is-flipping")}}else{const q=t.dataset.flapSeed?t.dataset.flapSeed[E]??B:B;F[E]=q}}c==="inline"&&(t.textContent=F.join(""))}if(M<m){const F=window.requestAnimationFrame(x);tt.set(t,F)}else tt.delete(t),t.classList.remove("is-flapping"),t.dataset.flapSeed=s,c==="tiles"?t.innerHTML=yt(s):t.textContent=s,e.onComplete?.()},A=window.requestAnimationFrame(x);tt.set(t,A)}const z={copy:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 5.5V3.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2"/></svg>',download:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5v8m0 0-3-3m3 3 3-3M2.5 13h11"/></svg>',scan:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="5.5"/><path d="M8 4.5V8l2.5 1.5"/></svg>',chevron:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>',check:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7"/></svg>'},dt=["No Saver","Limited","Good","Best Saver"],Zt=["economy","premium","business"];function P(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function te(t){const s=`scanner-arc-${t.id}`,e=t.id==="qatar",n="M 24 27 Q 90 3 156 27";return`
    <svg class="scanner-route-arc" viewBox="0 0 180 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="${n}" stroke="#D5CEC1" stroke-width="1.15" stroke-dasharray="3 3.5" stroke-linecap="round" />
      <path class="scanner-arc-draw" id="${s}" d="${n}" stroke="#16624A" stroke-width="1.6" stroke-linecap="round" />
      ${e?`
            <circle cx="90" cy="15" r="2.8" fill="#FFFFFF" stroke="#16624A" stroke-width="1.35" />
            <rect x="76" y="1" width="28" height="11" rx="2.5" fill="#F4F1EA" stroke="#D5CEC1" stroke-width="0.7" />
            <text x="90" y="9" text-anchor="middle" fill="#16624A" font-family="IBM Plex Mono, monospace" font-size="7.4" font-weight="600" letter-spacing="0.05em">DOH</text>
          `:""}
      <circle class="scanner-arc-ping" cx="24" cy="27" r="6" fill="none" stroke="#8FCBB3" stroke-width="1.2" />
      <circle cx="24" cy="27" r="2.8" fill="#16624A" />
      <circle class="scanner-arc-ping scanner-arc-ping--delay" cx="156" cy="27" r="6" fill="none" stroke="#8FCBB3" stroke-width="1.2" />
      <circle cx="156" cy="27" r="2.8" fill="#1E1B16" />

      <!-- Crisp airplane icon oriented along flight arc tangent (nose points +X) -->
      <g class="scanner-arc-plane">
        <animateMotion dur="2.8s" repeatCount="indefinite" rotate="auto">
          <mpath href="#${s}" />
        </animateMotion>
        <path
          d="M 6.8 0 L 1.8 -1.1 L -2.6 -5.8 L -4 -5.8 L -1.8 -1.05 L -5.2 -0.65 L -6.8 -2.5 L -7.8 -2.5 L -6.6 0 L -7.8 2.5 L -6.8 2.5 L -5.2 0.65 L -1.8 1.05 L -4 5.8 L -2.6 5.8 L 1.8 1.1 Z"
          fill="#16624A"
          stroke="#FFFFFF"
          stroke-width="0.65"
          stroke-linejoin="round"
        />
      </g>

      <!-- Crisp IATA pill badges -->
      <rect x="6" y="32" width="36" height="14" rx="3" fill="#F4F1EA" stroke="#D5CEC1" stroke-width="0.8" />
      <text x="24" y="42" text-anchor="middle" fill="#5B5548" font-family="IBM Plex Mono, monospace" font-size="9.2" font-weight="600" letter-spacing="0.04em">${t.origin}</text>
      <rect x="138" y="32" width="36" height="14" rx="3" fill="#1E1B16" />
      <text x="156" y="42" text-anchor="middle" fill="#FBFAF7" font-family="IBM Plex Mono, monospace" font-size="9.2" font-weight="600" letter-spacing="0.04em">${t.destination}</text>
    </svg>
  `}function ee(t){let s="virgin",e="economy",n=null,c=0,o=!1,a=!1,d=null,u=null,r=null,f=null,m=null;const p=()=>V.find(i=>i.id===s)??V[0],l=(i,g)=>i.heatmap[g].filter(w=>w>=2).length,h=(i,g)=>g==="business"&&i.id==="virgin"?"Upper Class":g.charAt(0).toUpperCase()+g.slice(1),y=(i,g)=>{const w="Airline,Program,Cabin,Date,Flight,Route,Aircraft,Duration,Stops,Points,Taxes,Flag",v=i.sampleFlights[g].map(S=>[`"${i.name}"`,`"${i.program}"`,`"${g}"`,`"${S.date}"`,`"${S.flightNo}"`,`"${S.route}"`,`"${S.aircraft}"`,`"${S.duration}"`,`"${S.stops}"`,`"${S.points}"`,`"${S.taxes}"`,`"${S.badge??""}"`].join(","));return[w,...v].join(`
`)},x=(i,g)=>{const w=i.sampleFlights[g].map(v=>`${v.date} · ${v.flightNo} · ${v.route} · ${v.points} + ${v.taxes}${v.badge?` [${v.badge}]`:""}`);return`Milestery Preview (${i.name} · ${g.toUpperCase()})
${w.join(`
`)}`};t.innerHTML=`
    <div class="scanner-shell" role="region" aria-label="Interactive Milestery award scanner preview" data-carrier="${s}">
      <div class="scanner-topbar">
        <div class="scanner-topbar__left">
          <span class="status-dot" aria-hidden="true"></span>
          <span class="scanner-topbar__title">Milestery Panel</span>
          <span class="scanner-topbar__sep">·</span>
          <span class="scanner-topbar__env">Local Chrome Tab</span>
        </div>
        <span class="tag" data-tier-tag></span>
      </div>

      <div class="scanner-tabs has-indicator" role="tablist" aria-label="Choose airline scanner">
        <span class="scanner-tab-indicator" aria-hidden="true"></span>
        ${V.map((i,g)=>`
            <button
              type="button"
              role="tab"
              id="scanner-tab-${i.id}"
              class="scanner-tab ${i.id===s?"is-active":""}"
              aria-selected="${i.id===s}"
              tabindex="${i.id===s?0:-1}"
              data-airline="${i.id}"
              data-tab-index="${g}"
            >
              <span class="scanner-tab__dot ${i.tier==="Free"?"is-free":""}" aria-hidden="true"></span>
              <span class="scanner-tab__label-full">${i.id==="flyingblue"?"Flying Blue":i.id==="singapore"?"Singapore":i.name.split(" ")[0]}</span>
              <span class="scanner-tab__label-short" aria-hidden="true">${i.id==="flyingblue"?"AF·KL":i.id==="singapore"?"SQ":i.id==="qantas"?"QF":i.id==="qatar"?"QR":"VS"}</span>
            </button>
          `).join("")}
      </div>

      <div class="scanner-body" data-scanner-body>
        <div class="scanner-route-row">
          <div class="scanner-route-info">
            <div class="scanner-route-code font-mono split-flap" data-route-code></div>
            <div class="scanner-route-meta" data-route-meta></div>
          </div>
          <div class="scanner-arc-slot" data-arc-slot></div>
          <button type="button" class="scanner-run-btn" data-run-scan>
            <span class="scanner-run-btn__icon" aria-hidden="true">${z.scan}</span>
            <span data-run-label>Run Scan</span>
          </button>
        </div>

        <div class="scanner-cabin-row" role="group" aria-label="Cabin class">
          <div class="scanner-cabin-pills has-indicator">
            <span class="cabin-pill-indicator" aria-hidden="true"></span>
            ${Zt.map(i=>`
                <button
                  type="button"
                  class="cabin-pill ${e===i?"is-active":""}"
                  aria-pressed="${e===i}"
                  data-cabin="${i}"
                ></button>
              `).join("")}
          </div>
          <span class="scanner-lowest font-mono" data-lowest></span>
        </div>

        <div class="scanner-heatmap-card" data-heatmap-card>
          <span class="scan-beam" data-scan-beam aria-hidden="true"></span>
          <div class="heatmap-tooltip" data-heatmap-tooltip role="status" aria-live="polite" hidden>
            <span class="heatmap-tooltip__dot" data-tooltip-dot></span>
            <span class="heatmap-tooltip__month font-mono" data-tooltip-month></span>
            <span class="heatmap-tooltip__sep">·</span>
            <span class="heatmap-tooltip__level" data-tooltip-level></span>
          </div>
          <div class="scanner-heatmap-head">
            <span class="font-mono">12-MONTH SAVER PULSE</span>
            <span class="font-mono scanner-scan-time" data-scan-time></span>
          </div>
          <div class="heatmap-grid" role="group" aria-label="Monthly Saver availability" data-heatmap-grid></div>
          <div class="heatmap-ticker" data-scan-ticker>
            <span class="scanner-ticker-dot" aria-hidden="true"></span>
            <span class="font-mono scanner-ticker-text" data-ticker-text></span>
          </div>
          <div class="heatmap-legend" data-heatmap-legend></div>
        </div>

        <div class="scanner-flights" data-flights></div>
      </div>

      <div class="scanner-footer">
        <span class="scanner-footer__note">Illustrative sample data</span>
        <div class="scanner-footer__actions">
          <button type="button" class="mini-action" data-copy-summary>
            <span class="mini-action__icon" aria-hidden="true">${z.copy}</span>
            <span class="mini-action__label">Copy</span>
          </button>
          <button type="button" class="mini-action" data-preview-csv>
            <span class="mini-action__icon" aria-hidden="true">${z.download}</span>
            <span class="mini-action__label">CSV</span>
          </button>
        </div>
      </div>
    </div>
  `;const A=t.querySelector(".scanner-shell"),C=t.querySelector("[data-tier-tag]"),M=t.querySelector(".scanner-tabs"),I=t.querySelector(".scanner-tab-indicator"),F=Array.from(t.querySelectorAll("[data-airline]")),E=t.querySelector("[data-route-code]"),B=t.querySelector("[data-route-meta]"),O=t.querySelector("[data-arc-slot]"),R=t.querySelector("[data-run-scan]"),q=t.querySelector("[data-run-label]"),j=t.querySelector(".scanner-cabin-pills"),at=t.querySelector(".cabin-pill-indicator"),ut=Array.from(t.querySelectorAll("[data-cabin]")),kt=t.querySelector("[data-lowest]"),st=t.querySelector("[data-heatmap-card]"),Pt=t.querySelector("[data-scan-beam]"),G=t.querySelector("[data-heatmap-tooltip]"),Ot=t.querySelector("[data-tooltip-dot]"),Tt=t.querySelector("[data-tooltip-month]"),_t=t.querySelector("[data-tooltip-level]"),gt=t.querySelector("[data-scan-time]"),Ht=t.querySelector("[data-scan-ticker]"),Qt=t.querySelector("[data-ticker-text]"),Y=t.querySelector("[data-heatmap-grid]"),Lt=t.querySelector("[data-heatmap-legend]"),nt=t.querySelector("[data-flights]"),K=t.querySelector("[data-copy-summary]"),it=t.querySelector("[data-preview-csv]"),Q=(i,g=!1)=>{Qt.textContent=i,Ht.classList.toggle("is-scanning",g)},At=(i,g,w,v,S=!1)=>{if(!w){g.style.opacity="0";return}const $=i.getBoundingClientRect(),k=w.getBoundingClientRect();if($.width===0||k.width===0)return;const L=k.left-$.left,b=k.top-$.top;S&&(g.style.transition="none"),g.style.opacity="1",g.style.width=`${k.width}px`,v==="tab"?(g.style.height="2px",g.style.transform=`translate3d(${L}px, ${b+k.height-2}px, 0)`):(g.style.height=`${k.height}px`,g.style.transform=`translate3d(${L}px, ${b}px, 0)`),S&&(g.offsetWidth,g.style.transition="")},J=(i=!1)=>{const g=F.find(v=>v.dataset.airline===s)??null,w=ut.find(v=>v.dataset.cabin===e)??null;At(M,I,g,"tab",i),At(j,at,w,"pill",i)},Ft=(i=760,g=!1)=>{P()||(m&&m.cancel(),st.classList.add("is-sweeping"),m=Pt.animate([{transform:"translate3d(-120%, 0, 0)",opacity:0},{transform:"translate3d(40%, 0, 0)",opacity:g?.55:.95,offset:.16},{transform:"translate3d(340%, 0, 0)",opacity:g?.45:.9,offset:.84},{transform:"translate3d(460%, 0, 0)",opacity:0}],{duration:i,easing:"cubic-bezier(0.22, 1, 0.36, 1)",fill:"none"}),m.onfinish=()=>{st.classList.remove("is-sweeping"),m=null},m.oncancel=()=>{st.classList.remove("is-sweeping"),m=null})},zt=()=>{if(P())return;const i=O.querySelector(".scanner-arc-draw");if(!i||typeof i.getTotalLength!="function")return;const g=i.getTotalLength();i.style.strokeDasharray=`${g}`,i.animate([{strokeDashoffset:g},{strokeDashoffset:0}],{duration:540,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})},mt=i=>{const g=Number(i.dataset.month),w=Number(i.dataset.level);if(Number.isNaN(g)||Number.isNaN(w))return;const v=st.getBoundingClientRect(),S=i.getBoundingClientRect(),$=(S.left+S.width/2-v.left)/v.width*100,k=Math.min(82,Math.max(18,$));Ot.className=`heatmap-tooltip__dot level-${w}`,Tt.textContent=U[g],_t.textContent=dt[w]??"Saver",G.style.left=`${k.toFixed(1)}%`,G.hidden=!1,G.classList.add("is-visible")},ot=()=>{G.classList.remove("is-visible"),G.hidden=!0},Yt=(i=!1)=>{if(P())return;Array.from(nt.querySelectorAll(".flight-item")).forEach((w,v)=>{if(w.animate([{opacity:0,transform:"translate3d(0, 8px, 0)"},{opacity:1,transform:"translate3d(0, 0, 0)"}],{duration:280,delay:v*45,easing:"cubic-bezier(0.22, 1, 0.36, 1)",fill:"backwards"}),i){const S=w.querySelector(".flight-row__pts");S&&S.dataset.targetText&&H(S,S.dataset.targetText,{duration:340,stagger:16,cycles:4,mode:"inline"})}})},Kt=i=>{if(P())return;const g=i.scrollHeight;i.style.overflow="hidden";const w=i.animate([{height:"0px",opacity:0,transform:"translate3d(0, -4px, 0)"},{height:`${g}px`,opacity:1,transform:"translate3d(0, 0, 0)"}],{duration:240,easing:"cubic-bezier(0.22, 1, 0.36, 1)"});w.onfinish=()=>{i.style.overflow=""},w.oncancel=()=>{i.style.overflow=""}},Ct=(i,g)=>{Lt.innerHTML=`
      <span class="legend-note">
        ${n!==null?`Showing ${U[n]}${g?" (no sample row — showing highlights)":""}`:`Best: ${i.bestMonthLabel[e]}`}
      </span>
      ${n!==null?'<button type="button" class="legend-clear font-mono" data-clear-month>All months</button>':'<span class="legend-scale font-mono"><i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i> Saver</span>'}
    `,Lt.querySelector("[data-clear-month]")?.addEventListener("click",()=>{a=!0,n=null,c=0,rt(i,12,!1),W(i,!0,!1),Q(`${l(i,e)} Saver windows found · ${i.scanDurationLabel}`,!1)})},rt=(i,g,w)=>{const v=i.heatmap[e],S=i.sampleFlights[e],$=n!==null&&S.filter(L=>L.monthIndex===n).length===0;gt.textContent=o?`${Math.round(g/12*100)}%`:i.scanDurationLabel,Y.innerHTML=v.map((L,b)=>{const N=b<g,D=n===b,T=L===0?18:L===1?38:L===2?66:96;return`
          <button
            type="button"
            class="heatmap-col ${D?"is-selected":""} ${N?"is-revealed":"is-scanning"}"
            data-month="${b}"
            data-level="${L}"
            title="${U[b]}: ${dt[L]}"
            aria-label="${U[b]}, ${dt[L]}"
            aria-pressed="${D}"
          >
            <span class="heatmap-track">
              <span class="heatmap-fill level-${L}" style="height: ${T}%"></span>
            </span>
            <span class="heatmap-label font-mono">${U[b][0]}</span>
          </button>
        `}).join(""),Array.from(Y.querySelectorAll(".heatmap-col")).forEach((L,b)=>{L.addEventListener("click",()=>{a=!0,n=n===b?null:b,c=0,rt(i,12,!1),W(i,!0,!1),Q(n!==null?`${U[b]} selected · ${dt[v[b]]}`:`${l(i,e)} Saver windows found · ${i.scanDurationLabel}`,!1);const N=Y.querySelector(`[data-month="${b}"]`);N&&(N.focus({preventScroll:!0}),mt(N))}),L.addEventListener("pointerenter",()=>mt(L)),L.addEventListener("focus",()=>mt(L)),L.addEventListener("blur",()=>ot()),w&&!P()&&L.querySelector(".heatmap-fill")?.animate([{transform:"scaleY(0.16)",opacity:.45},{transform:"scaleY(1)",opacity:1}],{duration:320,delay:b*22,easing:"cubic-bezier(0.34, 1.56, 0.64, 1)",fill:"backwards"})}),Ct(i,$)},W=(i,g,w)=>{const v=i.sampleFlights[e],S=n===null?v:v.filter(k=>k.monthIndex===n),$=S.length>0?S:v;nt.innerHTML=$.map((k,L)=>{const b=c===L;return`
          <div class="flight-item ${b?"is-open":""}">
            <button type="button" class="flight-row" data-flight="${L}" aria-expanded="${b}">
              <div class="flight-row__date font-mono">${k.date}</div>
              <div class="flight-row__main">
                <span class="flight-row__no">${k.flightNo}</span>
                ${k.badge?`<span class="flight-badge">${k.badge}</span>`:""}
              </div>
              <div class="flight-row__pts font-mono" data-target-text="${k.points}">${k.points}</div>
              <span class="flight-row__chevron">${z.chevron}</span>
            </button>
            ${b?`
              <div class="flight-drawer">
                <div class="flight-drawer__grid">
                  <div><span>Aircraft</span><strong>${k.aircraft}</strong></div>
                  <div><span>Duration</span><strong>${k.duration}</strong></div>
                  <div><span>Stops</span><strong>${k.stops}</strong></div>
                  <div><span>Taxes</span><strong class="font-mono">${k.taxes}</strong></div>
                </div>
                ${k.note?`<p class="flight-drawer__note">${z.check}<span>${k.note}</span></p>`:""}
              </div>
            `:""}
          </div>
        `}).join(""),nt.querySelectorAll("[data-flight]").forEach(k=>{k.addEventListener("click",()=>{a=!0;const L=Number(k.dataset.flight),b=c!==L;c=b?L:null,W(i,!1,!1);const N=nt.querySelector(`[data-flight="${L}"]`);if(N?.focus({preventScroll:!0}),b){const D=N?.parentElement?.querySelector(".flight-drawer");D&&Kt(D)}})}),g&&Yt(w)},X=(i={})=>{const{animateArc:g=!1,animateRows:w=!1,staggerBars:v=!1,softSweep:S=!1,flapRoute:$=!1,flapPrices:k=!1,scanProgress:L=12}=i,b=p();A.dataset.carrier=b.id,C.className=`tag ${b.tier==="Free"?"tag--free":"tag--pass"}`,C.textContent=b.tier==="Free"?"Free Forever":"Pass",F.forEach(D=>{const T=D.dataset.airline===s;D.classList.toggle("is-active",T),D.setAttribute("aria-selected",String(T)),D.tabIndex=T?0:-1}),$&&!P()?H(E,b.routeCode,{duration:420,stagger:24,cycles:5,mode:"inline"}):E.textContent=b.routeCode,B.textContent=`${b.program} · ${b.loginLabel}`,O.innerHTML=te(b),g&&zt(),R.disabled=o,R.classList.toggle("is-scanning",o),q.textContent=o?`Scanning ${L}/12`:"Run Scan",ut.forEach(D=>{const T=D.dataset.cabin,Mt=T===e;D.classList.toggle("is-active",Mt),D.setAttribute("aria-pressed",String(Mt)),D.textContent=h(b,T)});const N=`from ${b.lowestPoints[e]}`;($||k)&&!P()?H(kt,N,{duration:360,stagger:16,cycles:4,mode:"inline"}):kt.textContent=N,Q(`${l(b,e)} Saver windows found · ${b.scanDurationLabel}`,!1),ot(),rt(b,L,v),W(b,w,k),window.requestAnimationFrame(()=>J(!1)),S&&Ft(560,!0)},ht=()=>{u!==null&&(window.clearTimeout(u),u=null),d!==null&&(window.clearInterval(d),d=null),o=!1,R.disabled=!1,R.classList.remove("is-scanning"),q.textContent="Run Scan"},Et=(i=!1)=>{if(o)return;if(u!==null&&(window.clearTimeout(u),u=null),d!==null&&(window.clearInterval(d),d=null),P()){c=0,X({scanProgress:12});return}o=!0,n=null,ot();let g=0;const w=p(),v=l(w,e);R.disabled=!i,R.classList.add("is-scanning"),q.textContent="Scanning 0/12",Q("Connecting local tab…",!0),rt(w,0,!1),Ft(780,i),d=window.setInterval(()=>{g+=1;const $=Y.querySelectorAll(".heatmap-col")[g-1];$&&($.classList.add("is-revealed","is-pulsing"),$.classList.remove("is-scanning"),$.querySelector(".heatmap-fill")?.animate([{transform:"scaleY(0.14)",opacity:.45},{transform:"scaleY(1.08)",opacity:1,offset:.65},{transform:"scaleY(1)",opacity:1}],{duration:300,easing:"cubic-bezier(0.22, 1, 0.36, 1)"}),window.setTimeout(()=>$.classList.remove("is-pulsing"),260)),g===3?Q("Sweeping 12 months…",!0):g===10&&Q("Flagging Saver dates…",!0),q.textContent=`Scanning ${Math.min(g,12)}/12`,gt.textContent=`${Math.round(Math.min(g,12)/12*100)}%`,g>=12&&(d!==null&&window.clearInterval(d),d=null,window.setTimeout(()=>{o=!1,c=0,R.disabled=!1,R.classList.remove("is-scanning"),q.textContent="Run Scan",gt.textContent=w.scanDurationLabel,Q(`${v} Saver windows found · ${w.scanDurationLabel}`,!1),Ct(w,!1),W(w,!0,!i)},140))},52)};if(F.forEach((i,g)=>{i.addEventListener("click",()=>{a=!0;const w=i.dataset.airline;w!==s&&(ht(),s=w,n=null,c=0,X({animateArc:!0,animateRows:!0,staggerBars:!0,softSweep:!0,flapRoute:!0,flapPrices:!0}))}),i.addEventListener("keydown",w=>{let v=null;if(w.key==="ArrowRight"?v=(g+1)%F.length:w.key==="ArrowLeft"?v=(g-1+F.length)%F.length:w.key==="Home"?v=0:w.key==="End"&&(v=F.length-1),v===null)return;w.preventDefault(),a=!0;const S=F[v];ht(),s=S.dataset.airline,n=null,c=0,X({animateArc:!0,animateRows:!0,staggerBars:!0,softSweep:!0,flapRoute:!0,flapPrices:!0}),S.focus({preventScroll:!0})})}),ut.forEach(i=>{i.addEventListener("click",()=>{a=!0;const g=i.dataset.cabin;g!==e&&(ht(),e=g,n=null,c=0,X({animateRows:!0,staggerBars:!0,flapPrices:!0}))})}),Y.addEventListener("pointerleave",()=>{Y.contains(document.activeElement)||ot()}),R.addEventListener("click",()=>{a=!0,Et(!1)}),K.addEventListener("click",async()=>{a=!0;const i=x(p(),e);try{await navigator.clipboard.writeText(i)}catch{}r!==null&&window.clearTimeout(r);const g=K.querySelector(".mini-action__icon"),w=K.querySelector(".mini-action__label");g&&(g.innerHTML=z.check),w&&(w.textContent="Copied"),K.classList.add("is-copied"),P()||K.animate([{transform:"scale(0.94)"},{transform:"scale(1.04)",offset:.55},{transform:"scale(1)"}],{duration:240,easing:"cubic-bezier(0.34, 1.56, 0.64, 1)"}),r=window.setTimeout(()=>{g&&(g.innerHTML=z.copy),w&&(w.textContent="Copy"),K.classList.remove("is-copied"),r=null},1600)}),it.addEventListener("click",()=>{a=!0,f!==null&&window.clearTimeout(f),it.classList.add("is-flashed"),P()||it.animate([{transform:"scale(0.94)"},{transform:"scale(1)"}],{duration:180,easing:"cubic-bezier(0.22, 1, 0.36, 1)"}),f=window.setTimeout(()=>{it.classList.remove("is-flashed"),f=null},420);const i=p();jt(`milestery-${i.id}-${e}-preview.csv`,y(i,e))}),X({animateArc:!1,animateRows:!1,staggerBars:!1}),window.requestAnimationFrame(()=>J(!0)),"fonts"in document&&document.fonts.ready.then(()=>J(!0)),typeof ResizeObserver<"u"){const i=new ResizeObserver(()=>J(!0));i.observe(M),i.observe(j)}else window.addEventListener("resize",()=>J(!0),{passive:!0});P()||(u=window.setTimeout(()=>{u=null,!a&&!o&&Et(!0)},680))}const ae='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7"/></svg>',se='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5m0 0H6m5.5 0V10"/></svg>',ne='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 1.75 2.75 3.9v3.6c0 3.3 2.2 5.95 5.25 6.75 3.05-.8 5.25-3.45 5.25-6.75V3.9L8 1.75Z"/><path d="m5.75 8 1.5 1.5 3-3"/></svg>',$t=["virgin","qatar","qantas","flyingblue","singapore"];function ie(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function oe(t){const s=`spotlight-arc-${t.id}`,e=t.id==="qatar",n="M 28 34 Q 112 4 196 34";return`
    <div class="spotlight-route-viz" aria-hidden="true">
      <div class="spotlight-route-city font-mono">
        <strong class="split-flap" data-spot-origin>${t.origin}</strong>
        <span>${t.originCity}</span>
      </div>
      <svg class="spotlight-route-arc" viewBox="0 0 224 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="${n}" stroke="#D5CEC1" stroke-width="1" stroke-dasharray="3 3.5" stroke-linecap="round" />
        <path class="spotlight-arc-draw" id="${s}" d="${n}" stroke="#16624A" stroke-width="1.6" stroke-linecap="round" />
        ${e?`
              <circle cx="112" cy="19" r="3" fill="#FFFFFF" stroke="#16624A" stroke-width="1.4" />
              <text x="112" y="12" text-anchor="middle" fill="#16624A" font-family="IBM Plex Mono, monospace" font-size="7.5" font-weight="600" letter-spacing="0.06em">DOH</text>
            `:""}
        <circle class="spotlight-arc-ping" cx="28" cy="34" r="6" fill="none" stroke="#8FCBB3" stroke-width="1.15" />
        <circle cx="28" cy="34" r="3" fill="#16624A" />
        <circle class="spotlight-arc-ping spotlight-arc-ping--delay" cx="196" cy="34" r="6" fill="none" stroke="#8FCBB3" stroke-width="1.15" />
        <circle cx="196" cy="34" r="3" fill="#1E1B16" />
        <circle class="spotlight-arc-dot" r="2.6" fill="#8FCBB3" stroke="#16624A" stroke-width="1">
          <animateMotion dur="3.1s" repeatCount="indefinite">
            <mpath href="#${s}" />
          </animateMotion>
        </circle>
      </svg>
      <div class="spotlight-route-city spotlight-route-city--end font-mono">
        <strong class="split-flap" data-spot-dest>${t.destination}</strong>
        <span>${t.destinationCity}</span>
      </div>
    </div>
  `}function re(t){const s=window.location.hash.replace("#","");let e=$t.includes(s)?s:"virgin";const n=()=>V.find(l=>l.id===e)??V[0],c=l=>{const h=[...l.sampleFlights.business,...l.sampleFlights.premium,...l.sampleFlights.economy];return h.find(y=>l.id==="flyingblue"?y.badge==="Promo Reward":l.id==="qatar"?y.badge==="Qsuite":l.id==="qantas"?y.badge==="Classic Only":l.id==="singapore"?!!(y.badge&&y.badge.startsWith("Saver")):y.badge==="Upper Class")??h[0]};t.innerHTML=`
    <div class="spotlight-grid">
      <div class="spotlight-index has-indicator" role="tablist" aria-label="Supported airline modules" aria-orientation="vertical">
        <span class="spotlight-indicator" aria-hidden="true"></span>
        ${V.map((l,h)=>{const y=l.id===e;return`
            <button
              type="button"
              role="tab"
              id="spotlight-tab-${l.id}"
              class="spotlight-row ${y?"is-active":""}"
              aria-selected="${y}"
              aria-controls="spotlight-tabpanel"
              tabindex="${y?0:-1}"
              data-select-airline="${l.id}"
            >
              <span class="spotlight-row__num font-mono">0${h+1}</span>
              <span class="spotlight-row__text">
                <span class="spotlight-row__name">${l.name}</span>
                <span class="spotlight-row__sub">${l.program} · ${l.loginLabel}</span>
              </span>
              <span class="spotlight-row__right">
                <span class="tag ${l.tier==="Free"?"tag--free":"tag--pass"}">${l.tier}</span>
                <span class="spotlight-row__arrow" aria-hidden="true">${se}</span>
              </span>
            </button>
          `}).join("")}
      </div>

      <article class="spotlight-detail" id="spotlight-tabpanel" role="tabpanel" aria-labelledby="spotlight-tab-${e}">
        <div class="spotlight-detail__inner" data-detail-inner></div>
      </article>
    </div>
  `;const o=t.querySelector(".spotlight-index"),a=t.querySelector(".spotlight-indicator"),d=t.querySelector("#spotlight-tabpanel"),u=t.querySelector("[data-detail-inner]"),r=Array.from(t.querySelectorAll("[data-select-airline]")),f=(l=!1)=>{const h=r.find(A=>A.dataset.selectAirline===e);if(!h)return;const y=o.getBoundingClientRect(),x=h.getBoundingClientRect();x.height!==0&&(l&&(a.style.transition="none"),a.style.opacity="1",a.style.height=`${x.height}px`,a.style.transform=`translate3d(0, ${x.top-y.top}px, 0)`,l&&(a.offsetWidth,a.style.transition=""))},m=l=>{const h=n(),y=c(h);if(r.forEach(x=>{const A=x.dataset.selectAirline===e;x.classList.toggle("is-active",A),x.setAttribute("aria-selected",String(A)),x.tabIndex=A?0:-1}),d.setAttribute("aria-labelledby",`spotlight-tab-${h.id}`),u.innerHTML=`
      <div class="spotlight-detail__stub">
        <div class="spotlight-stub-meta">
          <span class="eyebrow"><span class="eyebrow-dot"></span>${h.program}</span>
          <span class="font-mono spotlight-login-chip">${h.loginRequired?"Signed-in Tab":"No Login Needed"}</span>
        </div>
        <h3 class="spotlight-detail__title">${h.name}</h3>
        <p class="spotlight-detail__tagline">${h.tagline}</p>
        ${oe(h)}
      </div>

      <hr class="perforation" />

      <div class="spotlight-detail__body">
        <p class="spotlight-detail__summary">${h.summary}</p>

        <div class="spotlight-metrics">
          <div class="spotlight-metric">
            <span class="font-mono">Sample Route</span>
            <strong class="font-mono" data-spot-route>${h.routeCode}</strong>
          </div>
          <div class="spotlight-metric">
            <span class="font-mono">From (Economy)</span>
            <strong class="font-mono" data-spot-lowest>${h.lowestPoints.economy}</strong>
          </div>
          <div class="spotlight-metric">
            <span class="font-mono">Login Required</span>
            <strong>${h.loginRequired?"Yes (local tab)":"No"}</strong>
          </div>
        </div>

        <div class="spotlight-preview-ticket">
          <div class="ticket-head">
            <span class="font-mono">${y.flightNo} · ${y.route}</span>
            ${y.badge?`<span class="tag tag--free">${y.badge}</span>`:""}
          </div>
          <div class="ticket-main">
            <div>
              <span class="ticket-sub">${y.date} · ${y.aircraft} · ${y.stops}</span>
            </div>
            <div class="ticket-price font-mono">
              <strong data-spot-price>${y.points}</strong>
              <span>+ ${y.taxes}</span>
            </div>
          </div>
        </div>

        <ul class="spotlight-features">
          ${h.highlights.map(x=>`<li><span class="check-icon">${ae}</span><span>${x}</span></li>`).join("")}
        </ul>

        <div class="spotlight-guardrail">
          <span class="guardrail-icon">${ne}</span>
          <div>
            <strong>${h.guardrailTitle}</strong>
            <p>${h.guardrailCopy}</p>
          </div>
        </div>

        <div class="spotlight-cta-row">
          ${h.tier==="Free"?`<a class="btn btn--primary" href="${St.chromeStore}" target="_blank" rel="noopener noreferrer">Try ${h.shortName} Free <svg class="arrow-ne" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4.5 11.5 11.5 4.5m0 0H6m5.5 0V10"/></svg></a>`:'<a class="btn btn--dark" href="/pricing/">Unlock with Founder’s Pass <svg class="arrow-e" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 8h10m0 0-3.5-3.5M13 8l-3.5 3.5"/></svg></a>'}
          <span class="spotlight-note font-mono">Illustrative sample row</span>
        </div>
      </div>
    `,window.requestAnimationFrame(()=>f(!1)),l&&!ie()){u.animate([{opacity:0,transform:"translate3d(0, 10px, 0)"},{opacity:1,transform:"translate3d(0, 0, 0)"}],{duration:300,easing:"cubic-bezier(0.22, 1, 0.36, 1)"});const x=u.querySelector(".spotlight-arc-draw");if(x&&typeof x.getTotalLength=="function"){const E=x.getTotalLength();x.style.strokeDasharray=`${E}`,x.animate([{strokeDashoffset:E},{strokeDashoffset:0}],{duration:560,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}const A=u.querySelector("[data-spot-origin]"),C=u.querySelector("[data-spot-dest]"),M=u.querySelector("[data-spot-route]"),I=u.querySelector("[data-spot-lowest]"),F=u.querySelector("[data-spot-price]");A&&H(A,h.origin,{duration:360,stagger:32,cycles:5,mode:"inline"}),C&&H(C,h.destination,{duration:400,stagger:32,cycles:5,mode:"inline"}),M&&H(M,h.routeCode,{duration:420,stagger:24,cycles:4,mode:"inline"}),I&&H(I,h.lowestPoints.economy,{duration:360,stagger:16,cycles:4,mode:"inline"}),F&&H(F,y.points,{duration:380,stagger:18,cycles:4,mode:"inline"}),u.querySelectorAll(".spotlight-features li").forEach((E,B)=>{E.animate([{opacity:0,transform:"translate3d(0, 6px, 0)"},{opacity:1,transform:"translate3d(0, 0, 0)"}],{duration:260,delay:70+B*40,easing:"cubic-bezier(0.22, 1, 0.36, 1)",fill:"backwards"})})}},p=(l,h=!1)=>{l!==e&&(e=l,history.replaceState(null,"",`#${l}`),m(!0),h&&r.find(y=>y.dataset.selectAirline===l)?.focus({preventScroll:!0}))};r.forEach((l,h)=>{l.addEventListener("click",()=>{const y=l.dataset.selectAirline;p(y,!1)}),l.addEventListener("keydown",y=>{let x=null;if(y.key==="ArrowDown"||y.key==="ArrowRight"?x=(h+1)%r.length:y.key==="ArrowUp"||y.key==="ArrowLeft"?x=(h-1+r.length)%r.length:y.key==="Home"?x=0:y.key==="End"&&(x=r.length-1),x===null)return;y.preventDefault();const A=r[x].dataset.selectAirline;p(A,!0)})}),window.addEventListener("hashchange",()=>{const l=window.location.hash.replace("#","");$t.includes(l)&&l!==e&&(e=l,m(!0))}),m(!1),window.requestAnimationFrame(()=>f(!0)),"fonts"in document&&document.fonts.ready.then(()=>f(!0)),typeof ResizeObserver<"u"?new ResizeObserver(()=>f(!0)).observe(o):window.addEventListener("resize",()=>f(!0),{passive:!0})}function le(){return`
    <svg class="atlas-svg" viewBox="0 0 640 248" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Abstract route arcs connecting India to London, Paris, Doha, New York, Singapore, and Sydney">
      <defs>
        <linearGradient id="atlas-paper-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FBFAF7" />
          <stop offset="100%" stop-color="#F4F1EA" />
        </linearGradient>
        <pattern id="atlas-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(38,34,25,0.06)" stroke-width="1" />
          <path d="M 0 0 L 2.5 0 M 0 0 L 0 2.5" fill="none" stroke="rgba(38,34,25,0.14)" stroke-width="0.9" />
        </pattern>
        <radialGradient id="atlas-origin-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#8FCBB3" stop-opacity="0.34" />
          <stop offset="55%" stop-color="#8FCBB3" stop-opacity="0.14" />
          <stop offset="100%" stop-color="#FBFAF7" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="atlas-arc-fade-forest" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#16624A" stop-opacity="0.55" />
          <stop offset="50%" stop-color="#16624A" stop-opacity="0.95" />
          <stop offset="100%" stop-color="#2D7D63" stop-opacity="0.72" />
        </linearGradient>
        <linearGradient id="atlas-frame-edge" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#E7E2D9" />
          <stop offset="50%" stop-color="rgba(22,98,74,0.22)" />
          <stop offset="100%" stop-color="#D5CEC1" />
        </linearGradient>
      </defs>

      <!-- Warm editorial paper drafting surface -->
      <rect width="640" height="248" fill="url(#atlas-paper-bg)" rx="6" />
      <rect width="640" height="248" fill="url(#atlas-grid)" rx="6" />
      <rect x="0.5" y="0.5" width="639" height="247" rx="5.5" stroke="url(#atlas-frame-edge)" stroke-width="1" />

      <!-- Corner editorial crosshair brackets -->
      <g stroke="rgba(22,98,74,0.28)" stroke-width="1" fill="none">
        <path d="M 10 20 L 10 10 L 20 10" />
        <path d="M 630 20 L 630 10 L 620 10" />
        <path d="M 10 228 L 10 238 L 20 238" />
        <path d="M 630 228 L 630 238 L 620 238" />
      </g>

      <!-- Elliptical latitude/longitude hairline graticule -->
      <g class="atlas-graticule" stroke="#D5CEC1" stroke-width="0.85">
        <ellipse cx="320" cy="126" rx="286" ry="98" opacity="0.75" />
        <ellipse cx="320" cy="126" rx="206" ry="98" opacity="0.55" />
        <ellipse cx="320" cy="126" rx="116" ry="98" opacity="0.5" />
        <line x1="320" y1="28" x2="320" y2="224" opacity="0.55" stroke-dasharray="2 4" />
        <line x1="22" y1="126" x2="618" y2="126" opacity="0.8" />
        <path d="M 52 78 Q 320 62 588 78" opacity="0.5" fill="none" />
        <path d="M 52 174 Q 320 190 588 174" opacity="0.5" fill="none" />
      </g>

      <!-- Subtle latitude tick labels -->
      <g fill="#7A7263" font-family="IBM Plex Mono, monospace" font-size="7.5" letter-spacing="0.06em" opacity="0.82">
        <text x="16" y="76">60°N</text>
        <text x="16" y="124">0°</text>
        <text x="16" y="176">30°S</text>
      </g>

      <!-- Origin ambient mint halo & delicate radar range rings -->
      <circle cx="388" cy="138" r="92" fill="url(#atlas-origin-glow)" />
      <g class="atlas-radar" fill="none" stroke-linecap="round">
        <circle class="atlas-radar-ring atlas-radar-ring--1" cx="388" cy="138" r="22" stroke="rgba(22,98,74,0.20)" stroke-width="0.95" />
        <circle class="atlas-radar-ring atlas-radar-ring--2" cx="388" cy="138" r="44" stroke="rgba(22,98,74,0.16)" stroke-width="0.85" stroke-dasharray="2 4" />
        <circle class="atlas-radar-ring atlas-radar-ring--3" cx="388" cy="138" r="68" stroke="rgba(22,98,74,0.11)" stroke-width="0.75" />
      </g>

      <!-- Solid hairline under-tracks for crisp architectural depth -->
      <g class="atlas-arc-tracks" fill="none" stroke-linecap="round">
        <path id="atlas-path-lhr" d="M 386 130 Q 286 24 214 78" stroke="rgba(38,34,25,0.14)" stroke-width="1.05" />
        <path id="atlas-path-cdg" d="M 386 130 Q 308 54 244 89" stroke="rgba(38,34,25,0.12)" stroke-width="0.95" />
        <path id="atlas-path-doh" d="M 386 138 Q 359 119 332 124" stroke="rgba(38,34,25,0.14)" stroke-width="1.05" />
        <path id="atlas-path-jfk" d="M 332 124 Q 204 8 88 86" stroke="rgba(38,34,25,0.14)" stroke-width="1.05" />
        <path id="atlas-path-sin" d="M 396 146 Q 438 164 470 166" stroke="rgba(27,54,93,0.18)" stroke-width="1.05" />
        <path id="atlas-path-syd" d="M 398 152 Q 492 126 558 188" stroke="rgba(38,34,25,0.14)" stroke-width="1" />
      </g>

      <!-- Animated dashed great-circle flight arcs -->
      <path class="atlas-arc arc-1" d="M 386 130 Q 286 24 214 78" stroke="url(#atlas-arc-fade-forest)" stroke-width="1.55" stroke-dasharray="4 5" stroke-linecap="round" />
      <path class="atlas-arc arc-2" d="M 386 130 Q 308 54 244 89" stroke="#2D7D63" stroke-width="1.2" stroke-dasharray="3 5" stroke-linecap="round" opacity="0.78" />
      <path class="atlas-arc arc-3" d="M 386 138 Q 359 119 332 124" stroke="#16624A" stroke-width="1.35" stroke-dasharray="3 4" stroke-linecap="round" />
      <path class="atlas-arc arc-3" d="M 332 124 Q 204 8 88 86" stroke="url(#atlas-arc-fade-forest)" stroke-width="1.55" stroke-dasharray="5 6" stroke-linecap="round" />
      <path class="atlas-arc arc-2" d="M 396 146 Q 438 164 470 166" stroke="#1B365D" stroke-width="1.35" stroke-dasharray="3 4.5" stroke-linecap="round" opacity="0.78" />
      <path class="atlas-arc arc-4" d="M 398 152 Q 492 126 558 188" stroke="#2D7D63" stroke-width="1.35" stroke-dasharray="4 5" stroke-linecap="round" opacity="0.82" />

      <!-- Travelling signal pulses (#16624A core + soft #8FCBB3 outer ring; hidden in reduced-motion) -->
      <g class="atlas-pulses">
        <g class="atlas-pulse-dot">
          <circle r="4.6" fill="rgba(143,203,179,0.52)" />
          <circle r="2.5" fill="#16624A" />
          <animateMotion dur="5.8s" repeatCount="indefinite" begin="0s">
            <mpath href="#atlas-path-lhr" />
          </animateMotion>
        </g>
        <g class="atlas-pulse-dot atlas-pulse-dot--soft">
          <circle r="4" fill="rgba(143,203,179,0.44)" />
          <circle r="2.1" fill="#2D7D63" />
          <animateMotion dur="6.8s" repeatCount="indefinite" begin="-2.2s">
            <mpath href="#atlas-path-cdg" />
          </animateMotion>
        </g>
        <g class="atlas-pulse-dot">
          <circle r="4.2" fill="rgba(143,203,179,0.48)" />
          <circle r="2.2" fill="#16624A" />
          <animateMotion dur="3.4s" repeatCount="indefinite" begin="-0.8s">
            <mpath href="#atlas-path-doh" />
          </animateMotion>
        </g>
        <g class="atlas-pulse-dot">
          <circle r="4.6" fill="rgba(143,203,179,0.52)" />
          <circle r="2.5" fill="#16624A" />
          <animateMotion dur="7.2s" repeatCount="indefinite" begin="-1.4s">
            <mpath href="#atlas-path-jfk" />
          </animateMotion>
        </g>
        <g class="atlas-pulse-dot atlas-pulse-dot--soft">
          <circle r="4" fill="rgba(27,54,93,0.28)" />
          <circle r="2.2" fill="#1B365D" />
          <animateMotion dur="4.2s" repeatCount="indefinite" begin="-1.6s">
            <mpath href="#atlas-path-sin" />
          </animateMotion>
        </g>
        <g class="atlas-pulse-dot atlas-pulse-dot--soft">
          <circle r="4.2" fill="rgba(143,203,179,0.46)" />
          <circle r="2.2" fill="#2D7D63" />
          <animateMotion dur="6.2s" repeatCount="indefinite" begin="-3.1s">
            <mpath href="#atlas-path-syd" />
          </animateMotion>
        </g>
      </g>

      <!-- Hub anchor node (DOH) -->
      <g class="atlas-node atlas-node--hub">
        <circle class="atlas-ping" cx="332" cy="124" r="7" fill="none" stroke="rgba(22,98,74,0.34)" stroke-width="0.95" />
        <circle class="atlas-core" cx="332" cy="124" r="3.1" fill="#FFFFFF" stroke="#16624A" stroke-width="1.5" />
        <rect x="315" y="133" width="34" height="15" rx="3" fill="#FFFFFF" stroke="#D5CEC1" stroke-width="0.85" />
        <text x="332" y="143.5" text-anchor="middle" fill="#1E1B16" font-family="IBM Plex Mono, monospace" font-size="8.5" font-weight="500" letter-spacing="0.06em">DOH</text>
      </g>

      <!-- Destination airport pins with crisp white IATA pill labels -->
      <g class="atlas-node">
        <circle class="atlas-ping" cx="88" cy="86" r="8" fill="none" stroke="rgba(22,98,74,0.32)" stroke-width="0.95" />
        <circle class="atlas-core" cx="88" cy="86" r="3.4" fill="#16624A" />
        <rect x="70" y="60" width="36" height="16" rx="3" fill="#FFFFFF" stroke="#D5CEC1" stroke-width="0.85" />
        <text x="88" y="71" text-anchor="middle" fill="#1E1B16" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="600" letter-spacing="0.06em">JFK</text>
      </g>

      <g class="atlas-node">
        <circle class="atlas-ping" cx="214" cy="78" r="8" fill="none" stroke="rgba(22,98,74,0.32)" stroke-width="0.95" />
        <circle class="atlas-core" cx="214" cy="78" r="3.4" fill="#16624A" />
        <rect x="196" y="52" width="36" height="16" rx="3" fill="#FFFFFF" stroke="#D5CEC1" stroke-width="0.85" />
        <text x="214" y="63" text-anchor="middle" fill="#1E1B16" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="600" letter-spacing="0.06em">LHR</text>
      </g>

      <g class="atlas-node">
        <circle class="atlas-ping" cx="244" cy="89" r="7" fill="none" stroke="rgba(45,125,99,0.28)" stroke-width="0.9" />
        <circle class="atlas-core" cx="244" cy="89" r="3" fill="#2D7D63" />
        <rect x="227" y="99" width="34" height="15" rx="3" fill="#FFFFFF" stroke="#D5CEC1" stroke-width="0.85" />
        <text x="244" y="109.5" text-anchor="middle" fill="#1E1B16" font-family="IBM Plex Mono, monospace" font-size="8.5" font-weight="500" letter-spacing="0.06em">CDG</text>
      </g>

      <g class="atlas-node">
        <circle class="atlas-ping" cx="470" cy="166" r="7" fill="none" stroke="rgba(27,54,93,0.34)" stroke-width="0.95" />
        <circle class="atlas-core" cx="470" cy="166" r="3.2" fill="#1B365D" />
        <rect x="453" y="176" width="34" height="15" rx="3" fill="#FFFFFF" stroke="#D5CEC1" stroke-width="0.85" />
        <text x="470" y="186.5" text-anchor="middle" fill="#1E1B16" font-family="IBM Plex Mono, monospace" font-size="8.5" font-weight="600" letter-spacing="0.06em">SIN</text>
      </g>

      <g class="atlas-node">
        <circle class="atlas-ping" cx="558" cy="188" r="8" fill="none" stroke="rgba(22,98,74,0.32)" stroke-width="0.95" />
        <circle class="atlas-core" cx="558" cy="188" r="3.4" fill="#16624A" />
        <rect x="540" y="198" width="36" height="16" rx="3" fill="#FFFFFF" stroke="#D5CEC1" stroke-width="0.85" />
        <text x="558" y="209" text-anchor="middle" fill="#1E1B16" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="600" letter-spacing="0.06em">SYD</text>
      </g>

      <!-- Primary Local Chrome Origin Node (India) -->
      <g class="atlas-origin">
        <circle class="atlas-origin__wave" cx="388" cy="138" r="14" fill="rgba(143,203,179,0.34)" stroke="rgba(22,98,74,0.42)" stroke-width="1" />
        <circle cx="388" cy="138" r="8.5" fill="#16624A" stroke="#FFFFFF" stroke-width="1.5" />
        <circle cx="388" cy="138" r="3" fill="#8FCBB3" />
        <rect x="401" y="117" width="116" height="31" rx="4" fill="#FFFFFF" stroke="rgba(22,98,74,0.30)" stroke-width="0.9" />
        <text x="411" y="130" fill="#1E1B16" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" letter-spacing="0.05em">DEL / BOM / BLR</text>
        <text x="411" y="142" fill="#16624A" font-family="IBM Plex Mono, monospace" font-size="7.8" font-weight="500" letter-spacing="0.06em">LOCAL TAB ORIGIN</text>
      </g>

      <!-- Corner coordinate stamps -->
      <text x="20" y="24" fill="#5B5548" font-family="IBM Plex Mono, monospace" font-size="8.8" font-weight="500" letter-spacing="0.08em">LIVE SESSION GRAPH · ZERO PROXY</text>
      <text x="620" y="24" text-anchor="end" fill="#16624A" font-family="IBM Plex Mono, monospace" font-size="8.8" font-weight="600" letter-spacing="0.08em">DIRECT ⇄</text>

      <!-- Bottom status bar inside atlas -->
      <g fill="#7A7263" font-family="IBM Plex Mono, monospace" font-size="7.5" letter-spacing="0.06em">
        <text x="20" y="232">05 CORRIDORS · LIVE TAB</text>
        <text x="620" y="232" text-anchor="end">ZERO REMOTE SCRAPE</text>
      </g>
    </svg>
  `}function Bt(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function ce(t){const s=t.querySelector("[data-play-walkthrough]"),e=t.querySelector(".walkthrough-stage");if(!s||!e)return;const n=s.querySelector(".walkthrough-play__circle");if(n&&!n.querySelector(".walkthrough-play__ring")){const o=document.createElement("span");o.className="walkthrough-play__ring",o.setAttribute("aria-hidden","true");const a=document.createElement("span");a.className="walkthrough-play__ring walkthrough-play__ring--delayed",a.setAttribute("aria-hidden","true"),n.prepend(o,a)}if(n){let o=0;s.addEventListener("pointermove",a=>{if(Bt()||a.pointerType==="touch")return;const d=s.getBoundingClientRect(),u=(a.clientX-(d.left+d.width/2))/d.width*14,r=(a.clientY-(d.top+d.height/2))/d.height*10,f=Math.max(-6,Math.min(6,u)),m=Math.max(-5,Math.min(5,r));window.cancelAnimationFrame(o),o=window.requestAnimationFrame(()=>{n.style.setProperty("--wt-mx",`${f.toFixed(1)}px`),n.style.setProperty("--wt-my",`${m.toFixed(1)}px`)})}),s.addEventListener("pointerleave",()=>{window.cancelAnimationFrame(o),n.style.setProperty("--wt-mx","0px"),n.style.setProperty("--wt-my","0px")})}let c=!1;s.addEventListener("click",o=>{if(c)return;c=!0,s.disabled=!0;const a=document.createElement("iframe");if(a.src=`https://www.youtube-nocookie.com/embed/${St.youtubeId}?rel=0&autoplay=1`,a.title="Milestery product walkthrough inside desktop Chrome",a.allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",a.allowFullscreen=!0,a.className="walkthrough-iframe",t.classList.add("is-playing"),e.classList.add("is-playing"),Bt()){e.replaceChildren(a);return}const d=e.getBoundingClientRect(),u=document.createElement("span");u.className="walkthrough-ripple",u.setAttribute("aria-hidden","true");const r=o.clientX?o.clientX-d.left:d.width/2,f=o.clientY?o.clientY-d.top:d.height/2;u.style.left=`${r}px`,u.style.top=`${f}px`,e.appendChild(u),u.animate([{transform:"translate(-50%, -50%) scale(0.2)",opacity:.6},{transform:"translate(-50%, -50%) scale(12)",opacity:0}],{duration:540,easing:"cubic-bezier(0.22, 1, 0.36, 1)"}).onfinish=()=>u.remove(),a.style.opacity="0",e.prepend(a);let m=!1;const p=()=>{if(m)return;m=!0,a.animate([{opacity:0},{opacity:1}],{duration:320,easing:"cubic-bezier(0.22, 1, 0.36, 1)",fill:"forwards"});const l=s.animate([{opacity:1,transform:"scale(1)"},{opacity:0,transform:"scale(1.03)"}],{duration:280,easing:"cubic-bezier(0.4, 0, 1, 1)",fill:"forwards"});l.onfinish=()=>{s.remove()}};a.addEventListener("load",p,{once:!0}),window.setTimeout(p,420)})}const wt="https://payments.cashfree.com/forms/milestery-founder",de="https://payments.cashfree.com/forms/milestery-annual",pe="https://nlzywxazddndmjgrplle.supabase.co/functions/v1/pass-stats",vt="milestery_ref",bt="milestery_ref_v1",ue=336*60*60*1e3;function xt(t){return typeof t!="string"?"":t.trim().replace(/[^a-zA-Z0-9_-]/g,"").slice(0,50)}function ge(){try{const t=new URLSearchParams(window.location.search),s=xt(t.get("ref")||t.get("utm_source")||"");if(s){try{localStorage.setItem(bt,JSON.stringify({ref:s,savedAt:Date.now()}))}catch{}try{sessionStorage.setItem(vt,s)}catch{}return s}try{const e=localStorage.getItem(bt);if(e){const n=JSON.parse(e),c=xt(n?.ref),o=Number(n?.savedAt),a=Date.now()-o;if(c&&Number.isFinite(o)&&a>=0&&a<ue){try{sessionStorage.setItem(vt,c)}catch{}return c}localStorage.removeItem(bt)}}catch{}return xt(sessionStorage.getItem(vt)||"")}catch{return""}}function me(){const t=window.location.pathname;return(t==="/"||t.endsWith("/index.html")||t==="/index.html")&&window.location.hash==="#pricing"?(window.location.replace(`pricing/${window.location.search}`),!0):!1}function he(t,s){if(!t||!t.startsWith("https://"))return"/contact";if(!s)return t;try{const e=new URL(t);return e.searchParams.set("utm_source",s),e.toString()}catch{const e=t.includes("?")?"&":"?";return`${t}${e}utm_source=${encodeURIComponent(s)}`}}function pt(t,s){const e=he(t,s),n=document.getElementById("btn-buy-pass");n&&(n.href=e),document.querySelectorAll("[data-checkout-link]").forEach(c=>{c.href=e})}async function fe(t){const s=document.getElementById("hero-status-pill"),e=document.getElementById("hero-status-text"),n=document.getElementById("hero-price-cta"),c=document.getElementById("pass-card-kicker"),o=document.getElementById("pass-card-title"),a=document.getElementById("pass-card-price"),d=document.getElementById("pass-card-anchor"),u=document.getElementById("pass-card-ribbon-meta"),r=document.getElementById("founder-progress-wrap"),f=document.getElementById("founder-progress-track"),m=document.getElementById("founder-progress-fill"),p=document.getElementById("founder-counter-text"),l=document.getElementById("btn-buy-pass"),h=document.getElementById("metric-pass-price");pt(wt,t);try{const y=new AbortController,x=window.setTimeout(()=>y.abort(),5e3),A=await fetch(pe,{method:"GET",headers:{Accept:"application/json"},signal:y.signal});if(window.clearTimeout(x),!A.ok)throw new Error(`HTTP ${A.status}`);const C=await A.json();if(C&&C.founderOpen===!1){if(s&&s.classList.add("is-standard"),e&&(e.textContent="ANNUAL PASS · ₹2,499/YR · ALL 5 AIRLINES INCLUDED"),n&&(n.textContent="See Pricing — ₹2,499/yr"),h&&(h.textContent="₹2,499",h.dataset.countTo="2499"),c&&(c.textContent="Annual Software Pass"),o&&(o.textContent="Milestery Annual Pass"),a&&(a.textContent="₹2,499"),d&&(d.style.display="none"),u&&(u.textContent="All 5 Airlines · ₹2,499/yr"),r&&(r.style.display="none"),l){const B=l.querySelector("span");B?B.textContent="Get Annual Pass — ₹2,499/yr":l.textContent="Get Annual Pass — ₹2,499/yr"}pt(de,t);return}const M=C?.founderOpen===!0,I=Number(C?.claimed),F=Number(C?.total),E=Number(C?.remaining);if(M&&Number.isFinite(I)&&Number.isFinite(F)&&Number.isFinite(E)&&F>0){const B=Math.max(0,Math.min(F,Math.round(I))),O=Math.max(0,Math.min(F,Math.round(E))),R=Math.max(0,Math.min(100,Math.round(B/F*100)));e&&(e.textContent=`FOUNDER’S PASS · ${O} OF ${F} SPOTS LEFT AT ₹1,499/YR`),u&&(u.textContent=`${O} of ${F} Left · ₹1,499/yr`),m&&window.requestAnimationFrame(()=>{m.style.width=`${R}%`}),p&&(p.textContent=`${B} of ${F} Founder’s Passes claimed · ${O} left at ₹1,499/yr`),pt(wt,t);return}throw new Error("Incomplete pass-stats payload")}catch{e&&(e.textContent="FOUNDER’S PASS · LIMITED TO FIRST 100 AT ₹1,499/YR"),f&&(f.style.display="none"),p&&(p.textContent="Limited to first 100 Founder’s Passes"),pt(wt,t)}}const et=window.matchMedia("(prefers-reduced-motion: reduce)"),ye=window.matchMedia("(hover: hover) and (pointer: fine)");function we(){const t=document.getElementById("site-header"),s=document.getElementById("scroll-progress"),e=document.getElementById("menu-toggle"),n=document.getElementById("mobile-drawer"),c=document.querySelector(".closing-art img"),o=r=>{!n||!e||(n.classList.toggle("is-open",r),e.setAttribute("aria-expanded",String(r)))};e&&n&&(e.addEventListener("click",()=>{o(!n.classList.contains("is-open"))}),n.querySelectorAll("a").forEach(r=>{r.addEventListener("click",()=>o(!1))}),document.addEventListener("keydown",r=>{r.key==="Escape"&&n.classList.contains("is-open")&&(o(!1),e.focus())}),document.addEventListener("click",r=>{if(!n.classList.contains("is-open"))return;const f=r.target;f&&!n.contains(f)&&!e.contains(f)&&o(!1)}));let a=!1;const d=()=>{a=!1;const r=window.scrollY;if(t&&t.classList.toggle("is-scrolled",r>10),s){const f=document.documentElement.scrollHeight-window.innerHeight,m=f>0?Math.min(1,Math.max(0,r/f)):0;s.style.transform=`scaleX(${m.toFixed(4)})`}if(c)if(et.matches)c.style.transform="";else{const m=c.parentElement?.getBoundingClientRect();if(m&&m.top<window.innerHeight&&m.bottom>0){const l=((window.innerHeight-m.top)/(window.innerHeight+m.height)-.5)*20;c.style.transform=`translate3d(0, ${l.toFixed(2)}px, 0) scale(1.05)`}}},u=()=>{a||(a=!0,window.requestAnimationFrame(d))};window.addEventListener("scroll",u,{passive:!0}),window.addEventListener("resize",u,{passive:!0}),d()}function ve(){const t=document.querySelector(".site-nav"),s=t?.querySelector(".nav-indicator");if(!t||!s)return;const e=Array.from(t.querySelectorAll(".nav-link"));if(e.length===0)return;const n=t.querySelector(".nav-link.is-active")??null,c=d=>{if(!d){t.style.setProperty("--nav-indicator-w","0px"),t.classList.remove("has-indicator");return}const u=t.getBoundingClientRect(),r=d.getBoundingClientRect();if(u.width===0||r.width===0)return;const f=r.left-u.left;t.style.setProperty("--nav-indicator-x",`${f.toFixed(1)}px`),t.style.setProperty("--nav-indicator-w",`${r.width.toFixed(1)}px`),t.classList.add("has-indicator")};t.dataset.ready="false",c(n),window.requestAnimationFrame(()=>{window.requestAnimationFrame(()=>{t.dataset.ready="true"})}),e.forEach(d=>{d.addEventListener("pointerenter",()=>c(d)),d.addEventListener("focus",()=>c(d))}),t.addEventListener("pointerleave",()=>c(n)),t.addEventListener("focusout",d=>{const u=d.relatedTarget;(!u||!t.contains(u))&&c(n)}),document.getElementById("header-capsule")?.addEventListener("transitionend",d=>{(d.propertyName==="max-width"||d.propertyName==="padding-inline")&&c(n)});let a=0;window.addEventListener("resize",()=>{window.cancelAnimationFrame(a),a=window.requestAnimationFrame(()=>{t.dataset.ready="false",c(n),window.requestAnimationFrame(()=>{t.dataset.ready="true"})})},{passive:!0}),document.fonts&&"ready"in document.fonts&&document.fonts.ready.then(()=>c(n)).catch(()=>{})}function be(){if(et.matches||!ye.matches)return;let t=null,s=0,e=0,n=0;const c=()=>{if(s=0,!t)return;const o=t.getBoundingClientRect();t.style.setProperty("--mx",`${(e-o.left).toFixed(1)}px`),t.style.setProperty("--my",`${(n-o.top).toFixed(1)}px`)};document.addEventListener("pointermove",o=>{const d=o.target?.closest("[data-spotlight], .spotlight-card")??null;d!==t&&(t?.classList.remove("is-spotlight-active"),t=d,t?.classList.add("is-spotlight-active")),t&&(e=o.clientX,n=o.clientY,s||(s=window.requestAnimationFrame(c)))},{passive:!0}),document.addEventListener("pointerleave",()=>{t?.classList.remove("is-spotlight-active"),t=null})}function xe(){const t=Array.from(document.querySelectorAll("[data-count-to]"));if(t.length===0||et.matches)return;const s=(a,d)=>{const u=a.decimals>0?d.toFixed(a.decimals):String(Math.round(d)),[r,f]=u.split(".");let m=r;return a.pad>0&&r.length<a.pad?m=r.padStart(a.pad,"0"):a.useGrouping&&(m=Number(r).toLocaleString("en-US")),`${a.prefix}${m}${f!==void 0?`.${f}`:""}${a.suffix}`},e=[];if(t.forEach(a=>{const d=(a.dataset.countTo??"").replace(/,/g,"").trim(),u=Number(d);if(!Number.isFinite(u)||u<=0)return;const f=(a.textContent?.trim()??"").match(/^([^\d\-]*)([\d,]+(?:\.\d+)?)(.*)$/),m=f?.[2]??"",p=m.replace(/,/g,""),l=a.dataset.countPrefix??f?.[1]??"",h=a.dataset.countSuffix??f?.[3]??"",y=d.includes(".")?d.split(".")[1].length:0,x=a.dataset.countDecimals!==void 0?Number(a.dataset.countDecimals):y,A=p.length>1&&p.startsWith("0")&&!p.includes(".")?p.length:0,C=a.dataset.countPad!==void 0?Number(a.dataset.countPad):A,M=m.includes(",");e.push({el:a,target:u,decimals:x,prefix:l,suffix:h,pad:C,useGrouping:M,started:!1})}),e.length===0)return;const n=a=>{if(a.started)return;a.started=!0;const d=a.target>=100?780:620,u=performance.now(),r=f=>{const m=Math.min(1,(f-u)/d),p=1-Math.pow(1-m,3);a.el.textContent=s(a,a.target*p),m<1?window.requestAnimationFrame(r):a.el.textContent=s(a,a.target)};window.requestAnimationFrame(r)};if(!("IntersectionObserver"in window)){e.forEach(n);return}const c=new Map(e.map(a=>[a.el,a])),o=new IntersectionObserver(a=>{a.forEach(d=>{if(!d.isIntersecting)return;const u=c.get(d.target);u&&n(u),o.unobserve(d.target)})},{threshold:.2});e.forEach(a=>{const d=a.el.getBoundingClientRect();d.top<window.innerHeight*.96&&d.bottom>0?n(a):o.observe(a.el)})}function Se(){const t=document.getElementById("faq-search");t&&document.addEventListener("keydown",s=>{if(s.key!=="/"||s.ctrlKey||s.metaKey||s.altKey)return;const e=document.activeElement;if(e){const n=e.tagName;if(n==="INPUT"||n==="TEXTAREA"||n==="SELECT"||e.isContentEditable)return}s.preventDefault(),t.focus({preventScroll:!1}),t.select()})}function ke(){const t=document.querySelectorAll("[data-faq-filter]"),s=document.getElementById("faq-search"),e=Array.from(document.querySelectorAll("[data-faq-cat]")),n=document.getElementById("faq-count"),c=document.getElementById("faq-empty"),o=document.getElementById("faq-reset");if(e.length===0)return;const a=new WeakMap,d=new WeakMap,u=p=>{a.get(p)?.cancel(),d.get(p)?.cancel(),a.delete(p),d.delete(p),p.classList.remove("is-animating"),p.style.height="",p.style.overflow="";const l=p.querySelector(".faq-answer");l&&(l.style.opacity="",l.style.transform="")};e.forEach(p=>{const l=p.querySelector("summary");l&&l.addEventListener("click",h=>{if(et.matches||typeof p.animate!="function")return;h.preventDefault();const y=p.querySelector(".faq-answer"),x=p.open,A=p.getBoundingClientRect().height;if(u(p),p.classList.add("is-animating"),p.style.overflow="clip",x){const C=l.getBoundingClientRect().height,M=p.animate([{height:`${A}px`},{height:`${C}px`}],{duration:220,easing:"cubic-bezier(0.4, 0, 1, 1)"});if(a.set(p,M),y){const I=y.animate([{opacity:1,transform:"translate3d(0, 0, 0)"},{opacity:0,transform:"translate3d(0, -4px, 0)"}],{duration:150,easing:"ease-out",fill:"forwards"});d.set(p,I)}M.onfinish=()=>{p.open=!1,u(p)}}else{p.open=!0;const C=p.getBoundingClientRect().height,M=p.animate([{height:`${A}px`},{height:`${C}px`}],{duration:290,easing:"cubic-bezier(0.22, 1, 0.36, 1)"});if(a.set(p,M),y){const I=y.animate([{opacity:0,transform:"translate3d(0, 6px, 0)"},{opacity:1,transform:"translate3d(0, 0, 0)"}],{duration:260,easing:"cubic-bezier(0.22, 1, 0.36, 1)",fill:"forwards"});d.set(p,I)}M.onfinish=()=>{u(p)}}})});let r="all",f="";const m=()=>{const p=f.trim().toLowerCase();let l=0;e.forEach(h=>{const y=r==="all"||h.dataset.faqCat===r,x=p===""||(h.textContent?.toLowerCase().includes(p)??!1),A=y&&x;A||(u(h),h.open=!1),h.hidden=!A,A&&(l+=1)}),n&&(n.textContent=`Showing ${l} of ${e.length}`),c&&(c.hidden=l>0)};t.forEach(p=>{p.addEventListener("click",()=>{r=p.dataset.faqFilter??"all",t.forEach(l=>{const h=l===p;l.classList.toggle("is-active",h),l.setAttribute("aria-pressed",String(h))}),m()})}),s?.addEventListener("input",()=>{f=s.value,m()}),o?.addEventListener("click",()=>{r="all",f="",s&&(s.value=""),t.forEach(p=>{const l=p.dataset.faqFilter==="all";p.classList.toggle("is-active",l),p.setAttribute("aria-pressed",String(l))}),m(),s?.focus()}),m()}function Le(){const t=Array.from(document.querySelectorAll(".reveal, .stagger-grid"));if(t.length===0)return;const s=r=>!!r.closest(".hero-band, .page-hero"),e=(r,f=!1)=>{f&&r.classList.add("is-instant"),r.classList.remove("is-pending"),r.classList.add("is-visible"),f&&window.requestAnimationFrame(()=>{window.requestAnimationFrame(()=>r.classList.remove("is-instant"))})};if(et.matches||!("IntersectionObserver"in window)){t.forEach(r=>e(r,!0));return}const n=new Set,c=window.innerHeight*.96;if(t.forEach(r=>{s(r)||r.getBoundingClientRect().top<=c?e(r,!0):(r.classList.add("is-pending"),n.add(r))}),n.size===0)return;const o=new IntersectionObserver(r=>{r.forEach(f=>{if(!f.isIntersecting)return;const m=f.target;e(m,!1),n.delete(m),o.unobserve(m)})},{rootMargin:"80px 0px -16px 0px",threshold:.01});n.forEach(r=>o.observe(r));const a=(r=!1)=>{if(n.size===0)return;const f=window.innerHeight;n.forEach(m=>{const p=m.getBoundingClientRect();if(s(m)||p.top<f*1.02||p.bottom<=f){const l=r&&p.bottom<=f*1.05;e(m,l),n.delete(m),o.unobserve(m)}})};let d=0;const u=(r=!1)=>{d||(d=window.requestAnimationFrame(()=>{d=0,a(r)}))};window.addEventListener("scroll",()=>u(!0),{passive:!0}),window.addEventListener("resize",()=>u(!0),{passive:!0}),window.addEventListener("hashchange",()=>{a(!0),window.requestAnimationFrame(()=>a(!0))}),window.addEventListener("pageshow",()=>a(!0)),window.addEventListener("keydown",r=>{(r.key==="Home"||r.key==="PageUp"||r.key==="End"||r.key==="PageDown")&&(a(!0),window.requestAnimationFrame(()=>a(!0)),window.setTimeout(()=>a(!0),140))}),window.setTimeout(()=>a(!0),450),window.setTimeout(()=>a(!0),1e3)}function It(){const t=ge();if(me())return;we(),ve();const s=document.getElementById("hero-scanner");s&&ee(s);const e=document.getElementById("route-atlas-svg");e&&(e.innerHTML=le());const n=document.getElementById("airline-spotlight");n&&re(n);const c=document.getElementById("walkthrough-card");c&&ce(c),ke(),Se(),Gt(),be(),xe(),Le(),fe(t)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",It,{once:!0}):It();
