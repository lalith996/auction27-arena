# Auction backtest: IPL 2025 mega, 2026 mini, 2027 mini

Date: 18 Dec 2026. Simulator models tested:
- **Current**: the live engine (commit 92c21bf)
- **Need-based**: the unshipped valuation, `backups/engine.need-based-wip.ts`

The live site was not changed.

## Method

For each auction, a season pack was built from the real auction-day facts:
- real retained squads and real purses
- the real auction list, with base prices, roles, capped status and country
- player ratings retrained on Cricsheet data up to the auction day only (no later data)
  - 2025 mega: IPL to 2024 and other T20s to 23 Nov 2024
  - 2026 mini: IPL to 2025 and other T20s to 15 Dec 2025
  - 2027 mini: the live ratings

Each season and model ran 128 auctions, 768 in total:
- 56 with random room moods
- 8 neutral, with no moods
- 8 with each of the 8 moods forced on its own

| | 2025 mega | 2026 mini | 2027 mini |
|---|---|---|---|
| Lots in pool | 577 | 369 | 295 |
| Retained players | 46 | 173 | 181 |
| Purse in room | ₹656.75 Cr | ₹237.5 Cr | ₹295.6 Cr |
| Real sales | 182 | 77 | 68 |

**Caveats**
- **2025** is simulated as a mini auction with fixed retained cores and no RTM. In reality 8 players were bought with RTM cards, and the engine's own mega mode picks its own retentions, so it could not replay the real ones.
- **2026**: 213 of the 369 listed players were never called. "Sold in simulation, unsold in reality" includes players who were never called.
- **2027**: the PTI list has 68 buys against 66 listed slots. CSK, LSG and PBKS each bought one more player than their listed slots. The pack's squads match the buys.
- **Roles**: a few players outside every source list were assigned by hand. Pace vs spin came from the auction set codes (FA/SP).

## Scorecard: real auction vs the two models

Median of 128 runs. Spend is in ₹ Cr.

### 2027 mini (16 Dec 2026)
| | Real | Current | Need-based |
|---|---|---|---|
| Total spend | **223.3** (75.5% of purse) | 133.6 (45.2%) | 183.2 (62.0%) |
| Highest price | **28.0** (Pathirana) | 9.0 | 20.0 |
| Top-10 average | **14.5** | 5.9 | 11.2 |
| Sales ≥ ₹10 Cr | **6** | 0 | 5 |
| Top-5 share of spend | **45.7%** | 28.1% | 40.9% |
| Sold at base price | **58.8%** | 35.6% | 59.4% |
| Share of spend: uncapped Indians | **33.3%** | 15.6% | 15.8% |
| Share of spend: pacers | **45.6%** | 29.5% | 16.5% |
| Real price inside simulated p10–p90 | – | 50.0% | 51.5% |
| Median price error (log₂) | – | 0.87 (×1.8) | 0.67 (×1.6) |
| Real buyer = simulation's most frequent buyer | – | 10.3% | 5.9% |

### 2026 mini (16 Dec 2025)
| | Real | Current | Need-based |
|---|---|---|---|
| Total spend | **215.5** (90.7%) | 109.7 (46.2%) | 122.2 (51.4%) |
| Highest price | **25.2** (Green) | 8.5 | 10.75 |
| Top-10 average | **12.5** | 4.6 | 6.6 |
| Sales ≥ ₹10 Cr | **5** | 0 | 1 |
| Top-5 share of spend | **39.3%** | 27.2% | 35.3% |
| Sold at base price | **64.9%** | 51.4% | 71.2% |
| Share of spend: uncapped Indians | **29.4%** | 11.1% | 9.3% |
| Share of spend: pacers | **24.2%** | 25.4% | 19.5% |
| Real price inside simulated p10–p90 | – | 49.4% | 50.6% |
| Median price error (log₂) | – | 0.42 | 0.26 |
| Real buyer = simulation's most frequent buyer | – | 16.9% | 18.2% |

### 2025 mega (24–25 Nov 2024)
| | Real | Current | Need-based |
|---|---|---|---|
| Total spend | **639.2** (97.3%) | 377.4 (57.5%) | 388.7 (59.2%) |
| Players sold | **182** | 152 | 154.5 |
| Highest price | **27.0** (Pant) | 12.25 | 8.5 |
| Top-10 average | **18.1** | 8.6 | 7.1 |
| Sales ≥ ₹10 Cr | **21** | 2 | 0 |
| Sold at base price | **42.3%** | 26.2% | 31.4% |
| Share of spend: uncapped Indians | **12.9%** | 5.1% | 3.8% |
| Share of spend: capped Indians | **47.1%** | 37.8% | 34.6% |
| Real price inside simulated p10–p90 | – | 23.6% | 24.2% |
| Median price error (log₂) | – | 1.59 (×3.0) | 1.15 (×2.2) |
| Teams left under 18 players with cash and lots still unsold, per run | 0 | 1.16 | 0.98 |

## Where the models fail

### 1. The price ceiling is far too low: both models, all three seasons
| Season | Real highest | Current | Need-based | Real sales ≥ ₹10 Cr | Current | Need-based |
|---|---|---|---|---|---|---|
| 2025 mega | 27.0 | 12.25 | 8.5 | 21 | 2 | 0 |
| 2026 mini | 25.2 | 8.5 | 10.75 | 5 | 0 | 1 |
| 2027 mini | 28.0 | 9.0 | 20.0 | 6 | 0 | 5 |

The highest p90 of the highest simulated price in any season is ₹21.75 Cr (need-based, 2027). No mood scenario, including "Big-money room", produced a real-size record bid. Real auctions concentrate money: about 40–46% of mini-auction spend goes to the top 5 buys. The simulator spreads it out.

### 2. Teams leave money unspent
Real teams spent 75–97% of the purse in the room. The models spent 45–62%.

| Team (season) | Purse | Real spend | Current | Need-based |
|---|---|---|---|---|
| KKR (2026) | 64.3 | 63.85 | 23.9 | 23.8 |
| CSK (2026) | 43.4 | 41.0 | 20.0 | 23.6 |
| PBKS (2025) | 110.5 | 110.15 | 54.0 | 49.3 |
| RCB (2025) | 83.0 | 82.25 | 56.8 | 46.8 |
| MI (2027) | 30.25 | 30.1 | 14.4 | 13.9 |

Real franchises spend almost all their purse; the simulated ones bank half of it. The ranking of teams by spend is right (Spearman 0.77–0.93), because it follows purse size. The level is wrong.

### 3. Ratings can't see uncapped Indians or players without IPL history
This is a rating failure, not a pricing failure. Both models price from the same strength rating.

Rank correlation of rating with real price:

| | With IPL history | Without IPL history |
|---|---|---|
| 2027 | 0.66 (57 players) | 0.37 (11 players) |
| 2026 | 0.74 (38 players) | 0.28 (39 players) |
| 2025 | 0.77 (128 players) | 0.65 (54 players) |

| Player | Real | Rating | Current median | Need-based median |
|---|---|---|---|---|
| Siddharth Joon (2027, LSG) | 19.75 | 0.15 (floor) | 0.3 | 0.3 |
| Bailapudi Yeswanth (2027, SRH) | 15.25 | 0.25 | 0.6 | 0.4 |
| Prashant Veer (2026, CSK) | 14.2 | 0.15 | mostly unsold | mostly unsold |
| Kartik Sharma (2026, CSK) | 14.2 | 0.15 | 0.3 | 0.3 |
| Auqib Dar (2026, DC) | 8.4 | 0.15 | 0.3 | 0.3 |
| Mangesh Yadav (2026, RCB) | 5.2 | 0.15 | 0.3 | 0.3 |

Share of spend on uncapped Indians, real vs simulated:

| | Real | Current | Need-based |
|---|---|---|---|
| 2027 | 33% | 16% | 16% |
| 2026 | 29% | 11% | 9% |
| 2025 | 13% | 5% | 4% |

Domestic form (Syed Mushtaq Ali, state T20 leagues) and scouting buzz are not in the rating. Cricsheet's SMAT coverage is thin, and there's no state-league data.

### 4. Ratings overrate fading names, and the need-based model amplifies it
| Player | Rating | Real | Current | Need-based |
|---|---|---|---|---|
| Shimron Hetmyer (2027) | 0.60 (2nd highest) | 2.0 (base) | 8.75 | **19.75** |
| Rachin Ravindra (2027) | 0.61 (highest) | 2.0 (base) | 5.25 | 12.4 |
| Nitish Rana (2027) | 0.46 | 0.5 | 3.9 | 8.25 |
| Faf du Plessis (2025) | 0.84 | 2.0 | 11.4 | 7.25 |
| Sam Curran (2025) | 0.84 | 2.4 | 9.4 | 6.25 |
| David Miller (2026) | 0.62 | 2.0 | 5.75 | 7.5 |
| Akeal Hosein (2026) | 0.50 | 2.0 | 4.8 | 10.25 |

Some players sold in every simulated run but went unsold in reality. Some 2026 lots were never called.

| Player | Current | Need-based |
|---|---|---|
| Devon Conway (2027) | 7.0 | 14.5 |
| Devon Conway (2026) | 3.0 | 5.25 |
| Mujeeb Ur Rahman (2027) | 7.0 | 14.0 |
| Maheesh Theekshana (2027) | 3.8 | 13.0 |
| Rilee Rossouw (2025) | 9.0 | 6.0 |
| David Warner (2025) | – | 5.25 |

Age, decline, availability and the market's read of a player are missing. The rating is a three-season weighted average, so a declining veteran keeps a high number.

### 5. Overseas pace scarcity is not priced
| Player | Real | Current | Need-based |
|---|---|---|---|
| Pathirana (2027) | 28.0 | 2.6 | 2.2 |
| Sonny Baker (2027) | 24.0 | 2.4 | 2.0 |
| Nahid Rana (2027) | 15.0 | 2.0 | 2.0 |
| Pathirana (2026) | 18.0 | 2.0 | 2.0 |
| Mustafizur (2026) | 9.2 | 2.0 | 2.0 |
| Hazlewood (2025) | 12.5 | – | 2.6 |
| Archer (2025) | 12.5 | – | 3.2 |

Pacer share of spend in 2027: 45.6% real, 29.5% current, **16.5%** need-based. The need-based model moves the wrong way. The "Pace famine" mood barely changes outcomes: 2027 current spend was ₹134.8 Cr with it against ₹129.3 Cr neutral, and the highest price was ₹8.75 Cr against ₹8.62 Cr.

### 6. The mega auction has no star or marquee premium
| Player | Real | Rating | Current | Need-based |
|---|---|---|---|---|
| Rishabh Pant | 27.0 | 0.74 | 2.0 | 4.4 |
| Shreyas Iyer | 26.75 | 0.63 | 2.0 | 4.0 |
| Venkatesh Iyer | 23.75 | 0.76 | 2.2 | 5.25 |
| Arshdeep Singh (RTM) | 18.0 | 0.86 | 2.0 | 5.75 |
| Yuzvendra Chahal | 18.0 | 0.85 | 2.0 | 8.0 |
| Jos Buttler | 15.75 | 0.84 | 2.0 | 5.0 |
| KL Rahul | 14.0 | 0.88 | 2.2 | – |

Rating rank correlation is 0.81 here, the best of the three seasons, but prices are compressed. Captaincy and leadership value, Indian-core scarcity, and RTM aren't modelled.

### 7. The mega auction stops before squads are full
- In about one team per run, the team ends under 18 players while it still has cash and lots remain unsold: 1.16 per run with the current model, 0.98 with the need-based one.
- Players sold: 182 real, 152 current, 154.5 need-based.
- The engine's mini-auction flow wasn't built for 19–23 open slots per team.

### 8. The wrong teams buy
The real buyer was the simulation's most frequent buyer for only 5–18% of players across the three seasons. Team-specific intent (captain hunts, replacing a released star, home-player bias) isn't modelled beyond role gaps.

### 9. Room moods barely move the result
| 2027 mini, current model | Lowest | Highest |
|---|---|---|
| Total spend across moods | ₹118.0 Cr (Tight purses) | ₹143.2 Cr (Big-money room) |
| Top price across moods | ₹7.75 Cr | ₹10.5 Cr |

The real 2027 room spent ₹223 Cr with a ₹28 Cr top price. The mood system is too weak to produce real dynamics.

## Need-based vs current, head to head
- **Better with need-based:**
  - closer total spend in every season
  - closer top prices in the 2026 and 2027 minis
  - closer sold-at-base share in the minis
  - lower median price error: 0.67 vs 0.87, 0.26 vs 0.42 and 1.15 vs 1.59
- **Worse with need-based:**
  - overpays fading high-rated names (Hetmyer ₹19.75 Cr, Rachin, Conway, Theekshana)
  - lower pacer share of spend
  - even lower mega-auction top prices
- **The same:** both miss uncapped Indians, pace scarcity, the mega star premium, and which team buys.

## What is right
- **Sales at base in the minis.** Need-based is within 1 point of 2027's 58.8% sold at base.
- **The ranking of teams by spend.** Spearman 0.77–0.93: the right teams spend most, but not enough.
- **Hetmyer in the current model.** It priced him at ₹8.75 Cr against a real ₹2 Cr. It overpays, but far less than the need-based model's ₹19.75 Cr.
- **Rating order for players with IPL history.** Spearman 0.66–0.77 against real price.

## Sources
- 2027 mini:
  - Cricbuzz auction tracker, cricbuzz.com/cricket-series/ipl-2027/auction/completed
  - PTI team-wise list via orissapost.com
  - mykhel.com live blog (purses and slots)
  - Sportstar retention list
- 2026 mini:
  - Wikipedia, "List of 2026 Indian Premier League personnel changes" (retained players and sold tables)
  - crickettimes.com sold list
  - icecric.news purses and retained squads
  - local `IPL_2026_Full_AuctionList_Authoritative.csv` (369-player list)
- 2025 mega:
  - Cricinfo / Datawrapper 577-player list (`data/list_2025mega.tsv`)
  - roanuz.com team-wise buys and retentions: 182 players, ₹639.15 Cr
  - Wikipedia, "List of 2025 Indian Premier League personnel changes"
- Match data: Cricsheet.

Data and tools are in `docs/backtest/`:
- `data/real_*.json`: the real sales per season
- `data/sim_summary.json`: every metric above
- `tools/`: pack builder, rating trainer, simulator harness and analysis script
