## Bass: why low end plays by different rules

**The short version:** A 20 Hz note is about 17 meters long and a 20 kHz note is about 17 millimeters, and almost every strange thing bass does follows from that. A wave longer than the box that makes it leaves in all directions, so subwoofers cannot be pointed the way a horn can. They can be grouped, delayed and flipped until their outputs add in front and cancel behind, and that is how a modern show aims its low end.

### How long is a bass note?

Sound travels at 344 meters per second (1,128 feet per second) at sea level and 21 C, and a wavelength is that speed divided by the frequency.[^spk-qsc-coupling] The division produces numbers that are hard to believe the first time.

| Frequency | Wavelength | Source |
|---|---|---|
| 20 Hz | about 17 m (55.8 ft) | QSC[^spk-qsc-coupling] |
| 25 Hz | about 45 ft | ProSoundWeb[^spk-psw-bush] |
| 40 Hz | about 23 ft | ProSoundWeb[^spk-psw-bush] |
| 70 Hz | about 5 m | ProSoundWeb[^spk-psw-brusi] |
| 100 Hz | about 11 ft | ProSoundWeb[^spk-psw-bush] |
| 160 Hz | about 7 ft | ProSoundWeb[^spk-psw-bush] |
| 20 kHz | about 17 mm | QSC[^spk-qsc-coupling] |

The bottom and top of human hearing differ by a factor of 1,000 in length. One system has to handle both, and the hardware splits accordingly: the top end is steered with horns, and the bottom end is steered, when it is steered at all, with arithmetic.

### Why does bass go everywhere?

Because a source much smaller than the wavelength it makes radiates in all directions.[^spk-hyperphysics] A driver only starts to beam when the wave gets shorter than the cone is wide. For a 15-inch driver the wavelength is still four times the diameter at about 225 Hz.[^spk-hyperphysics] At 40 Hz the wave is 23 feet long, more than 18 times the width of that cone.[^spk-psw-bush] The cone has no say in where it goes.

The cabinet does not help either. Subwoofers are nearly omnidirectional below about 150 Hz whatever kind of box they are in.[^spk-psw-brusi] EAW's engineers put the exception in one clause: almost all subs have a wide beamwidth "except for those with very large horns".[^spk-eaw-directional]

So a subwoofer facing the audience is also playing to the stage behind it, the bar beside it and the sky above it. What bass does to the neighbors, and what cities do about it, is the subject of [a separate guide to city noise](https://noise.cold.fyi/).

### Why do subs sit on the ground?

The floor is free amplification. A subwoofer hanging in open air radiates into a full sphere. Put it on the ground and the same energy goes into half a sphere, which Jerrold Stevens, writing in ProSoundWeb in 2018, equates to 6 dB more level. A solid wall nearby can add up to about 3 dB on top of that. His advice is the standard advice: "Subwoofers should be located on the floor if at all possible."[^spk-psw-stevens]

Then he spends the rest of the article on what it costs. Ground subs are at head height, so the people at the front are far closer to them than the people at the back. His outdoor example, a calculation and not a measurement: set the bass to 100 dB at a mix position 100 feet away, and it is about 120 dB at 10 feet and 94 dB at 200 feet. That is a 26 dB spread between the rail and the back of the field.[^spk-psw-stevens]

Timing is the other cost. With the main speakers flown 25 feet above subs on the floor, the front row needs about 13 milliseconds of delay on the subs to line them up with the mains, and the mix position needs about 2.7 milliseconds. One delay setting cannot be right in both places. Stevens concludes that flown mains argue for flown subs.[^spk-psw-stevens] Shows do both, and the choice is a trade between free level and even coverage.

### What happens when subwoofers are stacked together?

They stop being separate speakers. Two subwoofers more than half a wavelength apart add up to 3 dB over one. Bring their acoustic centers within a quarter to a half wavelength of each other and they add up to 6 dB and behave like one larger source. The effect is called **mutual coupling**.[^spk-qsc-coupling]

At bass frequencies those distances are generous. Half a wavelength at 98 Hz is 1.75 meters, and lower notes allow more.[^spk-qsc-coupling] It is why bass boxes get packed tight: a pair that couples is worth up to 3 dB more than the same pair spread out.

### Why is the bass louder in the middle of the floor?

Walk across a venue with a stack of subs on each side of the stage and the bass swells in the middle, thins out a few steps to either side, and comes back again further out. The loud strip down the center is the **power alley**.

Left and right stacks play the same signal. On the center line every listener is the same distance from both, so the two arrivals add at every frequency. Anywhere else, one stack is closer than the other, the two waves arrive out of step, and at some frequencies they cancel. Equalization cannot fix it, because the problem is in the geometry and changes from seat to seat.[^spk-psw-brusi]

Joe Brusi modeled it for ProSoundWeb in 2024. With two boxes 14 meters apart, the alley is about 4 meters wide. At 100 Hz the cancellation zones beside it sit about 20 dB below the lobes. Four meters off center, the nearer stack arrives about 2.5 milliseconds early and the first dip lands near 100 Hz.[^spk-psw-brusi] Those are predictions from software, but anyone who has walked sideways across a dance floor has heard the result.

Delaying one side moves the sweet spot without widening it. "The only real way" to get rid of the alley, Brusi writes, is to put all the subs in one place: a single cluster on the ground at center, or flown at center on large shows.[^spk-psw-brusi]

### How do you aim something that will not aim?

By using more than one of it. A single subwoofer is omnidirectional, but two or more can be arranged so that their outputs arrive together in front and out of step behind. There are two standard recipes.

A **cardioid** (or gradient) array turns one sub in a group to face backward, or places it behind the others, then delays it and flips its polarity. Behind the array, its output arrives as the mirror image of the forward-facing boxes and cancels them.[^spk-psw-leerman]

An **end-fire** array lines subs up in a row from back to front, all facing the audience, each one delayed relative to the box behind it so that the wave builds as it travels forward. With boxes 3.5 feet apart the delay is about 3.1 milliseconds per step.[^spk-psw-bush] The classic spacing is a quarter wavelength with a matching delay.[^spk-eaw-directional]

| Arrangement | Reported rear rejection | Kind of figure |
|---|---|---|
| End-fire, four boxes deep | about 18 dB front to back | Trade article, 2013[^spk-psw-bush] |
| End-fire pair with polarity inversion | about 20 dB, broadband | Maker's application note, EAW, 2014[^spk-eaw-directional] |
| Purpose-built cardioid enclosure (Meyer PSW-6) | 15-20 dB | Trade article, 2013[^spk-psw-bush] |
| QSC KS212C cardioid subwoofer | 15 dB | Maker's specification[^spk-qsc-enclosures] |

EAW says the forward output of its two-box version is "nearly identical" to that of an ordinary pair.[^spk-eaw-directional]

What sits behind a sub array is usually a stage full of open microphones, and keeping bass off it is the purpose.

None of it is free. Steve Bush's list: matched boxes, extra amplifier and processing channels, measurement gear, and someone who knows how to use it.[^spk-psw-bush]

A third arrangement spreads the subs in one line across the front of the stage. Bush gives the proportions: the line should be longer than the lowest wavelength it is meant to control, about 45 feet for 25 Hz, with boxes no further apart than two-thirds of the shortest wavelength, about 7 feet for 100 Hz.[^spk-psw-bush]

### Why does bass sound different in every spot indoors?

Indoors, the walls join in. A bass wave that fits neatly between two facing surfaces bounces back along its own path and reinforces itself into a standing wave, called a **room mode**, at a frequency set by the distance between the surfaces. At the lowest mode there is a dead spot halfway across the room.[^spk-sos-rooms]

Modes come in three kinds. Axial modes run between two facing surfaces and are the strongest. Tangential modes involve four surfaces and are 3 dB weaker. Oblique modes involve all six and are 6 dB weaker.[^spk-sos-rooms]

The effect is large. In an untreated room the bass can swing through peaks and dips "as high as 20 or 30dB" from one position to another. Small rooms are the worst, along with rooms whose dimensions are multiples of each other, and a cube is the worst case of all.[^spk-sos-rooms]

Corners are where the most modes coincide, which is why bass traps go there. They have to be big to do anything: a quarter wavelength at 50 Hz is "around five feet".[^spk-sos-rooms] What a designer does about all this is in [the chapter on rooms](/rooms/).

### Can you feel a sound you cannot hear?

Sound below 20 Hz is infrasound, and people can hear it if it is loud enough. The ear stays the main organ that senses it. The sense of pitch fades out around 20 Hz, and below 10 Hz single cycles of the wave can be picked out. At levels somewhat above the threshold of hearing, vibration can also be felt in various parts of the body, along with a sense of pressure at the eardrums.[^spk-x-noisehealth-lf] Sphere in Las Vegas lists "infrasound haptic seating" among its technologies.[^spk-sphere-pr]

Cinema got there first. Sensurround was built for the 1974 film Earthquake around a folded-horn speaker credited to Gene Czerwinski of Cerwin-Vega. Reported figures run to frequencies as low as 15 Hz at 100 to 120 decibels, with 800 systems worldwide soon after release, 400 of them in the United States, and audiences who "felt it in their ribcages."[^spk-x-rbma-sensurround]

The cone runs out of road down here. A 1 Hz wave, by the same division as above, is 344 meters long.[^spk-qsc-coupling] To make sound that low a driver has to shift a very large volume of air very slowly, and a cone can only travel so far. Bruce Thigpen of Eminent Technology answered with the **rotary woofer**, the TRW-17: a motor spins a set of fan blades at a constant speed, typically 600 to 800 rpm, and the audio signal changes the pitch of the blades, pumping air back and forth through the fan.[^spk-sv-rotary]

The maker's specification is 1 to 30 Hz, plus or minus 4 dB, at over 115 dB SPL from 1 to 20 Hz. Sound & Vision's review measured above 95 dB SPL from 20 Hz down to below 1 Hz.[^spk-sv-rotary] It needs a whole room, attic or basement as its rear chamber, and at the time of the review it cost $12,900, or $22,000 to $26,000 installed.[^spk-sv-rotary] Eminent Technology says it introduced the world's first rotary woofer in 2006.[^spk-x-eminent-history]
