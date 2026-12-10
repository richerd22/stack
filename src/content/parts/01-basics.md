## What a sound system is

**The short version:** A sound system does three things in a row: it turns sound into an electrical signal, makes that signal bigger, and turns it back into sound pointed at people. Bell engineers described it that way in 1923, and a stadium rig still works that way with more boxes at every step. Most tours do not own those boxes. They hire them from sound companies, and one of those companies, Clair Global, has bought at least eight other firms since 2000.

### What is a PA system?

**PA** is short for public address, and the trade's other name for it is a **sound reinforcement system**: gear that amplifies a source and spreads it to a larger audience than the source could reach alone. The principles are the same for one microphone and one speaker as for a stadium.[^bas-yamaha-101]

The cleanest description is more than a century old. In 1923 two Bell System engineers, I. W. Green and J. P. Maxfield, split their public address system into three parts: "pick-up" apparatus near the person speaking turns speech into electric current, a vacuum tube amplifier boosts that current, and a "receiver-projector" turns it back into sound for the audience.[^bas-bstj-1923][^bas-bell-1923] Swap the tubes for transistors and the receiver-projector for a hang of loudspeakers and nothing in that sentence needs changing.

The order the signal travels in is the **signal chain**. Everything a sound crew does, from choosing a microphone to aiming a delay tower, happens at one link of it.

### What does each box in the chain do?

| Step | Box | Job |
|---|---|---|
| 1 | Microphone, DI box or deck | Gets the sound into the system as an electrical signal |
| 2 | Mixing console | Gives every source a channel, sets its level and tone, blends them |
| 3 | Processing | Shapes and protects: EQ, compression, limiting, crossover, delay |
| 4 | Power amplifier | Makes the small signal big enough to move a speaker |
| 5 | Loudspeaker | Turns the signal back into sound |

A **microphone** converts sound into an electrical signal.[^bas-thomann-chain] An instrument with a pickup goes through a **DI box**, which takes an instrument cable in and hands the mixer a signal on an XLR connector.[^bas-crutchfield] A turntable, a media player or a keyboard skips the conversion, because what comes out of it is already electrical.

The **mixing console** - mixer, board or desk, depending on who taught you - pre-amplifies the incoming signals and blends them, and can apply EQ and effects on the way.[^bas-thomann-chain] Each source gets its own channel with volume and tone controls, and the same console can build a separate mix for the performers to hear.[^bas-crutchfield] What happens there, and who does it, has [its own chapter](/desk/).

The **power amplifier** raises the mixer's signal enough to drive a loudspeaker. It can live inside the mixer, in a separate unit or inside the speaker cabinet.[^bas-thomann-chain] The **loudspeaker** turns the signal back into sound, and two kinds of cable hold the chain together, signal cables and speaker cables.[^bas-thomann-chain]

### What is the difference between passive and powered speakers?

It is a question of where the amplifier sits. A **powered** (or active) speaker has the amplifier built in; a **passive** speaker needs an external one.[^bas-crutchfield] The trade-off follows from that. Every powered box needs a mains socket of its own. A passive box is lighter, and one amplifier can run several of them.[^bas-andertons]

The big touring systems went through this argument in the early 1970s, in a slightly different form. The question then was where to put the electronics that split and shape the signal. In Britain, Kelsey-Morris moved the crossover ahead of the power amplifier in 1971, and the original Midas PA sold to Supertramp in 1972 used active crossovers.[^bas-duncan-1984] The same year, John Meyer and Bob Cavin at McCune Sound Service built the JM-3, a three-way system with its amplifiers and electronics in an external rack.[^bas-psw-coules-2015-p3]

The stadium systems in the table further down still drive their speakers from separate racks: 82 d&b D80 amplifiers for the Red Hot Chili Peppers in 2022, and 136 L-Acoustics LA12X amplified controllers for Oasis in 2025.[^bas-psw-rhcp][^bas-usitt-oasis]

### What does a crossover do?

No single driver plays everything well. A **crossover** divides one signal into frequency bands and sends each to the driver built for it: highs to tweeters, mids to woofers, lows to subwoofers.[^bas-andertons]

Put a separate amplifier on each band and the system is **bi-amped** or **tri-amped**. Two festival rigs from the years when this was new show the idea with real numbers. Bill Hanley's Altec cabinets at Woodstock in 1969 were tri-amped, with crossover points at 50 Hz and 8 kHz.[^bas-cepro-woodstock] Tycobrahe's system at the California Jam in 1974 was bi-amped at 800 Hz, and each of its 2,000-watt amplifiers sent 1,500 watts to the lows and 500 to the highs.[^bas-psw-caljam] The lopsided split is the useful part: low notes eat most of the power, which is one reason bass gets [a chapter to itself](/bass/).

### What does the processing do?

It sits between the console and the amplifiers and has two jobs, tone and protection. An **equalizer** (EQ) boosts or cuts chosen frequency bands. A **compressor** evens out changes in volume.[^bas-yamaha-101] A **limiter** is the stricter relative: it sets a ceiling the signal is not allowed through, which keeps a dropped microphone or an excited guitarist from taking out the amplifiers and drivers downstream.

Woodstock had all of it in 1969, in boxes you could count on two hands. Four Teletronix LA-2A tube limiters sat between the mixers and the power amplifiers, and two Shure M63 units handled EQ.[^bas-shure-woodstock]

Today most of that lives in software. **DSP** - digital signal processing - built into a professional amplifier lets the crew fit the amplifier's output to the speakers and the room.[^bas-crutchfield] On the Red Hot Chili Peppers' 2022 stadium tour, the alignment and tuning of the whole system was done inside its d&b D80 amplifiers, driven from the maker's R1 remote software.[^bas-psw-rhcp]

### What are mains, subs, fills, delays and monitors?

They are the same loudspeakers given different jobs by where they point.

- **Mains** face the audience, usually from either side of the stage.[^bas-crutchfield]
- **Subwoofers** reproduce the deep lows: kick drum, bass, synths.[^bas-crutchfield]
- **Fills** cover the places the mains miss. A front fill plays to the first rows, which sit underneath or inside the main hangs. An out-fill or side hang covers seats wide of the stage.
- **Delays** are speakers placed far out in the audience. Sound from the stage takes time to walk there, so the signal to the delay speakers is held back until the two line up.
- **Monitors** sit on the floor and play toward the performers.[^bas-crutchfield] The angled floor box is the **wedge**.

The Oasis stadium system of 2025 had every one of these on a single plot: main arrays, side hangs, rear hangs for the seats at 270 degrees, ground subs in cardioid stacks, front-fills, out-fills, "shadow-fills" at the mix position, and delay towers.[^bas-usitt-oasis]

Delays are older than they look. At the California Jam in 1974, Tycobrahe put an auxiliary array 1,000 feet from the stage and fed it through an 859 millisecond delay. The trade article printed that June says it turned out not to be needed.[^bas-psw-caljam]

Two companies have a claim on the wedge. In Britain, Charlie Watkins of WEM told the story of Roger Chapman of Family, who could not hear his vocals, propping a 1x12 monitor on a rolled-up towel. The story is told as the first wedge.[^bas-reverb-watkins] In Pennsylvania, Clair Brothers introduced what it called slant monitors in 1970 and took them out with Blood, Sweat & Tears.[^bas-foh-kennedy] On a current stadium tour much of that job has moved into the performers' ears: Green Day's 2024 tour carried 12 in-ear mixes.[^bas-usitt-greenday]

### What does a system look like in a theater, an arena and a stadium?

The trade press prints the parts lists, so the scale can be read straight off real tours and rooms. Model names are the makers'; counts are per side where marked.

| Scale | Show or room | Mains | Subs | Fills and delays | Amps and desk | Supplier |
|---|---|---|---|---|---|---|
| Club | Zebulon, Los Angeles, house system, 2018[^bas-psw-zebulon] | 2 L-Acoustics ARCS Wide and 1 ARCS Focus per side | 2 SB18i flown behind each array | 5XT and X8 for the bar and lounge; X12 wedges, 4 monitor mixes | 5 LA4X | Installed by Rat Sound Systems |
| Theater | Little Big Town, 2020, at Carnegie Hall[^bas-psw-lbt] | 6 d&b V-Series per side, ground-stacked | 4 SL-Series | 8 Y10P for fills, suites and balcony; the hall's own cluster for the top balcony | DiGiCo SD10 | Rented from Firehouse Productions |
| Small arena | Theo Von, 2024[^bas-psw-theovon] | 12 L-Acoustics K3 per side | 8 SB18 | 9 Kara II per side as outfill; 4 X8 front fills | 12 LA12X | AVL Productions |
| Arena | Sam Fender, UK and Ireland, 2025[^bas-lsi-fender] | 12 K1 over 4 K2 per side | 8 KS28 flown per side, 20 more on the ground | Side hangs of 16 K2; 12 Kara per side upstage; 6 Kara center fill; 8 A10 lip fills; 3 A15 out-fill per side; 4 delay hangs of 8 K2 in bigger rooms | - | Adlib |
| Stadium | Red Hot Chili Peppers, 2022[^bas-psw-rhcp] | 20 d&b GSL8 per side | 30 SL-SUBs, flown and in a ground array | Side hangs of 16 + 4 GSL8/GSL12; 10 Y10P front fills; 4 delay positions of 12 KSL8 | 82 D80; Yamaha PM5000 analog console | Clair Global with Eighth Day Sound |
| Stadium | Oasis, 2025[^bas-usitt-oasis] | 4 K1-SB over 14 K1 over 2 K2 per side | 48 KS28 on the ground in 16 cardioid stacks of 3; 16 K1-SB side sub hangs | 12 K2 per side rear hangs; 6 K3 front-fills; 20 A15 out-fills; typically 4 delay towers of 12 K1 over 4 K2 | 136 LA12X | Britannia Row |

The club is a bar and restaurant by day and a stage at night, and its whole system runs off five amplifiers in a rack onstage.[^bas-psw-zebulon]

The theater tour carried little. Little Big Town's 30 dates in 2020 brought a small amount of PA, rented more where needed and otherwise used a different house system at each stop.[^bas-psw-lbt] The show's level was set in rehearsal, in a 1,000-seat theater in Nashville, to a C-weighted range of 95 to 106 dB - a working range for that show, not a measurement of record.[^bas-psw-lbt]

A comedian needs a full arena system too. Theo Von's 2024 tour of arenas, many of them on college campuses, is spoken word, and it still carried 12 boxes a side with outfills, subs and front fills.[^bas-psw-theovon]

The stadium grows outward more than upward. The Oasis main hang is 20 boxes a side; the delay towers behind it add 16 boxes each, there were six of them in Manchester, and where the roof allowed it the system added ring delays of eight to 11 further hangs.[^bas-usitt-oasis] The run was 41 stadium shows in 17 cities between July 4 and November 23, 2025.[^bas-usitt-oasis]

Digital is not compulsory at the top. The Chili Peppers' front-of-house console in 2022 was a Yamaha PM5000, an analog desk, and Green Day's stadium tour in 2024 mixed out front, most nights, on a Rupert Neve Designs 5088 analog console, with an Avid S6L on monitors.[^bas-psw-rhcp][^bas-usitt-greenday]

The Oasis counts come from an L-Acoustics release, so they are the maker's list of its own boxes.

Club systems have [a chapter of their own](/clubs/).

### Who owns the gear?

Usually not the band. The arrangement goes back to the Four Seasons. Gene and Roy Clair, two brothers running sound at a college in Lancaster, Pennsylvania, met Frankie Valli there after a 1966 show, and were soon on the road with his group for $100 a show, travel and hotels included.[^bas-psw-clair] They knew of nobody else touring a sound system that way and assumed they were among the first.[^bas-psw-clair-p2] The sound company owns the boxes, the amplifiers, the consoles and the cable, and sends them out with a crew. How that crew fits into the rest of a tour is in [the touring guide](https://run.cold.fyi/).

The Clairs' company, now Clair Global and based in Lititz, Pennsylvania, has spent this century buying other firms in the trade:[^bas-lsi-showco]

| Year | Company | Based |
|---|---|---|
| 2000 | Showco[^bas-lsi-showco] | Founded in Dallas |
| 2017 | Britannia Row Productions[^bas-lsi-britrow][^bas-clair-britrow] | UK |
| 2020 | Eighth Day Sound Systems[^bas-psw-eighthday] | Cleveland |
| 2023 | Sound Image[^bas-lsi-soundimage] | - |
| 2025 | LD Systems; Ampco Flashlight Group; Wichie Sound; Clearwing[^bas-mix-clearwing] | -; -; Puerto Rico; Milwaukee and Phoenix |

The bought companies mostly keep their names. Eighth Day stayed a "stand-alone brand under the Clair Global umbrella", alongside Britannia Row in the UK, JPJ in Australia and AudioRent Clair in Switzerland.[^bas-psw-eighthday] Sound Image, entering its 52nd year when it joined, kept its branding, equipment, staff and locations.[^bas-lsi-soundimage] The Eighth Day deal was due to close in April 2020, was delayed by the pandemic and was restructured before it went through that August.[^bas-psw-eighthday] The group names now sit side by side in tour credits: the Oasis shows were supplied by "Britannia Row Productions (a Clair Global brand)", and Green Day's by Eighth Day Sound/Clair Global.[^bas-usitt-oasis][^bas-usitt-greenday]

Clair is not alone in this. In November 2018 Solotech bought the UK's SSE Audio Group and kept its SSE Audio, Capital Sound, Wigwam and Sigma Products brands.[^bas-psw-solotech] Solotech's own release that day counted about 1,200 employees at 13 locations in Canada, the US and Europe.[^bas-cnw-solotech]

Nobody has published what any of it cost. The Showco, Britannia Row and SSE deals were all announced without a price.[^bas-lsi-showco][^bas-lsi-britrow][^bas-psw-solotech]

### How big is the business?

The public numbers count loudspeakers, not sound companies. The analyst firm Futuresource Consulting estimates the professional loudspeaker market, across every sector, at $3.3 billion in 2025, and forecasts it passing $4 billion by 2029, with touring and rental the fastest-growing part.[^bas-futuresource-2026-01] Its estimate for touring and rental loudspeakers alone is about $574 million in 2024, or roughly 180,000 boxes, rising to about $760 million by 2029.[^bas-futuresource-2026-03] Both are estimates, and neither says what the sound companies themselves take in.
