# SentiTrade

> **Fork Note:** Forked from [glauuucoma/mchacks2026](https://github.com/glauuucoma/mchacks2026) (built for **McHacks 2026**) to document my contributions and showcase the project in my portfolio.

## My Contributions
* **Data & Sentiment Pipeline:** Engineered a **Gumloop** pipeline ingesting unstructured text from 5+ sources, using **Perplexity Sonar** to score sentiment against a custom rubric.
* **Time-Series Forecasting:** Developed a **GRU-based regression model** evaluating the correlation between sentiment shifts and stock price volatility.
* **Analytics Interface:** Built the analytics layer synthesizing technical indicators with **NLP** sentiment analysis to generate real-time, explainable trading signals.

---

SentiTrade makes trading simple, clear, and customizable. We combine real-time data from news, Reddit, Congress, and the markets, then use AI and math to give you trading signals you can trust. You pick which sources matter most—no black boxes, just transparent, explainable insights.

## Why SentiTrade?
We wanted a tool that puts you in control. Inspired by platforms like AutoPilot, we let you choose which signals to trust, instead of forcing a single strategy.

## Tech Stack
- **Frontend:** Next.js, React, TypeScript, TailwindCSS
- **Backend:** Node.js (Express), Python (FastAPI)
- **AI/ML:** PyTorch, Google Gemini API, Gumloop, Perplexity Sonar, NLP
- **Auth:** Auth0
- **Database:** MongoDB

## Quickstart
1. **Clone the repo:**
   ```bash
   git clone [https://github.com/MaanasRao/SentiTrade.git](https://github.com/MaanasRao/SentiTrade.git)
   cd SentiTrade
   ```
2. **Start the backend:**
   - Node.js API:
     ```bash
     cd backend
     npm install
     node server.js
     ```
   - Python ML API:
     ```bash
     python main2.py
     ```
3. **Start the frontend:**
   ```bash
   cd frontend/trading-app
   npm install
   npm run dev
   ```
4. **(Optional) Update data:**
   ```bash
   cd backend/fetch_history
   python history_pipeline.py <SYMBOL>
   python math_predict.py <SYMBOL>
   ```
5. **Set up your `.env` files** with API keys for Gemini, Gumloop, Auth0, etc.

## Project Structure
```text
backend/         # Node.js API, Python ML, data pipelines
frontend/        # Next.js frontend
```

## Meet the Team
- [David Hobson](https://devpost.com/davidghobson1)
- [Maanas Siripuram](https://devpost.com/maanas710)
- [Davyd Kuleba](https://devpost.com/glauuucoma)
- [Arsenii Buriak](https://devpost.com/arsenii-buriak)

## Links
- [Devpost Project Page](https://devpost.com/software/sentitrade)
- [Original GitHub Repo](https://github.com/glauuucoma/mchacks2026/tree/main)
