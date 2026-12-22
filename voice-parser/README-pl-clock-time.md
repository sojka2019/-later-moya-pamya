# Polish absolute clock-time adapter

`languages/pl.js` now owns Polish absolute-time grammar and vocabulary through `parseAbsoluteTime(text)`.

Supported groups include:
- digital times (`7:30`, `18:05`, `7h30`-style punctuation variants supported by the parser);
- spoken hour forms (`o ósmej`, `ósma piętnaście`, `o ósmej 15`);
- colloquial forms (`wpół do ósmej`, `kwadrans po ósmej`, `kwadrans do ósmej`, `pięć po ósmej`, `dziesięć do ósmej`, `za pięć ósmej`);
- day periods (`rano`, `przed południem`, `po południu`, `wieczorem`, `nocą`, `w nocy`);
- noon and midnight expressions (`południe`, `południu`, `północ`, `północy`).

The shared `runClockTimePipeline` validates source positions and numeric ranges. Polish vocabulary and grammar remain in `languages/pl.js`.

Run the focused checks with:

```bash
node test-pl-clock-time-adapter.mjs
```
