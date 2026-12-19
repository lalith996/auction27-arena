// usage: tsx harness.ts <packDir> <cur|need> <out.json> [runsPerScenario]
import { writeFileSync } from 'node:fs';
const [pack, model, out, per] = process.argv.slice(2);
(async () => {
const E: any = await import(pack + '/engine_' + model + '.ts');
const P: any = await import(pack + '/pool.ts');
const { players, teamIds, franchises } = P;
const N = Number(per ?? 8);
const scen: { name: string; market?: number[] }[] = [];
for (let r = 0; r < N * 7; r++) scen.push({ name: 'random-moods' });
for (let r = 0; r < N; r++) scen.push({ name: 'neutral', market: [] });
E.moods.forEach((m: { name: string }, i: number) => { for (let r = 0; r < N; r++) scen.push({ name: 'mood:' + m.name, market: [i] }); });
const runs: unknown[] = [];
const t0 = Date.now();
scen.forEach((s, r) => {
  const e = E.create('mini', [], model + 'H' + r);
  if (s.market) e.g.market = s.market;
  let guard = 0;
  while (e.g.phase !== 'end' && guard++ < 5e6) E.advanceClock(e, 500);
  runs.push({
    scen: s.name, market: e.g.market,
    sold: e.g.sold.filter((x: any) => x.winner).map((x: any) => [players[x.id].name, x.winner, x.price]),
    left: Object.fromEntries(teamIds.map((t: string) => [t, e.g.teams[t].cash])),
    size: Object.fromEntries(teamIds.map((t: string) => [t, e.g.teams[t].ids.length])),
  });
  if (r === 0) console.error('first run ms', Date.now() - t0);
});
const lots = players.filter((p: any) => !p.mini).map((p: any) => ({ name: p.name, base: p.base, role: p.role, foreign: p.foreign, q: P.stats[p.id].strength }));
writeFileSync(out, JSON.stringify({ pack, model, purse: Object.fromEntries(teamIds.map((t: string) => [t, franchises[t].purse])), moods: E.moods.map((m: any) => m.name), lots, runs }));
console.error('done', scen.length, 'runs in', Math.round((Date.now() - t0) / 1000), 's');
})();
