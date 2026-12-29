// Which Steam game each card is.  key = the "key" of the game in src/routes/games/+page.svelte
// value = the game's Steam App ID (the number in its store link: store.steampowered.com/app/<ID>)
// Games that are NOT on Steam (PlayStation etc.) simply go in the page's list with  ach: { done: 10, total: 50 }
export const steamApps = {
	sekiro: 814380,
	pbz: 4115450,
	wukong: 2358720,
	elden: 1245620,
	khazan: 2680010,
	mhw: 2246340,
	lies: 1627720,
	ds3: 374320,
	oni: 2638890,

	spidey1: 1817070,
	spidey2: 1817190,
	spidey3: 2651280,
	batman1: 35140,
	batman2: 200260,
	batman3: 209000,
	batman4: 208650,
	jedi1: 1172380,
	jedi2: 1774580,

	re2: 883710,
	re3: 952060,
	re4: 2050650,
	re7: 418370,
	re8: 1196590,
	re9: 3764200,
	tlou1: 1888930,
	tlou2: 2531310,

	hk: 367520,
	silksong: 1030300,
	ori1: 387290,
	ori2: 1057090,
	celeste: 504230,
	ninesols: 1809540
};
