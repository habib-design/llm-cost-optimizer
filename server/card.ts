import { createElement as h } from 'react';
import { ImageResponse } from '@vercel/og';
import { usd } from './view.ts';
export async function card(savings: number) {
  const amount = usd(savings);
  const image = new ImageResponse(
    h(
      'div',
      {
        style: {
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          background: '#103e33',
          padding: 72,
          color: 'white',
          fontSize: 42,
        },
      },
      h('div', { style: { color: '#88efc0' } }, 'METERLINE   /   AI COST REPORT'),
      h('div', { style: { fontSize: Math.min(120, 1500 / amount.length), marginTop: 70 } }, amount),
      h('div', null, 'estimated savings per month'),
      h(
        'div',
        { style: { marginTop: 60, color: '#bbecd6', fontSize: 32 } },
        'Compare models, caching and batch pricing',
      ),
    ),
    { width: 1200, height: 630 },
  );
  return Buffer.from(await image.arrayBuffer());
}
