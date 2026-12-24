---
title: "Temperature Controller"
description: "Suppose you want to keep something (e.g. a room, sous-vide steak, autoclave) at a certain temperature with, say, an immersion water heater ; you could use..."
pubDate: 2011-06-20
categories: ["How Tos"]
tags: []
comments:
  - author: "Joshua"
    date: 2012-01-18
    body: "Any chance that you would post your Arduino code for this or email it? It looks quite similar to what I am trying with a home brewery.\n\nWhat are you using the system for?  \n\nThanks."
  - author: "K-Mob"
    date: 2012-01-28
    body: "I'll shoot you an email with an overly complicated pde code I used.  In the meantime, check out bildr.org as a good resource.  In fact, this was written up on the blog:\n\nhttp://bildr.org/2011/08/user-project-high-voltage-temperature-control/\n\nI'm using it for a lab experiment.  We need hot, humid air, but I want to produce it consistently..."
  - author: "Thomas"
    date: 2012-02-03
    body: "Hi, i do own 2 220v temp modules i want to recycle \"plastic\" for my 3d printer so i would be verry intereested on your tempcontrol ,.. \nhow you control the amperes to the heat elements because so far i thought i simply do it by relais ,.. as i successfully do with my compressor at the cnc mill but thats another story ,.. thx \ntk"
  - author: "nisa"
    date: 2014-06-05
    body: "Hello,\n \nI would like to ask if this temperature controller are suitable for DIY plastic injection molding?"
  - author: "gerald"
    date: 2017-01-26
    body: "Any chance that you would post your Arduino code for this or email it?\nmy goal is to switch off compressor when the maximum temp reached."
---

Suppose you want to keep something (e.g. a room, sous-vide steak, autoclave) at a certain temperature with, say, an <a href="http://www.amazon.com/gp/product/B000I8VE68/ref=as_li_qf_sp_asin_il_tl?ie=UTF8&amp;tag=warnsciecont-20&amp;linkCode=as2&amp;camp=1789&amp;creative=9325&amp;creativeASIN=B000I8VE68" target="_blank">immersion water heater</a>; you could use an off-the shelf temperature controller, OR save some money (but not time), and build your own from the ground up.  If, like me, you're cash poor, time rich, and intellectually curious, you may consider building one yourself.  I'd say this isn't a quick build, but I think it is pretty straight-forward.

Bill of Materials:
<ul>
	<li><a href="http://www.sparkfun.com/products/9764">numeric display</a> (x2)</li>
	<li>potentiometer</li>
	<li>thermistor or thermocouple</li>
	<li>10 K resistor</li>
	<li>Arduino</li>
	<li><a href="http://www.sparkfun.com/products/9802" target="_blank">microSD shield</a> (if you want to log data)</li>
	<li>AC power control, digital pot/relay, etc...</li>
</ul>
Let me try to break this down into three parts.  You need something to measure temperature with, something to control temperature with, and some UI to view/control the temperature.

<a href="/archive-media/2011/06/temp_cont_schem2-final-crop.png"><img title="Temperature Controller Schematic" src="/archive-media/2011/06/temp_cont_schem2-final-crop.png" alt="Temperature Controller Schematic" loading="lazy"></a>

To read the temperature, I went with a <a href="http://wiki.bildr.org/index.php/Thermistor" target="_blank">thermistor</a>, but a <a href="http://wiki.bildr.org/index.php/Thermocouple_Amplifier_Digital_MAX6675" target="_blank">thermocouple</a> would do just as well (sort of depends on the temperature range of your application); it's just not as easy to get up and running.

For the display, I have found these Sparkfun displays are the best balance of relatively low cost and saving me a lot of pins, wiring, coding, etc. headaches.

<strong>Obligatory Disclaimer: </strong><strong><em>AC POWER CAN KILL YOU</em></strong>
For Pete's sake, be careful, and never handle any circuitry without unplugging everything first.  Use a GFCI outlet; if something goes awry, it will minimize the current going where it isn't supposed to before cutting off power.

As far as controlling AC power goes, you have a few options, depending on your application and comfort level.  No matter what you choose, I highly recommend making sure the Arduino connections are optically isolated, and the dangerous bits (anything with high voltage) are safely inside a separate, insulated box.  I'd say the easiest way to introduce AC power into your project would be to use a relay of some sort; this gives you limited on/off control, and it is relatively straightforward.  I wanted to be able to control the power level, so my circuit is a little more complicated, turning the AC current on and off every cycle to dial in exactly how much current/power gets delivered.

Okay, so Bildr already has a <a href="http://wiki.bildr.org/index.php/Thermistor" target="_blank">pretty good page</a> (if I do say so myself) about how to use a thermistor to read temperature; it only takes one analog input (plus power and ground), as well as a resistor.  So that's easy as pie to setup.

Furthermore, there's also an article on setting up and using the <a href="http://wiki.bildr.org/index.php/7-Segment_Serial_Display" target="_blank">Sparkfun 4-digit serial display</a>.  I think it's pretty easy to set up with SPI communication; it minimizes the pins you have to use for one or two displays, and using the <a href="http://arduiniana.org/libraries/NewSoftSerial/" target="_blank">NewSoftSerial library</a> for Arduino, you can use any digital pin you want to send SPI communications.  Of course, we don't care what the board has to say back to us, so you really only need to hook up the transmission (TX) pin to the display's RX pin.

That only leaves AC power control as the real beast.  I'll save the gory details for getting under the hood of AC power control for a future post.  For the purposes of this, I literally put a black box into the schematic.

So how to tell the Arduino what temperature to shoot for?  I wired up a potentiometer for each heater I had.  One serial display displayed the current temperature; the other displays a number I control by turning the potentiometer.  At first, I tried simply controlling the "target" temperature, utilizing the Arduino <a href="http://arduino.cc/playground/Code/PIDLibrary" target="_blank">PID library</a> to do the dirty work calculating the power that should be delivered to the heater to reach and maintain the target temperature.

<figure>
<a href="/archive-media/2011/06/2011-06-07_14-59-12_2312.jpg"><img title="Experimental Setup" src="/archive-media/2011/06/2011-06-07_14-59-12_2312.jpg" alt="Experimental Setup" loading="lazy"></a>
</figure>

I don't think it was a problem with the library, but more with my setup and lacking of proper "tuning" of the parameters, but this type of control didn't work for me.  So I ended up using the potentiometers to just control the power delivered to my heaters (basically, turning my elegant Arduino AC control into a dimmer).  Then the second displays were just used to output the percent power of AC being delivered.

The last little bit of complexity I added (not shown) was to do some data recording using Sparkfun's <a href="http://www.sparkfun.com/products/9802" target="_blank">microSD shield</a> (note, it doesn't come with header pins).  To get it up and running, make use of their <a href="http://www.sparkfun.com/tutorials/172" target="_blank">Quickstart Guide</a>; it involves downloading a new library and learning a few new commands, but it's a great shield to mix into your Arduino rotation.

By the time I got everything wired up (and when I use it, I actually double the number of thermistors and heaters, as well as measure the relative humidity), I use nearly all of the Arduino I/O pins.  But I guess that what an Arduino MEGA or <a href="http://www.arduino.cc/playground/Learning/4051" target="_blank">4051</a> is for.  One thing I did to maximize output while minimizing hardware was to add a flip switch that I would monitor and let it dictate what is output on my serial displays instead of just adding more displays (e.g. an open switch means I'll output relative humidity; a closed switch, and I'll send temperature as an output).
