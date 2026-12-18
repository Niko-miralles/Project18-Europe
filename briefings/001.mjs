import process from 'node:process';

const SITE = 'https://project18.eu';
const CALENDAR_URL = 'https://calendar.app.google/HxAFZcACa5ZDeQwA8';
const PARTNERS_URL = `${SITE}/sponsors`;
const IMG = `${SITE}/briefing`;

const SUBJECT = 'From launching rockets at 14 to putting AI in orbit at 16';
const PREHEADER = 'The Friday Briefing #001: Federico Fassio, 16, wants satellites to send ships an answer, not raw data.';

const SANS = "Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const INK = '#111111';
const BODY = '#3a3a3a';
const MUTED = '#86827a';
const PAPER = '#f4f1ea';
const CARD = '#faf8f3';
const LINE = '#e8e3d8';

const p = text => `<p class="p" style="margin:0 0 24px;font-family:${SANS};font-size:17px;line-height:1.75;color:${BODY}">${text}</p>`;
const label = text =>
  `<p style="margin:52px 0 10px;font-family:${SANS};font-size:11px;font-weight:600;letter-spacing:2.4px;text-transform:uppercase;color:${MUTED}">${text}</p>`;
const h2 = text =>
  `<h2 class="h2" style="margin:0 0 20px;font-family:${SANS};font-size:25px;line-height:1.25;font-weight:700;letter-spacing:-0.5px;color:${INK}">${text}</h2>`;
const spacer = h => `<div style="height:${h}px;line-height:${h}px;font-size:0">&nbsp;</div>`;

const photo = (file, alt, caption, ratio) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 32px"><tr><td align="center">
<img src="${IMG}/${file}" width="520" height="${Math.round(520 * ratio)}" alt="${alt}" style="display:block;margin:0 auto;width:100%;max-width:520px;height:auto;border:0;border-radius:10px">
</td></tr><tr><td align="center" style="padding-top:10px;font-family:${SANS};font-size:13px;line-height:1.5;color:${MUTED}">${caption}</td></tr></table>`;

const quote = text => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 32px"><tr>
<td style="border-left:3px solid ${INK};padding:2px 0 2px 20px;font-family:${SANS};font-size:21px;line-height:1.45;font-weight:600;letter-spacing:-0.3px;color:${INK}">${text}</td></tr></table>`;

const milestone = (age, text, last) => `<tr>
<td valign="top" width="64" style="padding-right:12px;padding-left:0;padding-top:0;padding-bottom:${last ? 0 : 16}px;font-family:${SANS};font-size:22px;line-height:1.1;font-weight:700;letter-spacing:-0.5px;color:${INK}">${age}</td>
<td valign="top" style="padding:3px 0 ${last ? 0 : 16}px;font-family:${SANS};font-size:15px;line-height:1.55;color:${BODY}">${text}</td></tr>`;

const metric = (value, text) => `<td valign="top" width="33%" align="center" style="padding:18px 6px">
<div style="font-family:${SANS};font-size:26px;line-height:1;font-weight:700;letter-spacing:-0.8px;color:${INK}">${value}</div>
<div style="padding-top:8px;font-family:${SANS};font-size:12px;line-height:1.4;color:${MUTED}">${text}</div></td>`;

const stat = (value, text) => `<td valign="top" width="50%" style="padding:10px 10px 10px 0;font-family:${SANS};font-size:13px;line-height:1.45;color:${MUTED}">
<strong style="color:${INK};font-weight:600">${value}</strong> ${text}</td>`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only">
<title>${SUBJECT}</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
a{color:${INK}}
@media (max-width:620px){
  .outer{padding:0!important}
  .card{border-radius:0!important}
  .pad{padding-left:24px!important;padding-right:24px!important}
  .title{font-size:31px!important;letter-spacing:-0.9px!important}
  .p{font-size:17px!important;line-height:1.7!important}
  .h2{font-size:23px!important}
}
</style></head>
<body style="margin:0;padding:0;background:${PAPER};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${PAPER}">${PREHEADER}${'&#847;&zwnj;&nbsp;'.repeat(60)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${PAPER}" style="background:${PAPER}"><tr><td class="outer" align="center" style="padding:32px 12px 48px">
<table class="card" role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden">

<tr><td class="pad" bgcolor="#050505" style="background:#050505;padding:34px 40px 32px">
  <table role="presentation" cellpadding="0" cellspacing="0"><tr>
    <td valign="middle" style="padding-right:12px"><img src="${SITE}/email-logo.png" width="56" height="25" alt="" style="display:block;border:0;width:56px;height:25px"></td>
    <td valign="middle" style="font-family:${SANS};font-size:11px;font-weight:600;letter-spacing:3.5px;color:#ffffff">PROJECT18 EUROPE</td>
  </tr></table>
  <div style="padding-top:28px;font-family:${SANS};font-size:34px;line-height:1.1;font-weight:700;letter-spacing:-1px;color:#ffffff">The Friday Briefing</div>
  <div style="padding-top:12px;font-family:${SANS};font-size:13px;color:#9a968e">Friday, December 18, 2026 &nbsp;·&nbsp; Issue 001</div>
</td></tr>

<tr><td class="pad" style="padding:44px 40px 12px">
  <h1 class="title" style="margin:0 0 16px;font-family:${SANS};font-size:38px;line-height:1.12;font-weight:800;letter-spacing:-1.2px;color:${INK}">From launching rockets at 14 to putting AI in orbit at 16</h1>
  <p style="margin:0 0 18px;font-family:${SANS};font-size:18px;line-height:1.55;color:${MUTED}">Federico Fassio wants satellites to tell ships where to go, not just send pictures home.</p>
  <p style="margin:0 0 28px;font-family:${SANS};font-size:13px;font-weight:600;letter-spacing:0.4px;color:${INK}">3 min read</p>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;line-height:1px;font-size:0;background:${LINE}">&nbsp;</td></tr></table>
  ${spacer(32)}
  ${p('Welcome to the first Project18 Friday Briefing.')}
  ${p('Every Friday, I’ll introduce you to one exceptional European founder under 18: what they’re building, what they’ve already shipped, and why I think they’re worth your attention.')}
  ${p(`<strong style="color:${INK}">One founder. Three minutes. Every Friday.</strong>`)}

  ${photo('001-esa-hackathon.jpg', 'Federico and the IceRoute team at ESA', 'The IceRoute team at ESA Φ-lab in Frascati.', 668 / 1120)}

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${CARD}" style="background:${CARD};border:1px solid ${LINE};border-radius:12px"><tr><td style="padding:24px 22px">
    <div style="font-family:${SANS};font-size:12px;font-weight:700;letter-spacing:2.6px;color:${INK}">FEDERICO FASSIO</div>
    <div style="padding:6px 0 22px;font-family:${SANS};font-size:14px;color:${MUTED}">16 &nbsp;·&nbsp; Turin, Italy &nbsp;·&nbsp; Space Eagle</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      ${milestone('14', 'Builds his first rocket, at his desk.')}
      ${milestone('15', 'Designs Seeker-One in simulation, the first rocket of his Seeker programme.')}
      ${milestone('16', '1st place at ESA Φ-lab’s EO Makerspace Hackathon with IceRoute.')}
      ${milestone('Now', 'Egida, built on IceRoute, is selected by Silicon Valley Study Tour.', true)}
    </table>
  </td></tr></table>

  ${label('The problem')}
  ${h2('Ice charts arrive hours late')}
  ${p('The Arctic is a map that won’t sit still. Sea ice shifts from week to week, so the shortest line on the chart is rarely the route a ship can actually take.')}
  ${p('Ships rely on ice charts built from satellite radar. But today the satellite sees the ice, sends tens of megabytes of raw data to the ground, and the scene is processed there. By the time the chart reaches the bridge, it’s hours old.')}

  ${label('What he’s building')}
  ${h2('Send the answer, not the data')}
  ${p('Federico’s project, IceRoute, moves that step into orbit. A 2 MB neural network runs on the satellite, reads the radar scene and maps the ice. It then applies the IMO’s POLARIS rules to work out where a specific ship is allowed to go, and computes the fastest legal route.')}
  ${p(`Instead of 55 MB of radar, the satellite sends down 148 KB: the ice map and the route. <strong style="color:${INK}">The route alone is 431 bytes.</strong>`)}
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${LINE};border-bottom:1px solid ${LINE};margin:4px 0 32px"><tr>
    ${metric('90.6%', 'ice/water accuracy')}${metric('439:1', 'less data sent down')}${metric('2 MB', 'AI model on board')}
  </tr></table>
  ${photo('001-teenventures-iceroute.jpg', 'IceRoute console on stage', 'Presenting the IceRoute console at TeenVentures Demo Night.', 629 / 1120)}
  ${p('The next step is Egida. It takes the same ice map and looks for the route that burns the least fuel rather than the shortest one, with the result in hours, tonnes of fuel, CO₂ and EU ETS cost. It was selected by Silicon Valley Study Tour at their hackathon in Verbania.')}

  ${label('How he got here')}
  ${h2('Built, flown, recovered')}
  ${p('Federico built his first rocket at 14, on his desk. A year later came Seeker-One, designed in simulation. Seeker-II now carries a flight computer he designed himself, with live radio telemetry.')}
  ${photo('001-seeker-ii-scrivania.jpg', 'Seeker-II rocket on a desk', 'Seeker-II, with Seeker-One behind it.', 840 / 1120)}
  ${p('Today he’s project manager of the CubeSat projects at Space Eagle, a student rocketry team in Turin that builds everything in house, from propulsion to avionics. After the ESA win, he wrote IceRoute’s entire software stack on his own: around 25,000 lines of Python and more than 600 tests.')}
  ${p('Alongside school, he co-founded YET, a 150-member club for young builders from Turin to Rome, and has passed 10 million views documenting what he builds online. He’s also one of the first founders selected into Project18 Europe.')}

  ${label('Why we’re watching')}
  ${h2('He measures everything')}
  ${p('Plenty of teenagers are interested in space. Very few write down every engineering decision next to the measurement that settled it.')}
  ${p('What stands out is the progression: a rocket on a desk at 14, his own flight computer, then an ESA-winning system aimed at a specific industrial problem at 16. He starts from a real physical problem and keeps going until something runs.')}
  ${p('To be clear, it’s early. IceRoute hasn’t flown yet, Egida’s fuel figures are modelled assumptions rather than measurements, and the commercial case still has to be proven.')}
  ${p('That’s exactly why he opens this series.')}
  ${quote('The point of this briefing isn’t to introduce founders once their success is obvious. It’s to find them while their stories are still being written.')}

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${CARD}" style="background:${CARD};border:1px solid ${LINE};border-radius:12px;margin:0 0 8px"><tr><td style="padding:22px">
    <div style="font-family:${SANS};font-size:19px;line-height:1.3;font-weight:700;letter-spacing:-0.3px;color:${INK}">Want to meet Federico?</div>
    <div style="padding-top:6px;font-family:${SANS};font-size:15px;line-height:1.55;color:${BODY}">Reply to this email and I’ll make the intro.</div>
  </td></tr></table>

  ${label('About Project18 Europe')}
  <p style="margin:0 0 12px;font-family:${SANS};font-size:14px;line-height:1.65;color:${MUTED}">In case this is the first email you’ve received from me: Project18 Europe is a selective network for Europe’s most exceptional founders under 18.</p>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:40px">
    <tr>${stat('100+', 'applications in our first month')}${stat('7', 'countries with ambassadors')}</tr>
    <tr>${stat('$12K', 'grant from Emergent Ventures')}${stat('April 2027', 'first gathering in Barcelona')}</tr>
  </table>

  ${p('See you next Friday.')}
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 40px"><tr>
    <td valign="middle" style="padding-right:14px"><img src="${SITE}/members/niko.jpg" width="52" height="52" alt="Niko Miralles" style="display:block;border:0;width:52px;height:52px;border-radius:26px"></td>
    <td valign="middle" style="font-family:${SANS};font-size:15px;line-height:1.5;color:${INK}"><strong>Niko Miralles</strong><br><span style="color:${MUTED}">Founder, Project18 Europe</span></td>
  </tr></table>
</td></tr>

<tr><td class="pad" bgcolor="#050505" align="center" style="background:#050505;padding:40px 40px 34px;text-align:center">
  <a href="${SITE}" style="display:inline-block"><img src="${SITE}/email-logo.png" width="72" height="32" alt="Project18 Europe" style="display:block;margin:0 auto;border:0;width:72px;height:32px"></a>
  <div style="padding-top:12px;font-family:${SANS};font-size:11px;font-weight:600;letter-spacing:3.5px;color:#ffffff">PROJECT18 EUROPE</div>
  <a href="${CALENDAR_URL}" style="display:block;margin-top:26px;font-family:${SANS};font-size:22px;line-height:1.35;font-weight:700;letter-spacing:-0.4px;color:#ffffff;text-decoration:none">Be here: <span style="text-decoration:underline">book a call with me &rarr;</span></a>
  <div style="padding-top:26px;font-family:${SANS};font-size:12px;line-height:1.7;color:#8f8b83">
    <a href="${SITE}" style="color:#bdb9b0">project18.eu</a> &nbsp;·&nbsp; <a href="${PARTNERS_URL}" style="color:#bdb9b0">Barcelona 2027 partnerships</a><br>
    Reply “stop” and I’m gone.
  </div>
</td></tr>

</table></td></tr></table></body></html>`;

const text = `PROJECT18 EUROPE · THE FRIDAY BRIEFING
Friday, December 18, 2026 · Issue 001

${SUBJECT}
Federico Fassio wants satellites to tell ships where to go, not just send pictures home.
3 min read

Welcome to the first Project18 Friday Briefing.

Every Friday, I’ll introduce you to one exceptional European founder under 18: what they’re building, what they’ve already shipped, and why I think they’re worth your attention.

One founder. Three minutes. Every Friday.

FEDERICO FASSIO · 16 · Turin, Italy · Space Eagle
14: Builds his first rocket, at his desk.
15: Designs Seeker-One in simulation, the first rocket of his Seeker programme.
16: 1st place at ESA Φ-lab’s EO Makerspace Hackathon with IceRoute.
Now: Egida, built on IceRoute, is selected by Silicon Valley Study Tour.

THE PROBLEM: Ice charts arrive hours late
The Arctic is a map that won’t sit still. Sea ice shifts from week to week, so the shortest line on the chart is rarely the route a ship can actually take.
Ships rely on ice charts built from satellite radar. But today the satellite sees the ice, sends tens of megabytes of raw data to the ground, and the scene is processed there. By the time the chart reaches the bridge, it’s hours old.

WHAT HE’S BUILDING: Send the answer, not the data
Federico’s project, IceRoute, moves that step into orbit. A 2 MB neural network runs on the satellite, reads the radar scene and maps the ice. It then applies the IMO’s POLARIS rules to work out where a specific ship is allowed to go, and computes the fastest legal route.
Instead of 55 MB of radar, the satellite sends down 148 KB: the ice map and the route. The route alone is 431 bytes.
90.6% ice/water accuracy · 439:1 less data sent down · 2 MB AI model on board.
The next step is Egida. It takes the same ice map and looks for the route that burns the least fuel rather than the shortest one, with the result in hours, tonnes of fuel, CO₂ and EU ETS cost. It was selected by Silicon Valley Study Tour at their hackathon in Verbania.

HOW HE GOT HERE: Built, flown, recovered
Federico built his first rocket at 14, on his desk. A year later came Seeker-One, designed in simulation. Seeker-II now carries a flight computer he designed himself, with live radio telemetry.
Today he’s project manager of the CubeSat projects at Space Eagle, a student rocketry team in Turin that builds everything in house, from propulsion to avionics. After the ESA win, he wrote IceRoute’s entire software stack on his own: around 25,000 lines of Python and more than 600 tests.
Alongside school, he co-founded YET, a 150-member club for young builders from Turin to Rome, and has passed 10 million views documenting what he builds online. He’s also one of the first founders selected into Project18 Europe.

WHY WE’RE WATCHING: He measures everything
Plenty of teenagers are interested in space. Very few write down every engineering decision next to the measurement that settled it.
What stands out is the progression: a rocket on a desk at 14, his own flight computer, then an ESA-winning system aimed at a specific industrial problem at 16. He starts from a real physical problem and keeps going until something runs.
To be clear, it’s early. IceRoute hasn’t flown yet, Egida’s fuel figures are modelled assumptions rather than measurements, and the commercial case still has to be proven.
That’s exactly why he opens this series. The point of this briefing isn’t to introduce founders once their success is obvious. It’s to find them while their stories are still being written.

Want to meet Federico? Reply to this email and I’ll make the intro.

ABOUT PROJECT18 EUROPE
In case this is the first email you’ve received from me: Project18 Europe is a selective network for Europe’s most exceptional founders under 18. 100+ applications in our first month · ambassadors in 7 countries · $12K grant from Emergent Ventures · first gathering in Barcelona in April 2027.

See you next Friday.
Niko Miralles
Founder, Project18 Europe

Be here: book a call with me: ${CALENDAR_URL}
${SITE} · Barcelona 2027 partnerships: ${PARTNERS_URL}
Reply “stop” and I’m gone.`;

const [mode, ...recipients] = process.argv.slice(2);

if (mode === 'html') {
  process.stdout.write(html);
} else if (mode === 'send') {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error('RESEND_API_KEY is not set');
  if (!recipients.length) throw new Error('Pass at least one recipient');
  const emails = recipients.map(to => ({
    from: 'Niko Miralles <hello@project18.eu>',
    to: [to],
    reply_to: 'info@project18.eu',
    subject: SUBJECT,
    html,
    text,
    headers: { 'List-Unsubscribe': '<mailto:info@project18.eu?subject=stop>' }
  }));
  const res = await fetch('https://api.resend.com/emails/batch', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(emails)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Resend ${res.status}`);
  console.log(`Sent ${emails.length}:`, (data.data || []).map(d => d.id).join(', '));
} else {
  console.log('Usage: node briefings/001.mjs html > out.html | node briefings/001.mjs send a@b.com c@d.com');
}
