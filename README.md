# TalentBridge Refugee

**From Skills to Opportunities**

TalentBridge Refugee is a prototype platform that connects skilled refugees in Kenya to mentors, short practical projects and jobs. It was built for the **ILO Mini-Hackathon (November 2026)** under **Track 3: Local Experience & Professional Networks**.

> **Prototype notice:** All profiles, mentors, organisations and opportunities in this project are fictional samples for demonstration. They are not real or verified candidates, and no partners are confirmed.

**Live demo:** [https://45keach.github.io/TalentBridge-Refugee/](https://talentkakuma.netlify.app/)

## The problem

Many refugees hold degrees and years of professional experience, yet end up underemployed ("brain waste") because they have no local work experience, no professional network and no employer referrals.

## The solution

A free-to-refugee platform where a skilled refugee can:

1. **Show their skills** by building a profile and demonstrating ability with a practical task.
2. **Get a mentor** matched to their field and skills.
3. **Do real projects** such as micro-internships and freelance work to gain local experience and references.

## Features

| Page | What it does |
|---|---|
| Home | Explains the problem, how it works and the SDGs addressed |
| Skills Profile | Form that generates a CV summary and a profile card |
| Mentors | Six sample mentors, with the top 3 ranked by match score for the current profile |
| Opportunities | Eight sample projects and jobs, field filter, "Recommended for you" and Apply |
| Impact | Pilot targets and the business model |

## How to run

No installation is needed.

1. Download or clone this repository.
2. Keep `index.html`, `style.css` and `script.js` in the same folder.
3. Open `index.html` in any modern browser.

```bash
git clone https://github.com/45Keach/TalentBridge-Refugee.git
cd TalentBridge-Refugee
```

## Quick demo

1. Open **Skills Profile** and click **Load a sample profile**, then **Generate my CV summary**.
2. Open **Mentors** to see the top 3 matches.
3. Open **Opportunities** to see recommended projects and apply.
4. Open **Impact** to see the pilot targets.
5. Use **Reset demo applications** on the Opportunities page to start again.

## Project structure

```
TalentBridge-Refugee/
├── index.html   # Page structure and content
├── style.css    # Styling and responsive layout
├── script.js    # Navigation, matching logic, sample data and state
└── README.md
```

## Technology

Plain HTML, CSS and JavaScript with no frameworks or backend. Profile data, mentor requests and applications are stored only in the browser (`localStorage`) on the user's own device. Nothing is sent to a server.

## Pilot targets (not achieved results)

| Indicator | Target |
|---|---|
| Refugee profiles created | 30 |
| Mentors recruited | 10 |
| Successful mentor matches | 15 |
| Practical projects listed | 5 |
| Candidates completing projects | 10 |

## Business model

Free for refugees and mentors. Employers and partners pay through placement fees, a small share of paid micro-projects, NGO and donor contracts, and corporate mentorship sponsorship.

## Sustainable Development Goals

- **SDG 8:** Decent work and economic growth
- **SDG 10:** Reduced inequalities
- **SDG 17:** Partnerships for the goals
- **SDG 4:** Quality education and lifelong learning

## Roadmap

- Run a small pilot with refugee professionals, volunteer mentors and hiring partners
- Add a real backend and secure accounts
- Add skills validation (credential recognition track)
- Add legal and financial access guidance (work permits, banking and payments)
- Add offline support and SMS or WhatsApp alerts

## Author

**Keach Jock Chuol** · GitHub: [@45Keach](https://github.com/45Keach) · jockchuolkeach@gmail.com
