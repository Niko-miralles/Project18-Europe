import process from 'node:process';

const SITE = 'https://project18.eu';
const CALENDAR_URL = 'https://calendar.app.google/HxAFZcACa5ZDeQwA8';
const PARTNERS_URL = `${SITE}/sponsors`;
const IMG = `${SITE}/briefing`;

const SUBJECT = 'From launching rockets at 14 to putting AI in orbit at 16';
const PREHEADER = 'The Friday Briefing #001: meet Federico Fassio, a 16-year-old from Turin who builds things that have to work on their own.';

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
const strong = text => `<strong style="color:${INK};font-weight:600">${text}</strong>`;

const photo = (file, alt, caption, ratio) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 32px"><tr><td align="center">
<img src="${IMG}/${file}" width="520" height="${Math.round(520 * ratio)}" alt="${alt}" style="display:block;margin:0 auto;width:100%;max-width:520px;height:auto;border:0;border-radius:10px">
</td></tr><tr><td align="center" style="padding-top:10px;font-family:${SANS};font-size:13px;line-height:1.5;color:${MUTED}">${caption}</td></tr></table>`;

const quote = text => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 36px"><tr>
<td style="border-left:3px solid ${INK};padding:2px 0 2px 20px;font-family:${SANS};font-size:21px;line-height:1.45;font-weight:600;letter-spacing:-0.3px;color:${INK}">${text}</td></tr></table>`;

const tier = (name, price, perk, last) => `<tr><td style="padding:14px 0;${last ? '' : `border-bottom:1px solid ${LINE};`}font-family:${SANS}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td style="font-size:15px;font-weight:700;color:${INK}">${name}</td>
<td align="right" style="font-size:14px;font-weight:600;color:${INK};white-space:nowrap">${price}</td></tr>
<tr><td colspan="2" style="padding-top:4px;font-size:14px;line-height:1.5;color:${BODY}">${perk}</td></tr></table></td></tr>`;

const button = (href, text, solid) =>
  `<a href="${href}" style="display:block;margin:0 0 10px;padding:15px 20px;border-radius:10px;border:1px solid ${INK};background:${solid ? INK : '#ffffff'};color:${solid ? '#ffffff' : INK};font-family:${SANS};font-size:15px;font-weight:600;text-align:center;text-decoration:none">${text}</a>`;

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
  <p style="margin:0 0 18px;font-family:${SANS};font-size:18px;line-height:1.55;color:${MUTED}">Meet Federico Fassio, a 16-year-old from Turin who builds things that have to work on their own.</p>
  <p style="margin:0 0 28px;font-family:${SANS};font-size:13px;font-weight:600;letter-spacing:0.4px;color:${INK}">3 min read</p>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;line-height:1px;font-size:0;background:${LINE}">&nbsp;</td></tr></table>
  ${spacer(32)}
  ${p('Welcome to the first Project18 Friday Briefing.')}
  ${p('Every Friday, I’ll introduce you to one exceptional European founder under 18: who they are, what they’ve already built, and why I think they’re worth your attention.')}
  ${p(strong('One founder. Three minutes. Every Friday.'))}

  ${photo('001-esa-hackathon.jpg', 'Federico and his team at ESA', 'Federico and his team at ESA Φ-lab in Frascati.', 668 / 1120)}

  ${label('Who he is')}
  ${h2('16, from Turin, and already shipping')}
  ${p('Federico Fassio is 16 and studies at Liceo Scientifico Galileo Ferraris in Turin. Ask him what he does and he keeps it simple: “I build things that have to work on their own.”')}
  ${p('Almost everything you’re about to read, he did at 16, alongside school.')}

  ${label('Where it started')}
  ${h2('A rocket on his desk at 14')}
  ${p('Federico built his first rocket at 14, at his desk. It wasn’t a one-off. It turned into the Seeker programme: rockets he designs in simulation, instruments, flies and recovers.')}
  ${p('By Seeker-II, he was flying a flight computer he had designed himself, with live radio telemetry.')}
  ${photo('001-seeker-ii-scrivania.jpg', 'Seeker-II rocket on a desk', 'Seeker-II, with Seeker-One behind it.', 840 / 1120)}

  ${label('What he’s doing now')}
  ${h2('From rockets to satellites')}
  ${p('In February 2026 he joined Space Eagle, a student rocketry team in Turin that builds everything in house, from propulsion to avionics. Six months later, he was running both of its CubeSat projects.')}
  ${p(`One of them, IceRoute, puts AI on a satellite to map Arctic sea ice and send ships a ready-made route instead of raw radar data. With it, his team took ${strong('1st place at ESA Φ-lab’s EO Makerspace Hackathon')}.`)}
  ${p('Then he did what most people wouldn’t: he wrote the entire software stack on his own. Around 25,000 lines of Python and more than 600 tests.')}

  ${label('Beyond the lab')}
  ${h2('He brings people with him')}
  ${p('Federico doesn’t build alone. He co-founded YET, a club for young people who are building something, now 150 members from Turin to Rome. He also co-founded EdUnity, a free AI study platform for students with learning disabilities, with more than a thousand users and 2nd place nationally at Fin4Teen.')}
  ${photo('001-yet-palco.jpg', 'Federico on stage at a YET evening', 'Opening a YET evening.', 825 / 1100)}
  ${p('He came 2nd at hackTurin with a project four of them built in a weekend, and has passed 10 million views documenting what he builds online. He’s also one of the first founders selected into Project18 Europe.')}

  ${label('Why we’re watching')}
  ${h2('A rare combination')}
  ${p('Plenty of teenagers are interested in space. Very few build the hardware, write the software and get other people to build with them.')}
  ${p('What stands out about Federico is how he works. He starts from a real physical problem, keeps going until something runs, and writes down every engineering decision next to the measurement that settled it.')}
  ${p('To be clear, it’s early. IceRoute hasn’t flown yet, and none of his projects has proven a commercial path.')}
  ${p('That’s exactly why he opens this series.')}
  ${quote('The point of this briefing isn’t to introduce founders once their success is obvious. It’s to find them while their stories are still being written.')}

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${CARD}" style="background:${CARD};border:1px solid ${LINE};border-radius:14px"><tr><td style="padding:26px 22px 18px">
    <div style="font-family:${SANS};font-size:21px;line-height:1.3;font-weight:700;letter-spacing:-0.4px;color:${INK}">Want to meet Federico?</div>
    <div style="padding:8px 0 16px;font-family:${SANS};font-size:15px;line-height:1.6;color:${BODY}">Calls with our founders are reserved for ${strong('Gold and Title partners')} of Project18 Europe.</div>
    <div style="padding:0 0 6px;font-family:${SANS};font-size:15px;line-height:1.6;color:${BODY}">Partners make ${strong('Barcelona 2027')} possible: one weekend in April 2027 where 30 to 40 selected founders under 18 from across Europe meet, build and learn together. Partner support covers their travel, accommodation and the weekend itself, so it costs selected founders nothing.</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 20px">
      ${tier('Title partner', '€15,000', 'Introduction to all 30–40 selected founders, plus a keynote or workshop slot.')}
      ${tier('Gold partner', '€7,500', 'Meet the founders, plus a panel or workshop at Barcelona 2027.')}
      ${tier('Supporting partner', '€3,000', 'Access to the founder community and your logo on our site and event.', true)}
    </table>
    ${button(CALENDAR_URL, 'Book 15 minutes with me &rarr;', true)}
    ${button(PARTNERS_URL, 'Barcelona 2027 partnerships &rarr;', false)}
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
  <a href="${CALENDAR_URL}" style="display:block;margin-top:24px;font-family:${SANS};font-size:22px;line-height:1.35;font-weight:700;letter-spacing:-0.4px;color:#ffffff;text-decoration:none">Be here: <span style="text-decoration:underline">book a call with me &rarr;</span></a>
  <div style="padding-top:26px;font-family:${SANS};font-size:12px;line-height:1.7;color:#8f8b83">
    <a href="${SITE}" style="color:#bdb9b0">project18.eu</a> &nbsp;·&nbsp; <a href="${PARTNERS_URL}" style="color:#bdb9b0">Barcelona 2027 partnerships</a><br>
    Reply “stop” and I’m gone.
  </div>
</td></tr>

</table></td></tr></table></body></html>`;

const text = `PROJECT18 EUROPE · THE FRIDAY BRIEFING
Friday, December 18, 2026 · Issue 001

${SUBJECT}
Meet Federico Fassio, a 16-year-old from Turin who builds things that have to work on their own.
3 min read

Welcome to the first Project18 Friday Briefing.

Every Friday, I’ll introduce you to one exceptional European founder under 18: who they are, what they’ve already built, and why I think they’re worth your attention.

One founder. Three minutes. Every Friday.

WHO HE IS: 16, from Turin, and already shipping
Federico Fassio is 16 and studies at Liceo Scientifico Galileo Ferraris in Turin. Ask him what he does and he keeps it simple: “I build things that have to work on their own.”
Almost everything you’re about to read, he did at 16, alongside school.

WHERE IT STARTED: A rocket on his desk at 14
Federico built his first rocket at 14, at his desk. It wasn’t a one-off. It turned into the Seeker programme: rockets he designs in simulation, instruments, flies and recovers.
By Seeker-II, he was flying a flight computer he had designed himself, with live radio telemetry.

WHAT HE’S DOING NOW: From rockets to satellites
In February 2026 he joined Space Eagle, a student rocketry team in Turin that builds everything in house, from propulsion to avionics. Six months later, he was running both of its CubeSat projects.
One of them, IceRoute, puts AI on a satellite to map Arctic sea ice and send ships a ready-made route instead of raw radar data. With it, his team took 1st place at ESA Φ-lab’s EO Makerspace Hackathon.
Then he did what most people wouldn’t: he wrote the entire software stack on his own. Around 25,000 lines of Python and more than 600 tests.

BEYOND THE LAB: He brings people with him
Federico doesn’t build alone. He co-founded YET, a club for young people who are building something, now 150 members from Turin to Rome. He also co-founded EdUnity, a free AI study platform for students with learning disabilities, with more than a thousand users and 2nd place nationally at Fin4Teen.
He came 2nd at hackTurin with a project four of them built in a weekend, and has passed 10 million views documenting what he builds online. He’s also one of the first founders selected into Project18 Europe.

WHY WE’RE WATCHING: A rare combination
Plenty of teenagers are interested in space. Very few build the hardware, write the software and get other people to build with them.
What stands out about Federico is how he works. He starts from a real physical problem, keeps going until something runs, and writes down every engineering decision next to the measurement that settled it.
To be clear, it’s early. IceRoute hasn’t flown yet, and none of his projects has proven a commercial path.
That’s exactly why he opens this series. The point of this briefing isn’t to introduce founders once their success is obvious. It’s to find them while their stories are still being written.

WANT TO MEET FEDERICO?
Calls with our founders are reserved for Gold and Title partners of Project18 Europe.
Partners make Barcelona 2027 possible: one weekend in April 2027 where 30 to 40 selected founders under 18 from across Europe meet, build and learn together. Partner support covers their travel, accommodation and the weekend itself, so it costs selected founders nothing.
- Title partner (€15,000): introduction to all 30–40 selected founders, plus a keynote or workshop slot.
- Gold partner (€7,500): meet the founders, plus a panel or workshop at Barcelona 2027.
- Supporting partner (€3,000): access to the founder community and your logo on our site and event.
Book 15 minutes with me: ${CALENDAR_URL}
Barcelona 2027 partnerships: ${PARTNERS_URL}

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
