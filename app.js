const h = document.getElementById('h');
const m = document.getElementById('m');
const s = document.getElementById('s');
const digital = document.getElementById('digital');
const dateEl = document.getElementById('date');
const tz = document.getElementById('timezone');


function nowInZone(zone) {
const now = new Date();
if (zone === 'local') return now;
return new Date(now.toLocaleString('en-US', { timeZone: zone }));
}


function update() {
const d = nowInZone(tz.value);


const hr = d.getHours();
const min = d.getMinutes();
const sec = d.getSeconds();


h.style.transform = `translateX(-50%) rotate(${(hr % 12) * 30 + min * 0.5}deg)`;
m.style.transform = `translateX(-50%) rotate(${min * 6}deg)`;
s.style.transform = `translateX(-50%) rotate(${sec * 6}deg)`;


digital.textContent = d.toLocaleTimeString();
dateEl.textContent = d.toDateString();
}


setInterval(update, 1000);
update();