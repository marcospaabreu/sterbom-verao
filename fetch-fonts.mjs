import { writeFile } from 'node:fs/promises';
const assets = new URL('./dist/assets/', import.meta.url);
const fonts = [
  { name:'barlow-condensed-latin.ttf', query:'Barlow+Condensed:wght@900' },
  { name:'dm-sans-latin.ttf', query:'DM+Sans:wght@400..800' }
];
for (const font of fonts) {
  const cssResponse = await fetch(`https://fonts.googleapis.com/css2?family=${font.query}&display=swap`, { headers:{'User-Agent':'Mozilla/5.0 Chrome/131.0.0.0 Safari/537.36'} });
  if (!cssResponse.ok) throw new Error(`Font stylesheet: ${cssResponse.status}`);
  const css = await cssResponse.text();
  const latin = css.split('/* latin */').at(-1);
  const url = latin.match(/url\((https:[^)]+)\)/)?.[1];
  if (!url) throw new Error('Missing Latin font');
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Font: ${response.status}`);
  const data = Buffer.from(await response.arrayBuffer());
  await writeFile(new URL(font.name, assets), data);
  console.log(`${font.name}: ${data.length} bytes`);
}
