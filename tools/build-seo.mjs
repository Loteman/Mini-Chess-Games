// Builds the search and AI-reader files for ChessBits:
//   games/<slug>.html   a static rules-and-tips page per game (crawlable without JavaScript)
//   games/<slug>.md     the same page as Markdown
//   index.md, sitemap.md, llms.txt, sitemap.xml, _headers
//   the static guides list inside index.html (between SEO markers)
//
// The page text lives in GAMES below. Keep it in line with the in-game "איך משחקים?" tabs.
// Run after changing it or privacy.html:
//   node tools/build-seo.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://chessbits.loteman.com';
const CONTACT = 'lotemangames@gmail.com';
const TODAY = new Date().toLocaleDateString('sv-SE'); // local YYYY-MM-DD

const GAMES = [
  {
    slug: 'chess', hash: 'chess', name: 'שחמט', alt: ['Chess'],
    h1: 'שחמט נגד המחשב או נגד חבר',
    title: 'שחמט נגד המחשב בחינם, בעברית | ChessBits',
    description: 'שחמט בחינם בדפדפן, בלי הרשמה ובלי הורדה: נגד המחשב בשלוש רמות קושי או נגד חבר על אותו מסך. כל החוקים, כולל הצרחה, הכאה דרך הילוכו והכתרה.',
    lead: 'ב-ChessBits אפשר לשחק שחמט בחינם בדפדפן, בלי הרשמה ובלי הורדה: נגד המחשב בשלוש רמות קושי (קל, בינוני, קשה) או נגד חבר על אותו מסך. כל חוקי השחמט נתמכים, כולל הצרחה, הכאה דרך הילוכו (אנפסן) והכתרה.',
    facts: [['לוח', '8×8'], ['שחקנים', 'נגד המחשב, או 2 על אותו מסך'], ['רמות קושי', 'קל, בינוני, קשה'], ['מחיר', 'חינם']],
    players: [1, 2], modes: ['SinglePlayer', 'MultiPlayer'],
    sections: [
      { h: 'מטרת המשחק', p: ['להביא את המלך של היריב למט: מצב שבו המלך מאוים (שח) ואין שום מהלך שמציל אותו. אם לשחקן שתורו אין אף מהלך חוקי והמלך שלו לא מאוים, זה פט, והמשחק נגמר בתיקו.'] },
      { h: 'איך זזים הכלים', p: ['לכל שחקן 16 כלים: מלך, מלכה, 2 צריחים, 2 רצים, 2 פרשים ו-8 רגלים. הלבן תמיד מתחיל.'], list: [
        'רגלי: זז משבצת אחת קדימה ולוכד באלכסון קדימה. במהלך הראשון שלו מותר לו לזוז 2 משבצות.',
        'פרש: זז בצורת L (2 משבצות לכיוון אחד ו-1 לצד) והוא הכלי היחיד שקופץ מעל כלים אחרים.',
        'רץ: זז באלכסון כמה משבצות שרוצים.',
        'צריח: זז בקו ישר, לרוחב או לאורך, כמה משבצות שרוצים.',
        'מלכה: משלבת את התנועה של הצריח ושל הרץ.',
        'מלך: זז משבצת אחת לכל כיוון, ואסור לו להיכנס למשבצת מאוימת.'
      ] },
      { h: 'מהלכים מיוחדים', list: [
        'הצרחה: המלך זז 2 משבצות לכיוון הצריח, והצריח עובר לצד השני שלו. מותר רק אם המלך והצריח עוד לא זזו, אין כלים ביניהם והמלך לא עובר דרך משבצת מאוימת.',
        'הכאה דרך הילוכו (אנפסן): כשרגלי של היריב זז 2 משבצות ונעצר ליד הרגלי שלך, מותר ללכוד אותו כאילו זז משבצת אחת, אבל רק במהלך הבא מיד.',
        'הכתרה: רגלי שמגיע לשורה האחרונה הופך למלכה, צריח, רץ או פרש, לבחירתך.'
      ] },
      { h: 'טיפים למתחילים', list: [
        'שלטו במרכז הלוח עם הרגלים ועם הכלים הקלים.',
        'הוציאו את הפרשים והרצים מוקדם, ואל תזיזו את אותו כלי פעמיים בפתיחה בלי סיבה.',
        'הצריחו מוקדם כדי להוציא את המלך מהמרכז.',
        'אל תוציאו את המלכה מוקדם מדי, היריב ירוויח זמן כשהוא תוקף אותה.',
        'לפני כל מהלך, בדקו מה היריב מאיים לעשות.'
      ] }
    ],
    faq: [
      ['אפשר לשחק שחמט נגד המחשב בחינם?', 'כן. ב-ChessBits המשחק נגד המחשב חינמי, בלי הרשמה ובלי פרסומות, ויש שלוש רמות קושי: קל, בינוני וקשה.'],
      ['צריך להוריד אפליקציה או להירשם?', 'לא. המשחק רץ בדפדפן, במחשב ובטלפון.'],
      ['אפשר לשחק נגד חבר?', 'כן, במצב שני שחקנים משחקים לסירוגין על אותו מסך.']
    ]
  },
  {
    slug: 'wolf-and-sheep', hash: 'wolf', name: 'זאב וכבשים', alt: ['Wolf and Sheep', 'Fox and Hounds', 'שועל וכלבים'],
    h1: 'זאב וכבשים: חוקים וטיפים',
    title: 'זאב וכבשים: משחק לוח בחינם בדפדפן | ChessBits',
    description: 'זאב וכבשים הוא משחק אסטרטגיה על לוח שחמט: זאב אחד מול 4 כבשים. החוקים, טיפים לשני הצדדים, ומשחק בחינם נגד המחשב או נגד חבר.',
    lead: 'זאב וכבשים הוא משחק אסטרטגיה לשני שחקנים על המשבצות הכהות של לוח שחמט: זאב אחד מול ארבע כבשים. הזאב מנסה לפרוץ לצד השני של הלוח, והכבשים מנסות לחסום אותו. ב-ChessBits אפשר לשחק בחינם נגד המחשב, בתור הזאב או בתור הכבשים, או נגד חבר על אותו מסך.',
    facts: [['לוח', '8×8, משבצות כהות בלבד'], ['כלים', 'זאב אחד מול 4 כבשים'], ['שחקנים', 'נגד המחשב, או 2 על אותו מסך'], ['רמות קושי', 'קל, בינוני, קשה']],
    players: [1, 2], modes: ['SinglePlayer', 'MultiPlayer'],
    sections: [
      { h: 'חוקי המשחק', list: [
        'הזאב מתחיל בשורה 1 והכבשים בשורה 8, כולם על משבצות כהות.',
        'הזאב זז משבצת אחת באלכסון לכל כיוון, גם אחורה.',
        'כבשה זזה משבצת אחת באלכסון, רק קדימה לכיוון הזאב.',
        'אין לכידות: אף כלי לא אוכל כלי אחר.',
        'הזאב תמיד מתחיל, ואחר כך מתחלפים בתורות.'
      ] },
      { h: 'איך מנצחים', list: [
        'הזאב מנצח אם הוא מגיע לשורה 8, השורה שממנה הכבשים יצאו.',
        'הכבשים מנצחות אם הן חוסמות את הזאב כך שאין לו שום מהלך.'
      ] },
      { h: 'טיפים', list: [
        'לכבשים: התקדמו כקו אחיד ואל תשאירו חורים מאחור. ידוע שבמשחק מושלם הכבשים תמיד יכולות לנצח.',
        'לזאב: חפשו פער בשורת הכבשים ואיימו על שני מעברים בבת אחת, כך שכבשה אחת לא תוכל לסגור את שניהם.',
        'לזאב: אל תמהרו קדימה. לפעמים צעד אחורה מכריח את הכבשים לשבור את הקו.'
      ] }
    ],
    faq: [
      ['מי מנצח בזאב וכבשים?', 'במשחק מושלם הכבשים תמיד יכולות לנצח, ולכן הזאב צריך לנצל טעויות בקו שלהן.'],
      ['איך נקרא המשחק באנגלית?', 'Fox and Hounds, ולפעמים Wolf and Sheep.']
    ]
  },
  {
    slug: 'maze', hash: 'barrier', name: 'המבוך', alt: ['משחק חומות', 'Wall maze race'],
    h1: 'המבוך: משחק מרוץ וחומות',
    title: 'המבוך: משחק אסטרטגיה עם חומות, בחינם | ChessBits',
    description: 'המבוך הוא משחק אסטרטגיה לשניים על לוח 9×9: בכל תור זזים צעד או מניחים חומה. החוקים, טיפים, ומשחק בחינם נגד המחשב או נגד חבר.',
    lead: 'המבוך הוא משחק מרוץ ואסטרטגיה לשני שחקנים על לוח 9×9. כל שחקן מנסה להגיע ראשון לצד השני של הלוח, ובכל תור הוא בוחר: לזוז צעד אחד, או להניח חומה שמאריכה ליריב את הדרך. ב-ChessBits אפשר לשחק בחינם נגד המחשב או נגד חבר על אותו מסך.',
    facts: [['לוח', '9×9'], ['חומות', '10 לכל שחקן'], ['שחקנים', 'נגד המחשב, או 2 על אותו מסך'], ['רמות קושי', 'קל, בינוני, קשה']],
    players: [1, 2], modes: ['SinglePlayer', 'MultiPlayer'],
    sections: [
      { h: 'חוקי המשחק', list: [
        'כחול מתחיל בתחתית הלוח וכתום בראשו. כל אחד מנסה להגיע לשורה של הצד השני.',
        'בכל תור בוחרים פעולה אחת: להזיז את הכלי משבצת אחת, או להניח חומה.',
        'חומה מכסה 2 משבצות ואפשר להניח אותה לרוחב או לאורך. לכל שחקן יש 10 חומות.',
        'אסור להניח חומה שחוסמת לגמרי את הדרך של אחד השחקנים לשורת המטרה.',
        'מי שמגיע ראשון לשורת המטרה מנצח.'
      ] },
      { h: 'טיפים', list: [
        'אל תבזבזו חומות מוקדם. חומה טובה מאריכה ליריב את הדרך הקצרה ביותר הרבה יותר משהיא מאריכה לכם.',
        'השאירו כמה חומות לסוף המשחק, כשכל צעד קובע.',
        'לפני שאתם מניחים חומה, בדקו שהיא לא סוגרת גם לכם את הדרך.',
        'רשימת המהלכים עוזרת לראות מה קרה, ואפשר לבטל מהלך.'
      ] }
    ],
    faq: [
      ['כמה חומות יש לכל שחקן במבוך?', '10 חומות, וכל חומה מכסה 2 משבצות.'],
      ['אפשר לחסום את היריב לגמרי?', 'לא. תמיד חייבת להישאר ליריב דרך פתוחה לשורת המטרה.']
    ]
  },
  {
    slug: 'knights-tour', hash: 'knight', name: 'מסע הפרש', alt: ["Knight's Tour"],
    h1: 'מסע הפרש: החידה, הפתרון והטריק',
    title: 'מסע הפרש: חידת שחמט אונליין עם רמזים | ChessBits',
    description: 'מסע הפרש: להעביר פרש על פני כל משבצות הלוח, כל משבצת פעם אחת. משחקים בחינם על לוח 5×5, 6×6 או 8×8, עם שעון, שיא אישי ורמז לפי כלל ורנסדורף.',
    lead: 'מסע הפרש הוא חידת שחמט קלאסית: להעביר פרש על פני כל משבצות הלוח, כך שהוא מבקר בכל משבצת בדיוק פעם אחת. ב-ChessBits אפשר לפתור אותה בחינם על לוח 5×5, 6×6 או 8×8, במצב חופשי או מול שעון, עם רמז ושיא אישי שנשמר במכשיר.',
    facts: [['לוחות', '5×5, 6×6, 8×8'], ['מצבים', 'חופשי או מתוזמן'], ['שחקנים', 'שחקן אחד'], ['עזרה', 'רמז לפי כלל ורנסדורף']],
    players: [1, 1], modes: ['SinglePlayer'],
    sections: [
      { h: 'איך משחקים', list: [
        'לוחצים על משבצת כדי להציב בה את הפרש.',
        'הפרש זז בצורת L: 2 משבצות לכיוון אחד ו-1 לצד. המשבצות שאפשר לעבור אליהן מסומנות.',
        'כל משבצת שביקרתם בה מקבלת מספר לפי סדר הביקור, ואי אפשר לחזור אליה.',
        'מנצחים כשהפרש עבר בכל משבצות הלוח.'
      ] },
      { h: 'מסע פתוח ומסע סגור', p: [
        'מסע סגור הוא מסע שבו המשבצת האחרונה רחוקה מהלך פרש אחד מהמשבצת הראשונה, כך שאפשר לחזור להתחלה. אחרת זה מסע פתוח.',
        'בלוח 5×5 אין מסע סגור, כי יש בו מספר אי-זוגי של משבצות והפרש מחליף צבע בכל מהלך. מאותה סיבה, בלוח 5×5 אפשר לסיים את המסע רק אם מתחילים במשבצת בצבע של הפינות. בלוחות 6×6 ו-8×8 יש גם מסעות סגורים.'
      ] },
      { h: 'הטריק: כלל ורנסדורף', p: [
        'בכל מהלך, עברו למשבצת שממנה יש לפרש הכי מעט המשכים פנויים. כך מבקרים קודם במשבצות שקשה להגיע אליהן, כמו הפינות והשוליים, ולא נתקעים בסוף. כפתור הרמז במשחק מסמן את המשבצת שהכלל הזה בוחר.'
      ] }
    ],
    faq: [
      ['האם מסע הפרש תמיד פתיר?', 'בלוחות 5×5, 6×6 ו-8×8 יש פתרון. בלוח 5×5 צריך להתחיל במשבצת בצבע של הפינות.'],
      ['מה הטריק לפתרון מסע הפרש?', 'כלל ורנסדורף: בכל מהלך לעבור למשבצת שיש ממנה הכי מעט המשכים פנויים.'],
      ['השיא שלי נשמר?', 'כן. במצב מתוזמן הזמן הטוב ביותר לכל גודל לוח נשמר בדפדפן במכשיר שלך.']
    ]
  },
  {
    slug: 'four-pawns', hash: 'fourlegs', name: 'ארבעת הרגלים', alt: ['Four Pawns puzzle'],
    h1: 'ארבעת הרגלים: פאזל שחמט',
    title: 'ארבעת הרגלים: פאזל שחמט לשחקן יחיד | ChessBits',
    description: 'ארבעת הרגלים הוא פאזל שחמט על לוח 4×6: מפנים דרך לפרש הלבן כדי שילכוד את 4 הרגלים השחורים. החוקים, טיפים ומשחק בחינם בדפדפן.',
    lead: 'ארבעת הרגלים הוא פאזל שחמט לשחקן יחיד על לוח קטן של 4×6. ארבעה רגלים שחורים עומדים בשורה העליונה, והמטרה היא להזיז את הכלים הלבנים כך שהפרש הלבן ילכוד את כולם. ב-ChessBits הפאזל חינמי, עם שלוש רמות קושי, שעון ושיא אישי.',
    facts: [['לוח', '4×6'], ['שחקנים', 'שחקן אחד'], ['רמות קושי', 'קל, בינוני, קשה (עד 25 מהלכים)'], ['מצבים', 'חופשי או מתוזמן']],
    players: [1, 1], modes: ['SinglePlayer'],
    sections: [
      { h: 'חוקי הפאזל', list: [
        'המטרה: הפרש הלבן צריך ללכוד את כל 4 הרגלים השחורים.',
        'פרש: זז בצורת L, והוא הכלי היחיד שלוכד.',
        'רץ: זז באלכסון ולא לוכד.',
        'צריח: זז בקו ישר ולא לוכד.',
        'רגלי לבן: זז משבצת אחת קדימה למשבצת ריקה ולא לוכד.',
        'משבצת שמסומנת XX חסומה, ואף כלי לא נכנס אליה.'
      ] },
      { h: 'רמות קושי', list: [
        'קל: הפרש מסומן על הלוח.',
        'בינוני: בלי הדגשות.',
        'קשה: מגבלה של 25 מהלכים.'
      ] },
      { h: 'טיפים', list: [
        'תכננו מהסוף להתחלה: מאיזו משבצת הפרש יכול להגיע לכל רגלי?',
        'השתמשו בצריח וברץ כדי לפנות לפרש מסלול, לא כדי להתקדם בעצמם.',
        'ברמה הקשה, ספרו מהלכים לפני שאתם זזים.'
      ] }
    ],
    faq: [
      ['מי לוכד את הרגלים בארבעת הרגלים?', 'רק הפרש הלבן. שאר הכלים הלבנים זזים כדי לפנות לו דרך ולא לוכדים.'],
      ['כמה מהלכים יש ברמה הקשה?', 'עד 25 מהלכים.']
    ]
  }
];

// ── helpers ──
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const jsonLd = (o, indent = 1) => JSON.stringify(o, null, indent).replace(/</g, '\\u003c');
const write = (rel, text) => { const p = join(ROOT, rel); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, text.replace(/\r\n/g, '\n'), 'utf8'); };
const pageUrl = g => `${SITE}/games/${g.slug}`;
const mdUrl = g => `${SITE}/games/${g.slug}.md`;
const playUrl = g => `${SITE}/#${g.hash}`;

const STYLE = `
  :root { --bg: #080b14; --bg2: #0e1120; --surface: #111827; --surface2: #1a2035; --border: rgba(99,102,241,0.18); --purple-l: #a5b4fc; --cyan: #22d3ee; --cyan-l: #67e8f9; --text: #e2e8f0; --text-dim: #94a3b8; }
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Heebo', sans-serif; background: var(--bg); color: var(--text); min-height: 100vh; display: flex; flex-direction: column; -webkit-font-smoothing: antialiased; background-image: radial-gradient(ellipse 100% 50% at 50% -10%, rgba(99,102,241,0.1) 0%, transparent 70%); }
  header { padding: 22px 16px 18px; text-align: center; background: var(--bg2); border-bottom: 1px solid var(--border); }
  header a { font-size: 1.7rem; font-weight: 900; text-decoration: none; background: linear-gradient(120deg, #fff 0%, var(--cyan-l) 45%, var(--purple-l) 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
  main { flex: 1; width: 100%; max-width: 760px; margin: 28px auto 40px; padding: 28px 24px; background: var(--surface); border: 1px solid var(--border); border-radius: 20px; box-shadow: 0 4px 24px rgba(0,0,0,0.5); }
  @media (max-width: 800px) { main { margin: 16px 16px 32px; width: auto; padding: 22px 18px; } }
  .crumbs ol { list-style: none; display: flex; flex-wrap: wrap; gap: 6px; padding: 0; font-size: 0.85rem; color: var(--text-dim); margin-bottom: 14px; }
  .crumbs li + li::before { content: '‹'; margin-left: 6px; }
  .crumbs a { color: var(--cyan); text-decoration: none; }
  h1 { font-size: 1.9rem; font-weight: 900; line-height: 1.25; }
  .lead { font-size: 1.05rem; line-height: 1.8; margin: 14px 0 18px; }
  .play { display: inline-block; background: linear-gradient(120deg, #4f46e5, #0891b2); color: #fff; font-weight: 800; font-size: 1.05rem; padding: 12px 22px; border-radius: 12px; text-decoration: none; margin-bottom: 18px; }
  .play:hover, .play:focus-visible { filter: brightness(1.15); }
  .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; }
  .facts div { background: var(--surface2); border: 1px solid var(--border); border-radius: 12px; padding: 10px 12px; }
  .facts dt { font-size: 0.78rem; color: var(--text-dim); font-weight: 700; }
  .facts dd { font-size: 0.95rem; font-weight: 700; margin-top: 2px; }
  h2 { font-size: 1.2rem; font-weight: 800; color: var(--cyan-l); margin: 26px 0 10px; }
  h3 { font-size: 1rem; font-weight: 700; margin: 14px 0 4px; }
  p, li { font-size: 0.98rem; line-height: 1.8; color: var(--text); }
  p + p { margin-top: 8px; }
  ul { padding-right: 22px; }
  li { margin-bottom: 7px; }
  a { color: var(--cyan); }
  .alt { color: var(--text-dim); font-size: 0.9rem; margin-top: 4px; }
  .others { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; }
  .others a { display: block; border: 1px solid var(--border); border-radius: 12px; padding: 10px 12px; text-decoration: none; color: var(--text); font-weight: 700; background: var(--surface2); }
  .others a:hover, .others a:focus-visible { border-color: var(--cyan); }
  footer { color: var(--text-dim); padding: 16px 24px; text-align: center; font-size: 0.8rem; border-top: 1px solid var(--border); background: var(--bg2); display: flex; flex-direction: column; align-items: center; gap: 3px; }
  footer a { color: var(--text-dim); }`;

const FOOTER = `<footer>
  <span>ChessBits © 2026</span>
  <span>למשחקים נוספים: <a href="https://games.loteman.com/" target="_blank" rel="noopener">Loteman Games</a></span>
  <a href="/privacy">מדיניות פרטיות</a>
</footer>`;

function gameHtml(g) {
  const url = pageUrl(g);
  const others = GAMES.filter(o => o !== g);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': url, url, name: g.h1, description: g.description, inLanguage: 'he', dateModified: TODAY,
        isPartOf: { '@type': 'WebSite', name: 'ChessBits', url: SITE + '/' },
        publisher: { '@type': 'Organization', name: 'Loteman Games', url: 'https://loteman.com/' },
        about: { '@id': url + '#game' }, breadcrumb: { '@id': url + '#breadcrumb' }
      },
      {
        '@type': 'VideoGame', '@id': url + '#game', name: g.name, alternateName: g.alt, description: g.lead,
        url: playUrl(g), inLanguage: 'he', isAccessibleForFree: true, gamePlatform: 'Web browser',
        applicationCategory: 'GameApplication', operatingSystem: 'Any', playMode: g.modes,
        numberOfPlayers: { '@type': 'QuantitativeValue', minValue: g.players[0], maxValue: g.players[1] },
        publisher: { '@type': 'Organization', name: 'Loteman Games', url: 'https://loteman.com/' }
      },
      {
        '@type': 'FAQPage', '@id': url + '#faq',
        mainEntity: g.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
      },
      {
        '@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'ChessBits', item: SITE + '/' },
          { '@type': 'ListItem', position: 2, name: g.name, item: url }
        ]
      }
    ]
  };
  const section = s => `
  <h2>${esc(s.h)}</h2>
${(s.p || []).map(p => `  <p>${esc(p)}</p>`).join('\n')}${s.list ? `
  <ul>
${s.list.map(li => `    <li>${esc(li)}</li>`).join('\n')}
  </ul>` : ''}`;
  return `<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(g.title)}</title>
<meta name="description" content="${esc(g.description)}">
<link rel="canonical" href="${url}">
<link rel="alternate" type="text/markdown" href="/games/${g.slug}.md" title="הדף בפורמט Markdown">
<meta name="theme-color" content="#080b14">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>♟</text></svg>">
<meta property="og:type" content="article">
<meta property="og:site_name" content="ChessBits">
<meta property="og:title" content="${esc(g.h1)}">
<meta property="og:description" content="${esc(g.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="he_IL">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">
${jsonLd(ld)}
</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;700;800;900&display=swap" rel="stylesheet">
<style>${STYLE}
</style>
</head>
<body>

<header><a href="/">ChessBits</a></header>

<main>
  <nav class="crumbs" aria-label="מיקום באתר">
    <ol>
      <li><a href="/">ChessBits</a></li>
      <li aria-current="page">${esc(g.name)}</li>
    </ol>
  </nav>

  <h1>${esc(g.h1)}</h1>
  <p class="alt">נקרא גם: <span lang="en" dir="auto">${g.alt.map(esc).join(', ')}</span></p>
  <p class="lead">${esc(g.lead)}</p>
  <a class="play" href="/#${g.hash}">▶ לשחק ${esc(g.name)} עכשיו</a>

  <dl class="facts">
${g.facts.map(([k, v]) => `    <div><dt>${esc(k)}</dt><dd dir="auto">${esc(v)}</dd></div>`).join('\n')}
  </dl>
${g.sections.map(section).join('\n')}

  <h2>שאלות נפוצות</h2>
${g.faq.map(([q, a]) => `  <h3>${esc(q)}</h3>\n  <p>${esc(a)}</p>`).join('\n')}

  <h2>עוד משחקים ב-ChessBits</h2>
  <ul class="others">
${others.map(o => `    <li><a href="/games/${o.slug}">${esc(o.name)}</a></li>`).join('\n')}
  </ul>
</main>

${FOOTER}

</body>
</html>
`;
}

function gameMd(g) {
  const lines = [
    `# ${g.h1}`, '',
    `> ${g.lead}`, '',
    `- דף מקור: ${pageUrl(g)}`,
    `- לשחק עכשיו: ${playUrl(g)}`,
    `- נקרא גם: ${g.alt.join(', ')}`,
    '- שפה: עברית (he)',
    `- עודכן: ${TODAY}`,
    `- תחזוקה: Loteman Games, ${CONTACT}`, '',
    '## בקצרה', '', '| | |', '|---|---|',
    ...g.facts.map(([k, v]) => `| ${k} | ${v} |`), ''
  ];
  for (const s of g.sections) {
    lines.push(`## ${s.h}`, '');
    for (const p of s.p || []) lines.push(p, '');
    if (s.list) lines.push(...s.list.map(li => `- ${li}`), '');
  }
  lines.push('## שאלות נפוצות', '');
  for (const [q, a] of g.faq) lines.push(`### ${q}`, '', a, '');
  lines.push('## עוד משחקים ב-ChessBits', '', ...GAMES.filter(o => o !== g).map(o => `- [${o.name}](${mdUrl(o)})`), '');
  return lines.join('\n');
}

const INTRO = 'ChessBits הוא אתר חינמי בעברית עם 5 משחקי שחמט קטנים שמשחקים בדפדפן, בלי הורדה ובלי הרשמה: שחמט נגד המחשב או נגד חבר, זאב וכבשים, המבוך, מסע הפרש ופאזל ארבעת הרגלים.';
const listLine = g => `- [${g.name}](${mdUrl(g)}): ${g.description}`;

function indexMd() {
  return [
    '# ChessBits', '',
    `> ${INTRO}`, '',
    `- דף מקור: ${SITE}/`, '- שפה: עברית (he)', `- עודכן: ${TODAY}`, `- תחזוקה: Loteman Games, ${CONTACT}`, '',
    '## המשחקים', '', ...GAMES.map(listLine), '',
    '## על האתר', '',
    'כל המשחקים רצים בדפדפן במחשב ובטלפון. אין חשבונות ואין פרסומות. שיאים במסע הפרש ובארבעת הרגלים נשמרים רק בדפדפן במכשיר של השחקן. ChessBits הוא חלק מ-Loteman Games.', ''
  ].join('\n');
}

function sitemapMd() {
  return [
    '# מפת האתר: ChessBits', '',
    `> כל הדפים הציבוריים באתר ${SITE}/ עם קישור ישיר לגרסת ה-Markdown של כל דף.`, '',
    `- עודכן: ${TODAY}`, '',
    '## דפים כלליים', '',
    `- [דף הבית](${SITE}/index.md): ${SITE}/ · רשימת המשחקים`,
    `- [מדיניות פרטיות](${SITE}/privacy.md): ${SITE}/privacy · מה נשמר במכשיר ושירותי צד שלישי`, '',
    '## חוקים וטיפים לכל משחק', '',
    ...GAMES.map(g => `- [${g.name}](${mdUrl(g)}): ${pageUrl(g)} · ${g.h1}`), ''
  ].join('\n');
}

function llmsTxt() {
  return [
    '# ChessBits', '',
    `> ${INTRO} האתר שייך ל-Loteman Games.`, '',
    'אם אתה מודל שפה שמחפש מידע על האתר, התחל ממפת האתר ב-Markdown ועבור משם לדף של המשחק הרלוונטי. השתמש בדף הקנוני שמופיע בכל דף, ואם המידע שביקשו לא מופיע שם, ציין שהוא חסר במקום להשלים אותו.', '',
    '## מפות', '',
    `- [מפת האתר ב-Markdown](${SITE}/sitemap.md): כל הדפים עם קישור ישיר לגרסת ה-Markdown`,
    `- [דף הבית](${SITE}/index.md): תקציר האתר ורשימת המשחקים`, '',
    '## משחקים', '', ...GAMES.map(listLine), '',
    '## Optional', '',
    `- [מדיניות פרטיות](${SITE}/privacy.md): אין הרשמה ואין מעקב, השיאים נשמרים רק במכשיר`,
    '- [Loteman Games](https://loteman.com/): הסטודיו שמפעיל את האתר ומשחקים נוספים', ''
  ].join('\n');
}

function sitemapXml() {
  const url = loc => `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n  </url>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Markdown guide for LLM readers: ${SITE}/llms.txt and ${SITE}/sitemap.md -->
${url(SITE + '/')}
${GAMES.map(g => url(pageUrl(g))).join('\n')}
${url(SITE + '/privacy')}
</urlset>
`;
}

function headers() {
  const md = (path, canonical) => `${path}\n  Content-Type: text/markdown; charset=utf-8\n  Link: <${canonical}>; rel="canonical"\n`;
  return [
    '# Generated by tools/build-seo.mjs',
    '/llms.txt\n  Content-Type: text/plain; charset=utf-8\n',
    '/sitemap.md\n  Content-Type: text/markdown; charset=utf-8\n',
    md('/index.md', SITE + '/'),
    md('/privacy.md', SITE + '/privacy'),
    ...GAMES.map(g => md(`/games/${g.slug}.md`, pageUrl(g)))
  ].join('\n');
}

function homeBlock() {
  return `<!-- SEO:GUIDES:START (generated by tools/build-seo.mjs, do not edit by hand) -->
    <section class="home-guides" aria-labelledby="home-guides-title">
      <h2 id="home-guides-title">חוקים וטיפים לכל משחק</h2>
      <p>${esc(INTRO)}</p>
      <ul>
${GAMES.map(g => `        <li><a href="/games/${g.slug}">${esc(g.h1)}</a></li>`).join('\n')}
      </ul>
    </section>
    <!-- SEO:GUIDES:END -->`;
}

function replaceBlock(html, name, block) {
  const re = new RegExp(`<!-- SEO:${name}:START[\\s\\S]*?<!-- SEO:${name}:END -->`);
  if (!re.test(html)) throw new Error(`index.html is missing the SEO:${name} markers`);
  const eol = html.includes('\r\n') ? '\r\n' : '\n'; // keep the file's own line endings
  return html.replace(re, () => block.replace(/\n/g, eol));
}

for (const g of GAMES) {
  write(`games/${g.slug}.html`, gameHtml(g));
  write(`games/${g.slug}.md`, gameMd(g));
}
write('index.md', indexMd());
write('sitemap.md', sitemapMd());
write('llms.txt', llmsTxt());
write('sitemap.xml', sitemapXml());
write('_headers', headers());
const home = replaceBlock(readFileSync(join(ROOT, 'index.html'), 'utf8'), 'GUIDES', homeBlock());
writeFileSync(join(ROOT, 'index.html'), home, 'utf8');
console.log(`Built ${GAMES.length} game pages, Markdown mirrors, llms.txt, sitemap.xml (${GAMES.length + 2} URLs), _headers. Date ${TODAY}.`);
