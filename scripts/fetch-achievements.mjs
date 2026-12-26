// Asks Steam how many achievements you have in each game and saves the numbers to
// src/lib/achievements.json.  The website reads that file when it is built.
//
//   npm run achievements        (or it runs automatically inside npm run deploy)
//
// Needs STEAM_API_KEY in a local .env file (or as an environment variable / GitHub secret).
// Your Steam profile's "Game details" must be Public.
import { readFileSync, writeFileSync } from 'node:fs';
import { steamApps } from './steam-apps.mjs';

// load .env if there is one (the file is in .gitignore, so the key is never uploaded)
try {
	process.loadEnvFile('.env');
} catch {
	/* no .env file, that's fine on GitHub where the key comes from a secret */
}

const KEY = process.env.STEAM_API_KEY?.trim();
const VANITY = process.env.STEAM_VANITY?.trim() || 'fru1tyyyy'; // the name in steamcommunity.com/id/<name>
const OUT = new URL('../src/lib/achievements.json', import.meta.url);

if (!KEY) {
	console.log('achievements: no STEAM_API_KEY found, skipping (keeping the old numbers).');
	process.exit(0);
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// calls the Steam web API. The error messages never include the URL, because the URL contains your key.
async function steam(path, params) {
	const url = `https://api.steampowered.com/${path}?${new URLSearchParams({ key: KEY, ...params })}`;
	const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
	let json = null;
	try {
		json = await res.json();
	} catch {
		/* not JSON */
	}
	return { status: res.status, json };
}

function readOld() {
	try {
		return JSON.parse(readFileSync(OUT, 'utf8'));
	} catch {
		return { updated: null, games: {} };
	}
}

async function main() {
	const old = readOld();
	const games = { ...old.games };

	// 1. your numeric Steam ID (from your profile name, unless STEAM_ID is set)
	let steamid = process.env.STEAM_ID?.trim();
	if (!steamid) {
		const { json } = await steam('ISteamUser/ResolveVanityURL/v0001/', { vanityurl: VANITY });
		steamid = json?.response?.steamid;
		if (!steamid) throw new Error(`could not find the Steam profile "${VANITY}" (is the API key right?)`);
	}

	// 2. one request per game
	for (const [key, appid] of Object.entries(steamApps)) {
		try {
			const { status, json } = await steam('ISteamUserStats/GetPlayerAchievements/v0001/', {
				appid: String(appid),
				steamid
			});
			const stats = json?.playerstats;

			if (stats?.success && Array.isArray(stats.achievements)) {
				const done = stats.achievements.filter((a) => a.achieved === 1).length;
				games[key] = { done, total: stats.achievements.length };
				console.log(`  ${key.padEnd(9)} ${done} / ${stats.achievements.length}`);
			} else if (/not public/i.test(stats?.error ?? '') || status === 403) {
				throw new Error('your Steam "Game details" are not Public');
			} else {
				// the game has no achievements, or you don't own it
				delete games[key];
				console.log(`  ${key.padEnd(9)} -`);
			}
		} catch (err) {
			if (/Game details/.test(err.message)) throw err;
			console.log(`  ${key.padEnd(9)} failed (${err.message}), keeping the old number`);
		}
		await wait(150); // be polite to Steam
	}

	writeFileSync(OUT, JSON.stringify({ updated: new Date().toISOString(), games }, null, '\t') + '\n');
	console.log(`achievements: saved ${Object.keys(games).length} games.`);
}

main().catch((err) => {
	// never stop a deploy because of this: the site just keeps the old numbers
	console.log(`achievements: ${err.message}. Keeping the old numbers.`);
});
