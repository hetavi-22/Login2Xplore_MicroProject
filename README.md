# Login2Xplore — Shipment Management

A small browser app for managing shipment records using **JsonPowerDB** ([Login2Explore](https://login2explore.com)) over HTTP. The UI lets you look up a shipment by number, insert a new row, or update an existing one.

## Files

| File | Role |
|------|------|
| `shipment-form.html` | Page layout, form fields, loads jQuery, Bootstrap, JPDB commons, and `shipment-form.js` |
| `shipment-form.js` | Connection settings, GET-by-key, PUT (save), UPDATE, and form helpers |

## Requirements

- A modern browser with JavaScript enabled  
- Network access to Login2Explore JPDB endpoints (loaded via `jpdb-commons.js` from the CDN)  
- A local static server is recommended (e.g. `python3 -m http.server` or any dev server) so the page behaves consistently with `localhost` URLs

## How to run

1. From this folder, start a static file server, for example:

   ```bash
   python3 -m http.server 8080
   ```

2. Open `http://localhost:8080/shipment-form.html` in your browser.

## Usage

1. Enter a **Shipment No.** and change focus away from the field (or trigger lookup) to fetch an existing record.  
2. If the record exists, fields fill in and **Update** becomes available.  
3. If it does not exist, you can fill the form and use **Save** to insert.  
4. **Reset** clears the form and resets button states.

## Configuration

Database name, relation name, and API token are set at the top of `shipment-form.js`. Treat the token as sensitive: do not commit real production credentials to public repositories.

## License

Add a license if you distribute this project.
