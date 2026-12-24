---
title: "Flickering Flame"
description: "This would be more appropriate as a Halloween post, and in fact, that's what I intially intended, but I want to give you a head start; you need something to..."
pubDate: 2011-02-14
categories: ["How Tos"]
tags: ["YouTube", "electronics", "555 timer", "LED", "candle"]
comments: []
---

This would be more appropriate as a Halloween post, and in fact, that's what I intially intended, but I want to give you a head start; you need something to do now that Valentine's Day is over!

I enjoy a jack-o-latern like anyone else; however, candles are consumable and potentially disastrous.  I wanted a simple electronic alternative and wiring project.  Random flickering is a hard thing to do.  Especially without a microcontroller.  I decided instead of dimming a light on and off, I'd have some background light, and the overall intensity would be modulated by turning on and off additional LEDs.

Unfortunately, I can't find the forum that gave me the idea, but it's as simple as setting up two 555 timers in <a href="http://en.wikipedia.org/wiki/555_timer_IC" target="_blank">astable mode</a> and wiring an LED up in either direction as seen in the wiring diagram below.  The diagram includes a modified version of the astable configuration I found in <a href="http://www.amazon.com/MAKE-Electronics-Learning-Through-Discovery/dp/0596153740" target="_blank">Make: Electronics</a>.  The extra diode allows for independent modification of the on and off time by changing $R_1$ and $R_2$.

<a href="/archive-media/2011/02/g47391.png"><img title="wiring diagram" src="/archive-media/2011/02/g47391.png" alt="" loading="lazy"></a>

When both output pins (#3) are positive or negative, the LEDs will not light up, however when they are opposite, exactly one of the LEDs will light up (whichever diode is correctly polarized).  You can experiment with the resistor and capacitor values to get different frequencies and on/off times.  Here are the equations you'll need; namely, frequency:

$$
f=\frac{1}{ln\mbox{ }2\mbox{ }(R_1+R_2)C_1}
$$

on-time:

$t_{on}=ln\mbox{ }2\mbox{ }R_1C_1$

and off-time:

$t_{off} =ln\mbox{ }2\mbox{ }R_2 C_1$

I hooked this up to +9 V with good results; I noticed that a different input voltage gave me a different response. I didn't use any resistors in series with the LEDs because my 555 timers were current limited below the LED threshold.  My $R_1$ resistors were $1.8 k\Omega$ each, and the $R_2$'s were each $2.2 k\Omega .$For capacitors, I had $C_1=47 \mu F$ and less importantly, I also had $C_2=47 \mu F$.  I used electrolytic capacitors because I had them lying around; of course, if you use ceramic capacitors, you need not worry about polarity.

There parameters gave me a frequency of a little less than 8 Hertz, and each was mostly split evenly between on and off (on slightly longer than off).  Due to subtle differences in the resistors on each 555 timer (mine were only accurate to +/- 5%), the frequencies will be slightly out of phase.  The asynchonous behavior yields a flickering that I found pleasant to the eye.   I really haven't played around with it that much, but it occurred to me that throwing in a photoresistor or something in parallel with one of the resistors could accentuate the randomness.  You may also consider using a few potentiometers to make adjustments on the fly.

As I mentioned earlier, in addition to the two flashing LEDs, I had three additional on at all times.  Because I didn't have orange LEDs, I used four yellow LEDs and one red LED to get an orange, flame effect.  I used a 9 volt battery to place it outside, inside a jack-o-lantern.  For inside, I can place it into a "lantern" and hook it up to a 9 volt DC wall wart.
<br><br>
<center>
<div class="video-embed"><iframe src="https://www.youtube.com/embed/gVgCc1iiopY" title="YouTube video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
</center>
