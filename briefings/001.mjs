import process from 'node:process';

const SITE = 'https://project18.eu';
const CALENDAR_URL = 'https://calendar.app.google/6iUrAURWbEqvVFJWA';
const PARTNERS_URL = `${SITE}/sponsors`;
const IMG = `${SITE}/briefing`;
const REPLY_TO = 'info@project18.eu';

const SUBJECT = 'From launching rockets at 14 to building AI for orbit at 17';
const PREHEADER = 'The Friday Briefing #001: meet Federico Fassio, a 17-year-old from Turin who builds things that have to work on their own.';

const SANS = "Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const INK = '#111111';
const BODY = '#2b2b2b';
const MUTED = '#777777';
const LINE = '#e5e5e5';

const enc = encodeURIComponent;
const SUBSCRIBE_URL = `mailto:${REPLY_TO}?subject=${enc('Subscribe me to The Friday Briefing')}`;
const REPLY_URL = `mailto:${REPLY_TO}?subject=${enc(`Re: ${SUBJECT}`)}`;
const SHARE_URL = `mailto:?subject=${enc(`The Friday Briefing: ${SUBJECT}`)}&body=${enc(`Thought you’d like this: The Friday Briefing by Project18 Europe, one exceptional European founder under 18 every Friday. ${SITE}`)}`;

const p = text => `<p class="p" style="margin:0 0 22px;font-family:${SANS};font-size:17px;line-height:1.65;color:${BODY}">${text}</p>`;
const h2 = text =>
  `<h2 class="h2" style="margin:40px 0 16px;font-family:${SANS};font-size:24px;line-height:1.25;font-weight:700;letter-spacing:-0.4px;color:${INK}">${text}</h2>`;
const strong = text => `<strong style="color:${INK};font-weight:600">${text}</strong>`;
const rule = margin => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:${margin}"><tr><td style="height:1px;line-height:1px;font-size:0;background:${LINE}">&nbsp;</td></tr></table>`;

const photo = (file, alt, caption, ratio) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 28px"><tr><td align="center">
<img src="${IMG}/${file}" width="552" height="${Math.round(552 * ratio)}" alt="${alt}" style="display:block;margin:0 auto;width:100%;max-width:552px;height:auto;border:0;border-radius:10px">
</td></tr>${caption ? `<tr><td align="center" style="padding-top:10px;font-family:${SANS};font-size:13px;line-height:1.5;color:${MUTED}">${caption}</td></tr>` : ''}</table>`;

const quote = text => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 28px"><tr>
<td style="border-left:3px solid ${INK};padding:2px 0 2px 18px;font-family:${SANS};font-size:19px;line-height:1.55;font-style:italic;color:${INK}">${text}</td></tr></table>`;

const pill = (href, text, solid) =>
  `<a href="${href}" style="display:inline-block;margin:0 8px 10px 0;padding:11px 18px;border-radius:999px;border:1px solid ${solid ? INK : '#d4d4d4'};background:${solid ? INK : 'transparent'};color:${solid ? '#ffffff' : '#333333'};font-family:${SANS};font-size:13px;font-weight:600;letter-spacing:0.8px;text-transform:uppercase;text-decoration:none;white-space:nowrap">${text}</a>`;

const avatar = (src, size, alt) =>
  `<img src="${src}" width="${size}" height="${size}" alt="${alt}" style="display:block;border:0;width:${size}px;height:${size}px;border-radius:${size / 2}px">`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${SUBJECT}</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
a{color:${INK}}
@media (max-width:620px){
  .pad{padding-left:20px!important;padding-right:20px!important}
  .title{font-size:32px!important}
  .p{font-size:17px!important}
  .h2{font-size:23px!important}
}
</style></head>
<body style="margin:0;padding:0;background:#ffffff;-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${PREHEADER}${'&#847;&zwnj;&nbsp;'.repeat(60)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#ffffff"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
<tr><td class="pad" style="padding:24px 24px 8px">

  <p style="margin:0 0 28px;text-align:right;font-family:${SANS};font-size:13px;line-height:1.4;color:${MUTED}">Forwarded this email? <a href="${SUBSCRIBE_URL}" style="color:${MUTED};text-decoration:underline">Subscribe here</a> for more</p>

  <h1 class="title" style="margin:0 0 12px;font-family:${SANS};font-size:38px;line-height:1.15;font-weight:700;letter-spacing:-1px;color:${INK}">From launching rockets at 14 to building AI for orbit at 17</h1>
  <p style="margin:0 0 24px;font-family:${SANS};font-size:19px;line-height:1.45;color:${MUTED}">Meet Federico Fassio, a 17-year-old from Turin who builds things that have to work on their own.</p>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
    <td valign="middle" style="font-family:${SANS};text-transform:uppercase">
      <div style="font-size:13px;font-weight:600;letter-spacing:0.8px;color:${INK}">Project18 Europe</div>
      <div style="padding-top:4px;font-size:12px;letter-spacing:0.8px;color:${MUTED}">Dec 18 &nbsp;·&nbsp; 3 min read</div>
    </td>
    <td valign="middle" align="right" width="48">${avatar(`${IMG}/avatar.png`, 48, 'Project18 Europe')}</td>
  </tr></table>

  ${rule('20px 0 16px')}
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
    <td valign="middle">${pill(REPLY_URL, '&#8617;&nbsp; Reply')}${pill(SHARE_URL, '&#8599;&nbsp; Share')}</td>
  </tr></table>
  ${rule('6px 0 28px')}

  ${photo('001-banner.png', 'The Friday Briefing, Issue 001', '', 440 / 1120)}

  ${p('Welcome to the first Project18 Friday Briefing.')}
  ${p('Every Friday, I’ll introduce you to one exceptional European founder under 18: who they are, what they’ve already built, and why I think they’re worth your attention.')}
  ${p(strong('One founder. Three minutes. Every Friday.'))}

  ${photo('001-esa-hackathon.jpg', 'Federico and his team at ESA', 'Federico and his team at ESA Φ-lab in Frascati.', 668 / 1120)}

  ${h2('17, from Turin, and already shipping')}
  ${p('Federico Fassio is 17 and studies at Liceo Scientifico Galileo Ferraris in Turin. Ask him what he does and he keeps it simple: “I build things that have to work on their own.”')}
  ${p('Almost everything you’re about to read, he did at 16, alongside school.')}

  ${h2('A rocket on his desk at 14')}
  ${p('Federico built his first rocket at 14, at his desk. It wasn’t a one-off. It turned into the Seeker programme: rockets he designs in simulation, instruments, flies and recovers.')}
  ${p('By Seeker-II, he was flying a flight computer he had designed himself, with live radio telemetry.')}
  ${photo('001-seeker-ii-scrivania.jpg', 'Seeker-II rocket on a desk', 'Seeker-II, with Seeker-One behind it.', 840 / 1120)}

  ${h2('From rockets to satellites')}
  ${p('In February 2026 he joined Space Eagle, a student rocketry team in Turin that builds everything in house, from propulsion to avionics. Six months later, he was running both of its CubeSat projects.')}
  ${p(`One of them, IceRoute, is AI designed to map Arctic sea ice from satellite radar and give ships a ready-made route. With it, his team took ${strong('1st place at ESA Φ-lab’s EO Makerspace Hackathon')}.`)}
  ${p('Then he did what most people wouldn’t: he wrote the entire software stack on his own. Around 25,000 lines of Python and more than 600 tests.')}

  ${h2('He brings people with him')}
  ${p('He co-founded YET, a club for young people who are building something, now 150 members from Turin to Rome. He also co-founded EdUnity, a free AI study platform for students with learning disabilities, with more than a thousand users and 2nd place nationally at Fin4Teen.')}
  ${photo('001-yet-palco.jpg', 'Federico on stage at a YET evening', 'Opening a YET evening.', 825 / 1100)}

  ${h2('Why we’re watching')}
  ${p('Plenty of teenagers are interested in space. Very few build the hardware, write the software and get other people to build with them.')}
  ${p('What stands out about Federico is how he works. He starts from a real physical problem, keeps going until something runs, and writes down every engineering decision next to the measurement that settled it.')}
  ${p('To be clear, it’s early. IceRoute hasn’t flown yet, and none of his projects has proven a commercial path.')}
  ${p('That’s exactly why he opens this series.')}
  ${quote('The point of this briefing isn’t to introduce founders once their success is obvious. It’s to find them while their stories are still being written.')}

  ${h2('Want to meet Fede?')}
  ${p('Reply to this email and I’ll ask him and his parents. I only introduce founders when both sides say yes.')}

  <h3 style="margin:36px 0 8px;font-family:${SANS};font-size:15px;line-height:1.4;font-weight:700;color:${INK}">About Project18 Europe</h3>
  <p style="margin:0 0 10px;font-family:${SANS};font-size:14px;line-height:1.6;color:${MUTED}">In case this is the first email you’ve received from me: Project18 Europe is a selective network for Europe’s most exceptional founders under 18.</p>
  <ul style="margin:0 0 32px;padding-left:18px;font-family:${SANS};font-size:14px;line-height:1.7;color:${MUTED}">
    <li>${strong('100+')} applications in our first month</li>
    <li>${strong('7')} countries with ambassadors</li>
    <li>${strong('$12K')} grant from Emergent Ventures</li>
    <li>${strong('April 2027')}: first gathering in Barcelona</li>
  </ul>

  ${p('See you next Friday.')}
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 22px"><tr>
    <td valign="middle" style="padding-right:12px">${avatar(`${SITE}/members/niko.jpg`, 48, 'Niko Miralles')}</td>
    <td valign="middle" style="font-family:${SANS};font-size:15px;line-height:1.45;color:${INK}"><strong>Niko Miralles</strong><br><span style="color:${MUTED}">Founder, Project18 Europe</span></td>
  </tr></table>
  <div style="padding-bottom:16px">${pill(CALENDAR_URL, 'Book 15 minutes with me &rarr;', true)}${pill(PARTNERS_URL, 'Barcelona 2027 partnerships &rarr;')}</div>

  ${rule('12px 0 24px')}
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:36px"><tr><td align="center">
    <a href="${SITE}" style="display:inline-block">${avatar(`${IMG}/avatar.png`, 40, 'Project18 Europe')}</a>
    <div style="padding-top:12px;font-family:${SANS};font-size:12px;line-height:1.7;color:${MUTED}">
      Project18 Europe &nbsp;·&nbsp; <a href="${SITE}" style="color:${MUTED}">project18.eu</a><br>
      Reply “stop” and I’m gone.
    </div>
  </td></tr></table>

</td></tr></table>
</td></tr></table></body></html>`;

const text = `Forwarded this email? Subscribe: ${REPLY_TO}

${SUBJECT}
Meet Federico Fassio, a 17-year-old from Turin who builds things that have to work on their own.
PROJECT18 EUROPE · DEC 18 · 3 MIN READ

Welcome to the first Project18 Friday Briefing.

Every Friday, I’ll introduce you to one exceptional European founder under 18: who they are, what they’ve already built, and why I think they’re worth your attention.

One founder. Three minutes. Every Friday.

17, FROM TURIN, AND ALREADY SHIPPING
Federico Fassio is 17 and studies at Liceo Scientifico Galileo Ferraris in Turin. Ask him what he does and he keeps it simple: “I build things that have to work on their own.”
Almost everything you’re about to read, he did at 16, alongside school.

A ROCKET ON HIS DESK AT 14
Federico built his first rocket at 14, at his desk. It wasn’t a one-off. It turned into the Seeker programme: rockets he designs in simulation, instruments, flies and recovers.
By Seeker-II, he was flying a flight computer he had designed himself, with live radio telemetry.

FROM ROCKETS TO SATELLITES
In February 2026 he joined Space Eagle, a student rocketry team in Turin that builds everything in house, from propulsion to avionics. Six months later, he was running both of its CubeSat projects.
One of them, IceRoute, is AI designed to map Arctic sea ice from satellite radar and give ships a ready-made route. With it, his team took 1st place at ESA Φ-lab’s EO Makerspace Hackathon.
Then he did what most people wouldn’t: he wrote the entire software stack on his own. Around 25,000 lines of Python and more than 600 tests.

HE BRINGS PEOPLE WITH HIM
He co-founded YET, a club for young people who are building something, now 150 members from Turin to Rome. He also co-founded EdUnity, a free AI study platform for students with learning disabilities, with more than a thousand users and 2nd place nationally at Fin4Teen.

WHY WE’RE WATCHING
Plenty of teenagers are interested in space. Very few build the hardware, write the software and get other people to build with them.
What stands out about Federico is how he works. He starts from a real physical problem, keeps going until something runs, and writes down every engineering decision next to the measurement that settled it.
To be clear, it’s early. IceRoute hasn’t flown yet, and none of his projects has proven a commercial path.
That’s exactly why he opens this series. The point of this briefing isn’t to introduce founders once their success is obvious. It’s to find them while their stories are still being written.

WANT TO MEET FEDE?
Reply to this email and I’ll ask him and his parents. I only introduce founders when both sides say yes.

ABOUT PROJECT18 EUROPE
In case this is the first email you’ve received from me: Project18 Europe is a selective network for Europe’s most exceptional founders under 18.
- 100+ applications in our first month
- 7 countries with ambassadors
- $12K grant from Emergent Ventures
- April 2027: first gathering in Barcelona

See you next Friday.
Niko Miralles
Founder, Project18 Europe

Book 15 minutes with me: ${CALENDAR_URL}
Barcelona 2027 partnerships: ${PARTNERS_URL}

${SITE}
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
    reply_to: REPLY_TO,
    subject: SUBJECT,
    html,
    text,
    headers: { 'List-Unsubscribe': `<mailto:${REPLY_TO}?subject=stop>` }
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
