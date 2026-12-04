# BetsAPI In-Play Odds Tracker Demo

> A lightweight web tool that tracks in-play (live) 1X2 betting odds movements for soccer matches using the [BetsAPI](https://betsapi.com) live odds API. Built with plain HTML, CSS and JavaScript - no build tools required.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
![API](https://img.shields.io/badge/data-BetsAPI-0d6efd)

## What it does

- Lists live in-play soccer events from the BetsAPI API
- Tracks home / draw / away odds for a selected match, polling every 5 seconds
- Highlights odds movements (green = up, red = down) in the latest-odds cards and the history table
- Exports the full odds history as a CSV file for analysis

No API key is stored in this repository: open the page, paste your own BetsAPI token, and it is saved only in your browser. [Get a token at betsapi.com](https://betsapi.com).

## Quickstart

1. Open the live demo: https://betsapi-team.github.io/in-play-odds-tracker/
2. Paste your BetsAPI token and press Save
3. Select a live event, press Start tracking, watch the odds move

## Tech stack

- Vanilla JavaScript (fetch API + localStorage)
- HTML + CSS

## Project structure

```
in-play-odds-tracker/
  index.html      # page layout + token input
  css/style.css   # styling
  js/app.js       # event list, odds polling, history, CSV export
```

## FAQ

**Is BetsAPI free?**
No permanent free tier. BetsAPI offers an affordable trial, and paid plans start at $10/month.

**How fast are the in-play odds updated?**
BetsAPI in-play odds and live scores update every 3 to 5 seconds.

**What can I use odds movement data for?**
Common uses include studying market reactions to goals and red cards, building value-bet alerts, and backtesting trading strategies. This demo exports CSV for further analysis.

**What sports are covered?**
50+ sports including soccer, basketball, tennis, ice hockey, table tennis, cricket, snooker, darts, horse racing, greyhounds, and esports (LoL, Dota 2, CS2).

**Can I use this code in my own project?**
Yes, MIT license. Keep the link back to BetsAPI.

## Disclaimer

This demo is for educational purposes. Sports betting may be restricted in your jurisdiction. Odds shown may be delayed. If you or someone you know has a gambling problem, seek help at a local support service.

## Resources

- [BetsAPI documentation](https://betsapi.com/docs)
- [BetsAPI pricing](https://betsapi.com/pricing)
- [Live Scoreboard Demo](https://github.com/betsapi-team/live-scoreboard-demo) - live scores showcase
- [More BetsAPI examples](https://github.com/betsapi-team)
