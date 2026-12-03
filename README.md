# ORIVEX Corporate Website

Official corporate website for **ORIVEX (`ORIVEX INC.`)** — **上海原点矩力人工智能科技有限公司** (*Shanghai Orivex AI Technology Co., Ltd.*).

> 原生智能，重塑金融资产保全 · SaaS 作业底座 × MaaS 垂域小模型。

## Tech Stack

- **Framework**: React 19 + TypeScript 5 + Vite 6 + React Router (`HashRouter`)
- **Styling**: Tailwind CSS v4 (zero external font requests, air-gapped & intranet resilient)
- **Brand System**: Official **Octagonal Matrix Monogram** SVG + Browser Favicon & Brand Guidelines
- **Interactive Experience**: 24kHz studio cloned-voice playback + real-time Web Audio FFT waveform & audio-synced streaming ASR strategy stage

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

Configured with relative asset paths (`base: './'`) and `.github/workflows/deploy-pages.yml` for zero-config GitHub Pages deployment on push to `main`.
