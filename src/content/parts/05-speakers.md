## How a loudspeaker works

**The short version:** A loudspeaker is a coil of wire in a magnet's field, glued to a cone. Current moves the coil, the coil moves the cone, the cone moves air. Everything else - horns, boxes, ports, amplifiers, processing - exists because a cone on its own is bad at that last step, and for the first half-century of public address there were only about 10 watts to do it with.

### What is inside a loudspeaker?

The part that moves air is the **driver**. In the moving-coil type that fills nearly every PA cabinet, a light **voice coil** sits in the field of a strong permanent magnet. The amplifier's current runs through the coil, the field pushes the coil back and forth, and the coil "drives the cone of the loudspeaker, which in turn drives the air."[^spk-hyperphysics]

The cone hangs on a flexible mounting that returns it to a rest position. That gives it a natural resonance, "like a mass on a spring": one frequency at which it would rather keep moving than stop. Putting the driver in an enclosure is one of the ways that resonance gets tamed.[^spk-hyperphysics]

The idea is older than the amplifiers that made it useful. A Siemens patent of 1874 was the first to describe a cone loudspeaker, and Rice and Kellogg of General Electric described the hornless cone loudspeaker in 1925.[^spk-gander-eargle] The driver in a current touring cabinet is a refinement of that drawing.

### Why are tweeters small and woofers big?

A diaphragm has two jobs that pull in opposite directions. To make high frequencies it has to change direction thousands of times a second, so it wants to be small and light. To make low frequencies it has to get a grip on wavelengths many times its own size, so it wants to be large - and a large cone has more mass and needs more power to move.[^spk-hyperphysics] No single size wins both arguments. The fix is several drivers and a [crossover](/basics/) that sends each band to the one built for it.[^spk-hyperphysics]

Size also sets where the sound goes. A driver radiates widely when the wavelength is much longer than the driver is wide, and narrows into a beam when the wavelength is shorter. For a 15-inch (38 cm) driver the wavelength is four times the diameter at about 225 Hz, where the cone sprays sound in a wide arc. At about 3,570 Hz the wavelength is a quarter of the diameter and the same cone fires a narrow beam straight ahead.[^spk-hyperphysics]

That is one reason a 15-inch woofer is not asked to play cymbals. Whatever treble it made would reach only the people standing directly in front of it.

### What is a compression driver, and why put a horn on it?

A bare cone is "very inefficient" at any wavelength longer than its own diameter.[^spk-hyperphysics] It flaps, and most of the air it pushes slides around the edge instead of becoming sound.

A **horn** fixes the grip. It is a tapered flare between the driver and the open air, and a long one can raise efficiency "by perhaps a factor of ten" over an open cone.[^spk-hyperphysics] The driver built for the job is the **compression driver**: a small diaphragm squeezing air into the horn's narrow throat. Its theoretical maximum efficiency is 50%. "In practice, efficiencies of the order of 30% can be attained."[^spk-gander-eargle]

**Efficiency** here means acoustic watts out for each electrical watt in. A figure of 30% is enormous for a loudspeaker, and it explains what the first public address systems looked like.

### Why did early PAs use horns for everything?

Because the amplifier was the scarce part. Early power amplifiers were limited to about 10 watts, and horn drivers with efficiencies "on the order of 20% to 30%" were the only way to turn 10 watts into a crowd-sized sound.[^spk-gander-eargle]

It worked. In 1915 Pridham and Jensen's Magnavox, playing through phonograph horns, addressed a crowd reported as 50,000. A year later a Western Electric system covered 12,000 people with 18 loudspeakers.[^spk-gander-eargle] The rest of that story is in [the history chapter](/history/).

Two JBL engineers, M. Gander and J. Eargle, worked the arithmetic in a 1996 paper. One acoustic watt radiated evenly in every direction gives 109 dB at 1 meter. Their example: a 10-watt amplifier into a 30% efficient horn makes 3 acoustic watts, and a horn that concentrates the sound with a directivity index of 10 dB turns that into about 124 dB at 1 meter, or about 104 dB at 10 meters.[^spk-gander-eargle] It is a calculation, not a measurement, but it shows how far 10 watts could be stretched.

Then the watts got cheap. Amplifier power rose with hi-fi through the mid-1950s and 1960s, and by the early 1970s ported cabinets with cones facing straight out had come to dominate the low frequencies.[^spk-gander-eargle] D.B. Keele summed up what was left of the case for bass horns in 1976: "if one has a lot of space, not much money to spend on drivers and amplifiers, and lots of cheap labor - build a horn."[^spk-gander-eargle]

Horns never left the top of the box. They stayed, and came back in force in the late 1980s and 1990s, for a different reason: above roughly 300 Hz a horn decides where the sound goes.[^spk-gander-eargle] Efficiency was the reason horns were built. Aim is the reason they are still there.

### What is the difference between efficiency and sensitivity?

Efficiency is a ratio of power: acoustic watts out over electrical watts in. **Sensitivity** is what a listener gets: the sound pressure level a speaker produces at 1 meter for a fixed input. EAW's version of the test is a 1 kHz tone at 1 watt (2.83 volts), measured on axis from 1 meter away.[^spk-x-eaw-sensitivity]

The two are linked by the reference figure above. One acoustic watt from a source radiating in all directions is 109 dB at 1 meter, and every decibel of directivity the speaker adds by concentrating its output is a decibel more on its axis.[^spk-gander-eargle] So two speakers with the same efficiency can have different sensitivities if one of them points its sound at a narrower patch of audience.

### What does the box do?

A driver in free air makes two sounds, one off the front of the cone and one off the back, and they are opposites. Left alone, the rear wave cancels the front one, and the first job of an enclosure is to stop it.[^spk-qsc-enclosures] The three common types do that differently.

| Type | How it works | Roll-off below its limit | Trade |
|---|---|---|---|
| **Sealed** (closed box) | Airtight; traps the rear wave | 12 dB per octave | Tight, simple, compact; needs more amplifier power and reaches less deep |
| **Vented** (bass reflex, ported) | A port tuned by its area and length adds output near the tuning frequency | 24 dB per octave | About 3 dB more efficient than a sealed box of the same volume; needs a high-pass filter to protect the driver below tuning |
| **Band-pass** | Driver sits inside, between two chambers; sound leaves only through a port | 12 dB per octave each side (single-vented), 24 dB on the low side (dual-vented) | Up to about 8 dB more level inside its band, low cone movement, driver is shielded; large, heavy, hard to tune |

All of that is from a QSC engineer's 2022 explainer, and so is the rule that sits under the table: for all three types, efficiency scales with the volume of the box. A small cabinet needs more power than a big one to make the same output.[^spk-qsc-enclosures] The vented box's 3 dB is worth more than it sounds: the same output for about half the amplifier power.[^spk-qsc-enclosures]

Edgar Villchur's sealed "acoustic suspension" design reached the public as the Acoustic Research AR-1, unveiled at the New York Audio Fair in the fall of 1954.[^spk-x-stereophile-villchur]

The fourth type is the bass horn folded up inside a cabinet so that it fits in a truck. Martin Audio says its founder, Dave Martin, "defined the folded horn-loaded bass cabinet principle" in the early 1970s; the boxes became known as bass bins.[^spk-martin-about][^spk-martin-fifty]

### How did amplifiers get from 10 watts to 5,000?

The landmark is a 1967 box from Elkhart, Indiana. Crown had been founded there in 1947 by Clarence and Ruby Moore as the International Radio and Electronics Corporation, and its DC300 is credited with launching the era of the modern high-power amplifier.[^spk-harman-crown][^spk-mix-dc300]

How powerful it was depends on who is asked and into what load. Harman, Crown's owner since 2000, gives 150 watts per channel.[^spk-harman-crown] Mix gives 340 watts per channel into 4 ohms.[^spk-mix-dc300] Mix adds the details a crew cared about: four rack spaces, about 40 lb, built-in thermal protection, and an original price of $685 - under what the magazine calls the "magic" $1 per watt.[^spk-mix-dc300]

Crown later ran an ad about a 1973 truck rollover in Michigan that left a load of DC 300A amplifiers in a muddy field for about four and a half hours. In the ad's telling, they worked afterward.[^spk-mix-dc300]

The numbers since then have gone one way. A ProSoundWeb survey in 2021 set a touring amplifier of "a generation ago", the Crown Macro-Tech 5000VZ, beside a current one, the Dynacord TGX20, using the makers' ratings:[^spk-psw-williams]

| | Crown Macro-Tech 5000VZ | Dynacord TGX20 |
|---|---|---|
| Rack height | 3 units | 2 units |
| Channels | 2 | 4 |
| Rated power per channel, 4 ohms | 2,000 W | 5,000 W |
| Weight | "approaches 80 pounds" | "about 40 pounds" |

That is five times the rated power at half the weight. Until the early 2000s, two channels in three rack units was common; two units holding four channels is now "the norm".[^spk-psw-williams]

### What is a class D amplifier, and is it digital?

It is a switching amplifier, and no. Amplifier classes describe how the output transistors spend their time, and the classes differ mainly in how much of the wall power becomes heat. Class A is at most 25% efficient. Class AB reaches 78.5% at best on a sine wave and is "typically closer to 50 percent". Class D does better than 90% in practice.[^spk-sos-classd]

In a **class D** amplifier the output transistors are only ever fully on or fully off. A comparator checks the audio signal against a fast triangle wave, around 300 kHz, and puts out a train of pulses whose width follows the music. A filter on the output smooths the pulses back into audio. Sound On Sound's David Mellor put the common misreading to rest in four words: "Class-D is not digital."[^spk-sos-classd]

Less waste heat means smaller heat sinks and a smaller power transformer, which is where the weight went.[^spk-sos-classd] Switch-mode power supplies, the other half of the diet, also run on any mains voltage, which matters to a tour crossing borders.[^spk-psw-williams] In 2006 the listed drawbacks were radio-frequency emission from speaker cables, an output filter that interacts with the speaker's impedance, and lower damping factor.[^spk-sos-classd]

Powersoft, founded in Florence in 1995 by Luca Lastrucci, Claudio Lastrucci and Antonio Peruch, describes itself as a pioneer of switched-mode technology and of reliable high-power class D.[^spk-powersoft]

### Why put the amplifier inside the speaker?

Put the amplifier in the cabinet and the speaker only ever meets the amplifier it was designed around. Meyer Sound, of Berkeley, California, dates its move to 1989, when the HD-1 studio monitor became "the company's first truly self-powered product", and the MSL-4 followed as "Meyer Sound's first self-powered, high-level sound reinforcement loudspeaker".[^spk-meyer-about] Meyer's own history dates the MSL-4 to 1995.[^spk-meyer-about]

The same idea reached portable speakers in the same years: the JBL EON in 1995 and the RCF ART 300-A in 1996.[^spk-x-ld-eon][^spk-rcf-timeline]

Not everyone agreed. d&b audiotechnik took the opposite position and still holds it: its loudspeakers run only on its own external amplifiers, an approach the company calls "System reality".[^spk-db-about] Both camps want a speaker matched to its amplifier and settings. They disagree about which side of the cabinet wall the amplifier sits on.

### What does the DSP do?

Most of what used to be a rack of separate boxes. The **DSP** (digital signal processing) inside a current touring amplifier "handles input mixing, delay, parametric equalization, crossover filters, and thermal and peak limiting", with a maker's preset for each speaker model and digital audio inputs alongside the analog ones. ProSoundWeb's summary: "Gone are the days of setting up crossovers and limiters out in the field."[^spk-psw-williams]

The newer tool inside that processing is the **FIR filter**. It is a list of numbers that is the filter's own impulse response, and it can adjust level and phase partly independently of each other, which older filter types cannot. The price is time. Michael Lawrence's rule: "every time we want to extend our filter resolution down an octave, we have to double the filter length."[^spk-psw-lawrence] At a 48 kHz sample rate, a 1,024-tap filter is 21.3 milliseconds long and delays the signal by about 10.7 milliseconds when centered. The industry has largely settled on spending a few milliseconds to straighten out phase from about 350 Hz up; going lower costs more delay with every octave.[^spk-psw-lawrence]

### Who makes all this?

Several of the names on the grilles are older than the transistor. Electro-Voice began in 1927 as Radio Engineers. Klipsch dates from 1946, Crown from 1947 and RCF, in Reggio Emilia, from 1949.[^spk-ev-history][^spk-klipsch][^spk-harman-crown][^spk-rcf-timeline] The touring names came in a cluster a generation later: Martin Audio in 1971, Turbosound in 1978, d&b audiotechnik in 1981, L-Acoustics in 1984.[^spk-martin-about][^spk-turbosound][^spk-db-about][^spk-popsci-lacoustics] Funktion-One, founded in 1992 by two of Turbosound's founders, Tony Andrews and John Newsham, has its own entry in [the chapter on clubs](/clubs/).[^spk-funktion-one][^spk-turbosound]

[[MODULE:MAKERS]]
