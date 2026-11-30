/*
  Booking-form leads go to a Telegram chat.
  The bot token and chat id live only in server env vars (TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID),
  never in the repo or the page.
*/
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const FIELDS: [string, string][] = [
  ['name', 'Имя'],
  ['email', 'Почта'],
  ['whatsapp', 'WhatsApp'],
  ['website', 'Сайт'],
  ['business', 'Бизнес'],
  ['need', 'Задача'],
];

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const clip = (s: string, n = 500) => (s.length > n ? s.slice(0, n) + '…' : s);

export async function POST(req: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return Response.json({ ok: false, error: 'not configured' }, { status: 500 });

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ ok: false, error: 'bad form' }, { status: 400 });
  }

  // honeypot: people never see this field, bots fill it in
  if (String(form.get('company_url') || '').trim()) return Response.json({ ok: true });

  const get = (k: string) => clip(String(form.get(k) || '').trim());
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get('email'));
  const waDigits = get('whatsapp').replace(/\D/g, '');
  const waOk = waDigits.length >= 7 && waDigits.length <= 15;
  if (!get('name') || !(emailOk || waOk)) {
    return Response.json({ ok: false, error: 'missing fields' }, { status: 400 });
  }

  const lang = get('lang') === 'ru' ? 'RU' : 'EN';
  const lines = [`<b>Новая заявка с sugme.com</b> (${lang})`, ''];
  for (const [k, label] of FIELDS) {
    const v = get(k);
    if (v) lines.push(`<b>${label}:</b> ${esc(v)}`);
  }
  if (waOk) lines.push('', `<a href="https://wa.me/${waDigits}">Написать в WhatsApp</a>`);

  let res: Response;
  try {
    res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: lines.join('\n'), parse_mode: 'HTML', disable_web_page_preview: true }),
      signal: AbortSignal.timeout(10000),
    });
  } catch (err) {
    console.error('telegram unreachable', err);
    return Response.json({ ok: false, error: 'telegram unreachable' }, { status: 502 });
  }
  if (!res.ok) {
    console.error('telegram', res.status, await res.text().catch(() => ''));
    return Response.json({ ok: false, error: 'telegram failed' }, { status: 502 });
  }
  return Response.json({ ok: true });
}
