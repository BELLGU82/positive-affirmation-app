🎨 Design Philosophy — “Calm Technology, Living Emotion”

האפליקציה נועדה לשדר רוגע חכם — איזון בין אנושיות לאלגוריתם, בין אור רך לאינטליגנציה חישובית.
היא אינה טכנולוגיה שמדברת אל המשתמש, אלא מראה רגישה של תודעתו.
המטרה: ליצור ממשק שמרגיש כמו נשימה.

🩵 1. Visual Philosophy
Light

השתמשי בתאורה רכה, מפוזרת, כמעט אתראלית.

מקור אור אחד בלבד — תמיד מדמה שמש בוקר חלשה או אור ירח.

הימנעי מצללים חדים; כל צל צריך להרגיש כמו ריחוף.

Depth

ניאומורפיזם עדין — עומק שמגיע מתוך האלמנט, לא מעליו.

Shadow inner + outer משולב במרחק קצר (blur radius 25–40px).

כל אלמנט אמור להיראות חלק מהסביבה, לא מונח עליה.

Material

זכוכית (glassmorphism) כמרכיב מרכזי.

שקיפות של 15%–30%, עם blur עדין של 20px.

הרקע תמיד חי – מגיב לאור, למצב, או למצב רוח המשתמש.

Color
שכבה תיאור דוגמה
Base רקע רך, לבן-אפרפר עם גוון כחול קל #FAFAFB / #E8EBEE
Primary Accent כחול ערפילי #CFE4F6
Depth Accent אינדיגו עדין #7D9FFF
Emotional Tint רמז ורוד/לבנדר עדין לתחושת חמלה #E6DFFF

טיפ: השתמשי בגרדיאנטים טבעיים מאוד — שני צבעים בלבד, עם שקיפות של 20%.

🪞 2. Interface Philosophy
Interaction

כל אינטראקציה צריכה להרגיש כמו נשימה:

Hover → inhale (fade in)

Click → exhale (light pulse)

התנועה איטית, קצב נשימה: 3–4 שניות למחזור מלא.

Buttons

שקועים, לא בולטים.

אין גבולות קשים — רק רמזים של צל ואור.

טקסט תמיד lowercase, ללא סימני קריאה.
דוגמה: “affirm”, “reflect”, “listen”.

Cards

משטחי זכוכית שקופים למחצה עם blur.

כותרת בפונט דק (medium), טקסט בהיר, ריווח נדיב.

גבולות “נושמים” — לא יותר מ־8px radius בצל.

Icons

קו דק (1.25px), עיגולים מושלמים, אין מילוי.

תמיד באפור בינוני או כחול עמום.

אפקט הילה עדין במגע (glow faint).

🧭 3. Typography & Layout

פונט ראשי: Satoshi / Inter Light

ריווח מוגדל: letter-spacing 0.05–0.1em

שורות אוויריות (line-height 1.6–1.8).

מרחב לבן = נשימה.
כל מסך צריך להכיל לפחות 40% white space.

💫 4. Motion & Atmosphere

Breathing Motion:
עיגולים, אור, כפתורים — כולם “נושמים” באיטיות.
animation-timing-function: ease-in-out;
cycle: 3–5 שניות.

Floating:
רכיבים עולים ויורדים קלות (translateY 2–4px).

Focus Glow:
בזמן אינטראקציה — אפקט אור רך (blur 15px, opacity 0.3).

🧘‍♀️ 5. Emotional Design

כל מסך הוא רגע של נוכחות.

טקסטים קצרים, נשימתיים:

“I am here.”
“Today I listen, not fix.”
“Breathing in awareness.”

הימנעי מרעש חזותי או טקסטואלי — האפליקציה היא מרחב שקט.

יש לאפשר לרגש להוביל את פונקציית ה-UI:
צבע, קול, תאורה, תנועה — כולם משתנים לפי מצב רגשי.

⚙️ 6. Implementation Guidelines
רכיב פרמטר עיצוב ערך
Corner Radius 24–32px נאומורפי רך
Shadow rgba(0,0,0,0.1) 8px 8px 20px עדין מאוד
Glass Blur 20px לא יותר מזה
Accent Opacity 15–30% שקיפות רגשית
Animation Duration 3–5s קצב נשימה


