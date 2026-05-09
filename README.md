# 📄 Resume Builder — Instructions

## Kya hai yeh?
Ek simple resume builder web app — koi bhi apna resume bana sakta hai aur PDF mein download kar sakta hai.

## Files Structure
```
resume-builder/
├── index.html          ← Main app (browser mein yahi kholein)
├── css/
│   └── style.css       ← Saara styling (UI + Resume)
├── js/
│   ├── data.js         ← Default/Sample data
│   ├── builder.js      ← Resume HTML generator
│   ├── theme.js        ← Color themes
│   └── app.js          ← Main controller
└── README.md           ← Yeh file
```

## Use kaise karein?
1. `index.html` browser mein kholein (double-click)
2. Left side form mein apna data fill karein
3. Right side mein live preview dekhein
4. **PDF Save karo** button dabayein → browser ka print dialog aayega → "Save as PDF" select karein

## Tabs
| Tab | Kya fill karein |
|---|---|
| 👤 Personal | Naam, role, contact info, summary |
| ⚙️ Skills | Core skills + level dots, tools, languages |
| 💼 Experience | Jobs, company, dates, bullet points |
| 🎓 Education | Degree, institute, year |
| 🏆 Extras | Achievements, footer tags |
| 🎨 Theme | 6 ready-made color themes, custom colors bhi |

## Apna data change karne ke liye (permanent)
`js/data.js` file mein `SAMPLE_DATA` object edit karein — yeh default data hai jo page load hone par fill hota hai.

## CSS theming
`css/style.css` ke top mein `:root` variables change karein. Resume variables `--r-` prefix se shuru hote hain.
