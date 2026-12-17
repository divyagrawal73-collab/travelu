import { scrapeNTB } from './sources/ntb';
import { scrapeAirlines } from './sources/airlines';
import { scrapeWeather } from './sources/weather';
import { scrapeHotels } from './sources/hotels';
import * as fs from 'fs';
import * as path from 'path';

const OUTPUT_DIR = path.join(__dirname, '../../data/output');

async function ensureOutputDir() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }
}

async function saveData(filename: string, data: any) {
  await ensureOutputDir();
  const filepath = path.join(OUTPUT_DIR, filename);
  fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
  console.log(`✅ Saved ${filename}`);
}

async function main() {
  console.log('🕷️ Travelu Scraper starting...');
  console.log(`Output directory: ${OUTPUT_DIR}`);
  
  await ensureOutputDir();

  const sources = [
    { name: 'Nepal Tourism Board', fn: scrapeNTB, file: 'ntb.json' },
    { name: 'Airlines', fn: scrapeAirlines, file: 'airlines.json' },
    { name: 'Weather', fn: scrapeWeather, file: 'weather.json' },
    { name: 'Hotels', fn: scrapeHotels, file: 'hotels.json' },
  ];

  const results: Record<string, any> = {};

  for (const source of sources) {
    try {
      console.log(`\n📥 Scraping ${source.name}...`);
      const startTime = Date.now();
      
      const data = await source.fn();
      results[source.name] = data;
      
      await saveData(source.file, data);
      
      const duration = ((Date.now() - startTime) / 1000).toFixed(1);
      console.log(`✅ ${source.name} completed in ${duration}s`);
    } catch (error: any) {
      console.error(`❌ ${source.name} failed:`, error.message);
      results[source.name] = { error: error.message };
    }
  }

  // Save summary
  await saveData('scrape-summary.json', {
    scrapedAt: new Date().toISOString(),
    results,
  });

  console.log('\n🕷️ Scraping complete!');
  console.log(`Data saved to: ${OUTPUT_DIR}`);
}

main().catch((error) => {
  console.error('Scraper failed:', error);
  process.exit(1);
});
