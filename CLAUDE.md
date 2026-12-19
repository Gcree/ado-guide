@AGENTS.md

- 歌曲與歌詞資料一律透過 `node tools/studio/cli.mjs` 修改（`help` 查指令）。
- 變更後執行 `npm test`；修改 3D／場館相關檔案時，另在本機執行 `npm run build && npm run test:venue`（CI 無 GPU）。
