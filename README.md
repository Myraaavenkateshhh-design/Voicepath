# VoicePath

VoicePath is a voice-first university and career guidance prototype for students in India. It is built for the **Scaler × Wispr Flow Round 2** submission under the theme **Inclusive Education**.

The app helps school students (Classes 9–12) and college students explore education and career pathways through a voice-led conversation. It remembers answers within the session, asks context-aware follow-ups, suggests multiple pathways with reasons and uncertainties, and builds an action plan.

## What works

- Voice-first conversation using the browser Web Speech API.
- English and Hindi speech recognition and spoken responses.
- Typing alternative for every question.
- Structured multi-step conversation engine with contextual follow-ups.
- Confirmation and correction flow for recognised speech.
- Pathway recommendations influenced by interests, strengths, subjects, stream and goal.
- Multiple pathway suggestions with reasons, uncertainties and alternatives.
- Personalised action plan with tasks, milestones and progress.
- **My Journey** dashboard with profile, interests, explored pathways, to-do list, progress and next action.
- Browser `localStorage` persistence for profile, tasks, pathways and progress.
- Editable profile and goals.
- Responsive layout for mobile, tablet and desktop.
- No external AI model is connected. The guidance engine is transparent and rule-based.
- No invented fees, scholarship amounts or admission guarantees.

## Tech stack

- Node.js 20 built-in HTTP server
- Vanilla HTML, CSS and JavaScript
- Browser Web Speech API for speech recognition and speech synthesis
- `localStorage` for persistence
- Docker for reproducible deployment

No npm dependencies are required at runtime.

## Run locally

```bash
cd voicepath
npm start
```

Open [http://localhost:3000](http://localhost:3000).

The app starts without any secret keys.

## Run with Docker

```bash
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000).

To stop:

```bash
docker compose down
```

## Health check

```bash
curl http://localhost:3000/health
```

Expected response:

```json
{"status":"ok","app":"VoicePath","version":"2.0.1"}
```

## How to test the voice journey

1. Open the app in **Chrome** or **Edge**.
2. Allow microphone access.
3. Tap the large microphone button.
4. Say: “I am in Class 11 and I enjoy computers and maths.”
5. Confirm the transcript or tap **Correct**.
6. Answer the follow-up questions about strengths, subjects, goals and constraints.
7. Review the suggested pathways and the action plan.
8. Open **My Journey** to see tasks, progress and milestones.
9. Refresh the page. Your profile, tasks and progress should remain.
10. Edit your profile from **My Journey** and update your goals.

If microphone access is unavailable, use the typing box. The full journey works without voice.

## Project structure

```text
voicepath/
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── .env.example
├── .gitignore
├── package.json
├── server.js
├── README.md
└── public/
    ├── index.html
    ├── styles.css
    └── app.js
```

## Recommendation logic

The recommendation engine is rule-based. It scores eight pathway models using the student's interests, strengths, preferred subjects, stream and selected goal. It then shows the top three options.

The engine does not claim certainty. If the student's answers do not strongly match a pathway, the app labels the suggestions as exploratory rather than personalised. Each pathway includes reasons, uncertainties and alternatives.

The action plan is generated from the top pathway and the student's goal. For example, a student focused on studying abroad gets an additional English-test and visa-research task.

## Responsible guidance

VoicePath provides general guidance, not official admission decisions or professional counselling. Fees, eligibility, deadlines and scholarships change frequently. Students should verify every detail on official university, exam and government websites.

The prototype does not collect sensitive personal data. Profile data stays in the student's browser via `localStorage` and is not sent to a server.

## Extending languages

Language strings and question prompts live in the `LANGUAGES` object in `public/app.js`. To add Telugu, add a `te-IN` entry with the same keys and add a language button in `public/index.html`. Speech recognition uses the browser's `lang` setting, so the browser must support the chosen language.

## Known limitations

- Speech recognition depends on the browser and network. Chrome and Edge work best.
- The guidance engine is rule-based, not a live AI model.
- The prototype does not connect to live university or scholarship databases.
- `localStorage` is per browser and per device. There is no account sync.
- The recommendation engine is illustrative and can miss unusual combinations of interests.
- Docker has not been executed in this environment because Docker is unavailable. The Node server itself was tested locally.

## License

MIT
