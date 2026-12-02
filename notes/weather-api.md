# Live weather: Open-Meteo (verified 2026-12-02 from this container)

The owner asked for the view outside the windows to follow the real weather. Source: Open-Meteo forecast API. No key. CORS is open (`access-control-allow-origin: *`, verified). Free for non-commercial use; data is CC BY 4.0, so show a small credit ("날씨 자료: Open-Meteo") somewhere unobtrusive.

Request (location = Seoul National University Gwanak campus, the same coordinates as `SITE` in src/sun.js):

```
https://api.open-meteo.com/v1/forecast?latitude=37.46&longitude=126.95
  &current=temperature_2m,is_day,weather_code,cloud_cover,precipitation,rain,showers,snowfall,wind_speed_10m,wind_direction_10m,visibility
  &hourly=weather_code,cloud_cover,precipitation,snowfall,visibility,wind_speed_10m,wind_direction_10m,temperature_2m
  &past_days=1&forecast_days=2&wind_speed_unit=ms&timezone=Asia%2FSeoul
```

A real response is saved at `/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/weather-api/current.json` (use it as the fixture for tests; do not invent the shape).

Shape (verified):
- `current`: `{ time: "2026-12-02T17:30" (KST, no offset suffix), interval: 900, temperature_2m (°C), is_day (0|1), weather_code (WMO), cloud_cover (%), precipitation (mm), rain (mm), showers (mm), snowfall (cm), wind_speed_10m (m/s with wind_speed_unit=ms), wind_direction_10m (° the wind comes FROM, clockwise from north), visibility (m) }`. Updated every 15 minutes.
- `hourly`: parallel arrays, `time[]` in KST ("2026-12-01T00:00" ... 72 entries for past_days=1 & forecast_days=2) plus one array per requested variable.
- `utc_offset_seconds: 32400`.

WMO weather codes: 0 clear; 1 mainly clear; 2 partly cloudy; 3 overcast; 45, 48 fog; 51, 53, 55 drizzle; 56, 57 freezing drizzle; 61, 63, 65 rain (light, moderate, heavy); 66, 67 freezing rain; 71, 73, 75 snow (light, moderate, heavy); 77 snow grains; 80, 81, 82 rain showers; 85, 86 snow showers; 95 thunderstorm; 96, 99 thunderstorm with hail.

Where the fetch works: any normal web origin (GitHub Pages, localhost). Where it cannot work: the Claude artifact page (its CSP blocks every external fetch, silently). The code must therefore treat a failed fetch as normal: fall back to the last value cached in localStorage (wrapped in try/catch) if it is recent, else to a manual choice, else to clear sky, and say on screen which one is in use.

From this container the host `api.open-meteo.com` is allowed (added to the environment's allowlist), so the real fetch can be exercised in headless Chromium.
