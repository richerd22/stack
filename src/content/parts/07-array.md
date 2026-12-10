## The line array and what came after

**The short version:** In 1992 a French physicist, Christian Heil, and his colleague Marcel Urban published the conditions under which a column of loudspeakers behaves like one continuous source, and Heil's company built a speaker that met them. Sound from such a source falls 3 dB each time the distance doubles, against 6 dB for an ordinary speaker - but only above a certain frequency and only out to a certain distance, a limit the inventors printed in their own paper. Other makers soon built their own, and the curved hang became the shape of touring sound. The systems that followed stop treating speakers as left and right and place each sound in space.

### What came before the line array?

A stack of speakers is an old idea. Harry Olson described the behavior of straight and curved line sources in *Elements of Acoustical Engineering* in 1940.[^spk-psw-vanveen]

The column loudspeaker, drivers stacked in one tall line, had a flaw. It narrowed the vertical coverage as promised, and it also threw secondary lobes of sound, off to the sides of the main beam, as loud as the beam itself.[^spk-wst-2001]

Concert systems went another way. Through the 1970s and 1980s the big rigs were clusters of boxes stacked or hung side by side, each covering its own patch, and where two boxes covered the same patch their outputs interfered. The results were comb filtering, hot spots and dead spots.[^spk-popsci-lacoustics] One step toward order was the shape of the cabinet: Meyer Sound's UPA-1 of 1980 was built as a trapezoid so that boxes could be tight-packed or splayed into arrays.[^spk-meyer-about]

### Who is Christian Heil?

A physicist who ended up at concerts. Popular Science gives his doctorate as particle physics; Systems Contractor News says theoretical physics.[^spk-popsci-lacoustics][^spk-scn-heil] The second account has a Pink Floyd concert pushing him toward working with bands.[^spk-scn-heil] He founded a company called C.HEIL.TEA in September 1984. It became L-Acoustics, with headquarters at Marcoussis, south of Paris.[^spk-popsci-lacoustics]

In 1992 Heil and Marcel Urban presented a paper, "Sound Fields Radiated by Multiple Sound Sources Arrays", at the 92nd Audio Engineering Society convention in Vienna.[^spk-wst-2001] The loudspeaker built on it, **V-DOSC**, the "Variable Curvature Line Source Array", dates from the same year.[^spk-popsci-lacoustics]

It caught on "first in France, then across Europe, then in the United States". Heil's own summary, three decades later: "This is the innovation that we brought to the industry."[^spk-scn-heil]

### What makes a stack of boxes a line source?

The theory has a brand name, **Wavefront Sculpture Technology** (WST), and a paper that sets it out: Urban, Heil and Paul Bauman's presentation to the AES in New York in September 2001.[^spk-wst-2001] It gives two conditions for a stack of separate boxes to act as a single continuous line. Either the radiating surfaces fill more than 80% of the array's height, or the sources sit less than half a wavelength apart.[^spk-wst-2001]

The second condition is easy for bass and very hard for treble. A half wavelength at high frequencies is a matter of millimeters, and no one can build drivers that small and that close. So the high end has to meet the first condition, and it has to meet a third: the wavefront leaving each box must be flat to within a quarter of a wavelength at the highest frequency. At 16 kHz that is about 5 millimeters.[^spk-wst-2001]

An ordinary horn fails that test, because the sound leaving its mouth is curved. That is why V-DOSC needed its DOSC waveguide, a part whose job is to deliver a flat wavefront where a horn would deliver a curved one.[^spk-wst-2001] Stack enough flat ribbons with no gaps and the ear cannot tell them from one tall source.

### Does a line array really lose only 3 dB per doubling of distance?

Sometimes. A **point source** spreads its energy over a sphere, and its level falls 6 dB each time the distance doubles. That is the inverse square law. An ideal **line source**, continuous and infinitely long, spreads over a cylinder and loses 3 dB.[^spk-psw-vanveen] A real array is finite, so it is a hybrid, and the WST paper says where the change happens.

Close to the array is the **near field**, where the wave is cylindrical and the loss is about 3 dB per doubling. Further out is the **far field**, where the array looks like a point and the loss is about 6 dB.[^spk-wst-2001] The border between them moves out as frequency rises and with the square of the array's height. It also has a floor. Below a frequency set by the height there is no near field at all: a 4-meter array is a point source below about 80 Hz.[^spk-wst-2001]

Merlijn van Veen, who works for Meyer Sound, ran the numbers for a shorter hang in ProSoundWeb in 2023. A straight 2.5-meter array is a point source at every distance below about 135 Hz. The transition distance doubles with each octave and quadruples when the array's length doubles. He calls the 3 dB figure "very marketable".[^spk-psw-vanveen]

| Source | What it found | Kind of evidence |
|---|---|---|
| Urban, Heil and Bauman, 2001[^spk-wst-2001] | 3 dB per doubling in the near field, 6 dB in the far field; a 4 m array has no near field below about 80 Hz | Theory, from the makers |
| van Veen, 2023[^spk-psw-vanveen] | A 2.5 m straight array is a point source below about 135 Hz; curved, it trends to point-source behavior beyond roughly 8-16 m | Prediction, anechoic |
| Brown, 2010[^spk-brown-synaudcon] | Array about 1 m tall, measured from 1 m to 5.6 m: lows followed the inverse square law, highs followed the line-source rate | Measurement |
| Wiggins and Liston, 2021[^spk-wiggins-liston] | From 30 cm to 3 m, a six-box line array fell about 3.4 dBA per doubling and a compact point-source box about 5.0 dBA | Measurement: dummy head, A-weighted, one empty venue |

Pat Brown's measurement is the plainest statement of the hybrid. In his words, "the lower frequencies of the bandpass tracked the ISL, and the higher frequencies the IL" - inverse square law at the bottom, line-source behavior at the top. Line behavior reaches down "about 1-octave per doubling of length". His conclusion was that the small array did not fully defeat the inverse square law, but helped in the bands that carry speech.[^spk-brown-synaudcon]

The top end has its own problem. Air absorbs high frequencies, so over a long throw the treble can fall at 6 dB or more per doubling whatever the array is doing.[^spk-psw-vanveen]

The 2021 measurement has a point beyond the array question. Levels 30 cm from the loudspeakers were up to 8.6 dBA higher than at 1 meter, so that an hour at 1 meter is equivalent to about 8 minutes at 30 cm. The authors support keeping a minimum distance of about 1 meter between people and loudspeakers.[^spk-wiggins-liston] More on that arithmetic is in [the loudness chapter](/loudness/).

### Why do line arrays hang in a curve?

Because the audience is not all at the same distance. A hang with no splay between its boxes also makes high-frequency harshness worse.[^spk-psw-vanveen]

The classic shape is the **J-array**, with tapered splays: nearly straight at the top for the far seats, curving more toward the bottom to fill the front. For an audience whose back rows are a little over eight times as far away as its front, van Veen would expect about 1 degree between boxes at the top and at least 8 degrees at the bottom.[^spk-psw-vanveen]

The rule behind the curve is that the angle between boxes should be inversely proportional to the distance to the listeners they point at. Boxes aimed at the far seats are nearly parallel, so their outputs pile up. Boxes aimed at the front are splayed wide, so theirs spread out. In the same example the back rows are about 18 dB down on the front for a single speaker, and it takes at least 12 dB of steering from the array's shape to bring that to 6 dB or less.[^spk-psw-vanveen]

Heil and his co-authors call the field this produces "pseudo-cylindrical": 3 dB per doubling along the plane where the audience sits, which is the sculpture in the name.[^spk-wst-2001] Van Veen argues that "pseudo-cylindrical" is the more accurate term for the whole business.[^spk-psw-vanveen] The paper is plain about the cost. Curving an array extends its near field and lowers its level on axis, which trades throw for coverage.[^spk-wst-2001]

### Why did line arrays take over touring?

They fixed the old clusters' worst habit. Line arrays fitted with waveguides cut down the hot spots and dead spots.[^spk-popsci-lacoustics] Other makers built their own: JBL's VerTec arrived in 2000, d&b audiotechnik's J-Series in 2006, Martin Audio's MLA in 2010 and RCF's HDL 20-A in 2012.[^spk-x-tpi-vertec][^spk-x-lsi-jseries][^spk-x-psw-mla][^spk-rcf-timeline]

A column of identical boxes on one frame also suits [the way a tour travels](https://run.cold.fyi/), and the makers have kept working on that side. L-Acoustics' K Series of 2008 improved weight and rigging, and the company says its L Series of 2023 needs "five times less action" to fly. One of its staff told Popular Science: "now you can spend time on site finessing things, not fixing them."[^spk-popsci-lacoustics]

By its own count in 2024, L-Acoustics had systems in 10,000 venues and 12,500 registered users of its software.[^spk-popsci-lacoustics]

### What do critics say about line arrays?

Mostly that the headline number has been asked to carry too much. The 3 dB claim holds for some frequencies, over some distances, for arrays that are long enough, and the published work above says so in each case.[^spk-psw-vanveen][^spk-brown-synaudcon]

Three specific points recur. Bass is not controlled by the array unless the array is very long, which the WST paper itself states.[^spk-wst-2001] The near field of a badly formed array can be rough: the same paper cites a 1997 measurement that found a 7 dB variation in level over one foot, close to an array of 23 drivers.[^spk-wst-2001] And a hang with too little splay can sound harsh, because the treble is lost to the air over distance while the mid-highs arrive in full.[^spk-psw-vanveen]

Van Veen's assessment of a 2.5-meter curved array is that beyond roughly 8 to 16 meters "it's pretty much game-over" and it behaves like a point source. That is a prediction for anechoic conditions.[^spk-psw-vanveen] None of this argues against the line array. It argues against the brochure.

### What is immersive or object-based live sound?

A left-right system gives each listener a different mix depending on which hang is closer. **Object-based mixing** drops left and right. Each sound is an object placed at a position, and a processor works out which loudspeakers should play it. L-Acoustics, which introduced its version, L-ISA, in 2015, describes objects that are placed in space instead of assigned to a speaker, each with controls for pan, width, distance and elevation, so that a mix can move between systems of different sizes.[^spk-scn-heil][^spk-lisa-overview]

In a concert hall this means at least five loudspeaker sources across the top of the stage in place of two. The benefits claimed for it are that a voice appears to come from the singer and not from the nearest hang, and that the mix needs less heavy equalization and compression to keep sounds apart.[^spk-audiotechnology]

d&b audiotechnik's system is Soundscape, built on a signal engine called the DS100 with 64 inputs and 64 outputs and two pieces of software: En-Scene for placing objects and En-Space for emulating rooms.[^spk-audiotechnology] d&b announced its official launch in February 2018, after almost five years of development.[^spk-x-db-soundscape] Meyer Sound released Spacemap Go in 2020.[^spk-meyer-about]

The skeptics' line was written early. AudioTechnology's Christopher Holder, in 2018: "it's easy to dismiss immersive audio as the 3D glasses of live sound". Full 360-degree systems were rare then, and cost limited adoption.[^spk-audiotechnology] A working mixer's account in Sound On Sound adds two practical limits: spatial systems are "more expensive than stereo to fit and maintain", and "there is currently no simple way to take a mix from one object-based immersive format to another". Its example installations run from 12 speakers to more than 70.[^spk-sos-spatial]

It has reached big rooms all the same. Hans Zimmer used L-ISA at Resorts World Theatre in Las Vegas in September 2024.[^spk-scn-heil]

### Can speakers change how a room sounds?

A related family of systems works on the room and leaves the mix alone. **Active acoustics** uses dozens of microphones and "scores of loudspeakers" to change a hall's apparent reverberation.[^spk-audiotechnology] Meyer Sound launched its version, Constellation, on May 12, 2006, at Zellerbach Hall.[^spk-meyer-about] Holder's summary of it: "Pricey, powerful and potentially life changing."[^spk-audiotechnology] L-Acoustics has since added HYRISS, which combines active acoustics with spatial audio.[^spk-popsci-lacoustics]

### What is wave field synthesis?

The most literal answer to the question of where a sound should appear to come from. **Wave field synthesis** was introduced by A.J. Berkhout at Delft University of Technology in 1988. It applies Huygens' principle: line a boundary with many small sources, drive each one correctly, and together they rebuild the original wavefront inside.[^spk-devries-boone] A listener does not hear a phantom image between two speakers. The wave itself is reconstructed, so the source stays put as the listener walks around.

The catch is the number of loudspeakers. A European research project, CARROUSO, ran from 2001 to 2003, and a cinema system using the technique opened in Ilmenau, Germany, on February 19, 2003.[^spk-devries-boone] In 2007 TU Berlin fitted one of its larger lecture halls with 2,700 loudspeakers on 830 independent channels.[^spk-x-aes-tuberlin]

### How many speakers are in Sphere in Las Vegas?

The venue's answer is 167,000. Sphere Entertainment announced the system on July 24, 2023, as "Sphere Immersive Sound, powered by HOLOPLOT". By the announcement's figures it comprises about 1,600 permanently installed and 300 mobile HOLOPLOT X1 Matrix Array modules, containing 167,000 individually amplified drivers, for audiences of up to 20,000.[^spk-sphere-pr]

Mix's report at the time has about 1,600 cabinets of nearly 100 drivers each, and a proscenium array of 464 modules that the venue describes as the world's largest loudspeaker array.[^spk-mix-sphere]

None of it is visible. The system is "completely hidden behind Sphere's 160,000 square foot interior LED display plane", and software compensates for what the screen takes out of the sound on the way through.[^spk-sphere-pr][^spk-mix-sphere] The venue says it uses "3D Audio-Beamforming" and wave field synthesis, and lists "infrasound haptic seating" separately.[^spk-sphere-pr] **Beamforming** is the line array's idea taken to its end: time the signals to enough small drivers and the sound can be steered without moving anything. For a touring engineer who would prefer not to learn all of this in an afternoon, there is a preset that accepts a normal stereo mix.[^spk-mix-sphere]

Every one of those figures comes from Sphere or HOLOPLOT. No independent measurement of the system has been published.
