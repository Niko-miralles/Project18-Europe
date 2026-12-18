import process from 'node:process';

const SITE = 'https://project18.eu';
const CALENDAR_URL = 'https://calendar.app.google/HxAFZcACa5ZDeQwA8';
const PARTNERS_URL = `${SITE}/sponsors`;

const SUBJECT = 'From launching rockets at 14 to building intelligent satellites at 17';
const PREHEADER = 'The Friday Briefing #001: meet Federico Fassio, the Italian founder putting AI into orbit to help ships cross the Arctic.';

const SERIF = "Georgia,'Times New Roman',Times,serif";
const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
const INK = '#141414';
const BODY = '#2b2b2b';
const MUTED = '#77736b';
const PAPER = '#f4f1ea';
const CARD = '#faf8f3';
const LINE = '#e6e1d6';

const p = text => `<p style="margin:0 0 22px;font-family:${SERIF};font-size:18px;line-height:1.7;color:${BODY}">${text}</p>`;
const label = text =>
  `<p style="margin:44px 0 10px;font-family:${SANS};font-size:11px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:${MUTED}">${text}</p>`;
const h2 = text => `<h2 style="margin:0 0 20px;font-family:${SERIF};font-size:26px;line-height:1.25;font-weight:700;color:${INK}">${text}</h2>`;
const rule = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;line-height:1px;font-size:0;background:${LINE}">&nbsp;</td></tr></table>`;
const quote = text =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:10px 0 30px"><tr><td style="border-left:3px solid ${INK};padding:4px 0 4px 22px;font-family:${SERIF};font-size:22px;line-height:1.5;font-style:italic;color:${INK}">${text}</td></tr></table>`;

const milestone = (age, text, last) => `<tr>
<td valign="top" width="64" style="padding:0 0 ${last ? 0 : 18}px;font-family:${SERIF};font-size:30px;line-height:1;font-weight:700;color:${INK}">${age}</td>
<td valign="top" style="padding:4px 0 ${last ? 0 : 18}px;font-family:${SANS};font-size:15px;line-height:1.5;color:${BODY}">${text}</td></tr>`;

const stat = (value, text) => `<td valign="top" width="50%" class="stat" style="padding:16px 12px 16px 0">
<div style="font-family:${SERIF};font-size:28px;line-height:1.1;font-weight:700;color:${INK}">${value}</div>
<div style="padding-top:6px;font-family:${SANS};font-size:13px;line-height:1.45;color:${MUTED}">${text}</div></td>`;

const button = (href, text, solid) =>
  `<a href="${href}" style="display:inline-block;margin:0 10px 12px 0;padding:14px 22px;border-radius:8px;border:1px solid ${INK};background:${solid ? INK : '#ffffff'};color:${solid ? '#ffffff' : INK};font-family:${SANS};font-size:15px;font-weight:600;text-decoration:none">${text}</a>`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only">
<title>${SUBJECT}</title>
<style>
a{color:${INK}}
@media (max-width:620px){
  .pad{padding-left:24px!important;padding-right:24px!important}
  .title{font-size:30px!important}
  .stat{display:block!important;width:100%!important}
}
</style></head>
<body style="margin:0;padding:0;background:${PAPER}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${PAPER}">${PREHEADER}${'&#847;&zwnj;&nbsp;'.repeat(60)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${PAPER}" style="background:${PAPER}"><tr><td align="center" style="padding:32px 12px 48px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden">

<tr><td class="pad" bgcolor="#050505" style="background:#050505;padding:36px 48px 34px">
  <table role="presentation" cellpadding="0" cellspacing="0"><tr>
    <td valign="middle" style="padding-right:14px"><img src="${SITE}/email-logo.png" width="64" height="28" alt="Project18 Europe" style="display:block;border:0;width:64px;height:28px"></td>
    <td valign="middle" style="font-family:${SANS};font-size:12px;font-weight:600;letter-spacing:4px;color:#ffffff">PROJECT18 EUROPE</td>
  </tr></table>
  <div style="padding-top:30px;font-family:${SERIF};font-size:34px;line-height:1.1;color:#ffffff">The Friday Briefing</div>
  <div style="padding-top:10px;font-family:${SANS};font-size:13px;letter-spacing:0.3px;color:#9a968e">Friday, December 18, 2026 &nbsp;·&nbsp; Issue 001</div>
</td></tr>

<tr><td class="pad" style="padding:44px 48px 8px">
  <h1 class="title" style="margin:0 0 16px;font-family:${SERIF};font-size:36px;line-height:1.18;font-weight:700;color:${INK}">From launching rockets at 14 to building intelligent satellites at 17</h1>
  <p style="margin:0 0 26px;font-family:${SERIF};font-size:19px;line-height:1.5;font-style:italic;color:${MUTED}">Meet Federico Fassio, the Italian founder putting AI into orbit to help ships cross the Arctic.</p>
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:28px"><tr>
    <td valign="middle" style="padding-right:12px"><img src="${SITE}/members/niko.jpg" width="40" height="40" alt="Niko Miralles" style="display:block;border:0;width:40px;height:40px;border-radius:20px"></td>
    <td valign="middle" style="font-family:${SANS};font-size:14px;line-height:1.4;color:${INK}"><strong>Niko Miralles</strong><br><span style="color:${MUTED}">3 min read</span></td>
  </tr></table>
  ${rule}
  <div style="height:30px;line-height:30px">&nbsp;</div>
  ${p('Welcome to the first Project18 Friday Briefing.')}
  ${p('Every Friday, I’ll introduce you to one exceptional European founder under 18: what they’re building, what they’ve already done, and why they’re worth your attention.')}
  ${p(`<strong style="color:${INK}">One founder. Three minutes. Every Friday.</strong>`)}
  ${p('Let’s get into it.')}

  <img src="${SITE}/briefing/001-space-eagle.jpg" width="504" alt="The Space Eagle team on stage" style="display:block;width:100%;max-width:504px;height:auto;border:0;border-radius:8px;margin-top:14px">
  <p style="margin:10px 0 30px;font-family:${SANS};font-size:13px;line-height:1.5;color:${MUTED}">The Space Eagle team on stage in Turin.</p>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${CARD}" style="background:${CARD};border:1px solid ${LINE};border-radius:10px"><tr><td style="padding:26px 26px 24px">
    <div style="font-family:${SANS};font-size:13px;font-weight:700;letter-spacing:3px;color:${INK}">FEDERICO FASSIO</div>
    <div style="padding:6px 0 22px;font-family:${SANS};font-size:14px;color:${MUTED}">17 &nbsp;·&nbsp; Italy &nbsp;·&nbsp; Co-founder, Space Eagle</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      ${milestone('14', 'Launches his first rocket.')}
      ${milestone('16', 'His team wins the ESA EO Makerspace Hackathon at ESA-ESRIN with on-orbit AI that tracks Arctic ice in hours instead of days.')}
      ${milestone('17', 'Building Space Eagle with his co-founders, and selected as one of the first members of Project18 Europe.', true)}
    </table>
  </td></tr></table>

  ${label('The problem')}
  ${h2('The shortest route isn’t the one you can sail')}
  ${p('Navigating the Arctic is a puzzle that keeps moving. Ice conditions change from week to week, and a route that was open a few days ago can be closed today. The shortest line on the map is rarely the one a ship can actually take.')}
  ${p('Most of the intelligence behind those decisions still happens on the ground: satellites capture images, send them down, and the data is processed on Earth before it reaches anyone who has to decide where to steer.')}

  ${label('What he’s building')}
  ${h2('Satellites that think, not just watch')}
  ${p('Federico believes part of the solution lies in orbit.')}
  ${p('Space Eagle is developing AI-powered satellites designed to help ships navigate Arctic waters. Instead of relying entirely on processing done on Earth, the routing intelligence runs directly on the satellite.')}
  ${p('The ambition is bigger than one route: turn satellites from passive data collectors into intelligent systems that support real-world decisions.')}

  ${label('How he got here')}
  ${h2('Years of building, not just interest')}
  ${p('Federico launched his first rocket at 14.')}
  ${p('What started as a fascination with aerospace became years of actually building it: from rockets to CubeSats to AI that runs in orbit. At 16, his team won the ESA EO Makerspace Hackathon at ESA-ESRIN.')}
  ${p('Now, at 17, he’s building Space Eagle alongside his co-founders. He’s also one of the first founders selected into Project18 Europe.')}

  ${label('Why we’re watching')}
  ${h2('The trajectory is the signal')}
  ${p('Plenty of teenagers are interested in space. Very few spend years building aerospace technology.')}
  ${p('What caught my attention about Federico is the progression: from launching rockets at 14 to going after a specific industrial problem at 17, with an ESA win along the way.')}
  ${p('To be clear, Space Eagle is early. There are serious engineering challenges ahead, and the commercial potential still has to be proven.')}
  ${p('That’s exactly why I wanted Federico to open this series.')}
  ${quote('The point of this briefing isn’t to introduce founders once their success is obvious. It’s to find them while their stories are still being written.')}
  ${p('I’ll be following his progress closely, and I’ll share it here.')}

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#050505" style="background:#050505;border-radius:10px;margin:10px 0 0"><tr><td style="padding:24px 26px">
    <div style="font-family:${SERIF};font-size:20px;line-height:1.35;color:#ffffff">Want to meet Federico?</div>
    <div style="padding-top:6px;font-family:${SANS};font-size:15px;line-height:1.55;color:#bdb9b0">Just reply to this email and I’ll make the intro.</div>
  </td></tr></table>

  ${label('About Project18 Europe')}
  ${p('In case this is the first email you’ve received from me: Project18 Europe is a selective network for Europe’s most exceptional founders under 18.')}
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${LINE};border-bottom:1px solid ${LINE};margin-bottom:34px">
    <tr>${stat('100+', 'applications in our first month')}${stat('7', 'countries with Project18 ambassadors')}</tr>
    <tr>${stat('$12K', 'grant from Emergent Ventures')}${stat('Apr 2027', 'first gathering in Barcelona for 30 to 40 founders under 18')}</tr>
  </table>

  ${p('See you next Friday.')}
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin:4px 0 30px"><tr>
    <td valign="middle" style="padding-right:14px"><img src="${SITE}/members/niko.jpg" width="56" height="56" alt="Niko Miralles" style="display:block;border:0;width:56px;height:56px;border-radius:28px"></td>
    <td valign="middle" style="font-family:${SANS};font-size:15px;line-height:1.5;color:${INK}"><strong>Niko Miralles</strong><br><span style="color:${MUTED}">Founder, Project18 Europe</span><br><a href="${SITE}" style="color:${INK};text-decoration:underline">project18.eu</a></td>
  </tr></table>
  <div style="padding-bottom:36px">${button(CALENDAR_URL, 'Book 15 minutes with me &rarr;', true)}${button(PARTNERS_URL, 'Barcelona 2027 partnerships &rarr;', false)}</div>
</td></tr>

<tr><td class="pad" bgcolor="${CARD}" style="background:${CARD};border-top:1px solid ${LINE};padding:22px 48px;font-family:${SANS};font-size:12px;line-height:1.6;color:${MUTED}">
  You’re getting The Friday Briefing because I thought you’d want to meet Europe’s best founders under 18 early. Reply “stop” and I’m gone.<br>
  Project18 Europe &nbsp;·&nbsp; <a href="${SITE}" style="color:${MUTED}">project18.eu</a>
</td></tr>

</table></td></tr></table></body></html>`;

const text = `PROJECT18 EUROPE
THE FRIDAY BRIEFING
Friday, December 18, 2026 · Issue 001

${SUBJECT.toUpperCase()}
Meet Federico Fassio, the Italian founder putting AI into orbit to help ships cross the Arctic.

Welcome to the first Project18 Friday Briefing.

Every Friday, I’ll introduce you to one exceptional European founder under 18: what they’re building, what they’ve already done, and why they’re worth your attention.

One founder. Three minutes. Every Friday.

Let’s get into it.

FEDERICO FASSIO
17 · Italy · Co-founder, Space Eagle
14: Launches his first rocket.
16: His team wins the ESA EO Makerspace Hackathon at ESA-ESRIN with on-orbit AI that tracks Arctic ice in hours instead of days.
17: Building Space Eagle with his co-founders, and selected as one of the first members of Project18 Europe.

THE PROBLEM: The shortest route isn’t the one you can sail
Navigating the Arctic is a puzzle that keeps moving. Ice conditions change from week to week, and a route that was open a few days ago can be closed today. The shortest line on the map is rarely the one a ship can actually take.
Most of the intelligence behind those decisions still happens on the ground: satellites capture images, send them down, and the data is processed on Earth before it reaches anyone who has to decide where to steer.

WHAT HE’S BUILDING: Satellites that think, not just watch
Federico believes part of the solution lies in orbit.
Space Eagle is developing AI-powered satellites designed to help ships navigate Arctic waters. Instead of relying entirely on processing done on Earth, the routing intelligence runs directly on the satellite.
The ambition is bigger than one route: turn satellites from passive data collectors into intelligent systems that support real-world decisions.

HOW HE GOT HERE: Years of building, not just interest
Federico launched his first rocket at 14.
What started as a fascination with aerospace became years of actually building it: from rockets to CubeSats to AI that runs in orbit. At 16, his team won the ESA EO Makerspace Hackathon at ESA-ESRIN.
Now, at 17, he’s building Space Eagle alongside his co-founders. He’s also one of the first founders selected into Project18 Europe.

WHY WE’RE WATCHING: The trajectory is the signal
Plenty of teenagers are interested in space. Very few spend years building aerospace technology.
What caught my attention about Federico is the progression: from launching rockets at 14 to going after a specific industrial problem at 17, with an ESA win along the way.
To be clear, Space Eagle is early. There are serious engineering challenges ahead, and the commercial potential still has to be proven.
That’s exactly why I wanted Federico to open this series. The point of this briefing isn’t to introduce founders once their success is obvious. It’s to find them while their stories are still being written.
I’ll be following his progress closely, and I’ll share it here.

Want to meet Federico? Just reply to this email and I’ll make the intro.

ABOUT PROJECT18 EUROPE
In case this is the first email you’ve received from me: Project18 Europe is a selective network for Europe’s most exceptional founders under 18.
- 100+ applications in our first month
- Ambassadors in 7 countries
- $12K grant from Emergent Ventures
- First gathering in Barcelona in April 2027 for 30 to 40 founders under 18

See you next Friday.

Niko Miralles
Founder, Project18 Europe
${SITE}

Book 15 minutes with me: ${CALENDAR_URL}
Barcelona 2027 partnerships: ${PARTNERS_URL}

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
