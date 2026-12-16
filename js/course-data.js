/* Course content generated from IT_Programming_Khmer.docx
   by tools/build_course_data.py. Do not edit by hand: edit the book and run the tool again. */
window.COURSE_DATA = {
  "meta": {
    "titleKh": "IT Programming & AI Web Development",
    "titleEn": "HTML5 · CSS3 · JavaScript · Gemini/ChatGPT · PHP · Python · MySQL · MongoDB",
    "author": "ហេងឧត្តម",
    "institutionKh": "វិទ្យាស្ថានពហុបច្ចេកទេសភូមិភាគតេជោសែនសៀមរាប",
    "institutionEn": "Regional Polytechnic Institute Techo Sen Siem Reap (RPITSSR)",
    "year": "២០២៦",
    "coverImage": "images/cover.webp",
    "logoImage": "images/rpitssr-logo.webp",
    "totalLessons": 10,
    "totalAppendices": 4,
    "totalPages": 74
  },
  "preface": {
    "title": "អារម្ភកថា",
    "content": "សព្វថ្ងៃនេះ ការអភិវឌ្ឍគេហទំព័រ (Web Development) បានរីកចម្រើនយ៉ាងឆាប់រហ័ស ដោយរួមបញ្ចូលគ្នារវាងបច្ចេកវិទ្យា Frontend, Backend Servers, មូលដ្ឋានទិន្នន័យទាំង SQL និង NoSQL ព្រមទាំងការប្រើប្រាស់បញ្ញាសិប្បនិម្មិត (AI) ជាអ្នកជំនួយការ។\n\nឯកសារមេរៀន «IT Programming & AI Web Development» ត្រូវបានរៀបចំឡើងសម្រាប់និស្សិតដេប៉ាតឺម៉ង់ព័ត៌មានវិទ្យា នៃវិទ្យាស្ថានពហុបច្ចេកទេសភូមិភាគតេជោសែនសៀមរាប (RPITSSR) ដោយផ្ដោតលើការអនុវត្តជាក់ស្ដែងជាចម្បង។\n\nខ្លឹមសារមេរៀនសង្កត់ធ្ងន់យ៉ាងលម្អិតលើមុខងាររបស់ HTML5 និង CSS3 បន្តដោយ JavaScript DOM, ការប្រើប្រាស់ AI (Google Gemini & ChatGPT) បង្កើត និង Debug គេហទំព័រ, Backend PHP (Laragon) និង Python (Flask), មូលដ្ឋានទិន្នន័យ MySQL និង MongoDB រហូតដល់ Final Capstone Project។",
    "signOff": {
      "location": "សៀមរាប",
      "date": "ឆ្នាំ២០២៦",
      "role": "រៀបចំ និងចងក្រងដោយ",
      "author": "ហេងឧត្តម"
    }
  },
  "courseIntro": {
    "title": "សេចក្តីផ្តើមនៃមុខវិជ្ជា",
    "content": "## ១. ការពិពណ៌នាអំពីមុខវិជ្ជា (Course Description)\n\nមុខវិជ្ជា **IT Programming & AI Web Development** ផ្ដោតលើការសាងសង់គេហទំព័រ និងកម្មវិធី Web Application សម័យថ្មី។ និស្សិតសិក្សាលម្អិតលើ **HTML5** និង **CSS3** បន្ថែមអន្តរកម្មដោយ **JavaScript**, ប្រើ **Gemini & ChatGPT**, សរសេរ Backend ដោយ **PHP** និង **Python (Flask)** ព្រមទាំងរក្សាទុកទិន្នន័យក្នុង **MySQL** និង **MongoDB**។\n\n## ២. គោលដៅនៃមុខវិជ្ជា (Course Learning Outcomes)\n\n- រៀបចំបរិស្ថានអភិវឌ្ឍន៍៖ VS Code, Chrome DevTools, Laragon, Python និង MongoDB Compass\n- ប្រើប្រាស់មុខងារ HTML5 លម្អិត (Head/Meta/SEO, Semantic Tags, Tables, Media, Forms & Validation)\n- ប្រើប្រាស់ CSS3 លម្អិត (Specificity, Selectors, Variables, Box Model, Positioning, Flexbox, Grid, Animations & Media Queries)\n- សរសេរ JavaScript DOM, Events, Form Validation, localStorage និង fetch() API\n- ប្រើប្រាស់ Google Gemini និង ChatGPT តាមក្បួន Prompt Engineering ដើម្បីបង្កើត និង Debug គេហទំព័រ\n- អភិវឌ្ឍ Backend ដោយ PHP (Laragon) និង Python (Flask) ភ្ជាប់ជាមួយ MySQL (PDO) និង MongoDB (pymongo)\n\n## ៣. ការវាយតម្លៃ (Assessment)\n\n- **ការងារជាក្រុម (Group Work) ៖** ១០%\n- **វត្តមាន និងការចូលរួម ៖** ១៥%\n- **កិច្ចការស្រាវជ្រាវ និងលំហាត់អនុវត្ត ៖** ១៥%\n- **ប្រឡងពាក់កណ្ដាលវគ្គ (Midterm) ៖** ២០%\n- **គម្រោង និងប្រឡងបញ្ចប់វគ្គ (Final Project) ៖** ៤០%"
  },
  "lessons": [
    {
      "id": "lesson-01",
      "number": 1,
      "isAppendix": false,
      "appendixNum": null,
      "label": "មេរៀនទី ១",
      "title": "សេចក្តីណែនាំអំពី Web Development, Setup ឧបករណ៍ និង AI Copilot",
      "fullTitle": "មេរៀនទី ១ ៖ សេចក្តីណែនាំអំពី Web Development, Setup ឧបករណ៍ និង AI Copilot",
      "kindLabel": "",
      "pageStart": 6,
      "pageEnd": 12,
      "objectives": [
        "ពន្យល់ពីភាពខុសគ្នារវាង Static Website និង Dynamic Web Application រួមទាំងស្ថាបត្យកម្ម Full Stack",
        "យល់ពីតួនាទីនៃបច្ចេកវិទ្យាស្នូលទាំងអស់ (`HTML5`, `CSS3`, `JavaScript`, `PHP`, `Python`, `MySQL`, `MongoDB`)",
        "ដំឡើង និងរៀបចំបរិស្ថានការងារ៖ VS Code (+ Extensions), Google Chrome DevTools, Laragon, Python និង MongoDB Compass",
        "យល់ដឹងពីការប្រើប្រាស់ AI (Google Gemini និង ChatGPT) ជាអ្នកជំនួយការបង្កើតគេហទំព័រប្រកបដោយសុវត្ថិភាព",
        "បង្កើតរចនាសម្ព័ន្ធ Project Folder ស្តង់ដារ និងសរសេរគេហទំព័រដំបូង (`index.html`) ដោយជោគជ័យ"
      ],
      "sections": [
        {
          "title": "១.១. គេហទំព័រ កម្មវិធី Web Application និងស្ថាបត្យកម្ម Full Stack",
          "items": [
            {
              "type": "paragraph",
              "text": "ក្នុងយុគសម័យឌីជីថលបច្ចុប្បន្ន ការអភិវឌ្ឍគេហទំព័រ (Web Development) មិនមែនគ្រាន់តែជាការបង្កើតទំព័រព័ត៌មានធម្មតាប៉ុណ្ណោះទេ ប៉ុន្តែវាគឺជាការសាងសង់ប្រព័ន្ធកម្មវិធីពេញលេញ ដែលអាចទទួលទិន្នន័យ គណនា រក្សាទុកក្នុងមូលដ្ឋានទិន្នន័យ និងផ្ដល់សេវាកម្មអនឡាញបាន។ នៅពេលអ្នកប្រើប្រាស់បើក Browser ហើយវាយអាសយដ្ឋាន URL (ឧទាហរណ៍ `http://localhost/shop/`) ទំនាក់ទំនងរវាង <strong>Client (Frontend)</strong> និង <strong>Server (Backend & Database)</strong> ដំណើរការជាបួនជំហាន៖"
            },
            {
              "type": "bullets",
              "items": [
                "<strong>១. Client Request (Frontend)៖</strong> កម្មវិធី Browser (Chrome/Edge) ផ្ញើសំណើ `HTTP Request` ទៅកាន់ Web Server។",
                "<strong>២. Server Processing (Backend)៖</strong> Web Server (Apache ក្នុង Laragon ឬ Python Flask) ដំណើរការកូដ Logic ផ្ទៀងផ្ទាត់សិទ្ធិ និងសំណើអ្នកប្រើ។",
                "<strong>៣. Database Query (SQL / NoSQL)៖</strong> Server ទាក់ទងទៅ <strong>MySQL</strong> (តាម SQL/PDO) ឬ <strong>MongoDB</strong> (តាម Document Query) ដើម្បីទាញ ឬរក្សាទុកទិន្នន័យ។",
                "<strong>៤. HTTP Response៖</strong> Server ផ្ញើលទ្ធផលជា `HTML`, `CSS`, `JavaScript` ឬ `JSON` ត្រឡប់មក Browser ដើម្បីបង្ហាញលើអេក្រង់។"
              ]
            },
            {
              "type": "image",
              "src": "images/lessons/lesson-01/fig-01.webp",
              "caption": "រូបភាពទី ១.១ ៖ ស្ថាបត្យកម្ម Full Stack Web Development + AI Copilot"
            },
            {
              "type": "table",
              "headers": [
                "<strong>លក្ខណៈប្រៀបធៀប</strong>",
                "<strong>Static Website (គេហទំព័រឋិតិ)</strong>",
                "<strong>Dynamic Web Application (គេហទំព័រថាមវន្ត)</strong>"
              ],
              "rows": [
                [
                  "បច្ចេកវិទ្យាស្នូល",
                  "`HTML5`, `CSS3`, `JavaScript`",
                  "`HTML5/CSS3/JS` + `PHP` ឬ `Python` + `MySQL/MongoDB`"
                ],
                [
                  "ការផ្លាស់ប្ដូរទិន្នន័យ",
                  "ទិន្នន័យត្រូវកែក្នុងកូដ HTML ដោយផ្ទាល់",
                  "ទិន្នន័យទាញចេញពី Database និងកែប្រែបានតាម Dashboard"
                ],
                [
                  "សមត្ថភាពអន្តរកម្ម",
                  "បង្ហាញព័ត៌មាន តារាង ទម្រង់បង្ហាញលទ្ធផលលើ Browser",
                  "ចុះឈ្មោះ Login, Search/Filter, CRUD, កម្ម៉ង់ទំនិញ, API"
                ],
                [
                  "ឧទាហរណ៍ជាក់ស្ដែង",
                  "Portfolio, ទំព័រណែនាំក្រុមហ៊ុន, Landing Page",
                  "ប្រព័ន្ធគ្រប់គ្រងហាង, E-Commerce, ប្រព័ន្ធចុះឈ្មោះនិស្សិត"
                ]
              ]
            }
          ]
        },
        {
          "title": "១.២. ផែនទីបច្ចេកវិទ្យាស្នូលក្នុងការអភិវឌ្ឍគេហទំព័រ",
          "items": [
            {
              "type": "paragraph",
              "text": "ឯកសារមេរៀននេះ ត្រូវបានរៀបចំយ៉ាងសម្រិតសម្រាំង ដើម្បីឱ្យនិស្សិតចាប់បានមូលដ្ឋានគ្រឹះ <strong>HTML5 និង CSS3 យ៉ាងលម្អិត</strong> ជាមុនសិន បន្ទាប់មកបន្ថែមអន្តរកម្មដោយ <strong>JavaScript</strong> រួចសិក្សាពីការប្រើប្រាស់ <strong>AI (Gemini & ChatGPT)</strong> ដើម្បីបង្កើនល្បឿនអភិវឌ្ឍន៍ និងឈានទៅដល់ Backend ពីរជម្រើស (<strong>PHP</strong> និង <strong>Python</strong>) ជាមួយ Database ពីរប្រភេទ (<strong>MySQL</strong> និង <strong>MongoDB</strong>)។"
            },
            {
              "type": "table",
              "headers": [
                "<strong>ស្រទាប់ (Layer)</strong>",
                "<strong>បច្ចេកវិទ្យា</strong>",
                "<strong>តួនាទីសំខាន់</strong>"
              ],
              "rows": [
                [
                  "Structure & Style (លម្អិត)",
                  "`HTML5` & `CSS3`",
                  "រចនាសម្ព័ន្ធទំព័រ Semantic, Tables, Forms, Box Model, Flexbox, Grid, Responsive"
                ],
                [
                  "Client Interactivity",
                  "`JavaScript` (ES6+ & DOM)",
                  "Variables, Logic, DOM Manipulation, Events, Form Validation, `localStorage`, `fetch()`"
                ],
                [
                  "AI Copilot",
                  "`Google Gemini` & `ChatGPT`",
                  "Prompt Engineering, UI Layout Generation, Code Explanation & Debugging"
                ],
                [
                  "Backend Servers",
                  "`PHP 8` (Laragon) & `Python` (Flask)",
                  "ទទួល Form `GET`/`POST`, Sessions, Routing, Template & JSON REST API"
                ],
                [
                  "Databases (SQL & NoSQL)",
                  "`MySQL` & `MongoDB`",
                  "តារាង SQL + PDO Prepared Statements (`shop_db`) និង NoSQL Documents (`pymongo`)"
                ],
                [
                  "Capstone Project",
                  "Full Stack + AI Web App",
                  "សាងសង់គម្រោងគេហទំព័រពេញលេញ តេស្តសុវត្ថិភាព និងធ្វើបទបង្ហាញ"
                ]
              ]
            }
          ]
        },
        {
          "title": "១.៣. ការដំឡើង និងរៀបចំឧបករណ៍ស្នូលទាំង ៥",
          "items": [
            {
              "type": "paragraph",
              "text": "មុនពេលចាប់ផ្ដើមសរសេរកូដ សូមដំឡើង និងត្រួតពិនិត្យកម្មវិធីស្នូលទាំង ៥ នៅលើកុំព្យូទ័ររបស់អ្នក៖"
            },
            {
              "type": "bullets",
              "items": [
                "<strong>១. Visual Studio Code (VS Code)៖</strong> កម្មវិធីសរសេរកូដស្តង់ដារ ដោយដំឡើង Extensions សំខាន់ៗគឺ `Live Server`, `Auto Rename Tag`, `Prettier`, `PHP Intelephense` និង `Python`។",
                "<strong>២. Google Chrome & DevTools (</strong>`F12`<strong>)៖</strong> ប្រើសម្រាប់បើកមើលទំព័រ Inspect HTML/CSS, សាកល្បងអេក្រង់ Mobile (`Ctrl + Shift + M`) និងពិនិត្យកំហុស JavaScript ក្នុង Console។",
                "<strong>៣. Laragon (Apache + PHP 8 + MySQL + phpMyAdmin)៖</strong> កម្មវិធី Local Server លឿន និងស្រាល ដោយរក្សាទុកកូដ PHP ក្នុង `C:\\laragon\\www\\`។",
                "<strong>៤. Python 3 & pip៖</strong> ដំឡើង Python (ធីក `Add Python to PATH` ពេលដំឡើង) ដើម្បីអាចរត់ Script, ដំឡើង `flask`, `mysql-connector-python` និង `pymongo`។",
                "<strong>៥. MongoDB Community / Atlas & MongoDB Compass៖</strong> ប្រើសម្រាប់គ្រប់គ្រង Database បែប NoSQL តាមផ្ទាំង GUI និង `mongosh` CLI។"
              ]
            },
            {
              "type": "image",
              "src": "images/lessons/lesson-01/fig-02.webp",
              "caption": "រូបភាពទី ១.២ ៖ ឧបករណ៍ស្នូលទាំង ៥ និងទីតាំង Project Folders"
            }
          ]
        },
        {
          "title": "១.៤. សេចក្តីណែនាំអំពី AI (Gemini & ChatGPT) ក្នុងការបង្កើតគេហទំព័រ",
          "items": [
            {
              "type": "paragraph",
              "text": "បច្ចុប្បន្ន អ្នកអភិវឌ្ឍន៍គេហទំព័រអាជីពប្រើប្រាស់ AI ដូចជា <strong>Google Gemini</strong> (`gemini.google.com`) និង <strong>ChatGPT</strong> (`chatgpt.com`) ជាជំនួយការ (AI Copilot) ដើម្បីបំបែកគំនិតរចនា បង្កើតកូដគំរូ HTML/CSS រហ័ស ពន្យល់កំហុស (Errors) និងសរសេរទិន្នន័យសាកល្បង។ ទោះយ៉ាងណា AI មិនអាចជំនួសការយល់ដឹងមូលដ្ឋានរបស់មនុស្សបានទេ — អ្នកត្រូវចេះ HTML, CSS, JavaScript, Backend និង Database ជាមុន ទើបអាចត្រួតពិនិត្យ កែប្រែ និងរកចំណុចខ្វះខាតរបស់កូដ AI បាន។"
            },
            {
              "type": "callout",
              "kind": "warning",
              "text": "<strong>ចំណាំសុវត្ថិភាព ៖ កុំ Copy-Paste កូដពី AI ដោយមិនបានអាន និងសាកល្បង</strong>\nកុំដាក់ពាក្យសម្ងាត់ (Passwords), API Keys ឬទិន្នន័យសម្ងាត់ពិតរបស់អតិថិជនចូលទៅក្នុង Prompt របស់ AI ជាសាធារណៈ។\nត្រូវពិនិត្យជានិច្ចថាតើកូដ PHP/Python/SQL ដែល AI បង្កើតមានប្រើ Prepared Statements ការពារ SQL Injection និង `htmlspecialchars()` ការពារ XSS ដែរឬទេ។"
            }
          ]
        },
        {
          "title": "១.៥. រចនាសម្ព័ន្ធ Project និងការបង្កើតគេហទំព័រដំបូង",
          "items": [
            {
              "type": "paragraph",
              "text": "ការរៀបចំឈ្មោះ Folder និង File ឱ្យមានរបៀបរៀបរយ ជួយការពារកំហុសដាច់តំណភ្ជាប់ (`404 Not Found`)។ គួរដាក់ឈ្មោះជាអក្សរឡាតាំងតូច គ្មានដកឃ្លា ដោយប្រើសញ្ញា `-` ជំនួសដកឃ្លា ដូចជា `web-project/lesson01/index.html`។"
            },
            {
              "type": "code",
              "title": "ឧទាហរណ៍កូដ ១.១ ៖ គេហទំព័រដំបូង (D:\\web-project\\lesson01\\index.html)",
              "code": "<!DOCTYPE html>\n<html lang=\"km\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>មេរៀនទី ១ - គេហទំព័រដំបូង</title>\n</head>\n<body>\n  <header>\n    <h1>សួស្តី Full Stack Web &amp; AI</h1>\n    <p>រៀបចំដោយ និស្សិតដេប៉ាតឺម៉ង់ព័ត៌មានវិទ្យា RPITSSR</p>\n  </header>\n  <main>\n    <p>នេះគឺជាគេហទំព័រ HTML5 ដំបូងបំផុតរបស់ខ្ញុំ!</p>\n  </main>\n</body>\n</html>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "<strong>លំហាត់អនុវត្តប្រចាំមេរៀនទី ១ (Hands-on Practice)</strong>\n១. បង្កើត Folder `D:\\web-project\\lesson01\\` រួចបើកក្នុង VS Code និងបង្កើតឯកសារ `index.html` ដូចកូដខាងលើ។\n២. បើកឯកសារដោយចុចស្តាំ → `Open with Live Server` ក្នុង Chrome ហើយចុច `F12` ដើម្បីមើលផ្ទាំង Elements និង Console។\n៣. បើក Laragon ចុច `Start All` ហើយពិនិត្យថា Apache និង MySQL ដំណើរការធម្មតា រួមទាំងសាកល្បងវាយ `python --version` ក្នុង Terminal។"
            },
            {
              "type": "callout",
              "kind": "note",
              "text": "<strong>សង្ខេបមេរៀនទី ១ (Lesson Summary)</strong>\n• Full Stack Web Development រួមមាន Frontend (`HTML5`, `CSS3`, `JS`), Backend (`PHP`, `Python`) និង Database (`MySQL` SQL, `MongoDB` NoSQL)។\n• ឧបករណ៍ស្នូលទាំង ៥ រួមមាន VS Code, Chrome DevTools, Laragon, Python និង MongoDB Compass។\n• Google Gemini និង ChatGPT ជា AI Copilot ជួយបង្កើនល្បឿនអភិវឌ្ឍន៍ ប៉ុន្តែអ្នកសរសេរកូដត្រូវត្រួតពិនិត្យ និងកែលម្អដោយខ្លួនឯង។"
            }
          ]
        },
        {
          "title": "សំណួរត្រួតពិនិត្យការយល់ដឹង (Chapter Review Questions)",
          "items": [
            {
              "type": "quiz",
              "title": "ក. សំណួរពហុជ្រើសរើស (Multiple Choice Questions)",
              "isExam": false,
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "តើបច្ចេកវិទ្យាណាខ្លះដែលដំណើរការនៅផ្នែក Frontend (Client-Side) ក្នុង Web Browser?",
                  "options": [
                    {
                      "key": "A",
                      "text": "PHP និង MySQL"
                    },
                    {
                      "key": "B",
                      "text": "HTML5, CSS3 និង JavaScript"
                    },
                    {
                      "key": "C",
                      "text": "Python និង MongoDB"
                    },
                    {
                      "key": "D",
                      "text": "Apache និង phpMyAdmin"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "HTML5, CSS3 និង JavaScript"
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "តើឯកសារ `.php` ត្រូវរក្សាទុកនៅ Folder ណាក្នុងកម្មវិធី Laragon?",
                  "options": [
                    {
                      "key": "A",
                      "text": "C:\\laragon\\www\\"
                    },
                    {
                      "key": "B",
                      "text": "C:\\Windows\\System32\\"
                    },
                    {
                      "key": "C",
                      "text": "Desktop"
                    },
                    {
                      "key": "D",
                      "text": "C:\\Program Files\\"
                    }
                  ],
                  "answer": "A",
                  "answerNote": "C:\\laragon\\www\\"
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "តើបច្ចេកវិទ្យាណាជាប្រភេទ NoSQL Document Database?",
                  "options": [
                    {
                      "key": "A",
                      "text": "MySQL"
                    },
                    {
                      "key": "B",
                      "text": "CSS3"
                    },
                    {
                      "key": "C",
                      "text": "MongoDB"
                    },
                    {
                      "key": "D",
                      "text": "HTML5"
                    }
                  ],
                  "answer": "C",
                  "answerNote": "MongoDB"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "តើគ្រាប់ចុចកាត់ណាដែលបើក Chrome DevTools ដើម្បី Inspect កូដ HTML/CSS?",
                  "options": [
                    {
                      "key": "A",
                      "text": "F1"
                    },
                    {
                      "key": "B",
                      "text": "F5"
                    },
                    {
                      "key": "C",
                      "text": "F12"
                    },
                    {
                      "key": "D",
                      "text": "Ctrl + S"
                    }
                  ],
                  "answer": "C",
                  "answerNote": "F12"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "តើគោលការណ៍ណាមួយដែលត្រឹមត្រូវបំផុតពេលប្រើ Gemini ឬ ChatGPT បង្កើតកូដ Website?",
                  "options": [
                    {
                      "key": "A",
                      "text": "Copy-Paste ដោយមិនបាច់អានកូដ"
                    },
                    {
                      "key": "B",
                      "text": "ដាក់ពាក្យសម្ងាត់ Database ពិតក្នុង Prompt"
                    },
                    {
                      "key": "C",
                      "text": "អាន ត្រួតពិនិត្យ សាកល្បង និងកែសម្រួលកូដ AI"
                    },
                    {
                      "key": "D",
                      "text": "លុប HTML ចេញទាំងអស់"
                    }
                  ],
                  "answer": "C",
                  "answerNote": "អាន ត្រួតពិនិត្យ សាកល្បង និងកែសម្រួលកូដ AI"
                }
              ]
            },
            {
              "type": "short-questions",
              "title": "ខ. សំណួរត្រិះរិះ និងឆ្លើយខ្លី (Short Answer Questions)",
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "ចូររៀបរាប់ជំហានទាំង ៤ នៃទំនាក់ទំនង Client-Server នៅពេលអ្នកប្រើបើក Website មួយ។",
                  "answer": "១) Browser ផ្ញើ HTTP Request ទៅ Server; ២) Backend (PHP/Python) ដំណើរការ Logic; ៣) Database (MySQL/MongoDB) ផ្ដល់ឬរក្សាទុកទិន្នន័យ; ៤) Server ផ្ញើ HTML/CSS/JS/JSON ត្រឡប់មក Browser។"
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "តើ Static Website និង Dynamic Web Application ខុសគ្នាដូចម្ដេច?",
                  "answer": "Static Website ប្រើតែ HTML/CSS/JS បង្ហាញខ្លឹមសារថេរ (ត្រូវកែក្នុងកូដផ្ទាល់) ចំណែក Dynamic Web Application មាន Backend (PHP/Python) និង Database (MySQL/MongoDB) ដែលអាច Login, Search និង CRUD ទិន្នន័យបាន។"
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "ចូរប្រាប់មុខងាររបស់កម្មវិធី VS Code, Laragon និង MongoDB Compass ក្នុងវគ្គសិក្សានេះ។",
                  "answer": "VS Code ប្រើសរសេរកូដ; Laragon បើក Apache, PHP និង MySQL Server លើម៉ាស៊ីនផ្ទាល់; MongoDB Compass ប្រើមើល និងគ្រប់គ្រង MongoDB Collections/Documents តាម GUI។"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "ហេតុអ្វីបានជាការដាក់ឈ្មោះ Folder និង File គួរប្រើអក្សរតូច និងគ្មានដកឃ្លា?",
                  "answer": "ដើម្បីការពារបញ្ហា Link ខូចលើ Linux Web Server (ដែលប្រកាន់អក្សរធំ-តូច) និងជៀសវាង `%20` ក្នុង URL។"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "តើ Google Gemini ឬ ChatGPT អាចជួយអ្វីខ្លះដល់អ្នកសរសេរកូដ និងមានហានិភ័យអ្វីខ្លះប្រសិនបើមិនត្រួតពិនិត្យ?",
                  "answer": "ជួយបង្កើតគំរូ HTML/CSS/JS ពន្យល់កូដ និង Debug Errors; ប៉ុន្តែអាចមានហានិភ័យបង្កើតកូដខ្វះ Responsive, Link រូបភាពក្លែងក្លាយ ឬខ្វះសុវត្ថិភាព SQLi/XSS។"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-02",
      "number": 2,
      "isAppendix": false,
      "appendixNum": null,
      "label": "មេរៀនទី ២",
      "title": "HTML5 លម្អិតលើរចនាសម្ព័ន្ធ និងមុខងារទាំងអស់",
      "fullTitle": "មេរៀនទី ២ ៖ HTML5 លម្អិតលើរចនាសម្ព័ន្ធ និងមុខងារទាំងអស់",
      "kindLabel": "",
      "pageStart": 13,
      "pageEnd": 23,
      "objectives": [
        "ប្រើប្រាស់រចនាសម្ព័ន្ធ HTML5 Document (`<!DOCTYPE html>`, `<html>`, `<head>`, Meta Tags, SEO, Open Graph, Favicon, `<body>`) បានត្រឹមត្រូវ",
        "យល់ច្បាស់ពី Global Attributes (`id`, `class`, `style`, `title`, `data-*`, `hidden`) និងភាពខុសគ្នារវាង Block និង Inline Elements",
        "ប្រើប្រាស់ Headings (`<h1>`–`<h6>`), Text Formatting Tags (`<strong>`, `<em>`, `<mark>`, `<code>`, `<pre>`, `<blockquote>`), Links និង Navigation",
        "បញ្ចូលរូបភាព និង Multimedia លម្អិត (`<img>`, `<figure>`, `<picture>`, `<audio>`, `<video>`, `<iframe>`, `<svg>`)",
        "បង្កើត Lists (`<ul>`, `<ol>`, `<dl>`) និង HTML5 Tables កម្រិតខ្ពស់ (`<thead>`, `<tbody>`, `<tfoot>`, `colspan`, `rowspan`, `scope`)",
        "សាងសង់ HTML5 Forms គ្រប់ Input Types រួមទាំង `select`, `textarea`, `fieldset`, `datalist` និង Validation Attributes",
        "រៀបចំ Semantic HTML5 Tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<details>`) សម្រាប់ SEO និង Accessibility"
      ],
      "sections": [
        {
          "title": "២.១. រចនាសម្ព័ន្ធស្តង់ដារឯកសារ HTML5 និង <head> Metadata",
          "items": [
            {
              "type": "paragraph",
              "text": "<strong>HTML5 (HyperText Markup Language version 5)</strong> គឺជាភាសាសម្គាល់ស្តង់ដារសម្រាប់បង្កើតរចនាសម្ព័ន្ធខ្លឹមសារទាំងអស់នៅលើគេហទំព័រ។ គ្រប់ឯកសារ HTML5 ត្រូវចាប់ផ្ដើមដោយ `<!DOCTYPE html>` ដើម្បីប្រាប់ Browser ឱ្យដំណើរការក្នុង Standards Mode ហើយបែងចែកជាពីរផ្នែកធំៗនៅក្នុង `<html>` គឺ `<head>` (ផ្ទុកព័ត៌មានបច្ចេកទេស មិនបង្ហាញលើផ្ទៃទំព័រ) និង `<body>` (ផ្ទុករាល់មាតិកាដែលអ្នកប្រើមើលឃើញ)។"
            },
            {
              "type": "table",
              "headers": [
                "<strong>Tag ក្នុង <head></strong>",
                "<strong>មុខងារលម្អិត (Function)</strong>",
                "<strong>ឧទាហរណ៍ការប្រើប្រាស់</strong>"
              ],
              "rows": [
                [
                  "`<!DOCTYPE html>`",
                  "ប្រកាសថាឯកសារប្រើស្តង់ដារ HTML5",
                  "`<!DOCTYPE html>` (បន្ទាត់ដំបូង)"
                ],
                [
                  "`<meta charset>`",
                  "កំណត់ការអ៊ិនកូដតួអក្សរ UTF-8 ដើម្បីស្គាល់អក្សរខ្មែរច្បាស់",
                  "`<meta charset=\"UTF-8\">`"
                ],
                [
                  "`<meta name=\"viewport\">`",
                  "បញ្ជាឱ្យទំព័របត់បែនទំហំត្រឹមត្រូវលើទូរស័ព្ទ (Responsive)",
                  "`<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">`"
                ],
                [
                  "`<meta name=\"description\">`",
                  "ពិពណ៌នាខ្លីអំពីគេហទំព័រសម្រាប់ Google Search (SEO)",
                  "`<meta name=\"description\" content=\"ហាងលក់សៀវភៅអនឡាញ\">`"
                ],
                [
                  "`<meta property=\"og:*\">`",
                  "Open Graph Meta Tags បង្ហាញរូបនិងចំណងជើងពេលចែករំលែកលើ Telegram/Facebook",
                  "`<meta property=\"og:title\" content=\"RPITSSR\">`"
                ],
                [
                  "`<link rel=\"icon\">`",
                  "ដាក់រូបសញ្ញាតូច (Favicon) នៅលើ Browser Tab",
                  "`<link rel=\"icon\" href=\"images/logo.png\">`"
                ],
                [
                  "`<link rel=\"stylesheet\">`",
                  "ភ្ជាប់ឯកសារ CSS ខាងក្រៅមកប្រើលើទំព័រ",
                  "`<link rel=\"stylesheet\" href=\"css/style.css\">`"
                ],
                [
                  "`<title>`",
                  "កំណត់ឈ្មោះទំព័រលើ Browser Tab និង Bookmark",
                  "`<title>ទំព័រដើម | Web Shop</title>`"
                ]
              ]
            },
            {
              "type": "image",
              "src": "images/lessons/lesson-02/fig-01.webp",
              "caption": "រូបភាពទី ២.១ ៖ រចនាសម្ព័ន្ធ HTML5 Document, Meta Tags និង Semantic Layout"
            }
          ]
        },
        {
          "title": "២.២. HTML Elements, Global Attributes និង Block vs Inline",
          "items": [
            {
              "type": "paragraph",
              "text": "<strong>HTML Element</strong> រួមមាន Opening Tag (`<p>`), Content និង Closing Tag (`</p>`)។ Element ខ្លះមិនមានខ្លឹមសារខាងក្នុងទេ ហៅថា <strong>Void (Empty) Elements</strong> ដូចជា `<meta>`, `<link>`, `<img>`, `<br>`, `<hr>`, `<input>`, `<source>`។ រីឯ <strong>Global Attributes</strong> អាចប្រើបានស្ទើរតែគ្រប់ HTML Tags ទាំងអស់ដើម្បីកំណត់អត្តសញ្ញាណ ទិន្នន័យ និងមុខងារ។"
            },
            {
              "type": "table",
              "headers": [
                "<strong>Global Attribute</strong>",
                "<strong>មុខងារ និងការប្រើប្រាស់</strong>",
                "<strong>ឧទាហរណ៍</strong>"
              ],
              "rows": [
                [
                  "`id`",
                  "ឈ្មោះសម្គាល់តែមួយគត់ (Unique) សម្រាប់ Anchor `#id`, Label `for` និង JS",
                  "`<section id=\"contact\">`"
                ],
                [
                  "`class`",
                  "ឈ្មោះក្រុម (ប្រើម្ដងច្រើនដងបាន) សម្រាប់តុបតែង CSS និង JS `querySelectorAll`",
                  "`<div class=\"card featured\">`"
                ],
                [
                  "`style`",
                  "សរសេរ Inline CSS ផ្ទាល់លើ Tag (ប្រើតែពេលចាំបាច់)",
                  "`<p style=\"color: red;\">`"
                ],
                [
                  "`title`",
                  "បង្ហាញ Tooltip ពេលយក Mouse ចង្អុលពីលើ",
                  "`<abbr title=\"HyperText Markup Language\">HTML</abbr>`"
                ],
                [
                  "`data-*`",
                  "ផ្ទុកទិន្នន័យផ្ទាល់ខ្លួនក្នុង HTML ដើម្បីឱ្យ JavaScript អានយកទៅប្រើ",
                  "`<button data-id=\"105\" data-price=\"25\">`"
                ],
                [
                  "`hidden`",
                  "លាក់ Element មិនឱ្យបង្ហាញលើអេក្រង់",
                  "`<div id=\"alert\" hidden>...</div>`"
                ],
                [
                  "`contenteditable`",
                  "អនុញ្ញាតឱ្យអ្នកប្រើកែអត្ថបទក្នុង Element ផ្ទាល់លើ Browser",
                  "`<p contenteditable=\"true\">កែបាន</p>`"
                ]
              ]
            },
            {
              "type": "bullets",
              "items": [
                "<strong>Block-level Elements</strong> (ដូចជា `<div>`, `<p>`, `<h1>`–`<h6>`, `<ul>`, `<ol>`, `<table>`, `<section>`, `<form>`)៖ ចាប់ផ្ដើមនៅបន្ទាត់ថ្មីជានិច្ច និងលាតទទឹង `100%` នៃ Parent Container។",
                "<strong>Inline Elements</strong> (ដូចជា `<span>`, `<a>`, `<strong>`, `<em>`, `<code>`, `<img>`, `<label>`, `<input>`)៖ នៅលើជួរដេកដដែល ហើយយកទទឹងត្រឹមទំហំខ្លឹមសាររបស់វាប៉ុណ្ណោះ។"
              ]
            }
          ]
        },
        {
          "title": "២.៣. Headings, Paragraphs និង Text Formatting Tags លម្អិត",
          "items": [
            {
              "type": "paragraph",
              "text": "HTML ផ្ដល់ចំណងជើង ៦ កម្រិតពី `<h1>` (សំខាន់បំផុត ប្រើ ១ ដងក្នុង ១ ទំព័រសម្រាប់ចំណងជើងធំ) ដល់ `<h6>`។ ក្រៅពីកថាខណ្ឌ `<p>`, ការចុះបន្ទាត់ `<br>` និងបន្ទាត់ផ្ដេក `<hr>` HTML5 មាន Tags កំណត់ទម្រង់អត្ថបទតាមអត្ថន័យច្បាស់លាស់៖"
            },
            {
              "type": "table",
              "headers": [
                "<strong>Text Tag</strong>",
                "<strong>មុខងារ និងអត្ថន័យ (Semantic Meaning)</strong>",
                "<strong>លទ្ធផលក្នុង Browser</strong>"
              ],
              "rows": [
                [
                  "`<strong>` / `<b>`",
                  "`<strong>` បង្ហាញភាពសំខាន់ខ្លាំង (SEO/Screen Reader); `<b>` គ្រាន់តែដិតអក្សរ",
                  "អក្សរដិត (<strong>Bold</strong>)"
                ],
                [
                  "`<em>` / `<i>`",
                  "`<em>` សង្កត់សំឡេង (Emphasis); `<i>` សម្រាប់ពាក្យបច្ចេកទេស/ទ្រេត",
                  "អក្សរទ្រេត (*Italic*)"
                ],
                [
                  "`<mark>`",
                  "គូស Highlight ពណ៌លឿងលើពាក្យសំខាន់ ឬលទ្ធផលស្វែងរក",
                  "ផ្ទៃក្រោយពណ៌លឿង"
                ],
                [
                  "`<del>` / `<ins>`",
                  "បង្ហាញតម្លៃចាស់ដែលលុបចោល (`<del>`) និងតម្លៃថ្មីបន្ថែម (`<ins>`)",
                  "គូសបន្ទាត់កាត់ / គូសបន្ទាត់ក្រោម"
                ],
                [
                  "`<sub>` / `<sup>`",
                  "អក្សរតូចខាងក្រោម (ឧ. `H<sub>2</sub>O`) និងខាងលើ (ឧ. `x<sup>2</sup>`)",
                  "Subscript / Superscript"
                ],
                [
                  "`<code>` & `<pre>`",
                  "`<code>` សម្រាប់កូដខ្លី; `<pre>` រក្សាទុកដកឃ្លា និងការចុះបន្ទាត់ដើម",
                  "ពុម្ពអក្សរ Monospace"
                ],
                [
                  "`<blockquote>`",
                  "សម្រង់សម្ដីវែង (អាចដាក់ `cite=\"URL\"`)",
                  "ចូលបន្ទាត់ឆ្វេង"
                ]
              ]
            }
          ]
        },
        {
          "title": "២.៤. Hyperlinks (<a>) និងប្រភេទនៃតំណភ្ជាប់",
          "items": [
            {
              "type": "paragraph",
              "text": "Element `<a>` (Anchor) ប្រើជាមួយ Attribute `href` ដើម្បីបង្កើតតំណភ្ជាប់ទៅកាន់ទំព័រផ្សេង ឯកសារ ឬផ្នែកណាមួយក្នុងទំព័រដដែល៖"
            },
            {
              "type": "table",
              "headers": [
                "<strong>ប្រភេទតំណភ្ជាប់</strong>",
                "<strong>កូដ HTML ឧទាហរណ៍</strong>",
                "<strong>មុខងារ</strong>"
              ],
              "rows": [
                [
                  "External URL",
                  "`<a href=\"https://rpitssr.edu.kh\" target=\"_blank\" rel=\"noopener\">RPITSSR</a>`",
                  "បើកគេហទំព័រខាងក្រៅក្នុង Tab ថ្មីប្រកបដោយសុវត្ថិភាព"
                ],
                [
                  "Relative Path",
                  "`<a href=\"pages/about.html\">អំពីយើង</a>`",
                  "ភ្ជាប់ទៅទំព័រក្នុង Folder គម្រោងដូចគ្នា"
                ],
                [
                  "Anchor Link (`#id`)",
                  "`<a href=\"#pricing\">មើលតម្លៃ</a>`",
                  "រំកិលទំព័រចុះទៅកាន់ `<section id=\"pricing\">`"
                ],
                [
                  "Email / Phone",
                  "`<a href=\"mailto:info@shop.kh\">ផ្ញើអ៊ីមែល</a>` · `<a href=\"tel:+85512345678\">ហៅទូរស័ព្ទ</a>`",
                  "បើកកម្មវិធីផ្ញើអ៊ីមែល ឬហៅទូរស័ព្ទលើទូរស័ព្ទដៃ"
                ],
                [
                  "Download File",
                  "`<a href=\"files/catalog.pdf\" download>ទាញយក PDF</a>`",
                  "ទាញយកឯកសារដោយផ្ទាល់ជំនួសការបើកមើល"
                ]
              ]
            }
          ]
        },
        {
          "title": "២.៥. រូបភាព និង Multimedia ក្នុង HTML5 (<img>, <figure>, <video>, <audio>, <iframe>)",
          "items": [
            {
              "type": "paragraph",
              "text": "HTML5 គាំទ្រការបង្ហាញរូបភាព សំឡេង វីដេអូ និងមាតិកាបង្កប់ (Embed) ដោយផ្ទាល់ក្នុង Browser ដោយមិនចាំបាច់ដំឡើង Plugin បន្ថែម៖"
            },
            {
              "type": "bullets",
              "items": [
                "`<img>` <strong>+</strong> `<figure>` <strong>+</strong> `<figcaption>`<strong>៖</strong> ត្រូវដាក់ `src`, `alt` (អត្ថបទជំនួសសម្រាប់ SEO និងអ្នកពិការភ្នែក), `width`/`height` និង `loading=\"lazy\"` ដើម្បីឱ្យទំព័រដើរលឿន។ ប្រើ `<picture>` នៅពេលចង់ផ្ដល់រូបភាពខុសគ្នាតាមទំហំអេក្រង់។",
                "`<video>` <strong>និង</strong> `<audio>`<strong>៖</strong> ប្រើ Attributes `controls` (ប៊ូតុង Play/Pause), `autoplay muted loop` (សម្រាប់វីដេអូ Background), `poster=\"thumb.jpg\"` និង `<source src=\"...\" type=\"video/mp4\">`។",
                "`<iframe>` <strong>និង</strong> `<svg>`<strong>៖</strong> `<iframe>` ប្រើសម្រាប់បង្កប់ Google Maps ឬ YouTube Video (`loading=\"lazy\"`); ចំណែក `<svg>` គូររូប Icon/Logo ដែលច្បាស់គ្រប់ទំហំមិនបែក។"
              ]
            }
          ]
        },
        {
          "title": "២.៦. បញ្ជី (Lists) និង ២.៧. តារាងកម្រិតលម្អិត (HTML5 Tables)",
          "items": [
            {
              "type": "paragraph",
              "text": "HTML មានបញ្ជី ៣ ប្រភេទ៖ <strong>Unordered List (</strong>`<ul>`<strong>)</strong> បង្ហាញសញ្ញាចំណុចសម្រាប់ Menu ឬលក្ខណៈសម្បត្តិ, <strong>Ordered List (</strong>`<ol>`<strong>)</strong> បង្ហាញលេខរៀង (គាំទ្រ Attributes `type=\"1|A|a|I|i\"`, `start=\"5\"`, `reversed`), និង <strong>Description List (</strong>`<dl>`<strong>,</strong> `<dt>`<strong>,</strong> `<dd>`<strong>)</strong> សម្រាប់បង្ហាញពាក្យនិងនិយមន័យ។"
            },
            {
              "type": "paragraph",
              "text": "សម្រាប់ <strong>HTML5 Tables (</strong>`<table>`<strong>)</strong> គួររចនាតាមរចនាសម្ព័ន្ធស្តង់ដារដែលបែងចែកក្បាល តួ និងបាតតារាងច្បាស់លាស់៖ `<caption>` (ចំណងជើងតារាង), `<thead>` (ក្បាលជួរឈរ), `<tbody>` (ទិន្នន័យស្នូល), `<tfoot>` (ជួរសរុប), `<tr>` (ជួរដេក), `<th scope=\"col|row\">` (ក្បាល Cell) និង `<td>` (Cell ទិន្នន័យ)។ ដើម្បីបញ្ចូល Cell ច្រើនចូលគ្នា ប្រើ `colspan=\"N\"` (បញ្ចូលជួរឈរផ្ដេក) និង `rowspan=\"N\"` (បញ្ចូលជួរដេកបញ្ឈរ)។"
            },
            {
              "type": "image",
              "src": "images/lessons/lesson-02/fig-02.webp",
              "caption": "រូបភាពទី ២.២ ៖ រចនាសម្ព័ន្ធ HTML5 Table, Block vs Inline និង Multimedia Tags"
            },
            {
              "type": "code",
              "title": "ឧទាហរណ៍កូដ ២.១ ៖ តារាងផលិតផលប្រើ thead, tbody, tfoot, colspan និង rowspan",
              "code": "<table border=\"1\">\n  <caption>តារាងបញ្ជាទិញឧបករណ៍សិក្សា (Student Order)</caption>\n  <thead>\n    <tr>\n      <th scope=\"col\">ប្រភេទ</th>\n      <th scope=\"col\">ឈ្មោះទំនិញ</th>\n      <th scope=\"col\">ចំនួន</th>\n      <th scope=\"col\">តម្លៃសរុប ($)</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td rowspan=\"2\">កុំព្យូទ័រ</td>\n      <td>Mouse Wireless</td>\n      <td>2</td>\n      <td>24.00</td>\n    </tr>\n    <tr>\n      <td>Keyboard Mechanical</td>\n      <td>1</td>\n      <td>35.00</td>\n    </tr>\n  </tbody>\n  <tfoot>\n    <tr>\n      <th colspan=\"3\" scope=\"row\">សរុបទឹកប្រាក់ត្រូវបង់</th>\n      <td><strong>$59.00</strong></td>\n    </tr>\n  </tfoot>\n</table>"
            }
          ]
        },
        {
          "title": "២.៨. HTML5 Forms, Input Types និង Validation លម្អិត",
          "items": [
            {
              "type": "paragraph",
              "text": "<strong>HTML5 Form (</strong>`<form>`<strong>)</strong> គឺជាស្ពានទទួលទិន្នន័យពីអ្នកប្រើប្រាស់បញ្ជូនទៅ JavaScript, PHP ឬ Python Backend។ Attributes សំខាន់របស់ `<form>` គឺ `action` (ឯកសារ Backend ទទួលទិន្នន័យ ឧ. `save.php`), `method` (`GET` ឬ `POST`) និង `enctype=\"multipart/form-data\"` (ចាំបាច់នៅពេល Form មាន Upload រូបភាព/ឯកសារ `<input type=\"file\">`)។"
            },
            {
              "type": "table",
              "headers": [
                "<strong>Input Type / Element</strong>",
                "<strong>មុខងារ និង Validation</strong>",
                "<strong>Attributes ជំនួយសំខាន់ៗ</strong>"
              ],
              "rows": [
                [
                  "`type=\"text\"` / `password`",
                  "វាយអក្សរធម្មតា / លាក់តួអក្សរពាក្យសម្ងាត់",
                  "`name`, `placeholder`, `required`, `minlength`, `maxlength`"
                ],
                [
                  "`type=\"email\"` / `url`",
                  "ពិនិត្យទម្រង់ Email (`@`) ឬ Website URL ស្វ័យប្រវត្តិ",
                  "`required`, `autocomplete=\"email\"`"
                ],
                [
                  "`type=\"number\"` / `range`",
                  "បញ្ចូលតួលេខ ឬរំកិល Slider កំណត់កម្រិត",
                  "`min`, `max`, `step`, `value`"
                ],
                [
                  "`type=\"tel\"`",
                  "បញ្ចូលលេខទូរស័ព្ទ + ពិនិត្យទម្រង់តាម Regex",
                  "`pattern=\"0[0-9]{8,9}\"`, `placeholder=\"012345678\"`"
                ],
                [
                  "`type=\"date\"` / `time` / `color`",
                  "បង្ហាញប្រតិទិនរើសថ្ងៃ ម៉ោង និងពណ៌",
                  "`min=\"2026-01-01\"`, `value`"
                ],
                [
                  "`type=\"radio\"` / `checkbox`",
                  "`radio` រើស ១ (ត្រូវមាន `name` ដូចគ្នា); `checkbox` រើសច្រើន",
                  "`name`, `value`, `checked`"
                ],
                [
                  "`type=\"file\"`",
                  "ជ្រើសឯកសារ ឬរូបភាព Upload ទៅ Server",
                  "`accept=\"image/*,.pdf\"`, `multiple`"
                ],
                [
                  "`<select>` + `<optgroup>`",
                  "បញ្ជីទម្លាក់ចុះ (Dropdown) និងបែងចែកក្រុមជម្រើស",
                  "`name`, `required`, `<option value=\"...\">`"
                ],
                [
                  "`<textarea>` & `<datalist>`",
                  "ប្រអប់សរសេរអត្ថបទច្រើនបន្ទាត់ និងប្រអប់ណែនាំពាក្យ",
                  "`rows`, `cols`, `<input list=\"cities\">`"
                ],
                [
                  "`<fieldset>` & `<legend>`",
                  "ដាក់ស៊ុមចងក្រុមសំណួរក្នុង Form ឱ្យមានរបៀប",
                  "`disabled` (បិទទាំងក្រុម)"
                ]
              ]
            },
            {
              "type": "image",
              "src": "images/lessons/lesson-02/fig-03.webp",
              "caption": "រូបភាពទី ២.៣ ៖ HTML5 Form Architecture, Input Types និង Built-in Validation"
            }
          ]
        },
        {
          "title": "២.៩. Semantic HTML5 និង Accessibility (a11y)",
          "items": [
            {
              "type": "paragraph",
              "text": "ជំនួសឱ្យការប្រើ `<div>` គ្រប់ទីកន្លែង (ដែលពិបាកអានកូដ និងមិនល្អសម្រាប់ SEO) HTML5 ផ្ដល់ <strong>Semantic Elements</strong> ដែលបញ្ជាក់តួនាទីច្បាស់លាស់៖"
            },
            {
              "type": "bullets",
              "items": [
                "`<header>` (ផ្នែកក្បាលទំព័រ), `<nav>` (Menu តំណភ្ជាប់), `<main>` (ខ្លឹមសារស្នូលមានតែ ១ ក្នុង ១ ទំព័រ), `<section>` (ផ្នែកប្រធានបទ), `<article>` (អត្ថបទឯករាជ្យ ឬ Product Card), `<aside>` (Sidebar) និង `<footer>` (ជើងទំព័រ)។",
                "<strong>Interactive Native HTML5 Tags៖</strong> `<details>` + `<summary>` (បង្កើត FAQ បិទ/បើកបានដោយមិនចាំបាច់សរសេរ JS) និង `<progress value=\"70\" max=\"100\">`។",
                "<strong>Accessibility៖</strong> ភ្ជាប់ `<label for=\"id\">` ជានិច្ច, ដាក់ `alt` លើ `<img>`, ប្រើ Headings តាមលំដាប់ `h1 → h2 → h3` និង `aria-label` លើប៊ូតុងមានតែ Icon។"
              ]
            }
          ]
        },
        {
          "title": "២.១០. ការអនុវត្ត៖ គេហទំព័រ HTML5 Multi-Section ពេញលេញ",
          "items": [
            {
              "type": "code",
              "title": "ឧទាហរណ៍កូដ ២.២ ៖ ទំព័រចុះឈ្មោះសិក្សាដោយ Semantic HTML5 & Validation (register.html)",
              "code": "<!DOCTYPE html>\n<html lang=\"km\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <meta name=\"description\" content=\"ទម្រង់ចុះឈ្មោះសិក្សា Web Full Stack & AI\">\n  <title>ចុះឈ្មោះសិក្សា | RPITSSR</title>\n</head>\n<body>\n  <header>\n    <h1>វិទ្យាស្ថាន RPITSSR — Web Full Stack &amp; AI</h1>\n    <nav aria-label=\"Main Menu\">\n      <a href=\"#courses\">មុខវិជ្ជា</a> | <a href=\"#register\">ចុះឈ្មោះ</a>\n    </nav>\n  </header>\n  <main>\n    <section id=\"register\">\n      <h2>ទម្រង់ចុះឈ្មោះនិស្សិតថ្មី</h2>\n      <form action=\"process.php\" method=\"POST\" enctype=\"multipart/form-data\">\n        <fieldset>\n          <legend>ព័ត៌មានផ្ទាល់ខ្លួន</legend>\n          <label for=\"fullname\">ឈ្មោះពេញ៖</label>\n          <input type=\"text\" id=\"fullname\" name=\"fullname\" required minlength=\"3\" placeholder=\"ឧ. សុខ ដារ៉ា\"><br><br>\n          <label for=\"email\">អ៊ីមែល៖</label>\n          <input type=\"email\" id=\"email\" name=\"email\" required placeholder=\"name@example.com\"><br><br>\n          <label for=\"phone\">លេខទូរស័ព្ទ៖</label>\n          <input type=\"tel\" id=\"phone\" name=\"phone\" pattern=\"0[0-9]{8,9}\" required placeholder=\"012345678\"><br><br>\n          <label for=\"track\">ជ្រើសរើសវេនសិក្សា៖</label>\n          <select id=\"track\" name=\"track\" required>\n            <option value=\"\">-- សូមជ្រើសរើស --</option>\n            <option value=\"morning\">វេនព្រឹក (08:00 - 11:00)</option>\n            <option value=\"evening\">វេនល្ងាច (17:30 - 20:30)</option>\n          </select><br><br>\n          <label for=\"photo\">រូបថត (4x6)៖</label>\n          <input type=\"file\" id=\"photo\" name=\"photo\" accept=\"image/*\"><br><br>\n          <button type=\"submit\">បញ្ជូនពាក្យសុំ</button>\n        </fieldset>\n      </form>\n    </section>\n  </main>\n  <footer><p>&copy; ២០២៦ ដេប៉ាតឺម៉ង់ព័ត៌មានវិទ្យា RPITSSR</p></footer>\n</body>\n</html>"
            },
            {
              "type": "callout",
              "kind": "note",
              "text": "<strong>សង្ខេបមេរៀនទី ២ (Lesson Summary)</strong>\n• HTML5 ប្រើ `<head>` សម្រាប់ UTF-8, Viewport Responsive, SEO Meta Tags និង Open Graph; និងប្រើ `<body>` សម្រាប់ខ្លឹមសារ។\n• តារាងស្តង់ដារប្រើ `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `scope`, `colspan` និង `rowspan`។\n• HTML5 Forms ប្រើ `method=\"POST\"`, `<label for>`, Input Types ចម្រុះ និង Validation Attributes (`required`, `minlength`, `pattern`, `min`/`max`) ដោយមិនទាន់ត្រូវការ JavaScript។"
            }
          ]
        },
        {
          "title": "សំណួរត្រួតពិនិត្យការយល់ដឹង (Chapter Review Questions)",
          "items": [
            {
              "type": "quiz",
              "title": "ក. សំណួរពហុជ្រើសរើស (Multiple Choice Questions)",
              "isExam": false,
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "តើ `<meta>` Tag ណាដែលធ្វើឱ្យ Website បង្ហាញទំហំត្រឹមត្រូវលើទូរស័ព្ទដៃ?",
                  "options": [
                    {
                      "key": "A",
                      "text": "<meta charset=\"UTF-8\">"
                    },
                    {
                      "key": "B",
                      "text": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">"
                    },
                    {
                      "key": "C",
                      "text": "<meta name=\"author\">"
                    },
                    {
                      "key": "D",
                      "text": "<meta http-equiv=\"refresh\">"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">"
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "តើ Attribute ណាដែលត្រូវបន្ថែមលើ `<form>` នៅពេលអ្នកប្រើត្រូវ Upload ឯកសារ ឬរូបភាព?",
                  "options": [
                    {
                      "key": "A",
                      "text": "method=\"GET\""
                    },
                    {
                      "key": "B",
                      "text": "enctype=\"multipart/form-data\""
                    },
                    {
                      "key": "C",
                      "text": "target=\"_blank\""
                    },
                    {
                      "key": "D",
                      "text": "novalidate"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "enctype=\"multipart/form-data\""
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "តើ Attribute ណាក្នុងតារាង HTML ដែលប្រើសម្រាប់បញ្ចូល Cell ពីរឬច្រើនតាមជួរឈរផ្ដេក?",
                  "options": [
                    {
                      "key": "A",
                      "text": "rowspan"
                    },
                    {
                      "key": "B",
                      "text": "colspan"
                    },
                    {
                      "key": "C",
                      "text": "cellpadding"
                    },
                    {
                      "key": "D",
                      "text": "scope"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "colspan"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "តើ Attribute ណារបស់ `<input>` ដែលពិនិត្យទម្រង់លេខទូរស័ព្ទដោយប្រើ Regular Expression?",
                  "options": [
                    {
                      "key": "A",
                      "text": "placeholder"
                    },
                    {
                      "key": "B",
                      "text": "required"
                    },
                    {
                      "key": "C",
                      "text": "pattern"
                    },
                    {
                      "key": "D",
                      "text": "readonly"
                    }
                  ],
                  "answer": "C",
                  "answerNote": "pattern"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "តើ Semantic Element មួយណាសម្រាប់បង្កើត FAQ ដែលអាចចុចបិទបើកបានដោយមិនបាច់ប្រើ JavaScript?",
                  "options": [
                    {
                      "key": "A",
                      "text": "<aside>"
                    },
                    {
                      "key": "B",
                      "text": "<details> និង <summary>"
                    },
                    {
                      "key": "C",
                      "text": "<figure>"
                    },
                    {
                      "key": "D",
                      "text": "<fieldset>"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "<details> និង <summary>"
                }
              ]
            },
            {
              "type": "short-questions",
              "title": "ខ. សំណួរត្រិះរិះ និងឆ្លើយខ្លី (Short Answer Questions)",
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "ចូរពន្យល់ភាពខុសគ្នារវាង `id` និង `class` ព្រមទាំងផ្ដល់ឧទាហរណ៍ការប្រើប្រាស់ `data-*` attribute។",
                  "answer": "`id` ប្រើបានតែ ១ គត់ក្នុង ១ ទំព័រ សម្រាប់សម្គាល់ធាតុពិសេស ឬ Anchor Link; `class` ប្រើម្ដងច្រើនដងបានសម្រាប់តុបតែង CSS។ `data-*` ផ្ទុកទិន្នន័យបន្ថែម ឧ. `<button data-id=\"10\">` សម្រាប់ JS អាន។"
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "ហេតុអ្វីបានជាការប្រើ `` និង `<em>` ល្អជាង `<b>` និង `<i>` ចំពោះ SEO និង Accessibility?",
                  "answer": "ព្រោះ `<strong>` និង `<em>` បញ្ជាក់អត្ថន័យថាសំខាន់ ឬសង្កត់សំឡេងដល់ Search Engine និងកម្មវិធីអានអេក្រង់ (Screen Reader) មិនមែនគ្រាន់តែប្ដូររូបរាងអក្សរឡើយ។"
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "ចូររៀបរាប់ភាពខុសគ្នារវាង Block-level Elements និង Inline Elements ព្រមទាំងឧទាហរណ៍ ៣ ក្នុងមួយប្រភេទ។",
                  "answer": "Block Elements (`<div>`, `<p>`, `<section>`) ចុះបន្ទាត់ថ្មីនិងលាតពេញទទឹង 100%; Inline Elements (`<span>`, `<a>`, `<strong>`) នៅជួរដេកដដែលនិងយកទំហំត្រឹមខ្លឹមសារ។"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "តើ `method=\"GET\"` និង `method=\"POST\"` ក្នុង `<form>` ខុសគ្នាដូចម្ដេច? ពេលណាគួរប្រើមួយណា?",
                  "answer": "`GET` ផ្ញើទិន្នន័យតាម URL (ប្រើសម្រាប់ស្វែងរក/Filter); `POST` ផ្ញើលាក់ក្នុង Request Body (ប្រើសម្រាប់ Login, ចុះឈ្មោះ, រក្សាទុកទិន្នន័យ ឬ Upload File)។"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "ចូរសរសេរកូដ HTML5 Input ដែលទទួលលេខទូរស័ព្ទកម្ពុជា (ចាប់ផ្ដើមដោយ 0 និងមាន 9 ឬ 10 ខ្ទង់) ជាមួយ Label និង `required`។",
                  "answer": "`<label for=\"phone\">ទូរស័ព្ទ៖</label><input type=\"tel\" id=\"phone\" name=\"phone\" pattern=\"0[0-9]{8,9}\" required>`"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-03",
      "number": 3,
      "isAppendix": false,
      "appendixNum": null,
      "label": "មេរៀនទី ៣",
      "title": "CSS3 លម្អិតលើមុខងារ រចនាប័ទ្ម និង Responsive Layout",
      "fullTitle": "មេរៀនទី ៣ ៖ CSS3 លម្អិតលើមុខងារ រចនាប័ទ្ម និង Responsive Layout",
      "kindLabel": "",
      "pageStart": 24,
      "pageEnd": 32,
      "objectives": [
        "យល់ច្បាស់ពី CSS Cascade, Inheritance និងអាទិភាព Selectors (Specificity Hierarchy)",
        "ប្រើប្រាស់ CSS3 Selectors លម្អិត (Combinators, Attribute Selectors, Pseudo-classes `:hover`/`:nth-child`/`:not` និង Pseudo-elements `::before`/`::after`)",
        "គ្រប់គ្រងពណ៌, Gradients, Backgrounds និង CSS Custom Properties (`:root`, `--var()`)",
        "កំណត់ Typography, Google Fonts និង CSS Units ទំនើប (`px`, `rem`, `em`, `%`, `vw`, `vh`, `clamp()`, `calc()`)",
        "ប្រើប្រាស់ CSS Box Model (`box-sizing: border-box`, `overflow`, `border-radius`, `box-shadow`) និង `display` / `position` / `z-index`",
        "រៀបចំប្លង់ ១ ទិសដៅដោយ <strong>Flexbox</strong> និង ២ ទិសដៅដោយ <strong>CSS Grid</strong> (`fr`, `repeat()`, `auto-fit`, `minmax()`, `grid-template-areas`)",
        "បន្ថែម Transitions, Transforms, `@keyframes` Animations និង Responsive Media Queries (`@media`) លើ Desktop/Tablet/Mobile"
      ],
      "sections": [
        {
          "title": "៣.១. របៀបភ្ជាប់ CSS និងគោលការណ៍ Cascade, Inheritance, Specificity",
          "items": [
            {
              "type": "paragraph",
              "text": "<strong>CSS3 (Cascading Style Sheets)</strong> កំណត់រូបរាង ពណ៌ ពុម្ពអក្សរ ប្លង់ និងចលនារបស់គេហទំព័រ។ វិធីភ្ជាប់ CSS មាន ៣ គឺ <strong>Inline CSS</strong> (`style=\"...\"` ក្នុង Tag), <strong>Internal CSS</strong> (`<style>` ក្នុង `<head>`) និង <strong>External CSS</strong> (`<link rel=\"stylesheet\" href=\"css/style.css\">` ដែលជាវិធីល្អបំផុតព្រោះបំបែក HTML និង CSS ដាច់ពីគ្នា)។"
            },
            {
              "type": "paragraph",
              "text": "នៅពេលក្បួន CSS ច្រើនប៉ះលើ Element ដូចគ្នា Browser សម្រេចតាម <strong>Specificity (អាទិភាព)</strong> ពីខ្ពស់ទៅទាប៖ `!important` (គួរជៀសវាង) → <strong>Inline Style (1000)</strong> → <strong>ID</strong> `#id` <strong>(100)</strong> → <strong>Class</strong> `.cls` <strong>/ Attribute</strong> `[type]` <strong>/ Pseudo-class</strong> `:hover` <strong>(10)</strong> → <strong>Element</strong> `p` <strong>/ Pseudo-element</strong> `::before` <strong>(1)</strong>។ ប្រសិនបើពិន្ទុស្មើគ្នា ក្បួនដែលសរសេរក្រោយគេនឹងឈ្នះ។"
            }
          ]
        },
        {
          "title": "៣.២. CSS3 Selectors លម្អិត៖ Combinators, Attribute, Pseudo-classes & Pseudo-elements",
          "items": [
            {
              "type": "table",
              "headers": [
                "<strong>ប្រភេទ Selector</strong>",
                "<strong>កូដឧទាហរណ៍</strong>",
                "<strong>មុខងារ និងការជ្រើសរើស Element</strong>"
              ],
              "rows": [
                [
                  "Basic & Grouping",
                  "`*`, `p`, `.btn`, `#nav`, `h1, h2`",
                  "ជ្រើសគ្រប់ Tag, តាមឈ្មោះ Tag, Class, ID ឬច្រើន Selector ព្រមគ្នា"
                ],
                [
                  "Descendant ( )",
                  "`.card p`",
                  "ជ្រើស `<p>` ទាំងអស់ដែលនៅខាងក្នុង `.card` (គ្រប់កម្រិត)"
                ],
                [
                  "Child (`>`)",
                  "`.menu > li`",
                  "ជ្រើស `<li>` ដែលជាកូនផ្ទាល់របស់ `.menu` ប៉ុណ្ណោះ"
                ],
                [
                  "Adjacent / Sibling (`+`, `~`)",
                  "`h2 + p` · `h2 ~ p`",
                  "`+` រើស `<p>` ជាប់បន្ទាប់ពី `<h2>`; `~` រើស `<p>` បន្ទាប់ទាំងអស់"
                ],
                [
                  "Attribute Selectors",
                  "`input[type=\"email\"]`, `a[href^=\"https\"]`",
                  "ជ្រើសតាម Attribute (`=` ស្មើ, `^=` ចាប់ផ្ដើម, `$=` បញ្ចប់, `*=` មានពាក្យ)"
                ],
                [
                  "Pseudo-classes (`:`)",
                  "`:hover`, `:focus`, `:active`, `:nth-child(even)`, `:not(.disabled)`",
                  "កំណត់ Style តាមស្ថានភាព Mouse/Focus ឬលំដាប់ជួរតារាង (Zebra rows)"
                ],
                [
                  "Pseudo-elements (`::`)",
                  "`::before`, `::after`, `::placeholder`, `::selection`",
                  "បន្ថែម Icon/Badge មុនឬក្រោយខ្លឹមសារ, កែពណ៌ Placeholder និង Highlight"
                ]
              ]
            }
          ]
        },
        {
          "title": "៣.៣. ពណ៌, Gradients, Backgrounds និង CSS Variables (:root, --var)",
          "items": [
            {
              "type": "paragraph",
              "text": "ក្នុង CSS3 យើងអាចកំណត់ពណ៌ដោយ `HEX` (`#002060`), `RGB/RGBA` (`rgba(0, 32, 96, 0.85)` សម្រាប់ភាពថ្លា), និង `HSL` (`hsl(220, 100%, 19%)`)។ ការប្រើ <strong>CSS Variables (</strong>`--name`<strong>)</strong> នៅក្នុង `:root` អនុញ្ញាតឱ្យកំណត់ពណ៌ប្រធានបទ (Theme) តែមួយកន្លែង ហើយយកទៅប្រើទូទាំងគេហទំព័រដោយ `var(--primary)` — ងាយស្រួលប្ដូរទៅ Dark Mode ទៀតផង។"
            },
            {
              "type": "bullets",
              "items": [
                "<strong>Gradients & Backgrounds៖</strong> `background: linear-gradient(135deg, #002060, #2563eb);`, `radial-gradient(...)`, `background-image: url(...)`, `background-size: cover`, `background-position: center` និង `background-repeat: no-repeat`។"
              ]
            }
          ]
        },
        {
          "title": "៣.៤. Typography Functions និង CSS Units ទំនើប",
          "items": [
            {
              "type": "table",
              "headers": [
                "<strong>Property / Unit</strong>",
                "<strong>មុខងារលម្អិត</strong>",
                "<strong>ឧទាហរណ៍ និងគន្លឹះប្រើប្រាស់</strong>"
              ],
              "rows": [
                [
                  "`font-family` & `@import`",
                  "កំណត់ពុម្ពអក្សរខ្មែរ/អង់គ្លេសពី Google Fonts ឬក្នុងម៉ាស៊ីន",
                  "`font-family: 'Kantumruy Pro', 'Khmer OS Siemreap', sans-serif;`"
                ],
                [
                  "`line-height` & `letter-spacing`",
                  "កំណត់គម្លាតបន្ទាត់ (1.5–1.8 ងាយអានអក្សរខ្មែរ) និងគម្លាតតួអក្សរ",
                  "`line-height: 1.75;`"
                ],
                [
                  "`text-overflow: ellipsis`",
                  "កាត់អត្ថបទវែងហួសប្រអប់ដោយបង្ហាញសញ្ញា `...`",
                  "`white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`"
                ],
                [
                  "`px`, `%`, `rem`, `em`",
                  "`px` ថេរ; `%` ធៀប Parent; `rem` ធៀប `<html>` (16px លំនាំដើម)",
                  "`font-size: 1.125rem; padding: 1.5rem;`"
                ],
                [
                  "`vw`, `vh`, `dvh`",
                  "ធៀបទទឹង (`vw`) និងកម្ពស់ (`vh`) នៃអេក្រង់ Browser",
                  "`min-height: 100vh;` (Hero ពេញអេក្រង់)"
                ],
                [
                  "`clamp()` & `calc()`",
                  "`clamp(min, preferred, max)` បត់បែនទំហំអក្សរតាមអេក្រង់; `calc()` គណនា",
                  "`font-size: clamp(1.5rem, 2.5vw, 2.5rem); width: calc(100% - 240px);`"
                ]
              ]
            }
          ]
        },
        {
          "title": "៣.៥. CSS Box Model និង ៣.៦. Display & Positioning លម្អិត",
          "items": [
            {
              "type": "paragraph",
              "text": "គ្រប់ Element ទាំងអស់ក្នុង CSS គឺជាប្រអប់ចតុកោណដែលផ្សំពី ៤ ស្រទាប់ពីក្នុងទៅក្រៅ៖ <strong>Content → Padding → Border → Margin</strong>។ ក្បួនមាសដែលត្រូវដាក់នៅដើមឯកសារ CSS ជានិច្ចគឺ `*, *::before, *::after { box-sizing: border-box; }` ដើម្បីឱ្យ `width` និង `height` រាប់បញ្ចូល `padding` និង `border` មិនឱ្យប្រអប់រីកលើសទំហំកំណត់។"
            },
            {
              "type": "image",
              "src": "images/lessons/lesson-03/fig-01.webp",
              "caption": "រូបភាពទី ៣.១ ៖ CSS Specificity Hierarchy និង CSS Box Model"
            },
            {
              "type": "table",
              "headers": [
                "<strong>Property</strong>",
                "<strong>តម្លៃសំខាន់ៗ (Values)</strong>",
                "<strong>មុខងារពន្យល់</strong>"
              ],
              "rows": [
                [
                  "`overflow`",
                  "`visible`, `hidden`, `scroll`, `auto`",
                  "គ្រប់គ្រងខ្លឹមសារដែលហៀរចេញពីប្រអប់ (ឧ. `overflow-x: auto` សម្រាប់តារាង)"
                ],
                [
                  "`border-radius` & `box-shadow`",
                  "`12px`, `50%` (រង្វង់), `0 8px 24px rgba(...)`",
                  "ធ្វើឱ្យជ្រុងកោងស្អាត និងបង្កើតស្រមោល Card ទំនើប"
                ],
                [
                  "`display`",
                  "`block`, `inline`, `inline-block`, `flex`, `grid`, `none`",
                  "`inline-block` នៅជួរដេកតែកំណត់ width/height បាន; `none` លាក់ទាំងស្រុង"
                ],
                [
                  "`visibility` & `opacity`",
                  "`hidden` vs `opacity: 0`",
                  "`visibility: hidden` លាក់តែរក្សាទីធ្លាទទេ; `opacity: 0..1` កំណត់ភាពថ្លា"
                ],
                [
                  "`position` & `z-index`",
                  "`static`, `relative`, `absolute`, `fixed`, `sticky`",
                  "`absolute` ដាក់លើ Parent `relative`; `sticky` ជាប់ពេល Scroll; `z-index` តម្រៀបស្រទាប់លើ-ក្រោម"
                ]
              ]
            }
          ]
        },
        {
          "title": "៣.៧. CSS Flexbox (1D Layout) និង ៣.៨. CSS Grid Layout (2D Layout)",
          "items": [
            {
              "type": "paragraph",
              "text": "<strong>Flexbox (</strong>`display: flex`<strong>)</strong> ប្រើសម្រាប់តម្រឹមធាតុតាម ១ ទិសដៅ (Row ឬ Column) ដូចជា Navigation Bar, ក្រុមប៊ូតុង ឬតម្រឹមកណ្ដាល។ <strong>CSS Grid (</strong>`display: grid`<strong>)</strong> ប្រើសម្រាប់បែងចែកប្លង់ ២ ទិសដៅ (Rows & Columns ព្រមគ្នា) ដូចជា Product Grid, Gallery ឬ Dashboard Layout។"
            },
            {
              "type": "table",
              "headers": [
                "<strong>Layout System</strong>",
                "<strong>Properties លើ Parent (Container)</strong>",
                "<strong>Properties លើ Child (Items)</strong>"
              ],
              "rows": [
                [
                  "<strong>Flexbox (1D)</strong>",
                  "`flex-direction` (`row`/`column`), `flex-wrap` (`wrap`), `justify-content` (`center`, `space-between`, `gap`), `align-items` (`center`, `stretch`)",
                  "`flex: 1`, `flex-grow`, `flex-shrink`, `flex-basis`, `align-self`, `order`"
                ],
                [
                  "<strong>CSS Grid (2D)</strong>",
                  "`grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`, `grid-template-rows`, `gap`, `grid-template-areas`",
                  "`grid-column: span 2`, `grid-row: 1 / 3`, `grid-area`"
                ]
              ]
            },
            {
              "type": "image",
              "src": "images/lessons/lesson-03/fig-02.webp",
              "caption": "រូបភាពទី ៣.២ ៖ ការប្រៀបធៀប CSS Flexbox (1D) និង CSS Grid Layout (2D)"
            }
          ]
        },
        {
          "title": "៣.៩. Visual Effects, Transitions, Transforms & Animations",
          "items": [
            {
              "type": "paragraph",
              "text": "ដើម្បីឱ្យគេហទំព័រមានភាពរស់រវើក និងទាក់ទាញ CSS3 ផ្ដល់មុខងារចលនាដោយមិនចាំបាច់ប្រើ JavaScript៖"
            },
            {
              "type": "bullets",
              "items": [
                "`transition` <strong>+</strong> `transform`<strong>៖</strong> ឧ. `transition: transform 0.25s ease, box-shadow 0.25s ease;` រួមជាមួយ `:hover { transform: translateY(-6px) scale(1.02); }`។",
                "`@keyframes` <strong>&</strong> `animation`<strong>៖</strong> បង្កើតចលនាបន្តបន្ទាប់ ឧ. `@keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }`។",
                "`filter` <strong>&</strong> `backdrop-filter`<strong>៖</strong> `backdrop-filter: blur(10px)` បង្កើត Glassmorphism Navbar និង `object-fit: cover` ការពាររូបភាពកុំឱ្យរីកខូចសមាមាត្រ។"
              ]
            }
          ]
        },
        {
          "title": "៣.១០. Responsive Web Design & Media Queries (@media)",
          "items": [
            {
              "type": "paragraph",
              "text": "<strong>Responsive Web Design</strong> ធ្វើឱ្យគេហទំព័របង្ហាញបានស្អាតឥតខ្ចោះលើគ្រប់ទំហំអេក្រង់ (ទូរស័ព្ទ Tablet និង Desktop)។ វិធីទំនើបបំផុតគឺប្រើ `repeat(auto-fit, minmax(260px, 1fr))` ក្នុង Grid រួមជាមួយ <strong>Media Queries (</strong>`@media`<strong>)</strong> តាម Breakpoints ស្តង់ដារ៖ Mobile `< 768px`, Tablet `768px – 1024px`, Desktop `> 1024px`។"
            },
            {
              "type": "image",
              "src": "images/lessons/lesson-03/fig-03.webp",
              "caption": "រូបភាពទី ៣.៣ ៖ CSS Positioning និង Responsive Media Query Breakpoints"
            }
          ]
        },
        {
          "title": "៣.១១. ការអនុវត្ត៖ Responsive Business Landing Page ដោយ CSS3 ពេញលេញ",
          "items": [
            {
              "type": "code",
              "title": "ឧទាហរណ៍កូដ ៣.១ ៖ CSS3 Variables, Flexbox Navbar, Responsive Grid, Hover & Media Query (css/style.css)",
              "code": "/* ១. CSS Variables & Reset */\n:root {\n  --primary: #002060;\n  --accent: #2563eb;\n  --bg: #f8fafc;\n  --text: #1e293b;\n  --radius: 12px;\n}\n*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }\nbody { font-family: 'Kantumruy Pro', 'Khmer OS Siemreap', sans-serif; background: var(--bg); color: var(--text); line-height: 1.7; }\n\n/* ២. Sticky Flexbox Navbar */\n.navbar {\n  position: sticky; top: 0; z-index: 100;\n  display: flex; justify-content: space-between; align-items: center; gap: 1rem;\n  padding: 0.9rem 5%; background: rgba(0, 32, 96, 0.95); backdrop-filter: blur(8px); color: #fff;\n}\n.nav-links { display: flex; gap: 1.25rem; list-style: none; }\n.nav-links a { color: #e2e8f0; text-decoration: none; transition: color 0.2s; }\n.nav-links a:hover, .nav-links a:focus { color: #ffd200; }\n\n/* ៣. Responsive CSS Grid + Card Hover + Badge Positioning */\n.product-grid {\n  display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));\n  gap: 1.5rem; padding: 2rem 5%;\n}\n.card {\n  position: relative; background: #fff; border-radius: var(--radius);\n  padding: 1.25rem; box-shadow: 0 4px 14px rgba(0,0,0,0.06);\n  transition: transform 0.25s ease, box-shadow 0.25s ease;\n}\n.card:hover { transform: translateY(-6px); box-shadow: 0 12px 24px rgba(0,32,96,0.14); }\n.badge-new {\n  position: absolute; top: 12px; right: 12px;\n  background: #dc2626; color: #fff; padding: 0.2rem 0.65rem; border-radius: 999px; font-size: 0.8rem;\n}\n.card img { width: 100%; height: 180px; object-fit: cover; border-radius: 8px; }\n\n/* ៤. Responsive Media Query (Mobile < 768px) */\n@media (max-width: 768px) {\n  .navbar { flex-direction: column; padding: 0.8rem 4%; }\n  .nav-links { flex-wrap: wrap; justify-content: center; gap: 0.75rem; }\n}"
            },
            {
              "type": "callout",
              "kind": "note",
              "text": "<strong>សង្ខេបមេរៀនទី ៣ (Lesson Summary)</strong>\n• ប្រើ External CSS ជាមួយ CSS Variables (`:root`, `--var`) និង `box-sizing: border-box` ដើម្បីគ្រប់គ្រង Theme និងទំហំប្រអប់បានត្រឹមត្រូវ។\n• Combinators, Attribute Selectors, Pseudo-classes (`:hover`, `:focus`, `:nth-child`) និង Pseudo-elements (`::before`, `::after`) ផ្ដល់អំណាចរចនាដោយមិនបន្ថែម Class ច្រើន។\n• ប្រើ <strong>Flexbox</strong> សម្រាប់ប្លង់ ១ ទិសដៅ (Navbar/Row), <strong>CSS Grid</strong> (`auto-fit`, `minmax`) សម្រាប់ប្លង់ ២ ទិសដៅ និង <strong>Media Queries</strong> សម្រាប់ Mobile Responsive។"
            }
          ]
        },
        {
          "title": "សំណួរត្រួតពិនិត្យការយល់ដឹង (Chapter Review Questions)",
          "items": [
            {
              "type": "quiz",
              "title": "ក. សំណួរពហុជ្រើសរើស (Multiple Choice Questions)",
              "isExam": false,
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "តើ CSS Selector មួយណាមានអាទិភាព (Specificity) ខ្ពស់ជាងគេបំផុតក្នុងចំណោមជម្រើសទាំង ៤?",
                  "options": [
                    {
                      "key": "A",
                      "text": ".btn-primary"
                    },
                    {
                      "key": "B",
                      "text": "div > p"
                    },
                    {
                      "key": "C",
                      "text": "#main-header"
                    },
                    {
                      "key": "D",
                      "text": "input[type=\"text\"]"
                    }
                  ],
                  "answer": "C",
                  "answerNote": "#main-header"
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "តើ CSS Property ណាដែលធានាថា `width` និង `height` របស់ប្រអប់រាប់បញ្ចូលទាំង `padding` និង `border`?",
                  "options": [
                    {
                      "key": "A",
                      "text": "overflow: hidden;"
                    },
                    {
                      "key": "B",
                      "text": "box-sizing: border-box;"
                    },
                    {
                      "key": "C",
                      "text": "display: inline-block;"
                    },
                    {
                      "key": "D",
                      "text": "position: relative;"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "box-sizing: border-box;"
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "តើ CSS Property ណាក្នុង Flexbox ដែលតម្រឹមធាតុតាមអ័ក្សផ្ដេក (`justify-content`) ឱ្យស្មើគម្លាតចន្លោះកណ្ដាល?",
                  "options": [
                    {
                      "key": "A",
                      "text": "align-items: center;"
                    },
                    {
                      "key": "B",
                      "text": "justify-content: space-between;"
                    },
                    {
                      "key": "C",
                      "text": "flex-wrap: wrap;"
                    },
                    {
                      "key": "D",
                      "text": "grid-template-columns: 1fr;"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "justify-content: space-between;"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "តើ Pseudo-element មួយណាដែលប្រើសម្រាប់កែពណ៌អក្សរណែនាំខាងក្នុងប្រអប់ `<input placeholder=\"...\">`?",
                  "options": [
                    {
                      "key": "A",
                      "text": ":focus"
                    },
                    {
                      "key": "B",
                      "text": "::placeholder"
                    },
                    {
                      "key": "C",
                      "text": "::before"
                    },
                    {
                      "key": "D",
                      "text": ":nth-child(1)"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "::placeholder"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "តើ `@media (max-width: 768px)` មានន័យដូចម្ដេច?",
                  "options": [
                    {
                      "key": "A",
                      "text": "អនុវត្ត CSS នៅពេលអេក្រង់ធំជាង 768px"
                    },
                    {
                      "key": "B",
                      "text": "អនុវត្ត CSS នៅពេលទទឹងអេក្រង់ 768px ឬតូចជាង (Mobile/Small Tablet)"
                    },
                    {
                      "key": "C",
                      "text": "បង្ខំឱ្យទំព័រ Print តែ 768px"
                    },
                    {
                      "key": "D",
                      "text": "បិទ Flexbox លើ Desktop"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "អនុវត្ត CSS នៅពេលទទឹងអេក្រង់ 768px ឬតូចជាង (Mobile/Small Tablet)"
                }
              ]
            },
            {
              "type": "short-questions",
              "title": "ខ. សំណួរត្រិះរិះ និងឆ្លើយខ្លី (Short Answer Questions)",
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "ចូរពន្យល់ពី CSS Box Model ទាំង ៤ ស្រទាប់ និងមូលហេតុដែលត្រូវសរសេរ `box-sizing: border-box;`។",
                  "answer": "រួមមាន Content, Padding, Border និង Margin។ ការសរសេរ `box-sizing: border-box` ធ្វើឱ្យ `width` និង `height` រាប់បញ្ចូល `padding` និង `border` មិនឱ្យប្រអប់រីកលើសទំហំ។"
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "តើ `position: relative`, `position: absolute`, `position: fixed` និង `position: sticky` ខុសគ្នាដូចម្ដេច?",
                  "answer": "`relative` ផ្លាស់ទីធៀបនឹងខ្លួនឯង; `absolute` ដាក់ទីតាំងធៀបនឹង Parent ដែលមាន `relative`; `fixed` ជាប់អេក្រង់រហូតពេល Scroll; `sticky` ជាប់នៅគែមលើពេល Scroll មកដល់ចំណុចកំណត់។"
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "ចូរប្រៀបធៀបពេលណាគួរប្រើ CSS Flexbox និងពេលណាគួរប្រើ CSS Grid។",
                  "answer": "ប្រើ Flexbox សម្រាប់ប្លង់ ១ ទិសដៅ (Row ឬ Column ដូចជា Navbar, ក្រុមប៊ូតុង) និងប្រើ CSS Grid សម្រាប់ប្លង់ ២ ទិសដៅ (Rows & Columns ដូចជា Card Grid, Page Layout)។"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "ចូរសរសេរកូដ CSS3 ប្រើ `:root` Variable និង `linear-gradient` សម្រាប់ប៊ូតុងដែលផ្លាស់ទីឡើងលើ `3px` ពេល Hover។",
                  "answer": "`:root { --p1: #002060; --p2: #2563eb; } .btn { background: linear-gradient(135deg, var(--p1), var(--p2)); transition: transform .2s; } .btn:hover { transform: translateY(-3px); }`"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "តើ CSS Function `clamp(1rem, 2.5vw, 2rem)` មានប្រយោជន៍អ្វីក្នុង Responsive Typography?",
                  "answer": "កំណត់ទំហំអក្សរឱ្យរីកតូចធំដោយស្វ័យប្រវត្តិតាមទទឹងអេក្រង់ (`2.5vw`) ដោយធានាថាមិនតូចជាង `1rem` និងមិនធំជាង `2rem`។"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-04",
      "number": 4,
      "isAppendix": false,
      "appendixNum": null,
      "label": "មេរៀនទី ៤",
      "title": "JavaScript និង DOM Interactive Programming",
      "fullTitle": "មេរៀនទី ៤ ៖ JavaScript និង DOM Interactive Programming",
      "kindLabel": "",
      "pageStart": 33,
      "pageEnd": 37,
      "objectives": [
        "ភ្ជាប់ឯកសារ JavaScript (`<script src=\"js/app.js\" defer>`) និងប្រើ Chrome DevTools Console ដើម្បី Debug",
        "សរសេរ Variables (`const`, `let`), Data Types, Template Literals (` ${...} `) និង Operators បានត្រឹមត្រូវ",
        "ប្រើប្រាស់ Control Flow (`if/else if/else`, `switch`, Ternary `?:`) និង Loops (`for`, `while`, `for...of`, `forEach`)",
        "បង្កើត Functions (Regular & Arrow `=>`), Arrays (`push`, `map`, `filter`, `find`) និង Objects",
        "ជ្រើសរើស និងកែប្រែ HTML DOM (`querySelector`, `textContent`, `classList`, `createElement`) និង Events (`addEventListener`)",
        "អនុវត្ត Form Validation, រក្សាទុកទិន្នន័យលើ Browser ដោយ `localStorage` និងទាញ JSON ដោយ `fetch()`"
      ],
      "sections": [
        {
          "title": "៤.១. សេចក្តីណែនាំអំពី JavaScript និងការភ្ជាប់ជាមួយ HTML5",
          "items": [
            {
              "type": "paragraph",
              "text": "<strong>JavaScript (JS)</strong> គឺជាភាសាសរសេរកម្មវិធីដែលដំណើរការនៅលើ Browser ដើម្បីបន្ថែមអន្តរកម្មដល់គេហទំព័រ ដូចជា ការគណនាតម្លៃទំនិញ, ការពិនិត្យទិន្នន័យ Form មុនបញ្ជូនទៅ Server, ការបង្ហាញ/លាក់ Modal និងការទាញទិន្នន័យពី Backend API ដោយមិនបាច់ Reload ទំព័រ។ វិធីល្អបំផុតគឺដាក់ `<script src=\"js/app.js\" defer></script>` ក្នុង `<head>` ដើម្បីឱ្យ Browser ទាញ JS ទុកមុន ហើយដំណើរការក្រោយ HTML Load ចប់។"
            }
          ]
        },
        {
          "title": "៤.២. Variables (const, let), Data Types និង Operators",
          "items": [
            {
              "type": "bullets",
              "items": [
                "`const` <strong>vs</strong> `let`<strong>៖</strong> ប្រើ `const` សម្រាប់តម្លៃមិនប្ដូរ និង `let` សម្រាប់តម្លៃអាចប្ដូរបាន (ជៀសវាងប្រើ `var` ចាស់)។",
                "<strong>Data Types សំខាន់ៗ៖</strong> `String` (`\"សួស្តី\"`), `Number` (`25`, `12.5`), `Boolean` (`true`/`false`), `Array` (`[\"HTML\", \"CSS\"]`), `Object` (`{ name: \"Book\", price: 15 }`), `null` និង `undefined`។",
                "<strong>Template Literals & Strict Equality៖</strong> ប្រើ Backticks ` សួស្តី ${name}! `ជំនួសការត` + `វែងៗ និងប្រើ` === `(ស្មើទាំងតម្លៃនិងប្រភេទ) ជំនួស` ==` ជានិច្ច។"
              ]
            }
          ]
        },
        {
          "title": "៤.៣. Control Flow និង Loops",
          "items": [
            {
              "type": "paragraph",
              "text": "JavaScript ប្រើ `if / else if / else`, `switch`, និង Ternary Operator (`score >= 60 ? 'ជាប់' : 'ធ្លាក់'`) ដើម្បីសម្រេចចិត្តតាមលក្ខខណ្ឌ។ រីឯ Loops មាន `for`, `while`, `for (const item of items)` និង `items.forEach(item => ...)` សម្រាប់ដើរត្រួតពិនិត្យបញ្ជីទិន្នន័យ។"
            }
          ]
        },
        {
          "title": "៤.៤. Functions, Arrays និង Objects",
          "items": [
            {
              "type": "table",
              "headers": [
                "<strong>Concept / Method</strong>",
                "<strong>Syntax ឧទាហរណ៍</strong>",
                "<strong>មុខងារពន្យល់</strong>"
              ],
              "rows": [
                [
                  "Arrow Function",
                  "`const calcTotal = (qty, price) => qty * price;`",
                  "សរសេរ Function ខ្លី ច្បាស់ និងទំនើប"
                ],
                [
                  "Object",
                  "`const item = { id: 1, name: 'Mouse', price: 12 };`",
                  "ផ្ទុកព័ត៌មានវត្ថុមួយជា Key-Value Pairs"
                ],
                [
                  "`array.push()` / `filter()`",
                  "`items.filter(x => x.price < 20)`",
                  "បន្ថែមធាតុ / ចម្រោះយកតែធាតុដែលត្រូវលក្ខខណ្ឌ"
                ],
                [
                  "`array.map()` / `find()`",
                  "`items.map(x =>` <li>${x.name}</li>`).join('')`",
                  "បម្លែង Array ទៅជា HTML Strings ឬស្វែងរកធាតុ ១"
                ]
              ]
            }
          ]
        },
        {
          "title": "៤.៥. DOM Manipulation, Events, Form Validation, localStorage & fetch()",
          "items": [
            {
              "type": "paragraph",
              "text": "<strong>DOM (Document Object Model)</strong> គឺជាដើមឈើតំណាង Elements HTML ទាំងអស់ដែល JavaScript អាចចូលកែប្រែបាន។ ការផ្លាស់ប្ដូរអត្ថបទប្រើ `.textContent` (សុវត្ថិភាពការពារ XSS) ចំណែកការផ្លាស់ប្ដូរ Style ប្រើ `.classList.add/remove/toggle()`។"
            },
            {
              "type": "image",
              "src": "images/lessons/lesson-04/fig-01.webp",
              "caption": "រូបភាពទី ៤.១ ៖ លំហូរ JavaScript DOM Manipulation, Events និង Data Persistence"
            }
          ]
        },
        {
          "title": "៤.៦. – ៤.៧. ការអនុវត្ត៖ Interactive Cart / Task App + Form Validation + localStorage",
          "items": [
            {
              "type": "code",
              "title": "ឧទាហរណ៍កូដ ៤.១ ៖ JavaScript DOM, Event Listener, Validation & localStorage (js/app.js)",
              "code": "const taskForm = document.querySelector(\"#taskForm\");\nconst taskInput = document.querySelector(\"#taskInput\");\nconst taskList = document.querySelector(\"#taskList\");\nconst errorMsg = document.querySelector(\"#errorMsg\");\n\n// ទាញទិន្នន័យចាស់ពី localStorage ឬបង្កើត Array ទទេ\nlet tasks = JSON.parse(localStorage.getItem(\"my_tasks\") || \"[]\");\n\nfunction renderTasks() {\n  taskList.innerHTML = \"\";\n  tasks.forEach((txt, idx) => {\n    const li = document.createElement(\"li\");\n    li.textContent = `${idx + 1}. ${txt} `;\n    const btn = document.createElement(\"button\");\n    btn.textContent = \"លុប\";\n    btn.addEventListener(\"click\", () => {\n      tasks.splice(idx, 1);\n      saveAndRender();\n    });\n    li.appendChild(btn);\n    taskList.appendChild(li);\n  });\n}\n\nfunction saveAndRender() {\n  localStorage.setItem(\"my_tasks\", JSON.stringify(tasks));\n  renderTasks();\n}\n\ntaskForm.addEventListener(\"submit\", (e) => {\n  e.preventDefault(); // ការពារកុំឱ្យទំព័រ Reload\n  const val = taskInput.value.trim();\n  if (val.length < 2) {\n    errorMsg.textContent = \"សូមបញ្ចូលកិច្ចការយ៉ាងតិច ២ តួអក្សរ!\";\n    return;\n  }\n  errorMsg.textContent = \"\";\n  tasks.push(val);\n  taskInput.value = \"\";\n  saveAndRender();\n});\n\nrenderTasks();"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "<strong>គន្លឹះ `fetch()` API ៖ ការទាញទិន្នន័យ JSON ពី Python ឬ PHP Backend</strong>\n`async function loadProducts() { const res = await fetch('/api/products'); const data = await res.json(); console.log(data); }`\nប្រើ `try { ... } catch (err) { ... }` ជានិច្ចដើម្បីចាប់កំហុស Network ឬ Server។"
            },
            {
              "type": "callout",
              "kind": "note",
              "text": "<strong>សង្ខេបមេរៀនទី ៤ (Lesson Summary)</strong>\n• ប្រើ `<script defer>` និងជ្រើស `const`/`let` + `===` + Template Literals (` ${...} `)។\n• ប្រើ `document.querySelector()` + `addEventListener()` + `e.preventDefault()` ដើម្បីគ្រប់គ្រង Events និង Form Validation។\n• ប្រើ `localStorage` រក្សាទុកទិន្នន័យលើ Browser និង `fetch()` សម្រាប់ភ្ជាប់ទៅ Backend JSON API។"
            }
          ]
        },
        {
          "title": "សំណួរត្រួតពិនិត្យការយល់ដឹង (Chapter Review Questions)",
          "items": [
            {
              "type": "quiz",
              "title": "ក. សំណួរពហុជ្រើសរើស (Multiple Choice Questions)",
              "isExam": false,
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "តើ Attribute ណាក្នុង `<script>` ដែលឱ្យ Browser Load JS ក្នុង Background ហើយដំណើរការក្រោយ HTML Parse ចប់?",
                  "options": [
                    {
                      "key": "A",
                      "text": "async"
                    },
                    {
                      "key": "B",
                      "text": "defer"
                    },
                    {
                      "key": "C",
                      "text": "type=\"module\""
                    },
                    {
                      "key": "D",
                      "text": "src"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "defer"
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "តើវិធីណាដែលមានសុវត្ថិភាពបំផុតដើម្បីបង្ហាញអត្ថបទអ្នកប្រើក្នុង Element DOM ដោយការពារ XSS?",
                  "options": [
                    {
                      "key": "A",
                      "text": "element.innerHTML = userInput"
                    },
                    {
                      "key": "B",
                      "text": "element.textContent = userInput"
                    },
                    {
                      "key": "C",
                      "text": "document.write(userInput)"
                    },
                    {
                      "key": "D",
                      "text": "eval(userInput)"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "element.textContent = userInput"
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "តើ Command ណាដែលការពារកុំឱ្យ `<form>` Reload ទំព័រនៅពេលចុច Submit?",
                  "options": [
                    {
                      "key": "A",
                      "text": "event.stop()"
                    },
                    {
                      "key": "B",
                      "text": "event.preventDefault()"
                    },
                    {
                      "key": "C",
                      "text": "return true;"
                    },
                    {
                      "key": "D",
                      "text": "window.reload()"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "event.preventDefault()"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "តើ Method ណាបម្លែង Array ឬ Object ទៅជា String មុនរក្សាទុកក្នុង `localStorage`?",
                  "options": [
                    {
                      "key": "A",
                      "text": "JSON.parse()"
                    },
                    {
                      "key": "B",
                      "text": "JSON.stringify()"
                    },
                    {
                      "key": "C",
                      "text": "Array.join()"
                    },
                    {
                      "key": "D",
                      "text": "Object.keys()"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "JSON.stringify()"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "តើ Keyword ណាប្រើជាមួយ `fetch()` ដើម្បីរង់ចាំទិន្នន័យពី Server ដោយងាយអាន?",
                  "options": [
                    {
                      "key": "A",
                      "text": "loop / break"
                    },
                    {
                      "key": "B",
                      "text": "async / await"
                    },
                    {
                      "key": "C",
                      "text": "switch / case"
                    },
                    {
                      "key": "D",
                      "text": "let / var"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "async / await"
                }
              ]
            },
            {
              "type": "short-questions",
              "title": "ខ. សំណួរត្រិះរិះ និងឆ្លើយខ្លី (Short Answer Questions)",
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "ចូរពន្យល់ភាពខុសគ្នារវាង `const` និង `let` រួមទាំង `==` និង `===` ក្នុង JavaScript។",
                  "answer": "`const` សម្រាប់តម្លៃមិនប្ដូរ និង `let` សម្រាប់តម្លៃប្ដូរបាន។ `===` ប្រៀបធៀបទាំងតម្លៃនិងប្រភេទទិន្នន័យ (Strict Equality) ចំណែក `==` បម្លែងប្រភេទមុនប្រៀបធៀប។"
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "តើ `textContent` និង `innerHTML` ខុសគ្នាដូចម្ដេច?",
                  "answer": "`textContent` បង្ហាញតែអត្ថបទសុទ្ធ (ការពារ XSS); `innerHTML` បកប្រែ Tags HTML ខាងក្នុង។"
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "ចូរសរសេរ Arrow Function ឈ្មោះ `discountPrice(price, percent)` ដែលគណនាតម្លៃក្រោយបញ្ចុះតម្លៃ។",
                  "answer": "`const discountPrice = (price, percent) => price - (price * percent / 100);`"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "ហេតុអ្វីបានជាយើងត្រូវប្រើ `e.preventDefault()` នៅក្នុង Form `submit` Event?",
                  "answer": "ដើម្បីបញ្ឈប់ Browser កុំឱ្យ Refresh/Reload ទំព័រ ហើយអនុញ្ញាតឱ្យ JavaScript ពិនិត្យ Validation ឬផ្ញើ `fetch()` ជំនួស។"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "ចូរពន្យល់ពីតួនាទីរបស់ `localStorage.setItem()` និង `localStorage.getItem()`។",
                  "answer": "`setItem(key, value)` រក្សាទុកទិន្នន័យជា String ក្នុង Browser; `getItem(key)` ទាញទិន្នន័យនោះមកប្រើវិញទោះបីបិទឬ Reload ទំព័រ។"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-05",
      "number": 5,
      "isAppendix": false,
      "appendixNum": null,
      "label": "មេរៀនទី ៥",
      "title": "ការប្រើប្រាស់ AI (Gemini & ChatGPT) សម្រាប់បង្កើតគេហទំព័រ",
      "fullTitle": "មេរៀនទី ៥ ៖ ការប្រើប្រាស់ AI (Gemini & ChatGPT) សម្រាប់បង្កើតគេហទំព័រ",
      "kindLabel": "",
      "pageStart": 38,
      "pageEnd": 41,
      "objectives": [
        "យល់ដឹងពីសមត្ថភាព និងដែនកំណត់របស់ Google Gemini និង ChatGPT ក្នុងការអភិវឌ្ឍគេហទំព័រ",
        "អនុវត្តក្បួនសរសេរ Prompt (Prompt Engineering Framework) ដើម្បីទទួលបានកូដ HTML5/CSS3/JS ស្អាត និង Responsive",
        "ប្រើ AI ជំនួយបង្កើត UI Components, ទិន្នន័យ JSON សាកល្បង, ពន្យល់កូដ និង Debug កំហុស Backend/Database",
        "ចេះត្រួតពិនិត្យ កែលម្អ និងការពារសុវត្ថិភាពកូដដែលបង្កើតដោយ AI (Human-in-the-Loop Verification)"
      ],
      "sections": [
        {
          "title": "៥.១. តួនាទីរបស់ AI (Google Gemini & ChatGPT) ក្នុងការអភិវឌ្ឍគេហទំព័រ",
          "items": [
            {
              "type": "paragraph",
              "text": "ឧបករណ៍ Generative AI ដូចជា <strong>Google Gemini</strong> និង <strong>ChatGPT</strong> អាចជួយអ្នកសរសេរគេហទំព័របានលឿនជាងមុនច្រើនដង ទាំងការរៀបចំរចនាសម្ព័ន្ធ Semantic HTML5, ការសរសេរ CSS Grid/Flexbox ឱ្យ Responsive, ការបង្កើត JavaScript Validation, រហូតដល់ការសរសេរ SQL Schema ឬ Python/PHP Helpers។ ទោះយ៉ាងណា AI អាចបង្កើតកូដហួសសម័យ មាន Bug លើ Mobile ឬខ្វះសុវត្ថិភាព ដូច្នេះនិស្សិតត្រូវធ្វើជា <strong>អ្នកត្រួតពិនិត្យ (Reviewer)</strong> មិនមែនគ្រាន់តែ Copy-Paste ឡើយ។"
            },
            {
              "type": "image",
              "src": "images/lessons/lesson-05/fig-01.webp",
              "caption": "រូបភាពទី ៥.១ ៖ លំហូរការងារសហការជាមួយ Gemini & ChatGPT ប្រកបដោយវិជ្ជាជីវៈ"
            }
          ]
        },
        {
          "title": "៥.២. ក្បួនសរសេរ Prompt ប្រកបដោយប្រសិទ្ធភាព (R-C-S-O Framework)",
          "items": [
            {
              "type": "paragraph",
              "text": "Prompt ដែលល្អត្រូវមានធាតុផ្សំ ៤ យ៉ាង ដើម្បីកុំឱ្យ AI ទាយខុសគោលបំណង៖"
            },
            {
              "type": "table",
              "headers": [
                "<strong>ធាតុផ្សំ Prompt</strong>",
                "<strong>ការពន្យល់</strong>",
                "<strong>ឧទាហរណ៍ Prompt ជាក់ស្ដែង</strong>"
              ],
              "rows": [
                [
                  "<strong>R — Role</strong> (តួនាទី)",
                  "ប្រាប់ AI ឱ្យដើរតួជាអ្នកជំនាញអ្វី",
                  "\"ដើរតួជា Senior Frontend Developer ដែលជំនាញ HTML5 & CSS3...\""
                ],
                [
                  "<strong>C — Context</strong> (បរិបទ)",
                  "ប្រាប់ថា Website សម្រាប់អ្នកណា ភាសាអ្វី",
                  "\"បង្កើត Landing Page ហាងកាហ្វេខ្មែរនៅសៀមរាប ប្រើអក្សរខ្មែរ...\""
                ],
                [
                  "<strong>S — Stack & Rules</strong>",
                  "កំណត់បច្ចេកវិទ្យា និងលក្ខខណ្ឌច្បាស់",
                  "\"ប្រើ Semantic HTML5 + External CSS3 (Flexbox/Grid, :root, Responsive <768px) កុំប្រើ Bootstrap...\""
                ],
                [
                  "<strong>O — Output Format</strong>",
                  "ទម្រង់លទ្ធផលដែលចង់បាន",
                  "\"បំបែកជា index.html និង css/style.css ព្រមទាំងពន្យល់កូដសង្ខេបជាភាសាខ្មែរ\""
                ]
              ]
            }
          ]
        },
        {
          "title": "៥.៣. ការប្រើ Gemini / ChatGPT បង្កើត UI, JS និង ៥.៤. ការ Debug កំហុស",
          "items": [
            {
              "type": "code",
              "title": "ឧទាហរណ៍កូដ ៥.១ ៖ គំរូ Prompt សម្រាប់បង្កើតគេហទំព័រ និង Prompt សម្រាប់ Debug កំហុស",
              "code": "=== PROMPT 1: បង្កើត Portfolio / Business Section ===\n\"ដើរតួជា Web Developer។ សូមសរសេរកូដ HTML5 Semantic និង CSS3 External Style\nសម្រាប់គេហទំព័រហាងលក់សៀវភៅអនឡាញជាភាសាខ្មែរ។\nលក្ខខណ្ឌ៖\n1. មាន Sticky Navbar (Flexbox) ពណ៌ទឹកប៊ិចដិត #002060។\n2. មាន Product Grid ៣ ជួរឈរលើ Desktop និង ១ ជួរឈរលើ Mobile (<768px) ដោយ CSS Grid។\n3. មាន Form កម្ម៉ង់ទិញប្រើ required validation និង CSS Hover effect លើប៊ូតុង។\nសូមបំបែកកូដ index.html និង style.css ឱ្យច្បាស់លាស់។\"\n\n=== PROMPT 2: Debug កំហុសកូដ (Error Fixing) ===\n\"ខ្ញុំសរសេរកូដ JavaScript ខាងក្រោមដើម្បីដាក់ព្រឹត្តិការណ៍ Click ប៉ុន្តែ Console បង្ហាញ៖\nUncaught TypeError: Cannot read properties of null (reading 'addEventListener')\nនេះជាកូដ HTML និង JS របស់ខ្ញុំ៖ [បិទភ្ជាប់កូដ]\nសូមប្រាប់មូលហេតុ និងវិធីកែឱ្យត្រឹមត្រូវ។\""
            }
          ]
        },
        {
          "title": "៥.៥. – ៥.៦. បញ្ជីត្រួតពិនិត្យកូដពី AI (AI Code Verification Checklist)",
          "items": [
            {
              "type": "bullets",
              "items": [
                "<strong>១. ពិនិត្យ HTML5 Semantics & Accessibility៖</strong> តើ AI ប្រើ `<div>` ច្រើនពេកជំនួស `<header>`, `<nav>`, `<main>`, `<footer>` ឬទេ? តើមាន `<meta charset=\"UTF-8\">` និង `<meta name=\"viewport\">` ឬទេ?",
                "<strong>២. ពិនិត្យ CSS Responsiveness៖</strong> សាកបើក Chrome DevTools (`Ctrl + Shift + M`) ទំហំ 375px តើមាន Horizontal Scroll ឬអក្សរលោតហួសប្រអប់ទេ?",
                "<strong>៣. ពិនិត្យសុវត្ថិភាព និងកំណែ (Security & Accuracy)៖</strong> កុំប្រើតំណភ្ជាប់រូបភាពក្លែងក្លាយពី AI (Broken image URLs) ហើយត្រូវបញ្ជាក់ថាកូដ Backend ប្រើ Prepared Statements និង `htmlspecialchars()`។"
              ]
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "<strong>លំហាត់អនុវត្តប្រចាំមេរៀនទី ៥ (Hands-on AI Lab)</strong>\n១. បើក Google Gemini ឬ ChatGPT រួចសរសេរ Prompt តាមក្បួន R-C-S-O ដើម្បីបង្កើតគេហទំព័រ Personal Portfolio ជាភាសាខ្មែរ។\n២. យកកូដមករក្សាទុកក្នុង VS Code (`D:\\web-project\\lesson05\\`) រួចពិនិត្យក្នុង Chrome DevTools លើទំហំ Mobile (375px) និង Desktop (1280px)។\n៣. កែសម្រួលពណ៌ ពុម្ពអក្សរ `Kantumruy Pro` និងដាក់រូបភាពពិតដោយខ្លួនឯង រួចសួរ AI ឱ្យជួយបន្ថែម Dark Mode Toggle ដោយ JS។"
            },
            {
              "type": "callout",
              "kind": "note",
              "text": "<strong>សង្ខេបមេរៀនទី ៥ (Lesson Summary)</strong>\n• ប្រើក្បួន <strong>R-C-S-O (Role, Context, Stack/Rules, Output)</strong> ដើម្បីសរសេរ Prompt ឱ្យ Gemini និង ChatGPT បង្កើតកូដចំគោលដៅ។\n• AI ជួយទាំងការបង្កើត UI HTML5/CSS3/JS, ការពន្យល់កូដ និងការ Debug Error Messages។\n• ត្រូវត្រួតពិនិត្យ Mobile Layout, Broken Links និង Security Risks ជានិច្ចមុនយកកូដ AI ទៅប្រើ។"
            }
          ]
        },
        {
          "title": "សំណួរត្រួតពិនិត្យការយល់ដឹង (Chapter Review Questions)",
          "items": [
            {
              "type": "quiz",
              "title": "ក. សំណួរពហុជ្រើសរើស (Multiple Choice Questions)",
              "isExam": false,
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "តើអក្សរ R-C-S-O ក្នុងក្បួនសរសេរ Prompt សម្រាប់ Web Development តំណាងឱ្យអ្វីខ្លះ?",
                  "options": [
                    {
                      "key": "A",
                      "text": "Run, Copy, Save, Open"
                    },
                    {
                      "key": "B",
                      "text": "Role, Context, Stack/Rules, Output Format"
                    },
                    {
                      "key": "C",
                      "text": "Read, Code, Server, Object"
                    },
                    {
                      "key": "D",
                      "text": "Responsive, CSS, SQL, Output"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "Role, Context, Stack/Rules, Output Format"
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "តើទិន្នន័យប្រភេទណាដែល មិនត្រូវ បញ្ចូលទៅក្នុង Prompt របស់ AI ជាសាធារណៈ?",
                  "options": [
                    {
                      "key": "A",
                      "text": "ចំណងជើងគេហទំព័រ"
                    },
                    {
                      "key": "B",
                      "text": "ពាក្យសម្ងាត់ Database ពិត និង API Keys សម្ងាត់"
                    },
                    {
                      "key": "C",
                      "text": "ឈ្មោះ Font Google"
                    },
                    {
                      "key": "D",
                      "text": "តម្រូវការ CSS Grid"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "ពាក្យសម្ងាត់ Database ពិត និង API Keys សម្ងាត់"
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "តើអ្វីជាជំហានត្រឹមត្រូវបន្ទាប់ពី Gemini ឬ ChatGPT បង្កើតកូដ HTML/CSS ឱ្យអ្នក?",
                  "options": [
                    {
                      "key": "A",
                      "text": "បោះពុម្ពផ្សាយភ្លាមដោយមិនបើកមើល"
                    },
                    {
                      "key": "B",
                      "text": "យកទៅសាកក្នុង Browser & DevTools ពិនិត្យ Mobile និងកែសម្រួល"
                    },
                    {
                      "key": "C",
                      "text": "លុប <head> ចោល"
                    },
                    {
                      "key": "D",
                      "text": "ប្ដូរឈ្មោះ File ជា .exe"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "យកទៅសាកក្នុង Browser & DevTools ពិនិត្យ Mobile និងកែសម្រួល"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "តើ AI អាចជួយដោះស្រាយ Error `Cannot read properties of null` បានល្អបំផុតដោយវិធីណា?",
                  "options": [
                    {
                      "key": "A",
                      "text": "ផ្ញើតែពាក្យថា 'Error' គ្មានកូដ"
                    },
                    {
                      "key": "B",
                      "text": "ផ្ញើ Error Message + កូដ HTML/JS ពាក់ព័ន្ធឱ្យ AI វិភាគ"
                    },
                    {
                      "key": "C",
                      "text": "បិទកុំព្យូទ័របើកថ្មី"
                    },
                    {
                      "key": "D",
                      "text": "លុប Browser"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "ផ្ញើ Error Message + កូដ HTML/JS ពាក់ព័ន្ធឱ្យ AI វិភាគ"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "តើកំហុសញឹកញាប់មួយណាដែលកូដ AI តែងមាននៅពេលបង្កើតទំព័រ Web?",
                  "options": [
                    {
                      "key": "A",
                      "text": "តំណភ្ជាប់រូបភាពក្លែងក្លាយ ឬខ្វះ Responsive លើ Mobile"
                    },
                    {
                      "key": "B",
                      "text": "មិនចេះប្រើ Tag <p>"
                    },
                    {
                      "key": "C",
                      "text": "មិនស្គាល់ CSS"
                    },
                    {
                      "key": "D",
                      "text": "មិនអាចសរសេរ HTML បាន"
                    }
                  ],
                  "answer": "A",
                  "answerNote": "តំណភ្ជាប់រូបភាពក្លែងក្លាយ ឬខ្វះ Responsive លើ Mobile"
                }
              ]
            },
            {
              "type": "short-questions",
              "title": "ខ. សំណួរត្រិះរិះ និងឆ្លើយខ្លី (Short Answer Questions)",
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "ចូរសរសេរ Prompt ពេញលេញតាមក្បួន R-C-S-O ដើម្បីឱ្យ Gemini បង្កើតទំព័រទំនាក់ទំនង (Contact Page) មាន Form និង Google Map។",
                  "answer": "\"ដើរតួជា Frontend Developer (R) បង្កើត Contact Page ជាភាសាខ្មែរសម្រាប់ហាងនៅសៀមរាប (C) ប្រើ Semantic HTML5 Form Validation និង CSS3 Grid Responsive (S) ដោយផ្ដល់ index.html និង style.css ច្បាស់លាស់ (O)។\""
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "ហេតុអ្វីបានជាការយល់ដឹង HTML5 និង CSS3 នៅតែសំខាន់បំផុតទោះបីជាមាន AI ជួយសរសេរកូដក៏ដោយ?",
                  "answer": "ព្រោះបើគ្មានចំណេះដឹងមូលដ្ឋាន អ្នកមិនអាចពិនិត្យ កែប្លង់ Mobile, កែ Bug CSS ឬដឹងថាកូដ AI ល្អឬអត់បានឡើយ។"
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "ចូររៀបរាប់ ៣ ចំណុចដែលត្រូវពិនិត្យពេល Review កូដដែលបង្កើតដោយ ChatGPT/Gemini។",
                  "answer": "១) Semantic HTML5 & `<meta viewport>`, ២) ភាព Responsive លើ Mobile ក្នុង DevTools, ៣) រូបភាព/Link ពិតប្រាកដ និងសុវត្ថិភាព SQLi/XSS។"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "តើ AI អាចជួយ Debug កំហុស CSS/JS តាមវិធីណាខ្លះ?",
                  "answer": "ផ្ញើ Error Message ពី Console រួមជាមួយកូដ HTML/CSS/JS ពាក់ព័ន្ធ ហើយសួររកមូលហេតុ និងវិធីកែសម្រួល។"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "ចូរប្រាប់ហានិភ័យ ២ យ៉ាងប្រសិនបើអ្នកអភិវឌ្ឍន៍ Copy-Paste កូដ Backend ពី AI ដោយមិនអាន។",
                  "answer": "១) អាចមានចន្លោះប្រហោងសុវត្ថិភាព (SQL Injection / XSS), ២) កូដប្រើ Library ឬឈ្មោះ Column Database ខុសពីគម្រោងពិត។"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-06",
      "number": 6,
      "isAppendix": false,
      "appendixNum": null,
      "label": "មេរៀនទី ៦",
      "title": "PHP Backend Web Development លើ Laragon",
      "fullTitle": "មេរៀនទី ៦ ៖ PHP Backend Web Development លើ Laragon",
      "kindLabel": "",
      "pageStart": 42,
      "pageEnd": 45,
      "objectives": [
        "យល់ដឹងពីរបៀបដំណើរការ PHP Server-Side Script លើ Laragon Apache (`http://localhost/...`)",
        "សរសេរ PHP Syntax (`<?php ... ?>`), Variables (`$name`), Strings, Operators និង Control Flow (`if/else`, `for`, `foreach`)",
        "ប្រើប្រាស់ Indexed Arrays, Associative Arrays និងបង្កើត User-Defined Functions ក្នុង PHP",
        "ទទួលទិន្នន័យ Form តាម `$_GET` និង `$_POST` ព្រមទាំងការពារ XSS ដោយ `htmlspecialchars()`",
        "ប្រើប្រាស់ `include`/`require`, Cookies និង `$_SESSION` ដើម្បីបង្កើតប្រព័ន្ធ Login / Logout មូលដ្ឋាន"
      ],
      "sections": [
        {
          "title": "៦.១. សេចក្តីណែនាំអំពី PHP និងការដំណើរការលើ Laragon",
          "items": [
            {
              "type": "paragraph",
              "text": "<strong>PHP (Hypertext Preprocessor)</strong> គឺជាភាសា Server-Side ដ៏ពេញនិយមសម្រាប់បង្កើត Backend គេហទំព័រ (ដូចជា WordPress, Laravel)។ កូដ PHP សរសេរក្នុងស្លាក `<?php ... ?>` ហើយដំណើរការលើ Server (Apache ក្នុង Laragon) មុននឹងបញ្ជូនលទ្ធផលជា HTML ទៅ Browser។ រាល់ឯកសារ `.php` ត្រូវដាក់ក្នុង `C:\\laragon\\www\\web-project\\` ហើយបើកតាម `http://localhost/web-project/`។"
            },
            {
              "type": "image",
              "src": "images/lessons/lesson-06/fig-01.webp",
              "caption": "រូបភាពទី ៦.១ ៖ ដំណើរការ PHP Server-Side Request និង $_SESSION លើ Laragon"
            }
          ]
        },
        {
          "title": "៦.២. PHP Syntax, Variables, Control Flow និង ៦.៣. Arrays & Functions",
          "items": [
            {
              "type": "table",
              "headers": [
                "<strong>ធាតុ PHP</strong>",
                "<strong>Syntax ឧទាហរណ៍</strong>",
                "<strong>ការពន្យល់</strong>"
              ],
              "rows": [
                [
                  "Variables & Output",
                  "`$name = \"សុខ\"; echo \"សួស្តី $name\";`",
                  "អថេរផ្ដើមដោយ `$`; ត String ប្រើសញ្ញាចុច `.` ឬ Double Quotes"
                ],
                [
                  "Associative Array",
                  "`$user = [\"name\" => \"Dara\", \"role\" => \"admin\"];`",
                  "ផ្ទុកទិន្នន័យជា Key => Value ងាយស្រួលបម្លែងពី/ទៅ Database"
                ],
                [
                  "`foreach` Loop",
                  "`foreach ($items as $it) { echo $it['name']; }`",
                  "រត់លើគ្រប់ធាតុក្នុង Array ដើម្បីបង្ហាញជាតារាង HTML"
                ],
                [
                  "Function",
                  "`function formatUSD($n) { return '$' . number_format($n, 2); }`",
                  "បង្កើតមុខងារប្រើឡើងវិញបានច្រើនដង"
                ],
                [
                  "`require_once`",
                  "`require_once 'includes/header.php';`",
                  "ភ្ជាប់ Navbar/Config ពីឯកសារផ្សេងកុំឱ្យសរសេរកូដដដែលៗ"
                ]
              ]
            }
          ]
        },
        {
          "title": "៦.៤. ការទទួល Form តាម $_GET, $_POST និងការការពារ XSS",
          "items": [
            {
              "type": "paragraph",
              "text": "PHP ប្រើ Superglobals `$_GET['key']` (ទទួលទិន្នន័យពី URL Query String ដូចជា Search `?q=book`) និង `$_POST['key']` (ទទួលទិន្នន័យសម្ងាត់ពី Form `method=\"POST\"` ដូចជា Login ឬចុះឈ្មោះ)។ មុនបោះទិន្នន័យអ្នកប្រើទៅលើអេក្រង់ HTML ត្រូវប្រើ `htmlspecialchars($val, ENT_QUOTES, 'UTF-8')` ជានិច្ច ដើម្បីការពារការវាយប្រហារ <strong>XSS (Cross-Site Scripting)</strong>។"
            }
          ]
        },
        {
          "title": "៦.៥. – ៦.៦. Sessions ($_SESSION) និងការអនុវត្ត៖ Form Processing + Login Flow",
          "items": [
            {
              "type": "code",
              "title": "ឧទាហរណ៍កូដ ៦.១ ៖ PHP Form Handling, XSS Protection & Session Login (login.php)",
              "code": "<?php\nsession_start();\n$error = \"\";\n\nif ($_SERVER[\"REQUEST_METHOD\"] === \"POST\") {\n    $username = trim($_POST[\"username\"] ?? \"\");\n    $password = $_POST[\"password\"] ?? \"\";\n\n    // ឧទាហរណ៍ផ្ទៀងផ្ទាត់ (នៅមេរៀនទី ៨ នឹងទាញពី MySQL + password_verify)\n    if ($username === \"admin\" && $password === \"123456\") {\n        $_SESSION[\"user\"] = $username;\n        header(\"Location: dashboard.php\");\n        exit;\n    } else {\n        $error = \"ឈ្មោះគណនី ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវ!\";\n    }\n}\n?>\n<!DOCTYPE html>\n<html lang=\"km\">\n<head><meta charset=\"UTF-8\"><title>ចូលប្រព័ន្ធ PHP</title></head>\n<body>\n  <h2>ចូលប្រព័ន្ធ (PHP Session Login)</h2>\n  <?php if ($error): ?>\n    <p style=\"color:red;\"><?= htmlspecialchars($error, ENT_QUOTES, 'UTF-8') ?></p>\n  <?php endif; ?>\n  <form method=\"POST\" action=\"\">\n    <label>ឈ្មោះគណនី៖ <input type=\"text\" name=\"username\" required></label><br><br>\n    <label>ពាក្យសម្ងាត់៖ <input type=\"password\" name=\"password\" required></label><br><br>\n    <button type=\"submit\">ចូលប្រើ</button>\n  </form>\n</body>\n</html>"
            },
            {
              "type": "callout",
              "kind": "note",
              "text": "<strong>សង្ខេបមេរៀនទី ៦ (Lesson Summary)</strong>\n• កូដ PHP ដំណើរការលើ Server (Laragon Apache) ក្នុង `C:\\laragon\\www\\` និងបើកតាម `http://localhost/...`។\n• ប្រើ `$_GET` សម្រាប់ស្វែងរក/តម្រង និង `$_POST` សម្រាប់ Form សម្ងាត់ ព្រមទាំង `htmlspecialchars()` ការពារ XSS។\n• ប្រើ `session_start()` និង `$_SESSION` ដើម្បីចងចាំសិទ្ធិអ្នកប្រើឆ្លងកាត់ទំព័រ និង `header(\"Location: ...\")` ដើម្បីប្ដូរទំព័រ។"
            }
          ]
        },
        {
          "title": "សំណួរត្រួតពិនិត្យការយល់ដឹង (Chapter Review Questions)",
          "items": [
            {
              "type": "quiz",
              "title": "ក. សំណួរពហុជ្រើសរើស (Multiple Choice Questions)",
              "isExam": false,
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "តើ Superglobal ណាដែលប្រើដើម្បីទទួលទិន្នន័យពី Form ដែលមាន `method=\"POST\"`?",
                  "options": [
                    {
                      "key": "A",
                      "text": "$_GET"
                    },
                    {
                      "key": "B",
                      "text": "$_POST"
                    },
                    {
                      "key": "C",
                      "text": "$_SESSION"
                    },
                    {
                      "key": "D",
                      "text": "$_COOKIE"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "$_POST"
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "តើ Function ណារបស់ PHP ដែលការពារការវាយប្រហារ XSS ពេលបង្ហាញអត្ថបទអ្នកប្រើលើ HTML?",
                  "options": [
                    {
                      "key": "A",
                      "text": "echo_raw()"
                    },
                    {
                      "key": "B",
                      "text": "htmlspecialchars()"
                    },
                    {
                      "key": "C",
                      "text": "md5()"
                    },
                    {
                      "key": "D",
                      "text": "session_destroy()"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "htmlspecialchars()"
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "តើ Command ណាត្រូវហៅនៅបន្ទាត់ដំបូងនៃឯកសារ PHP មុនពេលអាន ឬកំណត់ `$_SESSION`?",
                  "options": [
                    {
                      "key": "A",
                      "text": "start_php();"
                    },
                    {
                      "key": "B",
                      "text": "session_start();"
                    },
                    {
                      "key": "C",
                      "text": "open_session();"
                    },
                    {
                      "key": "D",
                      "text": "include_session();"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "session_start();"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "ហេតុអ្វីបានជាការបើកឯកសារ PHP ដោយចុចពីរដង (`file:///...`) មិនដំណើរការកូដ PHP?",
                  "options": [
                    {
                      "key": "A",
                      "text": "ព្រោះ Chrome ស្អប់ PHP"
                    },
                    {
                      "key": "B",
                      "text": "ព្រោះកូដ PHP ត្រូវការ Web Server (Apache) ដើម្បីបកប្រែ"
                    },
                    {
                      "key": "C",
                      "text": "ព្រោះឯកសារធំពេក"
                    },
                    {
                      "key": "D",
                      "text": "ព្រោះខ្វះ CSS"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "ព្រោះកូដ PHP ត្រូវការ Web Server (Apache) ដើម្បីបកប្រែ"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "តើ Function ណាបញ្ជូនអ្នកប្រើទៅទំព័រ `dashboard.php` ក្រោយ Login ជោគជ័យ?",
                  "options": [
                    {
                      "key": "A",
                      "text": "redirect('dashboard.php')"
                    },
                    {
                      "key": "B",
                      "text": "header('Location: dashboard.php')"
                    },
                    {
                      "key": "C",
                      "text": "goto('dashboard.php')"
                    },
                    {
                      "key": "D",
                      "text": "link('dashboard.php')"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "header('Location: dashboard.php')"
                }
              ]
            },
            {
              "type": "short-questions",
              "title": "ខ. សំណួរត្រិះរិះ និងឆ្លើយខ្លី (Short Answer Questions)",
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "ចូរពន្យល់ភាពខុសគ្នារវាង `$_GET` និង `$_POST` ក្នុង PHP។",
                  "answer": "`$_GET` ទទួលទិន្នន័យដែលបង្ហាញលើ URL; `$_POST` ទទួលទិន្នន័យលាក់ក្នុង HTTP Body សម្រាប់ Form Login/Save/Upload។"
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "តើ `include` និង `require_once` ខុសគ្នាដូចម្ដេច?",
                  "answer": "`include` បង្ហាញ Warning តែបន្តរត់បើរក File មិនឃើញ; `require_once` ហៅ File តែម្ដង ហើយបញ្ឈប់កូដ (Fatal Error) បើខ្វះ File សំខាន់ដូចជា `db.php`។"
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "ហេតុអ្វីបានជាត្រូវប្រើ `htmlspecialchars()` គ្រប់ពេលបង្ហាញទិន្នន័យដែលអ្នកប្រើបញ្ចូល?",
                  "answer": "ដើម្បីបម្លែងសញ្ញា `<` `>` ទៅជាអត្ថបទធម្មតា ការពារកុំឱ្យ Hacker បង្កប់ `<script>` វាយប្រហារ XSS។"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "ចូរសរសេរកូដ PHP `foreach` បង្ហាញឈ្មោះ និងតម្លៃទំនិញពី Associative Array។",
                  "answer": "`foreach ($products as $p) { echo htmlspecialchars($p['name']) . ': $' . $p['price'] . '<br>'; }`"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "តើ `$_SESSION` ដំណើរការយ៉ាងដូចម្ដេចនៅពេលអ្នកប្រើ Logout ចេញពីប្រព័ន្ធ?",
                  "answer": "ប្រើ `session_start(); session_unset(); session_destroy();` ដើម្បីលុបទិន្នន័យ Session ចេញពី Server និងបញ្ជូនទៅទំព័រ Login។"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-07",
      "number": 7,
      "isAppendix": false,
      "appendixNum": null,
      "label": "មេរៀនទី ៧",
      "title": "Python សម្រាប់ Web & Backend Automation ជាមួយ Flask",
      "fullTitle": "មេរៀនទី ៧ ៖ Python សម្រាប់ Web & Backend Automation ជាមួយ Flask",
      "kindLabel": "",
      "pageStart": 46,
      "pageEnd": 49,
      "objectives": [
        "សរសេរ Python Syntax មូលដ្ឋាន៖ Indentation, Variables, Data Types, Lists និង Dictionaries",
        "ប្រើប្រាស់ Control Flow (`if/elif/else`, `for`, `while`), Functions (`def`) និង Modules (`json`, `datetime`)",
        "ដំឡើង និងបង្កើត Web Server & REST API សាមញ្ញដោយ <strong>Python Flask</strong> (`@app.route`, `render_template`, `jsonify`)",
        "ភ្ជាប់ Frontend HTML5/JS `fetch()` ទៅទាញទិន្នន័យ JSON ពី Python Flask API"
      ],
      "sections": [
        {
          "title": "៧.១. – ៧.៣. Python Fundamentals៖ Syntax, Lists, Dictionaries & Functions",
          "items": [
            {
              "type": "paragraph",
              "text": "<strong>Python</strong> គឺជាភាសាសរសេរកម្មវិធីដែលមានកូដសាមញ្ញ ងាយអាន និងមានកម្លាំងខ្លាំងសម្រាប់ Web Backend (Flask, Django, FastAPI), Data Science និង AI។ ខុសពី PHP ឬ JS ដែលប្រើ `{}` កំណត់ Block កូដ Python ប្រើ <strong>Indentation (ការដកឃ្លា 4 Spaces)</strong> ដើម្បីកំណត់រចនាសម្ព័ន្ធកូដ។"
            },
            {
              "type": "table",
              "headers": [
                "<strong>ធាតុ Python</strong>",
                "<strong>Syntax ឧទាហរណ៍</strong>",
                "<strong>ប្រៀបធៀបជាមួយ JS/PHP</strong>"
              ],
              "rows": [
                [
                  "Variables & f-string",
                  "`name = \"Dara\"; price = 15.5; print(f\"{name}: ${price}\")`",
                  "មិនបាច់ដាក់ `let` ឬ `$` និងប្រើ `f\"...\"` ដូច JS Template Literal"
                ],
                [
                  "List & Dictionary",
                  "`items = [{\"id\": 1, \"name\": \"Book\", \"price\": 12}]`",
                  "List ដូច JS Array; Dictionary ដូច JS Object / JSON"
                ],
                [
                  "Condition & Loop",
                  "`if score >= 60:` / `elif:` / `else:` · `for x in items:`",
                  "ប្រើ `:` និងចុះបន្ទាត់ដកឃ្លា 4 Spaces"
                ],
                [
                  "Function & JSON",
                  "`def get_tax(p): return p * 0.1` · `json.dumps(items)`",
                  "ងាយស្រួលគ្រប់គ្រងឯកសារ JSON និង API"
                ]
              ]
            }
          ]
        },
        {
          "title": "៧.៤. – ៧.៦. ការបង្កើត Web Server & JSON API ដោយ Python Flask",
          "items": [
            {
              "type": "paragraph",
              "text": "<strong>Flask</strong> គឺជា Web Framework ស្រាល និងងាយរៀនបំផុតក្នុង Python។ ដំឡើងដោយពាក្យបញ្ជា `pip install flask` ក្នុង Terminal។ យើងអាចប្រើ `@app.route(\"/\")` ដើម្បីបង្ហាញទំព័រ HTML (`render_template`) ឬបង្កើត JSON API Endpoint (`jsonify`) ដើម្បីឱ្យ JavaScript `fetch()` ទាញយកទិន្នន័យ។"
            },
            {
              "type": "image",
              "src": "images/lessons/lesson-07/fig-01.webp",
              "caption": "រូបភាពទី ៧.១ ៖ ស្ថាបត្យកម្ម Python Flask Web Server & JSON REST API"
            },
            {
              "type": "code",
              "title": "ឧទាហរណ៍កូដ ៧.១ ៖ Python Flask Web App & JSON API Endpoint (app.py)",
              "code": "from flask import Flask, jsonify, request, render_template_string\n\napp = Flask(__name__)\n\nproducts = [\n    {\"id\": 1, \"name\": \"HTML5 & CSS3 Guide\", \"price\": 12.00},\n    {\"id\": 2, \"name\": \"Python & AI Handbook\", \"price\": 18.50},\n]\n\n@app.route(\"/\")\ndef home():\n    return render_template_string(\"\"\"\n    <!DOCTYPE html><html lang=\"km\"><head><meta charset=\"UTF-8\"><title>Python Flask</title></head>\n    <body>\n      <h1>ហាងសៀវភៅ Python Flask</h1>\n      <button onclick=\"loadData()\">ទាញបញ្ជីសៀវភៅពី API</button>\n      <ul id=\"list\"></ul>\n      <script>\n        async function loadData() {\n          const res = await fetch('/api/products');\n          const data = await res.json();\n          document.getElementById('list').innerHTML =\n            data.map(p => `<li>${p.name} - $${p.price}</li>`).join('');\n        }\n      </script>\n    </body></html>\n    \"\"\")\n\n@app.route(\"/api/products\", methods=[\"GET\", \"POST\"])\ndef api_products():\n    if request.method == \"POST\":\n        new_item = request.get_json()\n        products.append(new_item)\n        return jsonify({\"message\": \"បានបន្ថែមជោគជ័យ\", \"item\": new_item}), 201\n    return jsonify(products)\n\nif __name__ == \"__main__\":\n    app.run(debug=True, port=5000)"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "<strong>លំហាត់អនុវត្តប្រចាំមេរៀនទី ៧ (Hands-on Python Flask)</strong>\n១. បើក Terminal ក្នុង VS Code ហើយដំឡើង Flask ដោយវាយ `pip install flask`។\n២. បង្កើតឯកសារ `app.py` ដូចខាងលើ រួចរត់ដោយ `python app.py` ហើយបើក `http://127.0.0.1:5000` ក្នុង Chrome។\n៣. ចុចប៊ូតុង 'ទាញបញ្ជីសៀវភៅពី API' ហើយពិនិត្យ Network Tab (`F12`) ដើម្បីឃើញ JSON Response។"
            },
            {
              "type": "callout",
              "kind": "note",
              "text": "<strong>សង្ខេបមេរៀនទី ៧ (Lesson Summary)</strong>\n• Python ប្រើ Indentation ជំនួស `{}` និងមាន List / Dictionary ដែលស្រដៀងនឹង JSON បំផុត។\n• ប្រើ Flask `@app.route()` សម្រាប់បង្កើតគេហទំព័រ HTML និង `jsonify()` សម្រាប់ REST API ភ្ជាប់ជាមួយ JavaScript `fetch()`។\n• Python អាចភ្ជាប់ទាំង MySQL (`mysql-connector-python`) និង MongoDB (`pymongo`) បានយ៉ាងងាយ។"
            }
          ]
        },
        {
          "title": "សំណួរត្រួតពិនិត្យការយល់ដឹង (Chapter Review Questions)",
          "items": [
            {
              "type": "quiz",
              "title": "ក. សំណួរពហុជ្រើសរើស (Multiple Choice Questions)",
              "isExam": false,
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "តើ Python ប្រើអ្វីដើម្បីកំណត់ Block កូដនៅក្នុង `if`, `for` និង `def`?",
                  "options": [
                    {
                      "key": "A",
                      "text": "សញ្ញា { }"
                    },
                    {
                      "key": "B",
                      "text": "Indentation (ការដកឃ្លា 4 Spaces)"
                    },
                    {
                      "key": "C",
                      "text": "សញ្ញា ;"
                    },
                    {
                      "key": "D",
                      "text": "Tag <block>"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "Indentation (ការដកឃ្លា 4 Spaces)"
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "តើពាក្យបញ្ជាណាប្រើសម្រាប់ដំឡើង Flask Web Framework ក្នុង Terminal?",
                  "options": [
                    {
                      "key": "A",
                      "text": "npm install flask"
                    },
                    {
                      "key": "B",
                      "text": "pip install flask"
                    },
                    {
                      "key": "C",
                      "text": "composer require flask"
                    },
                    {
                      "key": "D",
                      "text": "apt flask"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "pip install flask"
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "តើ Function ណាក្នុង Flask ដែលបម្លែង Python List/Dict ទៅជា JSON Response សម្រាប់ API?",
                  "options": [
                    {
                      "key": "A",
                      "text": "echo_json()"
                    },
                    {
                      "key": "B",
                      "text": "jsonify()"
                    },
                    {
                      "key": "C",
                      "text": "json_parse()"
                    },
                    {
                      "key": "D",
                      "text": "render_json()"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "jsonify()"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "តើប្រភេទទិន្នន័យណាក្នុង Python ដែលផ្ទុកជា Key-Value Pairs ដូច `{ \"name\": \"Book\", \"price\": 10 }`?",
                  "options": [
                    {
                      "key": "A",
                      "text": "Tuple"
                    },
                    {
                      "key": "B",
                      "text": "Dictionary (dict)"
                    },
                    {
                      "key": "C",
                      "text": "Set"
                    },
                    {
                      "key": "D",
                      "text": "Boolean"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "Dictionary (dict)"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "តើ Port លំនាំដើមរបស់ Flask Development Server នៅពេលហៅ `app.run()` គឺលេខប៉ុន្មាន?",
                  "options": [
                    {
                      "key": "A",
                      "text": "80"
                    },
                    {
                      "key": "B",
                      "text": "3306"
                    },
                    {
                      "key": "C",
                      "text": "5000"
                    },
                    {
                      "key": "D",
                      "text": "27017"
                    }
                  ],
                  "answer": "C",
                  "answerNote": "5000"
                }
              ]
            },
            {
              "type": "short-questions",
              "title": "ខ. សំណួរត្រិះរិះ និងឆ្លើយខ្លី (Short Answer Questions)",
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "ចូរប្រៀបធៀប Syntax រវាង Python និង PHP លើការប្រកាស Variable និង Block កូដ `if/else`។",
                  "answer": "Python មិនប្រើ `$` ឬ `{}` ទេ ដោយប្រើ Indentation 4 Spaces និង `:` ចំណែក PHP ប្រើ `$var`, `{}` និង `;`។"
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "តើ Flask `@app.route('/api/products')` មានតួនាទីអ្វី?",
                  "answer": "ភ្ជាប់ URL Path `/api/products` ទៅនឹង Python Function ដើម្បីដំណើរការ និងផ្ញើចម្លើយ HTML ឬ JSON។"
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "ចូរពន្យល់ពីរបៀបដែល Frontend JavaScript `fetch()` ទាក់ទងជាមួយ Python Flask API។",
                  "answer": "JS ហៅ `await fetch('/api/products')` ទៅ Flask Route → Flask ទាញទិន្នន័យហើយផ្ញើ `jsonify(data)` ត្រឡប់មក → JS អាន `await res.json()` បង្ហាញលើ DOM។"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "ចូរសរសេរ Python Function `calc_total(items)` ដែលបូកសរុបតម្លៃក្នុង List of Dictionaries។",
                  "answer": "`def calc_total(items): return sum(item['price'] for item in items)`"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "ហេតុអ្វីបានជា Python ពេញនិយមសម្រាប់ទាំង Web Backend និង AI?",
                  "answer": "ព្រោះ Syntax ងាយអាន និងមាន Libraries សម្បូរបែបទាំង Web (Flask/FastAPI), Database (`pymongo`) និង AI/Data Science។"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-08",
      "number": 8,
      "isAppendix": false,
      "appendixNum": null,
      "label": "មេរៀនទី ៨",
      "title": "MySQL Relational Database និងការភ្ជាប់ PHP PDO / Python",
      "fullTitle": "មេរៀនទី ៨ ៖ MySQL Relational Database និងការភ្ជាប់ PHP PDO / Python",
      "kindLabel": "",
      "pageStart": 50,
      "pageEnd": 54,
      "objectives": [
        "យល់ដឹងពីគោលគំនិត Relational Database (RDBMS), MySQL និងការប្រើប្រាស់ phpMyAdmin / HeidiSQL",
        "រចនា Database `shop_db`, Tables, Data Types (`INT`, `VARCHAR`, `DECIMAL`, `TEXT`, `TIMESTAMP`), Primary Key និង Foreign Key",
        "សរសេរពាក្យបញ្ជា SQL៖ `CREATE TABLE`, `INSERT`, `SELECT`, `UPDATE`, `DELETE`, `WHERE`, `ORDER BY` និង `INNER JOIN`",
        "ភ្ជាប់ PHP ជាមួយ MySQL តាម <strong>PDO & Prepared Statements</strong> ដើម្បីការពារ SQL Injection និងបង្កើត CRUD",
        "ភ្ជាប់ Python ជាមួយ MySQL (`mysql-connector-python`) សម្រាប់ទាញ និងបញ្ចូលទិន្នន័យ"
      ],
      "sections": [
        {
          "title": "៨.១. – ៨.២. Relational Database, MySQL និង phpMyAdmin",
          "items": [
            {
              "type": "paragraph",
              "text": "<strong>MySQL</strong> គឺជាប្រព័ន្ធគ្រប់គ្រងមូលដ្ឋានទិន្នន័យបែបទំនាក់ទំនង (Relational Database Management System — RDBMS) ដែលរក្សាទុកទិន្នន័យជា <strong>តារាង (Tables)</strong> មានជួរឈរ (Columns) និងជួរដេក (Rows)។ តារាងនីមួយៗមាន <strong>Primary Key (</strong>`id`<strong>)</strong> សម្រាប់សម្គាល់ជួរនីមួយៗមិនឱ្យជាន់គ្នា និង <strong>Foreign Key</strong> (ឧ. `category_id`, `product_id`) សម្រាប់ភ្ជាប់ទំនាក់ទំនងរវាងតារាង។ ក្នុង Laragon យើងគ្រប់គ្រង MySQL តាម `http://localhost/phpmyadmin` ឬ HeidiSQL។"
            },
            {
              "type": "image",
              "src": "images/lessons/lesson-08/fig-01.webp",
              "caption": "រូបភាពទី ៨.១ ៖ រចនាសម្ព័ន្ធទំនាក់ទំនងតារាង MySQL (shop_db) និង PHP PDO"
            }
          ]
        },
        {
          "title": "៨.៣. SQL Commands ស្នូល៖ CREATE, INSERT, SELECT, UPDATE, DELETE & JOIN",
          "items": [
            {
              "type": "code",
              "title": "ឧទាហរណ៍កូដ ៨.១ ៖ SQL Schema និង CRUD Queries (shop_db.sql)",
              "code": "CREATE DATABASE IF NOT EXISTS shop_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;\nUSE shop_db;\n\nCREATE TABLE categories (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  cat_name VARCHAR(100) NOT NULL\n);\n\nCREATE TABLE products (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  category_id INT NOT NULL,\n  product_name VARCHAR(150) NOT NULL,\n  price DECIMAL(10, 2) NOT NULL,\n  stock INT DEFAULT 0,\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n  FOREIGN KEY (category_id) REFERENCES categories(id)\n);\n\n-- CRUD Queries:\nINSERT INTO categories (cat_name) VALUES ('Electronics'), ('Books');\nINSERT INTO products (category_id, product_name, price, stock) VALUES (1, 'Laptop Pro', 850.00, 10);\n\nSELECT p.id, p.product_name, c.cat_name, p.price\nFROM products p\nINNER JOIN categories c ON p.category_id = c.id\nWHERE p.price >= 100\nORDER BY p.price DESC;\n\nUPDATE products SET price = 820.00 WHERE id = 1;\nDELETE FROM products WHERE id = 1;"
            }
          ]
        },
        {
          "title": "៨.៤. ការភ្ជាប់ PHP ជាមួយ MySQL ដោយប្រើ PDO (Prepared Statements)",
          "items": [
            {
              "type": "paragraph",
              "text": "ការភ្ជាប់ PHP ទៅ MySQL ប្រើ <strong>PDO (PHP Data Objects)</strong> រួមជាមួយ <strong>Prepared Statements (</strong>`?` <strong>placeholders)</strong> គឺជាស្តង់ដារសុវត្ថិភាពខ្ពស់បំផុត ព្រោះវាបំបែកពាក្យបញ្ជា SQL ចេញពីទិន្នន័យអ្នកប្រើប្រាស់ ដើម្បីការពារការវាយប្រហារ <strong>SQL Injection</strong> ១០០%។"
            },
            {
              "type": "code",
              "title": "ឧទាហរណ៍កូដ ៨.២ ៖ ភ្ជាប់ PHP + MySQL PDO និង CRUD (config/db.php & products.php)",
              "code": "<?php\n// config/db.php\n$dsn = \"mysql:host=127.0.0.1;dbname=shop_db;charset=utf8mb4\";\n$pdo = new PDO($dsn, \"root\", \"\", [\n    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,\n    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,\n]);\n\n// បញ្ចូលទិន្នន័យដោយ Prepared Statement (ការពារ SQL Injection)\nif ($_SERVER[\"REQUEST_METHOD\"] === \"POST\") {\n    $stmt = $pdo->prepare(\"INSERT INTO products (category_id, product_name, price, stock) VALUES (?, ?, ?, ?)\");\n    $stmt->execute([$_POST[\"category_id\"], trim($_POST[\"product_name\"]), $_POST[\"price\"], $_POST[\"stock\"]]);\n}\n\n// ទាញទិន្នន័យជាមួយ INNER JOIN\n$rows = $pdo->query(\"SELECT p.*, c.cat_name FROM products p JOIN categories c ON p.category_id = c.id ORDER BY p.id DESC\")->fetchAll();\n?>"
            }
          ]
        },
        {
          "title": "៨.៥. – ៨.៦. ការភ្ជាប់ Python ជាមួយ MySQL និងលំហាត់អនុវត្ត",
          "items": [
            {
              "type": "code",
              "title": "ឧទាហរណ៍កូដ ៨.៣ ៖ ភ្ជាប់ Python ជាមួយ MySQL (pip install mysql-connector-python)",
              "code": "import mysql.connector\n\nconn = mysql.connector.connect(host=\"127.0.0.1\", user=\"root\", password=\"\", database=\"shop_db\")\ncursor = conn.cursor(dictionary=True)\n\n# ប្រើ Parameterized Query (%s) ដើម្បីការពារ SQL Injection\ncursor.execute(\"INSERT INTO products (category_id, product_name, price, stock) VALUES (%s, %s, %s, %s)\",\n               (2, \"CSS3 Mastery Book\", 14.50, 25))\nconn.commit()\n\ncursor.execute(\"SELECT id, product_name, price FROM products\")\nfor row in cursor.fetchall():\n    print(row[\"id\"], row[\"product_name\"], row[\"price\"])\n\ncursor.close()\nconn.close()"
            },
            {
              "type": "callout",
              "kind": "note",
              "text": "<strong>សង្ខេបមេរៀនទី ៨ (Lesson Summary)</strong>\n• MySQL រក្សាទុកទិន្នន័យជា Tables មាន `PRIMARY KEY`, `FOREIGN KEY` និងប្រើ `INNER JOIN` ដើម្បីផ្គុំទិន្នន័យពីច្រើនតារាង។\n• ប្រើ PHP <strong>PDO Prepared Statements</strong> (`prepare()` + `execute([...])`) និង Python Parameterized Queries ដើម្បីការពារ SQL Injection។\n• កំណត់ `utf8mb4` ជានិច្ចដើម្បីឱ្យ MySQL រក្សាទុកអក្សរខ្មែរ និង Emoji បានត្រឹមត្រូវ។"
            }
          ]
        },
        {
          "title": "សំណួរត្រួតពិនិត្យការយល់ដឹង (Chapter Review Questions)",
          "items": [
            {
              "type": "quiz",
              "title": "ក. សំណួរពហុជ្រើសរើស (Multiple Choice Questions)",
              "isExam": false,
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "តើ SQL Command ណាប្រើសម្រាប់ទាញទិន្នន័យពីតារាងពីរដែលមានទំនាក់ទំនង Primary/Foreign Key ជាមួយគ្នា?",
                  "options": [
                    {
                      "key": "A",
                      "text": "INSERT INTO"
                    },
                    {
                      "key": "B",
                      "text": "INNER JOIN"
                    },
                    {
                      "key": "C",
                      "text": "DELETE FROM"
                    },
                    {
                      "key": "D",
                      "text": "ALTER TABLE"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "INNER JOIN"
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "តើបច្ចេកទេសណាក្នុង PHP PDO ដែលការពារការវាយប្រហារ SQL Injection បានត្រឹមត្រូវ?",
                  "options": [
                    {
                      "key": "A",
                      "text": "ផ្គុំ String `$sql = \"SELECT ... '$name'\"`"
                    },
                    {
                      "key": "B",
                      "text": "Prepared Statements (`prepare()` + `execute()`)"
                    },
                    {
                      "key": "C",
                      "text": "htmlspecialchars()"
                    },
                    {
                      "key": "D",
                      "text": "eval()"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "Prepared Statements (prepare() + execute())"
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "តើ Character Set ណាគួរប្រើពេលបង្កើត MySQL Database ដើម្បីគាំទ្រអក្សរខ្មែរពេញលេញ?",
                  "options": [
                    {
                      "key": "A",
                      "text": "latin1"
                    },
                    {
                      "key": "B",
                      "text": "ascii"
                    },
                    {
                      "key": "C",
                      "text": "utf8mb4"
                    },
                    {
                      "key": "D",
                      "text": "cp1252"
                    }
                  ],
                  "answer": "C",
                  "answerNote": "utf8mb4"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "តើ Constraint ណាធានាថាជួរដេកនីមួយៗក្នុងតារាងមានលេខសម្គាល់ `id` មិនស្ទួនគ្នា?",
                  "options": [
                    {
                      "key": "A",
                      "text": "PRIMARY KEY"
                    },
                    {
                      "key": "B",
                      "text": "DEFAULT"
                    },
                    {
                      "key": "C",
                      "text": "ORDER BY"
                    },
                    {
                      "key": "D",
                      "text": "VARCHAR"
                    }
                  ],
                  "answer": "A",
                  "answerNote": "PRIMARY KEY"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "តើវិធីណាមួយក្នុង SQL សម្រាប់កែប្រែតម្លៃផលិតផលដែលមាន `id = 5`?",
                  "options": [
                    {
                      "key": "A",
                      "text": "UPDATE products SET price = 20 WHERE id = 5;"
                    },
                    {
                      "key": "B",
                      "text": "MODIFY products price = 20;"
                    },
                    {
                      "key": "C",
                      "text": "CHANGE products SET price = 20;"
                    },
                    {
                      "key": "D",
                      "text": "INSERT products WHERE id = 5;"
                    }
                  ],
                  "answer": "A",
                  "answerNote": "UPDATE products SET price = 20 WHERE id = 5;"
                }
              ]
            },
            {
              "type": "short-questions",
              "title": "ខ. សំណួរត្រិះរិះ និងឆ្លើយខ្លី (Short Answer Questions)",
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "ចូរពន្យល់ភាពខុសគ្នារវាង Primary Key និង Foreign Key ក្នុង MySQL។",
                  "answer": "Primary Key (`id`) សម្គាល់ជួរដេកតែមួយគត់ក្នុងតារាងខ្លួនឯង; Foreign Key (`category_id`) យោងទៅ Primary Key នៃតារាងផ្សេងដើម្បីភ្ជាប់ទំនាក់ទំនង។"
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "ហេតុអ្វីបានជាយើងត្រូវប្រើ PHP PDO Prepared Statements ជំនួសការត String SQL ដោយផ្ទាល់?",
                  "answer": "ដើម្បីបំបែក SQL Command ពីតម្លៃបញ្ចូលរបស់អ្នកប្រើ ការពារការវាយប្រហារ SQL Injection ១០០%។"
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "ចូរសរសេរពាក្យបញ្ជា SQL បង្កើតតារាង `students` ដែលមាន `id` (PK), `full_name`, `email` និង `created_at`។",
                  "answer": "`CREATE TABLE students (id INT AUTO_INCREMENT PRIMARY KEY, full_name VARCHAR(120) NOT NULL, email VARCHAR(120) UNIQUE, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);`"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "តើ `WHERE`, `ORDER BY` និង `INNER JOIN` ក្នុង SQL មានមុខងារអ្វីខ្លះ?",
                  "answer": "`WHERE` ចម្រោះជួរតាមលក្ខខណ្ឌ; `ORDER BY` តម្រៀបលំដាប់ (ASC/DESC); `INNER JOIN` ផ្គុំទិន្នន័យដែលមានតម្លៃភ្ជាប់គ្នាពីច្រើនតារាង។"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "ចូរប្រាប់ឈ្មោះ Library Python ដែលប្រើសម្រាប់ភ្ជាប់ជាមួយ MySQL និងការ Commit ទិន្នន័យ។",
                  "answer": "ប្រើ `mysql-connector-python` (ឬ `pymysql`) ហើយត្រូវហៅ `conn.commit()` ក្រោយ INSERT/UPDATE/DELETE។"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-09",
      "number": 9,
      "isAppendix": false,
      "appendixNum": null,
      "label": "មេរៀនទី ៩",
      "title": "MongoDB (NoSQL Database) និងការភ្ជាប់ Backend",
      "fullTitle": "មេរៀនទី ៩ ៖ MongoDB (NoSQL Database) និងការភ្ជាប់ Backend",
      "kindLabel": "",
      "pageStart": 55,
      "pageEnd": 58,
      "objectives": [
        "ប្រៀបធៀបភាពខុសគ្នារវាង MySQL (Relational SQL) និង MongoDB (Document NoSQL)",
        "ប្រើប្រាស់ MongoDB Community / Atlas និង MongoDB Compass GUI ដើម្បីគ្រប់គ្រង Database & Collections",
        "សរសេរ MongoDB CRUD Queries (`insertOne`, `insertMany`, `find`, `updateOne`, `deleteOne`, `$gt`, `$in`)",
        "ភ្ជាប់ MongoDB ជាមួយ Python (`pymongo`) និងយល់ដឹងពីការប្រើក្នុង PHP / Web Backend"
      ],
      "sections": [
        {
          "title": "៩.១. – ៩.២. NoSQL vs SQL និងការប្រើ MongoDB Compass",
          "items": [
            {
              "type": "paragraph",
              "text": "<strong>MongoDB</strong> គឺជាមូលដ្ឋានទិន្នន័យប្រភេទ <strong>NoSQL (Document-Oriented)</strong> ដែលរក្សាទុកទិន្នន័យជា Documents ទម្រង់ JSON/BSON ជំនួសឱ្យតារាងនិងជួរដេក។ វាមានភាពបត់បែនខ្ពស់ (Flexible Schema) — Document នីមួយៗក្នុង Collection តែមួយមិនចាំបាច់មាន Fields ដូចគ្នាទាំងស្រុងទេ ហើយអាចផ្ទុក Nested Objects និង Arrays ដោយផ្ទាល់។"
            },
            {
              "type": "table",
              "headers": [
                "<strong>គោលគំនិត</strong>",
                "<strong>MySQL (Relational SQL)</strong>",
                "<strong>MongoDB (Document NoSQL)</strong>"
              ],
              "rows": [
                [
                  "រចនាសម្ព័ន្ធផ្ទុក",
                  "Database → <strong>Table</strong> → <strong>Row</strong> → Column",
                  "Database → <strong>Collection</strong> → <strong>Document (BSON/JSON)</strong> → Field"
                ],
                [
                  "Primary Key",
                  "`id` (INT AUTO_INCREMENT)",
                  "`_id` (ObjectId បង្កើតស្វ័យប្រវត្តិ)"
                ],
                [
                  "Schema",
                  "តឹងរ៉ឹង (ត្រូវ `CREATE TABLE` ជាមុន)",
                  "បត់បែន (បន្ថែម Field ថ្មីបានភ្លាមៗ)"
                ],
                [
                  "ទំនាក់ទំនង",
                  "ប្រើ Foreign Key និង `JOIN`",
                  "ប្រើ Embedded Document/Array ឬ Reference `_id`"
                ],
                [
                  "សមស្របសម្រាប់",
                  "ប្រព័ន្ធគណនេយ្យ Orders, Users, Banking",
                  "Product Catalog ចម្រុះ, Feedback, Activity Logs, IoT/AI"
                ]
              ]
            },
            {
              "type": "image",
              "src": "images/lessons/lesson-09/fig-01.webp",
              "caption": "រូបភាពទី ៩.១ ៖ ការប្រៀបធៀបរចនាសម្ព័ន្ធ MySQL Table Rows និង MongoDB JSON/BSON Documents"
            }
          ]
        },
        {
          "title": "៩.៣. MongoDB Shell (mongosh) CRUD Operations",
          "items": [
            {
              "type": "code",
              "title": "ឧទាហរណ៍កូដ ៩.១ ៖ MongoDB CRUD និង Query Operators (mongosh)",
              "code": "use web_shop_db\n\n// 1. Insert (បញ្ចូល Document)\ndb.products.insertOne({\n  name: \"Laptop Pro\",\n  price: 850,\n  specs: { ram: \"16GB\", ssd: \"512GB\" },\n  tags: [\"computer\", \"office\"]\n})\n\n// 2. Find / Query (ស្វែងរកទិន្នន័យ)\ndb.products.find()\ndb.products.find({ price: { $gte: 500 } })\ndb.products.find({ tags: { $in: [\"computer\", \"book\"] } })\n\n// 3. Update (កែប្រែ Field ដោយប្រើ $set)\ndb.products.updateOne({ name: \"Laptop Pro\" }, { $set: { price: 820 } })\n\n// 4. Delete (លុប Document)\ndb.products.deleteOne({ name: \"Laptop Pro\" })"
            }
          ]
        },
        {
          "title": "៩.៤. – ៩.៦. ការភ្ជាប់ MongoDB ជាមួយ Python (pymongo) និង PHP Overview",
          "items": [
            {
              "type": "paragraph",
              "text": "ក្នុង Python យើងដំឡើង `pip install pymongo` ដើម្បីភ្ជាប់ទៅ MongoDB (`mongodb://localhost:27017/`) ហើយបង្កើត Flask + MongoDB API យ៉ាងរហ័ស។ (សម្រាប់ PHP វិញ អាចដំឡើង Extension `php_mongodb.dll` និងប្រើ `composer require mongodb/mongodb` ជាមួយគោលការណ៍ CRUD ដូចគ្នា)។"
            },
            {
              "type": "code",
              "title": "ឧទាហរណ៍កូដ ៩.២ ៖ Python Flask + MongoDB PyMongo CRUD (mongo_api.py)",
              "code": "from pymongo import MongoClient\n\nclient = MongoClient(\"mongodb://localhost:27017/\")\ndb = client[\"web_shop_db\"]\nfeedback_col = db[\"feedback\"]\n\n# បញ្ចូលមតិយោបល់ (Insert)\nresult = feedback_col.insert_one({\n    \"student\": \"សុខ ដារ៉ា\",\n    \"rating\": 5,\n    \"comment\": \"មេរៀន HTML5, CSS3 និង AI ច្បាស់លាស់ណាស់!\"\n})\nprint(\"Inserted ID:\", result.inserted_id)\n\n# ទាញមតិយោបល់ដែលមាន rating >= 4 (Find)\nfor doc in feedback_col.find({\"rating\": {\"$gte\": 4}}):\n    print(doc[\"student\"], \"->\", doc[\"comment\"])"
            },
            {
              "type": "callout",
              "kind": "note",
              "text": "<strong>សង្ខេបមេរៀនទី ៩ (Lesson Summary)</strong>\n• MongoDB រក្សាទុកទិន្នន័យជា JSON/BSON Documents ក្នុង Collections ដែលមាន `_id` ជា Primary Key ស្វ័យប្រវត្តិ។\n• ពាក្យបញ្ជាស្នូលគឺ `insertOne`, `find`, `updateOne` (`$set`) និង `deleteOne` រួមជាមួយ Operators `$gte`, `$lte`, `$in`។\n• Python ភ្ជាប់ MongoDB ដោយ `pymongo` ខណៈដែល MySQL ល្អសម្រាប់ទិន្នន័យ Relational តឹងរ៉ឹង។"
            }
          ]
        },
        {
          "title": "សំណួរត្រួតពិនិត្យការយល់ដឹង (Chapter Review Questions)",
          "items": [
            {
              "type": "quiz",
              "title": "ក. សំណួរពហុជ្រើសរើស (Multiple Choice Questions)",
              "isExam": false,
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "តើពាក្យអ្វីក្នុង MongoDB ដែលមានតួនាទីស្រដៀងគ្នានឹង Table នៅក្នុង MySQL?",
                  "options": [
                    {
                      "key": "A",
                      "text": "Row"
                    },
                    {
                      "key": "B",
                      "text": "Collection"
                    },
                    {
                      "key": "C",
                      "text": "Column"
                    },
                    {
                      "key": "D",
                      "text": "Schema"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "Collection"
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "តើ Field ណាដែល MongoDB បង្កើតដោយស្វ័យប្រវត្តិជា Primary Key សម្រាប់គ្រប់ Document?",
                  "options": [
                    {
                      "key": "A",
                      "text": "id_num"
                    },
                    {
                      "key": "B",
                      "text": "_id"
                    },
                    {
                      "key": "C",
                      "text": "pk_key"
                    },
                    {
                      "key": "D",
                      "text": "row_id"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "_id"
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "តើ Operator ណាក្នុង `updateOne()` ដែលប្រើសម្រាប់កែប្រែតម្លៃ Field ជាក់លាក់ដោយមិនលុប Fields ផ្សេង?",
                  "options": [
                    {
                      "key": "A",
                      "text": "$change"
                    },
                    {
                      "key": "B",
                      "text": "$set"
                    },
                    {
                      "key": "C",
                      "text": "$gte"
                    },
                    {
                      "key": "D",
                      "text": "$push"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "$set"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "តើ Library ណាដែលប្រើសម្រាប់ភ្ជាប់ Python ជាមួយ MongoDB?",
                  "options": [
                    {
                      "key": "A",
                      "text": "flask"
                    },
                    {
                      "key": "B",
                      "text": "pymongo"
                    },
                    {
                      "key": "C",
                      "text": "mysql-connector"
                    },
                    {
                      "key": "D",
                      "text": "pdo"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "pymongo"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "តើ Port លំនាំដើមរបស់ MongoDB Server នៅលើ Localhost គឺលេខប៉ុន្មាន?",
                  "options": [
                    {
                      "key": "A",
                      "text": "3306"
                    },
                    {
                      "key": "B",
                      "text": "8080"
                    },
                    {
                      "key": "C",
                      "text": "27017"
                    },
                    {
                      "key": "D",
                      "text": "5000"
                    }
                  ],
                  "answer": "C",
                  "answerNote": "27017"
                }
              ]
            },
            {
              "type": "short-questions",
              "title": "ខ. សំណួរត្រិះរិះ និងឆ្លើយខ្លី (Short Answer Questions)",
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "ចូរប្រៀបធៀប MySQL និង MongoDB យ៉ាងតិច ៣ ចំណុច។",
                  "answer": "១) MySQL ប្រើ Tables/Rows ចំណែក MongoDB ប្រើ Collections/JSON Documents; ២) MySQL មាន Schema តឹងរ៉ឹង ចំណែក MongoDB បត់បែន; ៣) MySQL ប្រើ `JOIN` ចំណែក MongoDB និយម Embedded Documents។"
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "តើពេលណាគួរជ្រើសរើស MongoDB ជំនួស MySQL ក្នុងគម្រោងគេហទំព័រ?",
                  "answer": "នៅពេលទិន្នន័យមានទម្រង់បត់បែនខុសគ្នា (ដូច Product Catalog មាន Specs ច្រើនប្រភេទ, Logs, Feedback, JSON API)។"
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "ចូរសរសេរពាក្យបញ្ជា `mongosh` ដើម្បីស្វែងរកផលិតផលដែលមាន `price` ធំជាងឬស្មើ 50។",
                  "answer": "`db.products.find({ price: { $gte: 50 } })`"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "តើ MongoDB Compass ជួយអ្វីខ្លះដល់អ្នកសរសេរកម្មវិធី?",
                  "answer": "ជាកម្មវិធី GUI សម្រាប់មើល Collections, កែប្រែ Documents, សាកល្បង Filter Queries និង Import/Export JSON បានងាយស្រួល។"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "ចូរសរសេរកូដ Python `pymongo` បញ្ចូល Document សិស្ស ១ នាក់ចូល Collection `students`។",
                  "answer": "`db[\"students\"].insert_one({\"name\": \"Sokha\", \"course\": \"Web & AI\"})`"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-10",
      "number": 10,
      "isAppendix": false,
      "appendixNum": null,
      "label": "មេរៀនទី ១០",
      "title": "គម្រោងបញ្ចប់វគ្គ និងការបង្ហាញស្នាដៃ (Final Capstone Project)",
      "fullTitle": "មេរៀនទី ១០ ៖ គម្រោងបញ្ចប់វគ្គ និងការបង្ហាញស្នាដៃ (Final Capstone Project)",
      "kindLabel": "",
      "pageStart": 59,
      "pageEnd": 62,
      "objectives": [
        "រៀបចំផែនការគម្រោង Full Stack + AI Website ដែលផ្គុំបច្ចេកវិទ្យាស្នូលទាំងអស់",
        "សាងសង់ Frontend ដោយ HTML5 Semantic, CSS3 Flexbox/Grid/Variables/Media Queries និង JS DOM/Validation",
        "សហការជាមួយ AI (Gemini / ChatGPT) បង្កើត UI និងពិនិត្យកែលម្អកូដប្រកបដោយទំនួលខុសត្រូវ",
        "ភ្ជាប់ Backend (`PHP` ឬ `Python Flask`) ជាមួយ Database (`MySQL` ឬ `MongoDB`) និងធ្វើតេស្តសុវត្ថិភាព",
        "ត្រៀមបទបង្ហាញស្នាដៃ និងឆ្លើយសំណួរវាយតម្លៃ Final Assessment (៤០%)"
      ],
      "sections": [
        {
          "title": "១០.១. ផែនការគម្រោង Full Stack + AI Website (ប្រធានបទណែនាំ)",
          "items": [
            {
              "type": "table",
              "headers": [
                "<strong>ល.រ</strong>",
                "<strong>ប្រធានបទគម្រោង</strong>",
                "<strong>Stack និងមុខងារស្នូលដែលត្រូវមាន</strong>"
              ],
              "rows": [
                [
                  "1",
                  "គេហទំព័រលក់សៀវភៅ ឬផលិតផលអនឡាញ (Mini E-Shop)",
                  "HTML5/CSS3 Responsive Grid + JS Cart + PHP PDO + MySQL (`products`, `orders`)"
                ],
                [
                  "2",
                  "ប្រព័ន្ធកក់សេវាកម្ម / តុហាងកាហ្វេ (Booking System)",
                  "HTML5 Form Validation + CSS3 Cards + PHP/Python + MySQL/MongoDB"
                ],
                [
                  "3",
                  "គេហទំព័រណែនាំជំនាញ និងចុះឈ្មោះសិក្សា (Training Portal)",
                  "AI-assisted Landing Page + JS Filter + PHP/Python Backend + Database"
                ],
                [
                  "4",
                  "ប្រព័ន្ធប្រមូលមតិ និងសំណួរអតិថិជន (Feedback Portal)",
                  "HTML5 + CSS3 + JS `fetch()` + Python Flask REST API + MongoDB"
                ]
              ]
            },
            {
              "type": "image",
              "src": "images/lessons/lesson-10/fig-01.webp",
              "caption": "រូបភាពទី ១០.១ ៖ ស្ថាបត្យកម្មគម្រោងបញ្ចប់វគ្គ (Full Stack + Dual DB + AI)"
            }
          ]
        },
        {
          "title": "១០.២. – ១០.៤. បញ្ជីត្រួតពិនិត្យកូដ និងសុវត្ថិភាពមុនប្រគល់គម្រោង",
          "items": [
            {
              "type": "bullets",
              "items": [
                "<strong>Frontend (HTML5 + CSS3 លម្អិត + JS)៖</strong> ប្រើ Semantic Tags (`header`, `nav`, `main`, `section`, `footer`), មាន `<meta name=\"viewport\">`, External CSS ប្រើ Flexbox/Grid & Media Query (`@media`) គ្មាន Horizontal Overflow លើទូរស័ព្ទ, JS គ្មាន Error ក្នុង Console។",
                "<strong>AI Usage Transparency៖</strong> រក្សាទុក Prompts ដែលប្រើជាមួយ Gemini ឬ ChatGPT ក្នុងឯកសារ `README.md` និងអាចពន្យល់កូដគ្រប់បន្ទាត់ដែលខ្លួនយកមកប្រើ។",
                "<strong>Backend & Database Security៖</strong> ប្រើ `htmlspecialchars()` ការពារ XSS, ប្រើ PDO Prepared Statements (`?`) ឬ Parameterized Queries ការពារ SQL Injection, និងមិន Hardcode ពាក្យសម្ងាត់ជា Plaintext (ប្រើ `password_hash()` / `password_verify()` សម្រាប់ Login)។"
              ]
            },
            {
              "type": "code",
              "title": "ឧទាហរណ៍កូដ ១០.១ ៖ គំរូរចនាសម្ព័ន្ធ Folder គម្រោង Final Project (my-capstone/)",
              "code": "my-capstone/\n├── index.html          # ទំព័រដើម Semantic HTML5 + Responsive Grid\n├── about.html          # ទំព័រអំពីយើង + Table/FAQ\n├── css/\n│   └── style.css       # :root variables, Flexbox, Grid, @media queries\n├── js/\n│   └── app.js          # DOM, Form Validation, localStorage / fetch()\n├── backend/\n│   ├── db.php          # ភ្ជាប់ MySQL PDO (ឬ app.py សម្រាប់ Flask + MongoDB)\n│   └── save_order.php  # ទទួល POST + Prepared Statement\n├── database/\n│   └── schema.sql      # កូដ SQL បង្កើត Database & Tables\n└── README.md           # ការណែនាំគម្រោង និង AI Prompts ដែលបានប្រើ"
            }
          ]
        },
        {
          "title": "១០.៥. ការត្រៀមបទបង្ហាញ និងវាយតម្លៃ Final Assessment",
          "items": [
            {
              "type": "paragraph",
              "text": "នៅពេលប្រឡងបញ្ចប់វគ្គ និស្សិតម្នាក់ៗ ឬក្រុមនីមួយៗមានពេល ១០–១៥ នាទីដើម្បីធ្វើបទបង្ហាញ Live Demo៖ បង្ហាញទំព័រលើ Desktop និង Mobile (DevTools), បង្ហាញកូដ HTML5/CSS3 សំខាន់ៗ, បង្ហាញមុខងារ JavaScript, សាកល្បងបញ្ចូល/ស្វែងរកទិន្នន័យចូល MySQL ឬ MongoDB តាម Backend និងពន្យល់ពីរបៀបប្រើ Gemini/ChatGPT ជំនួយក្នុងគម្រោង។"
            },
            {
              "type": "callout",
              "kind": "note",
              "text": "<strong>សង្ខេបមេរៀនទី ១០ (Lesson Summary)</strong>\n• Final Project ផ្គុំបច្ចេកវិទ្យាទាំងអស់៖ HTML5 + CSS3 + JS (Frontend), Gemini/ChatGPT (AI), PHP/Python (Backend) និង MySQL/MongoDB (Database)។\n• ត្រូវធ្វើតេស្ត Responsive លើ Mobile, JavaScript Console និងសុវត្ថិភាព SQL Injection / XSS មុនពេលប្រឡងបញ្ចប់។\n• ការយល់ច្បាស់ពីកូដដែលខ្លួនសរសេរ (និងកែលម្អពី AI) គឺជាគន្លឹះទទួលបាននិទ្ទេស A។"
            }
          ]
        },
        {
          "title": "សំណួរត្រួតពិនិត្យការយល់ដឹង (Chapter Review Questions)",
          "items": [
            {
              "type": "quiz",
              "title": "ក. សំណួរពហុជ្រើសរើស (Multiple Choice Questions)",
              "isExam": false,
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "តើឯកសារណាដែលគួរដាក់ក្នុង Folder `database/` ដើម្បីឱ្យគ្រូអាច Import តារាង MySQL ចូល phpMyAdmin បានភ្លាម?",
                  "options": [
                    {
                      "key": "A",
                      "text": "style.css"
                    },
                    {
                      "key": "B",
                      "text": "schema.sql"
                    },
                    {
                      "key": "C",
                      "text": "app.js"
                    },
                    {
                      "key": "D",
                      "text": "index.html"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "schema.sql"
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "តើ Function ណារបស់ PHP គួរប្រើដើម្បីអ៊ិនកូដពាក្យសម្ងាត់អ្នកប្រើមុនរក្សាទុកក្នុង MySQL?",
                  "options": [
                    {
                      "key": "A",
                      "text": "md5()"
                    },
                    {
                      "key": "B",
                      "text": "base64_encode()"
                    },
                    {
                      "key": "C",
                      "text": "password_hash()"
                    },
                    {
                      "key": "D",
                      "text": "htmlspecialchars()"
                    }
                  ],
                  "answer": "C",
                  "answerNote": "password_hash()"
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "តើអ្វីជាចំណុចសំខាន់បំផុតពេលបង្ហាញកូដដែលបានបង្កើតដោយជំនួយពី Gemini/ChatGPT ក្នុងបទបង្ហាញ?",
                  "options": [
                    {
                      "key": "A",
                      "text": "លាក់មិនឱ្យគ្រូដឹង"
                    },
                    {
                      "key": "B",
                      "text": "អាចពន្យល់មុខងារកូដ និងបង្ហាញការកែសម្រួលដោយខ្លួនឯង"
                    },
                    {
                      "key": "C",
                      "text": "Copy ទាំង URL ខូច"
                    },
                    {
                      "key": "D",
                      "text": "មិនបាច់ធ្វើតេស្តលើ Mobile"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "អាចពន្យល់មុខងារកូដ និងបង្ហាញការកែសម្រួលដោយខ្លួនឯង"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "តើ Browser Tool ណាប្រើសម្រាប់សាកល្បងទំហំទូរស័ព្ទ (Responsive Test) ពេលធ្វើ Demo?",
                  "options": [
                    {
                      "key": "A",
                      "text": "Notepad"
                    },
                    {
                      "key": "B",
                      "text": "Chrome DevTools Toggle Device Toolbar (Ctrl+Shift+M)"
                    },
                    {
                      "key": "C",
                      "text": "Task Manager"
                    },
                    {
                      "key": "D",
                      "text": "Paint"
                    }
                  ],
                  "answer": "B",
                  "answerNote": "Chrome DevTools Toggle Device Toolbar (Ctrl+Shift+M)"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "តើការប្រឡងបញ្ចប់វគ្គ (Final Practical Assessment) មានទម្ងន់ពិន្ទុប៉ុន្មានភាគរយនៃពិន្ទុសរុប?",
                  "options": [
                    {
                      "key": "A",
                      "text": "10%"
                    },
                    {
                      "key": "B",
                      "text": "20%"
                    },
                    {
                      "key": "C",
                      "text": "40%"
                    },
                    {
                      "key": "D",
                      "text": "100%"
                    }
                  ],
                  "answer": "C",
                  "answerNote": "40%"
                }
              ]
            },
            {
              "type": "short-questions",
              "title": "ខ. សំណួរត្រិះរិះ និងឆ្លើយខ្លី (Short Answer Questions)",
              "questions": [
                {
                  "number": 1,
                  "numberKh": "១",
                  "question": "ចូររៀបរាប់ផ្នែកទាំង ៤ ដែលត្រូវមាននៅក្នុង Final Capstone Project។",
                  "answer": "១) AI Design & Prompting (Gemini/ChatGPT), ២) Frontend Responsive (HTML5+CSS3+JS), ៣) Backend Logic (PHP ឬ Python Flask), ៤) Database (MySQL ឬ MongoDB)។"
                },
                {
                  "number": 2,
                  "numberKh": "២",
                  "question": "តើត្រូវពិនិត្យចំណុចសុវត្ថិភាពអ្វីខ្លះនៅផ្នែក Backend មុនពេលបង្ហាញគម្រោង?",
                  "answer": "ពិនិត្យ Prepared Statements ការពារ SQL Injection, `htmlspecialchars()` ការពារ XSS និង `password_hash()` សម្រាប់ពាក្យសម្ងាត់។"
                },
                {
                  "number": 3,
                  "numberKh": "៣",
                  "question": "ចូររៀបរាប់ជំហានត្រៀមឯកសារ និង Demo សម្រាប់បទបង្ហាញគម្រោង។",
                  "answer": "បង្កើត `README.md`, `schema.sql`, បើក Laragon/Flask Server ទុកជាមុន, ត្រៀម DevTools Mobile Test និងសាកល្បង Live CRUD ទាំងអស់។"
                },
                {
                  "number": 4,
                  "numberKh": "៤",
                  "question": "ហេតុអ្វីបានជាការបង្កើតឯកសារ `README.md` និង `schema.sql` មានសារៈសំខាន់សម្រាប់គម្រោង?",
                  "answer": "ជួយឱ្យគ្រូ ឬអ្នកអភិវឌ្ឍន៍ផ្សេងអាចដំឡើង Database ដំណើរការគម្រោង និងស្គាល់ AI Prompts ដែលបានប្រើបានយ៉ាងឆាប់រហ័ស។"
                },
                {
                  "number": 5,
                  "numberKh": "៥",
                  "question": "តើអ្នកបានប្រើជំនាញ HTML5, CSS3 និង AI (Gemini/ChatGPT) រួមបញ្ចូលគ្នាដូចម្ដេចដើម្បីបង្កើតគម្រោងបានរហ័ស និងមានគុណភាព?",
                  "answer": "សរសេរ Prompt R-C-S-O ឱ្យ AI បង្កើតគ្រោងប្លង់ដំបូង រួចប្រើចំណេះដឹង Semantic HTML5 និង CSS3 Grid/Flexbox/Media Query កែសម្រួលឱ្យស្អាតនិងត្រឹមត្រូវ។"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-11",
      "number": 11,
      "isAppendix": true,
      "appendixNum": 1,
      "label": "ឧបសម្ព័ន្ធទី ១",
      "title": "តារាងផ្លូវកាត់ក្តារចុច និងពាក្យបញ្ជាសំខាន់ៗ (Shortcuts & CLI)",
      "fullTitle": "ឧបសម្ព័ន្ធទី ១ ៖ តារាងផ្លូវកាត់ក្តារចុច និងពាក្យបញ្ជាសំខាន់ៗ (Shortcuts & CLI)",
      "kindLabel": "Shortcuts & CLI",
      "pageStart": 63,
      "pageEnd": 64,
      "objectives": [],
      "sections": [
        {
          "title": "ខ្លឹមសារមេរៀន",
          "items": [
            {
              "type": "paragraph",
              "text": "ផ្លូវកាត់ក្តារចុច និងពាក្យបញ្ជា CLI ខាងក្រោមជួយឱ្យនិស្សិតសរសេរកូដ Test និងគ្រប់គ្រង Server/Database បានលឿនជាងមុន៖"
            },
            {
              "type": "subsection",
              "title": "<strong>ក. ផ្លូវកាត់ Visual Studio Code (VS Code)</strong>"
            },
            {
              "type": "table",
              "headers": [
                "<strong>ផ្លូវកាត់</strong>",
                "<strong>មុខងារ</strong>"
              ],
              "rows": [
                [
                  "`!` + `Tab` / `Enter`",
                  "Emmet បង្កើតរចនាសម្ព័ន្ធ HTML5 ពេញលេញដោយស្វ័យប្រវត្តិ"
                ],
                [
                  "`Ctrl + S`",
                  "រក្សាទុកឯកសារ (Save)"
                ],
                [
                  "`Ctrl + /`",
                  "បិទ/បើក Comment (`<!-- -->`, `/* */`, `//`, `#`)"
                ],
                [
                  "`Alt + Shift + F`",
                  "តម្រៀបកូដឱ្យស្អាតតាមស្តង់ដារ (Format Document)"
                ],
                [
                  "`Ctrl + D`",
                  "ជ្រើសរើសពាក្យដូចគ្នាបន្ទាប់ ដើម្បីកែព្រមគ្នា (Multi-cursor)"
                ],
                [
                  "`Ctrl + ~`",
                  "បើក/បិទ Terminal ខាងក្នុង VS Code"
                ]
              ]
            },
            {
              "type": "subsection",
              "title": "<strong>ខ. ផ្លូវកាត់ Chrome DevTools (F12)</strong>"
            },
            {
              "type": "table",
              "headers": [
                "<strong>ផ្លូវកាត់</strong>",
                "<strong>មុខងារ</strong>"
              ],
              "rows": [
                [
                  "`F12` ឬ `Ctrl + Shift + I`",
                  "បើក Chrome DevTools (Elements, Console, Network)"
                ],
                [
                  "`Ctrl + Shift + C`",
                  "ចុចលើធាតុលើទំព័រដើម្បី Inspect កូដ HTML/CSS ភ្លាមៗ"
                ],
                [
                  "`Ctrl + Shift + M`",
                  "ប្ដូរទៅផ្ទាំង Responsive / Mobile Device Simulation"
                ],
                [
                  "`Ctrl + Shift + R`",
                  "Hard Reload លុប Cache ដើម្បីឃើញកូដ CSS/JS ថ្មី"
                ]
              ]
            },
            {
              "type": "subsection",
              "title": "<strong>គ. ពាក្យបញ្ជា Python, Flask, MySQL & MongoDB CLI</strong>"
            },
            {
              "type": "table",
              "headers": [
                "<strong>ពាក្យបញ្ជា CLI</strong>",
                "<strong>មុខងារ</strong>"
              ],
              "rows": [
                [
                  "`python --version`",
                  "ពិនិត្យកំណែ Python ដែលបានដំឡើង"
                ],
                [
                  "`pip install flask pymongo mysql-connector-python`",
                  "ដំឡើង Libraries សម្រាប់ Web API និង Databases ទាំងពីរ"
                ],
                [
                  "`python app.py`",
                  "ដំណើរការ Python Flask Server (`http://127.0.0.1:5000`)"
                ],
                [
                  "`mongosh`",
                  "បើក MongoDB Shell ដើម្បីរត់ Queries (`show dbs`, `db.col.find()`)"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-12",
      "number": 12,
      "isAppendix": true,
      "appendixNum": 2,
      "label": "ឧបសម្ព័ន្ធទី ២",
      "title": "វចនានុក្រមបច្ចេកទេស Web Full Stack & AI អង់គ្លេស-ខ្មែរ (Technical Glossary)",
      "fullTitle": "ឧបសម្ព័ន្ធទី ២ ៖ វចនានុក្រមបច្ចេកទេស Web Full Stack & AI អង់គ្លេស-ខ្មែរ (Technical Glossary)",
      "kindLabel": "Technical Glossary",
      "pageStart": 65,
      "pageEnd": 65,
      "objectives": [],
      "sections": [
        {
          "title": "ខ្លឹមសារមេរៀន",
          "items": [
            {
              "type": "paragraph",
              "text": "តារាងពន្យល់ពាក្យបច្ចេកទេសសំខាន់ៗដែលប្រើក្នុងមេរៀន៖"
            },
            {
              "type": "table",
              "headers": [
                "<strong>ពាក្យបច្ចេកទេស</strong>",
                "<strong>ការពន្យល់ជាភាសាខ្មែរ</strong>"
              ],
              "rows": [
                [
                  "Semantic HTML5",
                  "ការប្រើ Tags ដែលមានអត្ថន័យច្បាស់ (`header`, `nav`, `main`, `article`, `footer`) សម្រាប់ SEO និង Accessibility"
                ],
                [
                  "CSS Specificity",
                  "ច្បាប់អាទិភាពកំណត់ថាតើ Selector ណាឈ្នះពេលក្បួន CSS ច្រើនប៉ះលើ Element តែមួយ (`#id > .class > tag`)"
                ],
                [
                  "Box Model",
                  "គំរូប្រអប់ CSS ដែលផ្សំពី Content, Padding, Border និង Margin (`box-sizing: border-box`)"
                ],
                [
                  "Flexbox & CSS Grid",
                  "ប្រព័ន្ធរៀបប្លង់ CSS3៖ Flexbox សម្រាប់ ១ ទិសដៅ (Row/Col) និង Grid សម្រាប់ ២ ទិសដៅ (Rows & Columns)"
                ],
                [
                  "Media Query (`@media`)",
                  "ក្បួន CSS សម្រាប់ផ្លាស់ប្ដូរប្លង់ Responsive ទៅតាមទំហំអេក្រង់ (Mobile, Tablet, Desktop)"
                ],
                [
                  "DOM (Document Object Model)",
                  "រចនាសម្ព័ន្ធដើមឈើនៃ HTML Elements ដែល JavaScript អាចចូលអាន កែប្រែ និងភ្ជាប់ Events បាន"
                ],
                [
                  "Prompt Engineering",
                  "សិល្បៈនៃការសរសេរសំណើ (Prompt) ច្បាស់លាស់ទៅ Gemini ឬ ChatGPT ដើម្បីទទួលបានកូដត្រឹមត្រូវ"
                ],
                [
                  "PDO Prepared Statement",
                  "វិធីភ្ជាប់ PHP ទៅ MySQL ដោយបំបែក SQL Query និងទិន្នន័យ ដើម្បីការពារ SQL Injection"
                ],
                [
                  "XSS (Cross-Site Scripting)",
                  "ការវាយប្រហារដោយបង្កប់ Script អាក្រក់ ដែលការពារបានដោយ `textContent` (JS) និង `htmlspecialchars()` (PHP)"
                ],
                [
                  "Flask (Python)",
                  "Web Framework ស្រាលរបស់ Python សម្រាប់បង្កើតគេហទំព័រ និង JSON REST API"
                ],
                [
                  "SQL vs NoSQL (MySQL vs MongoDB)",
                  "MySQL ផ្ទុកទិន្នន័យជាតារាងទំនាក់ទំនង (Rows/JOIN); MongoDB ផ្ទុកជា JSON/BSON Documents ក្នុង Collections"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-13",
      "number": 13,
      "isAppendix": true,
      "appendixNum": 3,
      "label": "ឧបសម្ព័ន្ធទី ៣",
      "title": "កម្រងចម្លើយមេរៀន (Official Answer Key)",
      "fullTitle": "ឧបសម្ព័ន្ធទី ៣ ៖ កម្រងចម្លើយមេរៀន (Official Answer Key)",
      "kindLabel": "Official Answer Key",
      "pageStart": 66,
      "pageEnd": 71,
      "objectives": [],
      "sections": [
        {
          "title": "ក. ចម្លើយសំណួរពហុជ្រើសរើស (Multiple Choice Questions)",
          "items": [
            {
              "type": "table",
              "headers": [
                "<strong>មេរៀន</strong>",
                "<strong>សំណួរ ១</strong>",
                "<strong>សំណួរ ២</strong>",
                "<strong>សំណួរ ៣</strong>",
                "<strong>សំណួរ ៤</strong>",
                "<strong>សំណួរ ៥</strong>"
              ],
              "rows": [
                [
                  "មេរៀនទី ១",
                  "B",
                  "A",
                  "C",
                  "C",
                  "C"
                ],
                [
                  "មេរៀនទី ២",
                  "B",
                  "B",
                  "B",
                  "C",
                  "B"
                ],
                [
                  "មេរៀនទី ៣",
                  "C",
                  "B",
                  "B",
                  "B",
                  "B"
                ],
                [
                  "មេរៀនទី ៤",
                  "B",
                  "B",
                  "B",
                  "B",
                  "B"
                ],
                [
                  "មេរៀនទី ៥",
                  "B",
                  "B",
                  "B",
                  "B",
                  "A"
                ],
                [
                  "មេរៀនទី ៦",
                  "B",
                  "B",
                  "B",
                  "B",
                  "B"
                ],
                [
                  "មេរៀនទី ៧",
                  "B",
                  "B",
                  "B",
                  "B",
                  "C"
                ],
                [
                  "មេរៀនទី ៨",
                  "B",
                  "B",
                  "C",
                  "A",
                  "A"
                ],
                [
                  "មេរៀនទី ៩",
                  "B",
                  "B",
                  "B",
                  "B",
                  "C"
                ],
                [
                  "មេរៀនទី ១០",
                  "B",
                  "C",
                  "B",
                  "B",
                  "C"
                ]
              ]
            }
          ]
        },
        {
          "title": "ខ. ចម្លើយគំរូសំណួរត្រិះរិះ និងឆ្លើយខ្លី (Short Answer Questions)",
          "items": [
            {
              "type": "paragraph",
              "text": "<strong>មេរៀនទី ១ ៖ សេចក្តីណែនាំអំពី Web Development, Setup ឧបករណ៍ និង AI Copilot</strong>"
            },
            {
              "type": "paragraph",
              "text": "<strong>១. ចូររៀបរាប់ជំហានទាំង ៤ នៃទំនាក់ទំនង Client-Server នៅពេលអ្នកប្រើបើក Website មួយ។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ១) Browser ផ្ញើ HTTP Request ទៅ Server; ២) Backend (PHP/Python) ដំណើរការ Logic; ៣) Database (MySQL/MongoDB) ផ្ដល់ឬរក្សាទុកទិន្នន័យ; ៤) Server ផ្ញើ HTML/CSS/JS/JSON ត្រឡប់មក Browser។"
            },
            {
              "type": "paragraph",
              "text": "<strong>២. តើ Static Website និង Dynamic Web Application ខុសគ្នាដូចម្ដេច?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ Static Website ប្រើតែ HTML/CSS/JS បង្ហាញខ្លឹមសារថេរ (ត្រូវកែក្នុងកូដផ្ទាល់) ចំណែក Dynamic Web Application មាន Backend (PHP/Python) និង Database (MySQL/MongoDB) ដែលអាច Login, Search និង CRUD ទិន្នន័យបាន។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៣. ចូរប្រាប់មុខងាររបស់កម្មវិធី VS Code, Laragon និង MongoDB Compass ក្នុងវគ្គសិក្សានេះ។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ VS Code ប្រើសរសេរកូដ; Laragon បើក Apache, PHP និង MySQL Server លើម៉ាស៊ីនផ្ទាល់; MongoDB Compass ប្រើមើល និងគ្រប់គ្រង MongoDB Collections/Documents តាម GUI។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៤. ហេតុអ្វីបានជាការដាក់ឈ្មោះ Folder និង File គួរប្រើអក្សរតូច និងគ្មានដកឃ្លា?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ដើម្បីការពារបញ្ហា Link ខូចលើ Linux Web Server (ដែលប្រកាន់អក្សរធំ-តូច) និងជៀសវាង `%20` ក្នុង URL។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៥. តើ Google Gemini ឬ ChatGPT អាចជួយអ្វីខ្លះដល់អ្នកសរសេរកូដ និងមានហានិភ័យអ្វីខ្លះប្រសិនបើមិនត្រួតពិនិត្យ?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ជួយបង្កើតគំរូ HTML/CSS/JS ពន្យល់កូដ និង Debug Errors; ប៉ុន្តែអាចមានហានិភ័យបង្កើតកូដខ្វះ Responsive, Link រូបភាពក្លែងក្លាយ ឬខ្វះសុវត្ថិភាព SQLi/XSS។"
            },
            {
              "type": "paragraph",
              "text": "<strong>មេរៀនទី ២ ៖ HTML5 លម្អិតលើរចនាសម្ព័ន្ធ និងមុខងារទាំងអស់</strong>"
            },
            {
              "type": "paragraph",
              "text": "<strong>១. ចូរពន្យល់ភាពខុសគ្នារវាង</strong> `id` <strong>និង</strong> `class` <strong>ព្រមទាំងផ្ដល់ឧទាហរណ៍ការប្រើប្រាស់</strong> `data-*` <strong>attribute។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ `id` ប្រើបានតែ ១ គត់ក្នុង ១ ទំព័រ សម្រាប់សម្គាល់ធាតុពិសេស ឬ Anchor Link; `class` ប្រើម្ដងច្រើនដងបានសម្រាប់តុបតែង CSS។ `data-*` ផ្ទុកទិន្នន័យបន្ថែម ឧ. `<button data-id=\"10\">` សម្រាប់ JS អាន។"
            },
            {
              "type": "paragraph",
              "text": "<strong>២. ហេតុអ្វីបានជាការប្រើ</strong> `<strong>` <strong>និង</strong> `<em>` <strong>ល្អជាង</strong> `<b>` <strong>និង</strong> `<i>` <strong>ចំពោះ SEO និង Accessibility?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ព្រោះ `<strong>` និង `<em>` បញ្ជាក់អត្ថន័យថាសំខាន់ ឬសង្កត់សំឡេងដល់ Search Engine និងកម្មវិធីអានអេក្រង់ (Screen Reader) មិនមែនគ្រាន់តែប្ដូររូបរាងអក្សរឡើយ។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៣. ចូររៀបរាប់ភាពខុសគ្នារវាង Block-level Elements និង Inline Elements ព្រមទាំងឧទាហរណ៍ ៣ ក្នុងមួយប្រភេទ។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ Block Elements (`<div>`, `<p>`, `<section>`) ចុះបន្ទាត់ថ្មីនិងលាតពេញទទឹង 100%; Inline Elements (`<span>`, `<a>`, `<strong>`) នៅជួរដេកដដែលនិងយកទំហំត្រឹមខ្លឹមសារ។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៤. តើ</strong> `method=\"GET\"` <strong>និង</strong> `method=\"POST\"` <strong>ក្នុង</strong> `<form>` <strong>ខុសគ្នាដូចម្ដេច? ពេលណាគួរប្រើមួយណា?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ `GET` ផ្ញើទិន្នន័យតាម URL (ប្រើសម្រាប់ស្វែងរក/Filter); `POST` ផ្ញើលាក់ក្នុង Request Body (ប្រើសម្រាប់ Login, ចុះឈ្មោះ, រក្សាទុកទិន្នន័យ ឬ Upload File)។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៥. ចូរសរសេរកូដ HTML5 Input ដែលទទួលលេខទូរស័ព្ទកម្ពុជា (ចាប់ផ្ដើមដោយ 0 និងមាន 9 ឬ 10 ខ្ទង់) ជាមួយ Label និង</strong> `required`<strong>។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ `<label for=\"phone\">ទូរស័ព្ទ៖</label><input type=\"tel\" id=\"phone\" name=\"phone\" pattern=\"0[0-9]{8,9}\" required>`"
            },
            {
              "type": "paragraph",
              "text": "<strong>មេរៀនទី ៣ ៖ CSS3 លម្អិតលើមុខងារ រចនាប័ទ្ម និង Responsive Layout</strong>"
            },
            {
              "type": "paragraph",
              "text": "<strong>១. ចូរពន្យល់ពី CSS Box Model ទាំង ៤ ស្រទាប់ និងមូលហេតុដែលត្រូវសរសេរ</strong> `box-sizing: border-box;`<strong>។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ រួមមាន Content, Padding, Border និង Margin។ ការសរសេរ `box-sizing: border-box` ធ្វើឱ្យ `width` និង `height` រាប់បញ្ចូល `padding` និង `border` មិនឱ្យប្រអប់រីកលើសទំហំ។"
            },
            {
              "type": "paragraph",
              "text": "<strong>២. តើ</strong> `position: relative`<strong>,</strong> `position: absolute`<strong>,</strong> `position: fixed` <strong>និង</strong> `position: sticky` <strong>ខុសគ្នាដូចម្ដេច?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ `relative` ផ្លាស់ទីធៀបនឹងខ្លួនឯង; `absolute` ដាក់ទីតាំងធៀបនឹង Parent ដែលមាន `relative`; `fixed` ជាប់អេក្រង់រហូតពេល Scroll; `sticky` ជាប់នៅគែមលើពេល Scroll មកដល់ចំណុចកំណត់។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៣. ចូរប្រៀបធៀបពេលណាគួរប្រើ CSS Flexbox និងពេលណាគួរប្រើ CSS Grid។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ប្រើ Flexbox សម្រាប់ប្លង់ ១ ទិសដៅ (Row ឬ Column ដូចជា Navbar, ក្រុមប៊ូតុង) និងប្រើ CSS Grid សម្រាប់ប្លង់ ២ ទិសដៅ (Rows & Columns ដូចជា Card Grid, Page Layout)។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៤. ចូរសរសេរកូដ CSS3 ប្រើ</strong> `:root` <strong>Variable និង</strong> `linear-gradient` <strong>សម្រាប់ប៊ូតុងដែលផ្លាស់ទីឡើងលើ</strong> `3px` <strong>ពេល Hover។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ `:root { --p1: #002060; --p2: #2563eb; } .btn { background: linear-gradient(135deg, var(--p1), var(--p2)); transition: transform .2s; } .btn:hover { transform: translateY(-3px); }`"
            },
            {
              "type": "paragraph",
              "text": "<strong>៥. តើ CSS Function</strong> `clamp(1rem, 2.5vw, 2rem)` <strong>មានប្រយោជន៍អ្វីក្នុង Responsive Typography?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ កំណត់ទំហំអក្សរឱ្យរីកតូចធំដោយស្វ័យប្រវត្តិតាមទទឹងអេក្រង់ (`2.5vw`) ដោយធានាថាមិនតូចជាង `1rem` និងមិនធំជាង `2rem`។"
            },
            {
              "type": "paragraph",
              "text": "<strong>មេរៀនទី ៤ ៖ JavaScript និង DOM Interactive Programming</strong>"
            },
            {
              "type": "paragraph",
              "text": "<strong>១. ចូរពន្យល់ភាពខុសគ្នារវាង</strong> `const` <strong>និង</strong> `let` <strong>រួមទាំង</strong> `==` <strong>និង</strong> `===` <strong>ក្នុង JavaScript។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ `const` សម្រាប់តម្លៃមិនប្ដូរ និង `let` សម្រាប់តម្លៃប្ដូរបាន។ `===` ប្រៀបធៀបទាំងតម្លៃនិងប្រភេទទិន្នន័យ (Strict Equality) ចំណែក `==` បម្លែងប្រភេទមុនប្រៀបធៀប។"
            },
            {
              "type": "paragraph",
              "text": "<strong>២. តើ</strong> `textContent` <strong>និង</strong> `innerHTML` <strong>ខុសគ្នាដូចម្ដេច?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ `textContent` បង្ហាញតែអត្ថបទសុទ្ធ (ការពារ XSS); `innerHTML` បកប្រែ Tags HTML ខាងក្នុង។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៣. ចូរសរសេរ Arrow Function ឈ្មោះ</strong> `discountPrice(price, percent)` <strong>ដែលគណនាតម្លៃក្រោយបញ្ចុះតម្លៃ។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ `const discountPrice = (price, percent) => price - (price * percent / 100);`"
            },
            {
              "type": "paragraph",
              "text": "<strong>៤. ហេតុអ្វីបានជាយើងត្រូវប្រើ</strong> `e.preventDefault()` <strong>នៅក្នុង Form</strong> `submit` <strong>Event?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ដើម្បីបញ្ឈប់ Browser កុំឱ្យ Refresh/Reload ទំព័រ ហើយអនុញ្ញាតឱ្យ JavaScript ពិនិត្យ Validation ឬផ្ញើ `fetch()` ជំនួស។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៥. ចូរពន្យល់ពីតួនាទីរបស់</strong> `localStorage.setItem()` <strong>និង</strong> `localStorage.getItem()`<strong>។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ `setItem(key, value)` រក្សាទុកទិន្នន័យជា String ក្នុង Browser; `getItem(key)` ទាញទិន្នន័យនោះមកប្រើវិញទោះបីបិទឬ Reload ទំព័រ។"
            },
            {
              "type": "paragraph",
              "text": "<strong>មេរៀនទី ៥ ៖ ការប្រើប្រាស់ AI (Gemini & ChatGPT) សម្រាប់បង្កើតគេហទំព័រ</strong>"
            },
            {
              "type": "paragraph",
              "text": "<strong>១. ចូរសរសេរ Prompt ពេញលេញតាមក្បួន R-C-S-O ដើម្បីឱ្យ Gemini បង្កើតទំព័រទំនាក់ទំនង (Contact Page) មាន Form និង Google Map។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ \"ដើរតួជា Frontend Developer (R) បង្កើត Contact Page ជាភាសាខ្មែរសម្រាប់ហាងនៅសៀមរាប (C) ប្រើ Semantic HTML5 Form Validation និង CSS3 Grid Responsive (S) ដោយផ្ដល់ index.html និង style.css ច្បាស់លាស់ (O)។\""
            },
            {
              "type": "paragraph",
              "text": "<strong>២. ហេតុអ្វីបានជាការយល់ដឹង HTML5 និង CSS3 នៅតែសំខាន់បំផុតទោះបីជាមាន AI ជួយសរសេរកូដក៏ដោយ?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ព្រោះបើគ្មានចំណេះដឹងមូលដ្ឋាន អ្នកមិនអាចពិនិត្យ កែប្លង់ Mobile, កែ Bug CSS ឬដឹងថាកូដ AI ល្អឬអត់បានឡើយ។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៣. ចូររៀបរាប់ ៣ ចំណុចដែលត្រូវពិនិត្យពេល Review កូដដែលបង្កើតដោយ ChatGPT/Gemini។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ១) Semantic HTML5 & `<meta viewport>`, ២) ភាព Responsive លើ Mobile ក្នុង DevTools, ៣) រូបភាព/Link ពិតប្រាកដ និងសុវត្ថិភាព SQLi/XSS។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៤. តើ AI អាចជួយ Debug កំហុស CSS/JS តាមវិធីណាខ្លះ?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ផ្ញើ Error Message ពី Console រួមជាមួយកូដ HTML/CSS/JS ពាក់ព័ន្ធ ហើយសួររកមូលហេតុ និងវិធីកែសម្រួល។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៥. ចូរប្រាប់ហានិភ័យ ២ យ៉ាងប្រសិនបើអ្នកអភិវឌ្ឍន៍ Copy-Paste កូដ Backend ពី AI ដោយមិនអាន។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ១) អាចមានចន្លោះប្រហោងសុវត្ថិភាព (SQL Injection / XSS), ២) កូដប្រើ Library ឬឈ្មោះ Column Database ខុសពីគម្រោងពិត។"
            },
            {
              "type": "paragraph",
              "text": "<strong>មេរៀនទី ៦ ៖ PHP Backend Web Development លើ Laragon</strong>"
            },
            {
              "type": "paragraph",
              "text": "<strong>១. ចូរពន្យល់ភាពខុសគ្នារវាង</strong> `$_GET` <strong>និង</strong> `$_POST` <strong>ក្នុង PHP។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ `$_GET` ទទួលទិន្នន័យដែលបង្ហាញលើ URL; `$_POST` ទទួលទិន្នន័យលាក់ក្នុង HTTP Body សម្រាប់ Form Login/Save/Upload។"
            },
            {
              "type": "paragraph",
              "text": "<strong>២. តើ</strong> `include` <strong>និង</strong> `require_once` <strong>ខុសគ្នាដូចម្ដេច?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ `include` បង្ហាញ Warning តែបន្តរត់បើរក File មិនឃើញ; `require_once` ហៅ File តែម្ដង ហើយបញ្ឈប់កូដ (Fatal Error) បើខ្វះ File សំខាន់ដូចជា `db.php`។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៣. ហេតុអ្វីបានជាត្រូវប្រើ</strong> `htmlspecialchars()` <strong>គ្រប់ពេលបង្ហាញទិន្នន័យដែលអ្នកប្រើបញ្ចូល?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ដើម្បីបម្លែងសញ្ញា `<` `>` ទៅជាអត្ថបទធម្មតា ការពារកុំឱ្យ Hacker បង្កប់ `<script>` វាយប្រហារ XSS។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៤. ចូរសរសេរកូដ PHP</strong> `foreach` <strong>បង្ហាញឈ្មោះ និងតម្លៃទំនិញពី Associative Array។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ `foreach ($products as $p) { echo htmlspecialchars($p['name']) . ': $' . $p['price'] . '<br>'; }`"
            },
            {
              "type": "paragraph",
              "text": "<strong>៥. តើ</strong> `$_SESSION` <strong>ដំណើរការយ៉ាងដូចម្ដេចនៅពេលអ្នកប្រើ Logout ចេញពីប្រព័ន្ធ?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ប្រើ `session_start(); session_unset(); session_destroy();` ដើម្បីលុបទិន្នន័យ Session ចេញពី Server និងបញ្ជូនទៅទំព័រ Login។"
            },
            {
              "type": "paragraph",
              "text": "<strong>មេរៀនទី ៧ ៖ Python សម្រាប់ Web & Backend Automation ជាមួយ Flask</strong>"
            },
            {
              "type": "paragraph",
              "text": "<strong>១. ចូរប្រៀបធៀប Syntax រវាង Python និង PHP លើការប្រកាស Variable និង Block កូដ</strong> `if/else`<strong>។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ Python មិនប្រើ `$` ឬ `{}` ទេ ដោយប្រើ Indentation 4 Spaces និង `:` ចំណែក PHP ប្រើ `$var`, `{}` និង `;`។"
            },
            {
              "type": "paragraph",
              "text": "<strong>២. តើ Flask</strong> `@app.route('/api/products')` <strong>មានតួនាទីអ្វី?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ភ្ជាប់ URL Path `/api/products` ទៅនឹង Python Function ដើម្បីដំណើរការ និងផ្ញើចម្លើយ HTML ឬ JSON។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៣. ចូរពន្យល់ពីរបៀបដែល Frontend JavaScript</strong> `fetch()` <strong>ទាក់ទងជាមួយ Python Flask API។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ JS ហៅ `await fetch('/api/products')` ទៅ Flask Route → Flask ទាញទិន្នន័យហើយផ្ញើ `jsonify(data)` ត្រឡប់មក → JS អាន `await res.json()` បង្ហាញលើ DOM។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៤. ចូរសរសេរ Python Function</strong> `calc_total(items)` <strong>ដែលបូកសរុបតម្លៃក្នុង List of Dictionaries។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ `def calc_total(items): return sum(item['price'] for item in items)`"
            },
            {
              "type": "paragraph",
              "text": "<strong>៥. ហេតុអ្វីបានជា Python ពេញនិយមសម្រាប់ទាំង Web Backend និង AI?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ព្រោះ Syntax ងាយអាន និងមាន Libraries សម្បូរបែបទាំង Web (Flask/FastAPI), Database (`pymongo`) និង AI/Data Science។"
            },
            {
              "type": "paragraph",
              "text": "<strong>មេរៀនទី ៨ ៖ MySQL Relational Database និងការភ្ជាប់ PHP PDO / Python</strong>"
            },
            {
              "type": "paragraph",
              "text": "<strong>១. ចូរពន្យល់ភាពខុសគ្នារវាង Primary Key និង Foreign Key ក្នុង MySQL។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ Primary Key (`id`) សម្គាល់ជួរដេកតែមួយគត់ក្នុងតារាងខ្លួនឯង; Foreign Key (`category_id`) យោងទៅ Primary Key នៃតារាងផ្សេងដើម្បីភ្ជាប់ទំនាក់ទំនង។"
            },
            {
              "type": "paragraph",
              "text": "<strong>២. ហេតុអ្វីបានជាយើងត្រូវប្រើ PHP PDO Prepared Statements ជំនួសការត String SQL ដោយផ្ទាល់?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ដើម្បីបំបែក SQL Command ពីតម្លៃបញ្ចូលរបស់អ្នកប្រើ ការពារការវាយប្រហារ SQL Injection ១០០%។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៣. ចូរសរសេរពាក្យបញ្ជា SQL បង្កើតតារាង</strong> `students` <strong>ដែលមាន</strong> `id` <strong>(PK),</strong> `full_name`<strong>,</strong> `email` <strong>និង</strong> `created_at`<strong>។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ `CREATE TABLE students (id INT AUTO_INCREMENT PRIMARY KEY, full_name VARCHAR(120) NOT NULL, email VARCHAR(120) UNIQUE, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);`"
            },
            {
              "type": "paragraph",
              "text": "<strong>៤. តើ</strong> `WHERE`<strong>,</strong> `ORDER BY` <strong>និង</strong> `INNER JOIN` <strong>ក្នុង SQL មានមុខងារអ្វីខ្លះ?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ `WHERE` ចម្រោះជួរតាមលក្ខខណ្ឌ; `ORDER BY` តម្រៀបលំដាប់ (ASC/DESC); `INNER JOIN` ផ្គុំទិន្នន័យដែលមានតម្លៃភ្ជាប់គ្នាពីច្រើនតារាង។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៥. ចូរប្រាប់ឈ្មោះ Library Python ដែលប្រើសម្រាប់ភ្ជាប់ជាមួយ MySQL និងការ Commit ទិន្នន័យ។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ប្រើ `mysql-connector-python` (ឬ `pymysql`) ហើយត្រូវហៅ `conn.commit()` ក្រោយ INSERT/UPDATE/DELETE។"
            },
            {
              "type": "paragraph",
              "text": "<strong>មេរៀនទី ៩ ៖ MongoDB (NoSQL Database) និងការភ្ជាប់ Backend</strong>"
            },
            {
              "type": "paragraph",
              "text": "<strong>១. ចូរប្រៀបធៀប MySQL និង MongoDB យ៉ាងតិច ៣ ចំណុច។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ១) MySQL ប្រើ Tables/Rows ចំណែក MongoDB ប្រើ Collections/JSON Documents; ២) MySQL មាន Schema តឹងរ៉ឹង ចំណែក MongoDB បត់បែន; ៣) MySQL ប្រើ `JOIN` ចំណែក MongoDB និយម Embedded Documents។"
            },
            {
              "type": "paragraph",
              "text": "<strong>២. តើពេលណាគួរជ្រើសរើស MongoDB ជំនួស MySQL ក្នុងគម្រោងគេហទំព័រ?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ នៅពេលទិន្នន័យមានទម្រង់បត់បែនខុសគ្នា (ដូច Product Catalog មាន Specs ច្រើនប្រភេទ, Logs, Feedback, JSON API)។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៣. ចូរសរសេរពាក្យបញ្ជា</strong> `mongosh` <strong>ដើម្បីស្វែងរកផលិតផលដែលមាន</strong> `price` <strong>ធំជាងឬស្មើ 50។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ `db.products.find({ price: { $gte: 50 } })`"
            },
            {
              "type": "paragraph",
              "text": "<strong>៤. តើ MongoDB Compass ជួយអ្វីខ្លះដល់អ្នកសរសេរកម្មវិធី?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ជាកម្មវិធី GUI សម្រាប់មើល Collections, កែប្រែ Documents, សាកល្បង Filter Queries និង Import/Export JSON បានងាយស្រួល។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៥. ចូរសរសេរកូដ Python</strong> `pymongo` <strong>បញ្ចូល Document សិស្ស ១ នាក់ចូល Collection</strong> `students`<strong>។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ `db[\"students\"].insert_one({\"name\": \"Sokha\", \"course\": \"Web & AI\"})`"
            },
            {
              "type": "paragraph",
              "text": "<strong>មេរៀនទី ១០ ៖ គម្រោងបញ្ចប់វគ្គ និងការបង្ហាញស្នាដៃ (Final Capstone Project)</strong>"
            },
            {
              "type": "paragraph",
              "text": "<strong>១. ចូររៀបរាប់ផ្នែកទាំង ៤ ដែលត្រូវមាននៅក្នុង Final Capstone Project។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ១) AI Design & Prompting (Gemini/ChatGPT), ២) Frontend Responsive (HTML5+CSS3+JS), ៣) Backend Logic (PHP ឬ Python Flask), ៤) Database (MySQL ឬ MongoDB)។"
            },
            {
              "type": "paragraph",
              "text": "<strong>២. តើត្រូវពិនិត្យចំណុចសុវត្ថិភាពអ្វីខ្លះនៅផ្នែក Backend មុនពេលបង្ហាញគម្រោង?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ពិនិត្យ Prepared Statements ការពារ SQL Injection, `htmlspecialchars()` ការពារ XSS និង `password_hash()` សម្រាប់ពាក្យសម្ងាត់។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៣. ចូររៀបរាប់ជំហានត្រៀមឯកសារ និង Demo សម្រាប់បទបង្ហាញគម្រោង។</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ បង្កើត `README.md`, `schema.sql`, បើក Laragon/Flask Server ទុកជាមុន, ត្រៀម DevTools Mobile Test និងសាកល្បង Live CRUD ទាំងអស់។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៤. ហេតុអ្វីបានជាការបង្កើតឯកសារ</strong> `README.md` <strong>និង</strong> `schema.sql` <strong>មានសារៈសំខាន់សម្រាប់គម្រោង?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ ជួយឱ្យគ្រូ ឬអ្នកអភិវឌ្ឍន៍ផ្សេងអាចដំឡើង Database ដំណើរការគម្រោង និងស្គាល់ AI Prompts ដែលបានប្រើបានយ៉ាងឆាប់រហ័ស។"
            },
            {
              "type": "paragraph",
              "text": "<strong>៥. តើអ្នកបានប្រើជំនាញ HTML5, CSS3 និង AI (Gemini/ChatGPT) រួមបញ្ចូលគ្នាដូចម្ដេចដើម្បីបង្កើតគម្រោងបានរហ័ស និងមានគុណភាព?</strong>"
            },
            {
              "type": "callout",
              "kind": "tip",
              "text": "ចម្លើយ ៖ សរសេរ Prompt R-C-S-O ឱ្យ AI បង្កើតគ្រោងប្លង់ដំបូង រួចប្រើចំណេះដឹង Semantic HTML5 និង CSS3 Grid/Flexbox/Media Query កែសម្រួលឱ្យស្អាតនិងត្រឹមត្រូវ។"
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-14",
      "number": 14,
      "isAppendix": true,
      "appendixNum": 4,
      "label": "ឧបសម្ព័ន្ធទី ៤",
      "title": "ប្រភពឯកសារយោង និងតារាងវាយតម្លៃគម្រោង (References & Rubric)",
      "fullTitle": "ឧបសម្ព័ន្ធទី ៤ ៖ ប្រភពឯកសារយោង និងតារាងវាយតម្លៃគម្រោង (References & Rubric)",
      "kindLabel": "References & Rubric",
      "pageStart": 72,
      "pageEnd": 74,
      "objectives": [],
      "sections": [
        {
          "title": "ក. តារាងលក្ខណៈវិនិច្ឆ័យវាយតម្លៃ Final Project (Rubric ១០០%)",
          "items": [
            {
              "type": "table",
              "headers": [
                "<strong>លក្ខណៈវិនិច្ឆ័យវាយតម្លៃ (Criteria)</strong>",
                "<strong>ពិន្ទុអតិបរមា</strong>",
                "<strong>ការពិពណ៌នា</strong>"
              ],
              "rows": [
                [
                  "១. រចនាសម្ព័ន្ធ HTML5 លម្អិត និង Semantic",
                  "20%",
                  "ប្រើ `<head>` Meta/SEO, Semantic Tags, Tables/Forms Validation ត្រឹមត្រូវ"
                ],
                [
                  "២. CSS3 Styling & Responsive Design",
                  "25%",
                  "ប្រើ `:root` Variables, Box Model, Flexbox, CSS Grid, Hover & `@media` ស្អាតលើ Mobile/Desktop"
                ],
                [
                  "៣. JavaScript & AI Copilot Integration",
                  "20%",
                  "JS DOM, Events, Form Validation/Fetch គ្មាន Error និងការប្រើ Gemini/ChatGPT Prompt ច្បាស់លាស់"
                ],
                [
                  "៤. Backend (PHP/Python) & Database (MySQL/MongoDB)",
                  "25%",
                  "CRUD ដំណើរការពិត, PDO Prepared Statements ការពារ SQLi/XSS ឬ PyMongo API"
                ],
                [
                  "៥. បទបង្ហាញ និងសមត្ថភាពពន្យល់កូដ",
                  "10%",
                  "Live Demo រលូន រចនាសម្ព័ន្ធ Folder ស្អាត (`README.md`, `schema.sql`) និងឆ្លើយសំណួរបានច្បាស់"
                ]
              ]
            }
          ]
        },
        {
          "title": "ខ. ប្រភពឯកសារយោងផ្លូវការ (Official References)",
          "items": [
            {
              "type": "bullets",
              "items": [
                "<strong>MDN Web Docs (HTML5, CSS3, JavaScript):</strong> `https://developer.mozilla.org/en-US/docs/Web`",
                "<strong>Google Gemini & OpenAI ChatGPT Guides:</strong> `https://ai.google.dev/` និង `https://platform.openai.com/docs`",
                "<strong>PHP Official Manual (PDO, Sessions, Security):</strong> `https://www.php.net/manual/en/`",
                "<strong>Python & Flask Documentation:</strong> `https://docs.python.org/3/` និង `https://flask.palletsprojects.com/`",
                "<strong>MySQL & MongoDB Documentation:</strong> `https://dev.mysql.com/doc/` និង `https://www.mongodb.com/docs/`"
              ]
            }
          ]
        }
      ]
    }
  ],
  "references": [
    {
      "author": "Mozilla (MDN)",
      "year": "Online",
      "title": "HTML5, CSS3 & JavaScript Web Docs",
      "publisher": "https://developer.mozilla.org/en-US/docs/Web"
    },
    {
      "author": "Google & OpenAI",
      "year": "Online",
      "title": "Gemini & ChatGPT Prompt Engineering Guides",
      "publisher": "https://ai.google.dev/ | https://platform.openai.com/docs"
    },
    {
      "author": "The PHP Group",
      "year": "Online",
      "title": "PHP Manual (PDO, Sessions, Security)",
      "publisher": "https://www.php.net/manual/en/"
    },
    {
      "author": "Python & Pallets",
      "year": "Online",
      "title": "Python 3 & Flask Web Documentation",
      "publisher": "https://docs.python.org/3/ | https://flask.palletsprojects.com/"
    },
    {
      "author": "Oracle / MySQL",
      "year": "Online",
      "title": "MySQL Reference Manual",
      "publisher": "https://dev.mysql.com/doc/"
    },
    {
      "author": "MongoDB Inc.",
      "year": "Online",
      "title": "MongoDB & PyMongo Official Docs",
      "publisher": "https://www.mongodb.com/docs/"
    }
  ]
};
