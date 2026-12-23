import type { Project } from '@/types/project';
import { archEn, base, screensEn } from './helpers';

/** 영어 버전. 구조 · 좌표 · 링크는 한국어 원본(projects.ts)을 그대로 쓰고 글만 바꾼다. */

const gbsw = base('gbsw-dorm');
const news = base('newstory');
const aware = base('aware-ai');

export const PROJECTS_EN: Project[] = [
  {
    ...gbsw,
    title: "GBSW Dorm",
    screens: screensEn(gbsw.screens, {
      notices: ["Dorm notices", "WEB · Dorm life", "Important notices come first, with the author, views, and date. You can search notices by title.", "Connected the responsive React screen to the notice API. Menus change by role, and the same notices show up on the web and in the app."],
      "notices-mobile": ["Mobile notices and empty state", "APP · Dorm life", "On mobile the list shows just the title and date. When there are no notices, a message says so, and you can still search by title below.", "The Flutter WebView app uses the same responsive React screens. I trimmed the list for small screens and gave the empty state its own screen."],
      "penalty-request": ["Requesting demerits by the rules", "WEB · Floor leader", "Pick students, check the demerit reason and points from the rule list, add details, and submit the request.", "Built the flow where an admin approves or rejects a floor leader's request. Requests and results go out as notifications, and points only apply after review."],
      "my-points": ["My points and history", "WEB · Points", "Total merits, demerits, and net points at a glance. Under the All · Merit · Demerit filter you see the reason, date, and approval status.", "Connected point requests and approvals to the student's points page. With per-role API access, students only see their own records."],
      "my-points-mobile": ["My points in the app", "APP · Points", "On mobile the totals and filters come first. Each record is a card with the points, reason, and status.", "Laid out the web points page for small screens and served it in the Flutter WebView. The app has FCM push, so point updates show up as notifications."],
      calendar: ["Home-leave calendar", "WEB · Dorm life", "A monthly calendar with home-leave weeks, stay weeks, and breaks. Color and text together mark each type, and you can move between months.", "Students view the calendar and admins manage it. Together with notices, it puts what students need for dorm life on the web and in the app."],
      login: ["Log in with student ID", "WEB · Auth", "Log in with your student ID and password, then use the dorm features for your role. The entry point is a single login form.", "Built JWT auth and per-role API access. After the default password incident, the server filter also blocks API access for accounts that haven't changed their password."],
      "login-mobile": ["App login", "APP · Auth", "School logo, student ID and password fields, and a login button stacked vertically, with an account notice before you log in.", "The Flutter WebView app uses the same JWT flow as the web. Accounts on the default password are blocked by the server's account status filter, and every account now gets a random default password by text."],
      "settings-archive": ["Early account and alert settings", "WEB · Early version", "An early screen with password change and per-type alert settings. Besides merit, demerit, and notice alerts, it still has settings for the community and complaint features that are gone now.", "Built web push, FCM, and SMS alerts. Later, while tightening account security, I made the server check account status too, not just the password prompt on the frontend."],
      "community-web-archive": ["Early web community", "WEB · Early version", "A web screen with posts, comment counts, and dates in all-dorm and per-floor channels. Posting has been shut down, so this is a record of the early version.", "Posts were a card list that also worked on mobile. After a security incident I froze posting and then removed it."],
      "community-archive": ["Early mobile community", "APP · Early version", "A mobile screen with all-dorm and per-floor channels and posts as cards. This capture is from early on. Posting has since been shut down.", "Served the responsive web screen in the Flutter WebView app. Freezing posts after the incident and removing the board and complaint features is covered in troubleshooting and the look back."],
      "complaints-archive": ["Early complaint form", "WEB · Early version", "Students picked a type (facilities, noise, other), wrote the details, and attached photos. Submitting has been removed, so this is a record of the early version.", "Split the form from my submission history. Freezing student posts after the incident and removing the board and complaint features is in troubleshooting."],
    }),
    summary: "Dorm points, notices, and home-leave schedules on the web and in an app",
    roleLabel: "Solo project",
    peek: { k: "TROUBLE 01", v: "nginx logs hit 22GB and filled the disk → logrotate + 90-day retention", t: "2026.06 ~ live · on Google Play" },
    lead: "A service for merit and demerit points, notices, and home-leave schedules at the Gyeongbuk Software Meister High School dorm, on the web and in a mobile app.",
    overview: [
      "I handled everything from planning and design to the frontend, backend, app, and infrastructure, and I still run it.",
      "Launch was not the end of the work. While running it, I dealt with a disk outage, bot traffic, and a security incident. After deployment I took on log management, bot blocking, and account security alongside new features.",
    ],
    image: { src: gbsw.image!.src, alt: "GBSW Dorm notice board on the PC web and the mobile app", caption: "Dorm notices · web and mobile app" },
    retrospective: [
      ["Running it was harder than building it", "Building features turned out to be the smaller part. After launch, most of my time went into the server and security."],
      ["Fitting how the dorm actually works", "I planned features for dorm supervisors too, but their current workflow is complicated, so those never went live. I plan to roll them out after more work."],
      ["Default passwords and request logs", "Giving every account the same default password was my biggest mistake. Now each account gets a random one by text. Because I had request logs in place, I found the cause right away when something went wrong."],
    ],
    meta: [["Period", "2026.06 ~ live, maintained (used by all students)"], ["Team", "Solo"], ["Role", "Planning · design · frontend · backend · app · infra"], ["Status", "Released on Google Play · iOS in review"]],
    work: [
      ["Planning · Design", ["Domain design based on the dorm point rules, 4 permission levels", "UI design (PC and mobile responsive)"]],
      ["Backend", ["59 APIs and 11 tables", "JWT auth with per-role API access", "Account status filter after JWT auth that blocks API access until the default password is changed", "Point requests → approve / reject", "Notices and a home-leave calendar", "3 kinds of alerts (web push · FCM · SMS)", "Bulk student import from Excel, score export to Excel"]],
      ["Frontend · App", ["Menus and screens split by role, PWA support", "Flutter WebView app with FCM push"]],
      ["Infra", ["Running the server on EC2 · Nginx · Cloudflare", "Auto deploy with GitHub Actions (server · web · APK)"]],
    ],
    arch: archEn(gbsw.arch, {
      api: { sub: "JWT · 4 roles" },
      db: { sub: "points · accounts" },
      push: { label: "Alerts", sub: "FCM · Web Push · SMS" },
      ec2: { sub: "Nginx · Spring · MySQL" },
    }, ["", "", "HTTPS", "", "", "", "jar · dist · apk auto deploy"]),
    roles: [
      ["Student", "", ["View notices · home-leave calendar", "Check my points", "Get alerts"]],
      ["Floor leader", "", ["Everything a student can do", "Request merits · demerits"]],
      ["Supervisor", "planned", ["Everything a floor leader can do", "Approve · reject requests", "Stats"]],
      ["Admin", "", ["Full access", "Approve · reject, give points directly", "Manage accounts, bulk Excel import", "Manage notices · calendar"]],
    ],
    flows: [{
      title: "How a point request is handled",
      steps: [
        ["Floor leader requests", "Student, reason, and points"],
        ["Admin reviews", "Gets a push when a request comes in → approve / reject"],
        ["Points confirmed", "Final points adjusted and applied"],
        ["Result sent", "Requester · student: in-app + push / student · parent: SMS"],
        ["Over the limit", "If total demerits pass the limit, the student and admin get an extra alert", true],
      ],
      foot: "If rejected, the requester gets notified · admins can also give points directly, or to many students at once",
    }],
    trouble: [
      { big: "22GB", cap: "nginx logs before cleanup", title: "Logs filled up the server disk", rows: [
        ["Problem", "A few hours after the first deploy, responses got slow. The disk was full."],
        ["Cause", "nginx logs had been piling up with no rotation and reached 22GB."],
        ["Fix", ["Set up logrotate for the nginx logs.", "App request logs are now split by date, gzipped, and kept for 90 days. Once they pass 2GB in total, the oldest go first.", "Moved log writes to @Async so they don't slow down responses. @Async doesn't apply to calls inside the same class, so I moved the logging into its own bean."]],
        ["Result", "The disk hasn't filled up since."] ] },
      { big: "192%", cap: "nginx CPU usage", title: "Bot traffic hit right after the IP changed", rows: [
        ["Problem", "After the EC2 IP changed, the site slowed down and nginx CPU went up to 192%."],
        ["Cause", "Automated scanners flooded the new IP and kept keep-alive connections open."],
        ["Fix", ["Put the Cloudflare proxy in front to hide the server IP and turned on Bot Fight Mode.", "Repeated requests get blocked automatically with nginx rate limiting and fail2ban.", "Cut keepalive_timeout to 3s and keepalive_requests to 50 so connections close sooner."]],
        ["Result", "Bot requests now get filtered at Cloudflare before they reach the server."] ] },
      { big: "56 / 63", cap: "APIs blocked for unchanged passwords", title: "An account still on its default password was misused", rows: [
        ["Problem", "Someone logged into an account that still had its default password and sent abnormal requests."],
        ["Response", ["Checked the access times and paths in the request logs and shared them with the school.", "Froze student posting during the investigation, then removed the board and complaint features.", "A password-change modal on the frontend could be bypassed with dev tools. I added an account status filter after JWT auth, so the server blocks API access for accounts that haven't changed the default password.", "I also fixed the shared default password. When an account is created or reset, it gets a random 10-character password sent to the owner's phone by text. If the reset text fails to send, it rolls back and keeps the old password."]],
        ["Result", ["For accounts that haven't changed the default password, the server now blocks 56 of 63 APIs. Only 7, like login and password change, stay open. Before the filter, it blocked 0. (Checked locally by calling every API once)", "The shared default password became a random 10-character one per account, about 3.03 × 10¹⁷ possibilities. An integration test confirms the old password stays if the reset text fails to send."]],
        ["Lesson", ["Security is not only about holes in the code. How people actually use accounts, like never changing a default password, matters just as much.", "The request logs I set up after the disk issue were the most useful thing for finding the cause."]] ] },
    ],
  },
  {
    ...news,
    screens: screensEn(news.screens, {
      "article-original": ["Reading the original", "Article", "While reading the original, switch tabs to fairy tale, story, or summary cards. Saving to the library and sharing are on the same screen.", "The Flutter article screen shows the original and the conversions together. The shared cache and per-user history are kept apart, so coming back to an article is quick."],
      "reading-level": ["Picking the term level", "Settings", "Pick easy, normal, or hard to set how many terms get explained, then start the conversion. Same article, explained at your level.", "Style and level both go to the conversion API. Each level marks a different number of terms, so article, style, and level all go into the cache key."],
      fairytale: ["Fairy tale style", "Style", "The news rewritten like a fairy tale. Tap a highlighted term, or open the full term list, to see what it means.", "Claude API rewrites the article as a fairy tale without changing what it says. The body and term explanations come back separately, and the same request reuses the saved result."],
      novel: ["Story style", "Style", "The same article as a short story, with hard terms underlined. The tabs at the top switch between styles and the original.", "Results for each style are cached, and the Flutter screen draws the body and term marks separately. On a cache hit there's no crawling and no AI call."],
      "card-summary": ["Summary cards", "Style", "The key points of the article as short numbered cards. You can save the summary to your library or share it.", "Summary cards are a conversion style next to fairy tale and story. They reuse the shared cache, and each user's history is saved separately."],
      "inline-glossary": ["Term help while reading", "Reading help", "Tap a highlighted term and a popup explains it. Check the meaning and go right back to reading.", "Connected the term marks in the body to the explanation data. The terms split out of the conversion response show up in a Flutter popup."],
      "glossary-list": ["All terms in one place", "Reading help", "A bottom sheet lists every term in the article with a plain explanation.", "The server parses Claude's {{term:term|meaning}} marks into a body and a term list. The same data feeds the popup and the full list."],
      "direct-convert": ["Convert any news link", "Direct conversion", "Paste an article URL and pick fairy tale, story, or summary cards. It works for articles you found outside the home feed too.", "Checks the cache first. If nothing is saved, Jsoup pulls out the original and Claude converts it. The result is saved to the cache and the user's history separately."],
      login: ["Log in", "Account", "Kakao and Google login buttons plus an email and password form on one screen. Sign up is at the bottom.", "Built Kakao and Google social login and JWT auth on the backend. This is where the flow that keeps each user's history and library apart starts."],
      "my-settings": ["MY and widget settings", "Account · Settings", "Your profile and the daily summary card widget, plus account, alerts, language, support, and terms. Log out is here too.", "Put personal settings on one screen, with an entry point tied to the home widget API that serves the daily summary cards."],
      "home-before-fix": ["Home before the RSS fix", "Dev log · before", "A capture from development with category tabs and article titles, outlets, and times. Back then every article showed up as \"All\" and HTML tags leaked into the descriptions.", "This is why I went back and checked the RSS URLs, categories, and tag parsing. Switching to section feeds and fixing the parsing bug is in troubleshooting."],
    }),
    summary: "An app that rewrites news as a fairy tale, a short story, or summary cards",
    roleLabel: "Team lead · backend · app",
    peek: { k: "TROUBLE 01", v: "AI got called again for every conversion of the same article → cache per article · style · level", t: "2026.09 ~ in progress · capstone bronze rebuild" },
    lead: "An app that keeps what a news article says and changes how it reads: a fairy tale, a short story, or summary cards.",
    overview: [
      "I'm rebuilding our GBSW 2026 capstone bronze prize project as a mobile app. I handle all of the development, both backend and app, so the same news can be read as a fairy tale, a story, or summary cards.",
      "When the same article is converted with the same settings, the saved result gets reused. The cache is split by article, style, and level, so the AI only gets called when it has to.",
    ],
    image: { src: news.image!.src, alt: "NewStory app screens: story style, summary cards, and direct conversion", caption: "Story · summary cards · direct conversion" },
    retrospective: [
      ["Keeping the plan and the code in sync", "In v1 I rushed to add features, and the plan and the code drifted apart. For v2 I wrote the spec first, then a detailed plan for each feature before building it."],
      ["Planning for outside data to change", "Most of the RSS feeds I planned to use had been shut down or moved. It showed me that a service built on external data has to expect those sources to change."],
      ["Splitting work by role and issue", "We didn't split the work well at the start, so most of the development landed on one person. Next time I'll split it by role and by issue from day one."],
      ["Measuring the cache", "I didn't measure the cache while building it and only measured it locally later. Next time I'll check the before and after numbers as I build."],
    ],
    meta: [["Period", "2026.09 ~ in progress"], ["Team", "5 people · team lead"], ["Role", "All development (backend · app)"], ["Status", "Rebuild of the GBSW 2026 capstone bronze prize project"]],
    work: [
      ["Backend", ["22 APIs and 6 tables", "News collection: 3 outlets · 10 RSS feeds every hour, URL UNIQUE to skip duplicates", "AI conversion API: 3 styles, 3 levels of term explanations", "Conversion cache (per article · style · level)", "Kakao · Google social login, JWT", "Home widget API, reading time on summary cards", "Scheduler that cleans up old articles", "Schema versioning with Flyway (9 migrations)"]],
      ["App", ["9 Flutter screens (home, article, direct conversion, search, log in, sign up, library, saved result, MY)"]],
      ["Team", ["GitHub Flow, PR · issue templates, branch protection rules"]],
    ],
    arch: archEn(news.arch, {
      db: { sub: "articles · cache · history" },
      ai: { sub: "style conversion" },
      news: { label: "News RSS", sub: "3 outlets · 10 feeds" },
      oauth: { sub: "social login" },
    }, ["REST · JWT", "", "style conversion", "collect · crawl", "verify social token"]),
    flows: [{
      title: "How a conversion works",
      steps: [
        ["Request", "Article URL, style, level"],
        ["Cache lookup", "Look up by article + style + level"],
        ["Cache hit", "Save only my history and respond. No AI call", true],
        ["Crawl original", "On a miss, pull out the body with Jsoup"],
        ["Claude converts", "Marks hard terms as {{term:term|meaning}}"],
        ["Parse · save", "Split body / term list → save cache + my history → respond"],
      ],
      foot: "Each level marks a different number of terms, so the level is part of the cache key · the cache is shared by everyone, history is saved per user",
    }],
    trouble: [
      { big: "0.02s", cap: "average response on a cache hit (was 12.0s)", title: "The AI got called again for every conversion of the same article", rows: [
        ["Problem", "Even for the same article in the same style, every request called the AI again. Responses were slow and API costs kept adding up."],
        ["Fix", ["Split the cache table from per-user history. At first the key was article + style, but each level marks a different number of terms, so I added the level to the key.", "The cache is checked before crawling the original. On a hit, the server skips crawling and the AI, saves the user's history, and responds right away.", "If two identical requests arrive at once and hit the UNIQUE constraint, the server reads back the cache that was already saved."]],
        ["Result", ["Each article · style · level combination calls the AI only the first time.", "With 10 identical requests at the same moment, 500 errors went from 9 to 0 and duplicate AI calls from 10 to 1.", "On a cache hit, the average response time is 0.02 s instead of 12.0 s.", "All measured locally. The concurrency test used a fixed stub response, repeated 5 times. Response times used Claude Opus 5.5 in place of the real AI, 10 runs each."]] ] },
      { big: "4 / 5", cap: "RSS sources not working", title: "4 of the 5 news RSS sources were broken", rows: [
        ["Problem", "Every home category showed up as \"All\", and some outlets' articles weren't coming in at all."],
        ["Cause", "JoongAng Ilbo and MBC had ended their RSS service, Chosun Ilbo and SBS had moved their URLs (404), and Dong-A Ilbo's feed had no category info."],
        ["Fix", ["Checked each source by hand, fixed the Chosun Ilbo and SBS URLs, and dropped JoongAng Ilbo and MBC.", "Dropped Google News, which I'd added as a backup. Its links go through a news.google.com redirect, so I couldn't get the article body.", "Switched Dong-A Ilbo to 6 section feeds and SBS to 3, so the feed URL decides the category.", "Fixed a parsing bug where tags with a colon, like content:encoded, broke the CSS selector."]],
        ["Result", ["Articles now come in sorted into politics, economy, society, culture, sports, and IT.", "Replaying the same day's feeds, working feeds went from 3 of 7 to 10 of 12, and articles from news outlet feeds in one run went from 50 to 382.", "With a Chosun Ilbo feed of 100 items where some summaries are empty, the old parser reads 0 and the new one reads 100. (Local, saved feeds replayed)"]] ] },
      { big: "137", cap: "articles removed on the first run", title: "Cleaning up old articles had to keep bookmarks safe", rows: [
        ["Problem", "Collecting every hour kept piling articles into the DB."],
        ["Concern", "Deleting an article could also delete the conversion history and bookmarks linked to it by foreign key. Deleting what users saved goes against the whole point of the library."],
        ["Fix", ["Articles older than a month get deleted, but bookmarked ones are excluded with NOT EXISTS.", "Deletes run in the order view history → cache → conversion history → article, with no schema change.", "The scheduler runs every day at 3 a.m."]],
        ["Result", ["The first run deleted 137 articles. Bookmarked articles were still there after a month.", "Rerun on test data with 1,000 month-old articles, it deleted only the 950 without bookmarks and kept all 50 bookmarked ones. (Local)"]] ] },
    ],
  },
  {
    ...aware,
    screens: screensEn(aware.screens, {
      input: ["Photo input", "Photo input", "Upload a photo or take one with the camera, and fill in the info for the analysis. The email for results is optional.", "The start of the analysis request. FastAPI's UploadFile and Form take the image and the inputs together."],
      "analysis-ready": ["Ready to analyze", "Photo input", "Preview the photo, check the info, and start the style analysis.", "The photo and info go to /api/analyze, which asks GPT vision for a style analysis."],
      "analysis-loading": ["Analyzing", "Analysis", "While the request runs, the screen dims and shows progress.", "The JSON format and fields from the AI are checked with a Pydantic model before they reach the result screen."],
      "analysis-result": ["Analysis result", "Analysis", "Your styling score, animal-face type, and tips. You can also type in a style you want to try.", "Shows the score, animal type, and tips from the analysis API, and leads into style image generation."],
      "style-products": ["Products by style", "Products", "Product images, prices, and sellers for each suggested style, like smart casual and urban street.", "GPT writes search keywords, and the Naver Shopping API runs them in parallel to fill each style with products."],
      "style-selection": ["Picking a style", "Products", "Go to a product page, or generate an image in the style you picked. Checking the result and sending the email come next.", "Ties the product picks to image generation and the result email, so the flow keeps going after the analysis."],
      "image-loading": ["Generating the style image", "Image", "Shows progress while your chosen style is applied to the photo.", "Requests the image with a prompt that keeps the face and applies the style. The result comes back as a StreamingResponse."],
      "generated-style": ["Result and more styling", "Image", "Check the generated image and pick the original or the current image as the base for the next one. You can also choose which part to change and describe it.", "Puts the picked product names into the image prompt and keeps face, photorealism, and what to change as separate parts."],
      "email-report": ["Email report", "Result email", "Get your style score and analysis in an HTML email to look at later.", "Builds the analysis, image, and products into an HTML template and sends it with Gmail SMTP."],
      "email-products": ["Products in the email", "Result email", "Compare products and prices by style in the email and open the shopping links.", "Sends the same picks as the web in an email report with product images, prices, sellers, and links."],
      "email-generated-image": ["Style image in the email", "Result email", "The original photo and the generated style image together in the email, so you can keep the result.", "Adds the generated image to the report, so you can still see your styling after leaving the site."],
    }),
    summary: "Analyzes your face from one photo and recommends styles and products",
    stackLine: "FastAPI · OpenAI · Naver Shopping API · EC2",
    stack: ["Python", "FastAPI", "OpenAI", "Naver Shopping API", "AWS EC2", "Nginx"],
    roleLabel: "Team lead · backend",
    peek: { k: "TROUBLE 02", v: "Recommended shoes for a face-only selfie → limit categories to visible body parts", t: "2026.02 ~ 05 · shown at Seoul AI Expo" },
    lead: "From one photo it gives an animal-face type, a style score, and styling tips, then suggests 5 styles with real products to buy and an image of you in that style.",
    overview: [
      "An AI service that goes from photo analysis to style and product picks to a generated image of the new look. We showed it at the Seoul AI Expo, a school admissions fair booth, and the SILI contest.",
      "This was my first Python backend. The OpenAI and Gemini SDKs and the image handling were all in Python, so I picked FastAPI and took the backend.",
    ],
    image: { src: aware.image!.src, alt: "AWARE-AI web screen showing recommended products by style", caption: "Style results and product picks" },
    retrospective: [
      ["First time with FastAPI", "Before this I had only used Spring Boot. FastAPI needs very little setup, so building a single API was much faster."],
      ["Split routers and services first", "FastAPI doesn't push you into a structure, so everything ended up in one file. Next time I'll start with routers and services split."],
      ["Check AI output too", "AI output has to be validated like any other external input. Broken formats and mixed-in languages showed up more often than I expected."],
    ],
    learnings: [
      ["Validating responses with Pydantic", "I defined response models as classes and let FastAPI validate them. The JSON from the AI goes through the same models before it reaches the screen. It's like DTOs with @Valid in Spring, with a lot less code."],
      ["Parallel API calls with async/await", "Naver Shopping searches go out together with asyncio.gather, so I don't wait on each keyword one by one. Against a stub server with a 200 ms delay, 20 searches took 4.28 s one by one and 1.20 s in parallel. Along the way I learned that def runs in a thread pool and async def runs on the event loop."],
      ["File uploads and image responses", "UploadFile and Form take the photo and the inputs in one request. Generated images aren't saved to disk. They go straight back as a StreamingResponse."],
      ["Deciding the structure myself", "Little config and few annotations meant I could build APIs fast, and the Python SDKs made the AI parts easy. But there is no Controller · Service · Repository layout by default. I put off deciding on one, and a single file grew to 993 lines."],
    ],
    meta: [["Period", "2026.02 ~ 2026.05"], ["Team", "2 people · team lead"], ["Role", "Backend (me) / frontend · deploy (1 teammate)"], ["Shown at", "Seoul AI Expo · admissions fair booth · SILI contest"]],
    work: [
      ["Backend (FastAPI)", ["5 APIs, 993 lines of backend code (one file)", "Face analysis API: GPT vision reads the photo, response JSON is validated", "Shopping API: GPT writes keywords → parallel Naver Shopping search (3 per keyword)", "Style image API (switched from Gemini to an OpenAI image model)", "Result email (Gmail SMTP, HTML template)", "Prompt design: tips only for visible parts, no judging looks, keep the face"]],
      ["Team", ["Team lead, split the features · ran the schedule"]],
    ],
    arch: archEn(aware.arch, {
      api: { sub: "Pydantic validation" },
      ai: { sub: "GPT vision · images" },
      shop: { label: "Naver Shopping API", sub: "parallel search" },
      mail: { sub: "result email" },
      ec2: { sub: "systemd restart" },
    }, ["", "", "AI calls", "product search", "result email", "auto deploy"]),
    flows: [{
      title: "Request flow",
      steps: [
        ["Face analysis", "POST /api/analyze: GPT vision → JSON check. Animal type · score · visible parts, 5 styles"],
        ["Shopping", "POST /api/shopping: categories limited by visible parts, GPT keywords, parallel Naver Shopping search"],
        ["Style image", "POST /api/apply: face-keeping prompt + picked product names → styled image"],
        ["Result email", "POST /api/send-result: analysis, image, and products as an HTML email (optional)", true],
      ],
      foot: "The \"visible parts\" from the analysis step limit the shopping categories · product names picked in shopping go into the image prompt, so the image shows the recommended clothes",
    }],
    trouble: [
      { big: "9 → 2", cap: "responses showing foreign characters", title: "Broken AI responses kept the result screen from loading", rows: [
        ["Problem", "The analysis JSON sometimes came back broken, or Japanese and Hindi characters showed up in the middle of Korean sentences."],
        ["Fix", ["Asked GPT for JSON mode and parsed only the first JSON object in the response.", "Set the order: find fields with characters other than Korean and English, strip those characters, then validate the fields with a Pydantic model before responding.", "On failure it retries once, and photos with no face get their own 400 response."]],
        ["Result", ["Broken responses get filtered out on the server before they reach the screen.", "Of 9 test responses with foreign characters mixed in, the ones that reach the screen as-is went from 9 to 2. Responses with broken quotes or commas still fail. (Hand-made test cases)"]] ] },
      { big: "Parts", cap: "recommending what isn't in the photo", title: "It recommended products for body parts not in the photo", rows: [
        ["Problem", "A face-only selfie got shoes and watches recommended."],
        ["Cause", "GPT put together full outfits no matter how much of the body was in the photo."],
        ["Fix", ["The analysis now also returns the visible parts: face, neck, upper body, wrist and arm, lower body, shoes.", "The server keeps a list of allowed categories per part, and keywords and styling tips stay inside it. If only the face shows, there are no products, just hair and glasses tips.", "Naver Shopping searches run in parallel with asyncio.gather and a 5s timeout. Failed items are dropped and the rest is returned."]],
        ["Result", "It only recommends products for what's actually in the photo."] ] },
      { big: "Face", cap: "faces changing in generated images", title: "Faces changed in the styled images", rows: [
        ["Problem", "Generated style images made the face look like someone else, or turned it into a drawing."],
        ["Fix", ["Rewrote the prompt in five parts: force photorealism · keep the face · style to apply · what not to change · quality and framing.", "Put the real product names picked in shopping into the prompt, so the recommended clothes show up in the image."]] ] },
    ],
  },
];
