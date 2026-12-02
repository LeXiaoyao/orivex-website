# ORIVEX Corporate Website

Official corporate website for **ORIVEX (`ORIVEX INC.`)** — **上海原点矩力人工智能科技有限公司** (*Shanghai Orivex AI Technology Co., Ltd.*).

> SaaS + MaaS 双轮驱动的 AI-Native 金融贷后与资产保全科技基础设施。

## Tech Stack

- **Framework**: React 19 + TypeScript 5 + Vite 6
- **Styling**: Tailwind CSS v4 (zero external font requests, air-gapped & intranet resilient)
- **Icons & Vector Brand System**: `lucide-react` + precision SVG `<OrivexLogo />` (locked primary **V2 Octagonal Matrix Monogram**)
- **Content Source**: `src/data/content-schema.json` + typed adapter `src/data/siteContent.ts`

## Local Development

```bash
npm ci
npm run dev
```

## Production Build & Preview

```bash
npx tsc --noEmit
npm run build
npm run preview
```

## Deployment (GitHub Pages)

This repository is pre-configured with relative asset paths (`base: './'` in `vite.config.ts`) and an automated GitHub Actions deployment workflow (`.github/workflows/deploy-pages.yml`) targeting GitHub Pages on push to `main`.

## Corporate Legal Notice

- **法定主体**：上海原点矩力人工智能科技有限公司（`ORIVEX INC.` / `Shanghai Orivex AI Technology Co., Ltd.`）
- **统一社会信用代码**：`91310120MAKR9MJK1K`
- **合规声明**：经营范围覆盖第一类/第二类增值电信业务，遵循电信级合规接入标准；在线交互演练面板全部采用 100% 脱敏合成数据。
