# BetsAPI In-Play Odds Tracker Demo

A lightweight web application demonstrating how to retrieve and track in-play football odds using the BetsAPI sports data API.

The project allows developers to select a live football event, monitor its 1X2 odds, observe changes between successive API responses, and export the collected history as a CSV file.

Built with plain HTML, CSS, and JavaScript.

## Live Demo

**Try the application:**  
https://betsapi-team.github.io/in-play-odds-tracker/

You need your own BetsAPI API token to retrieve data.

## Features

- Retrieve in-play football events from the BetsAPI Events API.
- Select a live event for odds tracking.
- Retrieve event odds using the BetsAPI Event Odds API.
- Display home, draw, and away odds for the 1X2 market when available.
- Compare successive responses and highlight observed odds movements.
- Record polling observations in a local history table.
- Export collected odds history as a CSV file.
- Enter your own API token without storing credentials in the public repository.

The application polls the selected event's odds endpoint every five seconds while tracking is active. This is the application's polling interval, not a guarantee that the bookmaker or underlying data source updates odds every five seconds.

## Technology Stack

- HTML
- CSS
- Vanilla JavaScript
- Fetch API
- Browser localStorage
- CSV export using the browser's Blob API

No frontend framework or build tools are required.

## Quick Start

1. Open the [In-Play Odds Tracker Demo](https://betsapi-team.github.io/in-play-odds-tracker/).
2. Obtain your own API token from [BetsAPI](https://betsapi.com/).
3. Enter and save your token.
4. Wait for the application to retrieve available in-play football events.
5. Select an event.
6. Click **Start tracking**.
7. View the available 1X2 odds and recorded changes.
8. Export the collected observations as a CSV file when needed.

## How the API Integration Works

The demo uses two BetsAPI endpoints.

### 1. Retrieve In-Play Events

The application requests available in-play football events using:

`GET https://api.b365api.com/v3/events/inplay`

Example request:

```text
https://api.b365api.com/v3/events/inplay?token=YOUR_TOKEN&sport_id=1
```

The example uses `sport_id=1` for soccer.

The application reads event identifiers and team names from the returned JSON response. The selected event ID is then used to request its odds.

### 2. Retrieve Event Odds

The application retrieves odds for the selected event using:

`GET https://api.b365api.com/v2/event/odds`

Example request:

```text
https://api.b365api.com/v2/event/odds?token=YOUR_TOKEN&event_id=EVENT_ID
```

The Event Odds API requires an `event_id`.

The demo reads the 1X2 market from the returned odds structure and displays the available home, draw, and away prices.

The soccer 1X2 market key used by this example is `1_1`.

The request omits the optional `source` parameter, which BetsAPI documents as defaulting to bet365. The application reads the first returned record in the 1X2 market; it does not provide a bookmaker selector or compare bookmaker sources.

For more information about supported sources, market identifiers, optional parameters, and response fields, consult the official Event Odds documentation.

## Odds Tracking and History

While tracking is active, the application periodically requests the selected event's odds.

It records the returned values and compares them with the previous observation.

The interface displays:

- Latest home odds
- Latest draw odds
- Latest away odds
- Observed changes between successive responses
- Local timestamps for collected observations

The history represents observations made by this demo. It should not be interpreted as a complete bookmaker price-change feed or a guaranteed record of every market movement.

The application keeps a maximum of 200 observations in its in-memory history during the current session.

## CSV Export

The application can export collected observations as a CSV file.

The exported data includes:

- Observation time
- Home odds
- Draw odds
- Away odds

This file can be used for further analysis with spreadsheet software or data-processing tools.

## Project Structure

```text
in-play-odds-tracker/
├── index.html
├── css/
│   └── style.css
└── js/
    └── app.js
```

- `index.html` — Application layout, event selection, and controls.
- `css/style.css` — Interface styling.
- `js/app.js` — API requests, odds processing, polling, history, and CSV export.

## API Token Security

This is a browser-based demonstration.

Visitors enter their own API token. The token is stored in the browser's localStorage and used by the application when making API requests.

No API token is included in the public repository.

For production applications, consider using a server-side integration to protect credentials. Do not use this public demo on shared or untrusted devices with a sensitive API token.

## Data Coverage and Limitations

This project demonstrates in-play soccer event retrieval and 1X2 odds tracking.

It does not demonstrate all available BetsAPI sports, bookmakers, odds markets, or API products.

Important limitations:

- The event list is configured for soccer.
- The odds display is limited to the 1X2 market.
- The demo reads the first available record in that market.
- There is no bookmaker-selection interface.
- An event may not have odds available for the selected market.
- Actual data availability and update timing depend on the API source, event, endpoint, and account permissions.

For other sports, bookmakers, and markets, review the relevant official API documentation and package requirements.

## Frequently Asked Questions

### Do I need a BetsAPI API token?

Yes. The demo requires your own valid token and the relevant API access permissions.

### Does the tracker update odds every five seconds?

The application polls the selected event's odds endpoint every five seconds while tracking is active. This does not mean that the bookmaker updates its prices every five seconds.

### Which odds market does this example track?

It currently reads the soccer 1X2 market, identified by the market key `1_1`, when available.

### Can I select a bookmaker?

The current demo does not provide a bookmaker selector. It reads the first available record in the returned 1X2 market. For bookmaker-specific data, consult the Event Odds API documentation and the relevant API package.

### Can I export the odds history?

Yes. The application provides a CSV export of the observations collected during the current session.

### Can I use this project in production?

This project is an educational example. Production applications should implement appropriate server-side credential management, error handling, caching, data validation, monitoring, and storage. Check the repository's license before redistributing or incorporating its code.

## Official Resources

- [BetsAPI Website](https://betsapi.com/)
- [BetsAPI API Documentation](https://betsapi.com/docs/)
- [In-Play Events API Documentation](https://betsapi.com/docs/events/inplay.html)
- [In-Play Events JSON Response Sample](https://betsapi.com/docs/samples/inplay.json)
- [Event Odds API Documentation](https://betsapi.com/docs/events/odds.html)
- [Event Odds JSON Response Sample](https://betsapi.com/docs/samples/event_odds.json)
- [Sports Data API Integration Guide](https://betsapi.com/kb/api-integration-technical-guides/integrate-sports-data-api)
- [BetsAPI Pricing and Packages](https://betsapi.com/mm/pricing)
- [Live Scoreboard Demo](https://github.com/betsapi-team/live-scoreboard-demo)

## Disclaimer

This project is provided for educational and demonstration purposes. Odds may be delayed or unavailable. Sports betting may be restricted in certain jurisdictions. Users are responsible for complying with applicable laws and the relevant API terms.
