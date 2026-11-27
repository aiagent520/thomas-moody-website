# Parkoo — Build & Research Log

> **Why this exists:** it took my family about two years to save for a Universal Orlando trip — including money I made mowing lawns. We waited three hours for a ride that was a ten-minute walk-on that same night, and Express Passes would have cost another $1,233. The planning knowledge existed; it just wasn't equally available to everyone. So I built it into a free app: [parkoo.io](https://parkoo.io).

## November 2026

### Running the research in production

Parkoo now runs the **best-performing forecasting configuration from my paper**. The production system that lost to a seasonal naive baseline is gone, replaced by what the experiments actually said works.

## October 2026

### Paper submitted

Submitted *"Forecasting Theme Park Wait Times under Heterogeneous Data Availability"* to the **International Journal of Forecasting**. Also submitted Parkoo to the **2026 Congressional App Challenge** (OR-01).

What the paper found, briefly:

1. Naively combining the biased historical archive (2.2–2.6× higher than fresh five-minute data) with recent data was *worse than discarding it*. Rescaling the archive with one level ratio per series was the most effective use of history.
2. Post-hoc calibration reduced bias but could hurt accuracy.
3. Surprisingly, old history became **more** valuable as clean data accumulated — crossover at about eight weeks.
4. Best model class depends on the horizon: neural/foundation models for one-hour nowcasts, gradient-boosted trees for multi-day forecasts, zero-shot Chronos-Bolt for cold starts (within 0.03 MASE of full-context accuracy with two weeks of data).
5. Daily history didn't improve hourly forecasts within a one-week horizon, except possibly around major holidays.

Evaluation followed the M-competitions playbook: rolling-origin backtesting, MASE by horizon bucket, Diebold–Mariano tests, 80 ride-level series × 20 origins, horizons to 112 days. Everything is open:

- **Code & saved forecasts:** [github.com/aiagent520/Forecasting-Theme-Park](https://github.com/aiagent520/Forecasting-Theme-Park)
- **4.7M-reading benchmark dataset:** [huggingface.co/datasets/Hotwiredhorizon/themepark_wait_time](https://huggingface.co/datasets/Hotwiredhorizon/themepark_wait_time)

## Fall 2026

### The relaunch: engineers want accuracy, users want answers

I interviewed about ten users and learned the app looked **intimidating**. People didn't want to go through so many steps — they wanted the answer with the least effort.

So I hid the expert options (multiple hotel rooms, dining speed), made the landing page work like **booking a flight**, and added ready-made plans. Users roughly doubled, to **800+**.

The lesson I keep relearning: "this saves you $142 and two hours" connects with a parent far better than "forecast accuracy." If people have to work hard to use the thing, it defeats the purpose of automating the task. That's true for trip planners, and it will be true for home robots.

## Summer 2026

### Launch, and the model that embarrassed me

Launched in July. **500+ users within two months, no advertising.**

Behind the scenes: my first baseline (moving averages) missed every spike — 30% of forecasts within 10 minutes. Classic ML topped out below 60%. After a month of reading papers I redesigned it as a **three-layer system**: an XGBoost daily baseline (calendar, school breaks from 20 feeder markets, weather, events) → hourly curves from rolling history → a live correction layer that catches breakdowns and surprise crowds. Production accuracy: **85%+ of forecasts within 10 minutes** of the actual wait.

Then I evaluated that production system under an honest protocol — and it **lost to a seasonal naive baseline**. I was shocked. How could adding more data make predictions worse? Was it the model or the data? I investigated them separately, and what started as "find the best model" grew into seven controlled research questions. That became the paper.

One bug worth confessing: I originally trained on *actual* weather — but at prediction time you only have *forecast* weather. Fixing that leakage changed the accuracy story.

### The new park problem

Epic Universe opened in 2025 with three months of history versus two years elsewhere — too little to learn seasonality. I imputed its missing history from the established parks' seasonal curves, plus a newness-decay multiplier for the fading "new park hype."

## March 2026

### Data collection begins

Started polling park APIs every five minutes and backfilled two years of history from an archive. Now **47+ million samples**, kept alive through API renames, outages, and schema drift. Running a live product means engineering for failure: if the pipeline dies, the app serves yesterday's forecast rather than nothing.

Stack: Next.js/React/TypeScript web, React Native iOS, Python ML pipeline, PostgreSQL (12+ tables). The server doesn't have enough RAM for training, so models train on my laptop and a sync system ships outputs to production.
