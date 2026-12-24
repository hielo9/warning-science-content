---
title: "Ping Pong Rescue"
description: "We never believe the math on Mythbusters. Adam Savage Well, Adam, that's what we're here for. After just a little explanation, the most difficult thing..."
pubDate: 2010-08-03
categories: ["Mythbusters"]
tags: ["Mythbusters", "buoyancy", "ping pong balls", "helium balloons", "float", "sink"]
comments:
  - author: "Joshua Marsden"
    date: 2013-04-09
    body: "hey how many ping pong balls will it take to lift up a one pound weight a 2 and a 3 pound weight out of the water"
  - author: "K-Mob"
    date: 2013-04-24
    body: "Depends; what's the volume of the weights?  It's important to know how much water they displace by themselves."
  - author: "Sarah"
    date: 2013-05-17
    body: "How exactly do the ping pong balls lift the object? Also, if the ping pong balls were in the object to begin with, would it sink and then float?"
  - author: "10davvid"
    date: 2013-06-17
    body: "read \"15 balls to buoy the 1 pound of shot. \""
  - author: "jam the bam"
    date: 2017-05-22
    body: "Hey could ya help some aussies out and do it with metric units?"
---

<blockquote>

We never believe the math on Mythbusters.
<em><strong>Adam Savage</strong></em>

</blockquote>
Well, Adam, that's what we're here for.  After just a little explanation, the most difficult thing about buoyancy is spelling it correctly.  The Mythbusters gave a couple great examples in a single episode (Ping Pong Rescue; November 3rd, 2004) with ping pong balls and helium-filled balloons.  The show was, as usual a little short on explanation; we'll try to remedy that here and now.
<h3>Buoyancy Review<span style="text-decoration: underline;">
</span></h3>
If you're going to take away one thing from this post, it should be that it's really quite straightforward to think about floating vs. sinking.  Just visualize the object in question.<a href="/archive-media/2010/07/scales.png"><img title="scales" src="/archive-media/2010/07/scales.png" alt="" loading="lazy"></a> Then imagine the amount of water it is going to displace (generally equal to the object's volume).  If the object weights less than an equivalent volume of water, then the object will float; if it is heavier, it will sink.  This also applies to objects in air, it's just that
<ul>
	<li>there aren't a whole lot of objects that are "lighter than air" <em>and</em></li>
	<li>the "weight" of something becomes a little hazier in that regime (negative weights are sort of counter-intuitive)</li>
</ul>
Hence, both the ping pong and balloon myths are both myths about buoyancy!

For an object that sinks, its effective underwater weight (if you were to put it on a scale while submerged) would be its above water weight minus the weight of displaced water. This is why the guys ended up buying too many ping pong balls.  Not that it was a bad way to cover their butts, because by buying enough ping pong balls to lift the "dry" weight of the boat, they were addressing the <span style="color: #ff0000;"><em>upper bound</em></span> of their ping pong needs.  If the boat had been crushed to an <em>very</em> small volume, you would have needed a lot more ping pong balls.  Because it displaced quite a bit of water, it had a relatively low "wet" weight which the ping pong balls needed to offset.

Not to spend to much time on this point, but how about a quick example?  For instance, if you pulled an iceberg out of the ocean and weighed it, with Adam's method you would estimate that you'd need a gaggle of ping pong balls to float it.  Of course, it will float without a single ping pong ball, which hopefully stresses that buoyancy should be taken into account for any such calculation.  In fact, to determine if any assemblage of objects will float or sink, simply add the volumes and weights of the objects and see if that is heavier than the total equivalent volume of water.

To the math!
<h3>Ping Pong Balls</h3>
Suppose a ping pong ball has a mass of 2.7 grams (0.006 lbs) and a diameter of 40 mm (1.6 in).  Then an equivalent volume of water would weigh $V\rho g=(1.96\text{ in}^{3})(0.036\text{ lb/in}^{3})=0.071\text{ lbs}$, for a net buoyancy of 0.071 - 0.006 = 0.065 lbs.  Just as Adam said, it would take $\frac{1\text{ lb}}{0.065\text{ lbs/ball}}\approx 15\text{ balls}$ to buoy the 1 pound of shot.  The difference is, I trust the math.

For their 3,500 lb boat, <em>Mythtanic II</em>, let's take a stab at how much water it displaced.  Since it took 26,000 ping pong balls:

$$
\begin{array}{rcl} m_{total}g &=& V_{total}\rho_{water}g \\ m_{boat}+m_{balls} &=& ({V_{boat}+V_{balls}})\rho_{water} \\ 3500\text{ lbm}+(26000\text{ balls})(.006\text{ lbm/ball}) &=& ({V_{boat}+(26000\text{ balls})(1.96\text{ in}^{3}/\text{ball})})(.036\text{ lbm/in}^{3}) \\ V_{boat} &=& 50600\text{ in}^{3}=29 \text{ ft}^{3} \end{array}
$$

So, the boat displaces about 29 cubic feet of water (whether floating or sinking).  Any boaters out there who can tell me if that number seems reasonable?
<h3>Packing Spheres</h3>
Adam spends a little bit of time talking about how efficiency ping pong balls pack together.  Of course, he doesn't ask <em>how</em> efficiency can ping pong balls pack together, but let's answer that question, anyway.  Unfortunately, while they show him measuring up the aquarium and punching into his calculator, they don't actually shed any light onto the numbers he got, except to say that he got a 51% packing efficiency.

A great number of people have looked at this problem before us, and when it comes to packing spheres, there are a couple of methods of arranging them that will net 74% packing efficiency (see Wikipedia: <a href="http://en.wikipedia.org/wiki/Close-packing_of_spheres">Close-packing of spheres</a>).  Of course, one has to be careful, and consistent on how the spheres are packed, and surely, when the boat is floated, we cannot count on any sort of optimal packing efficiency.  So in that sense, Adam's more empirical method probably gives a better sense of what the actual packing efficiency will end up being (and we've already checked its reasonableness by comparing it to the maximum possible packing efficiency).
<h3>Balloons</h3>
While the crew takes a reasonable approach to trying to figure out how many balloons they'll need, they are at a disadvantage to Adam and Jaime inasmuch as the volume (and therefore buoyancy) of a ping pong ball is very consistent and predictable, a balloons buoyancy will vary quite a bit depending on how well its inflated.  That is, as the volume of each balloon varies (depending on how "full" its filled), its buoyancy will vary.  So it is no surprise that they do not have a lot of success predicting how many balloons they would end up needing.  Furthermore, the harness and rope needed to connect the balloons together and to the child are sure to increase the final balloon count.  Judging that ultimately, they had the balloons and time needed, they were aware that their estimate may have undershot the eventual requirements.
<h3>Flowing Ping Pong Balls Down</h3>
This could be interested to look at, but I'm running out of steam for this one show.  Anyone interested in examining the physics of moving the balls down to the boat just needs to estimate the velocity of water needed to provide a force that will cancel (or exceed) the force of buoyancy (<em>hint:</em> both of these forces are essentially independent of depth).
<h3>Even More Science<span style="text-decoration: underline;">
</span></h3>
Objects experience buoyancy when they are immersed in a fluid subject to hydrostatic pressure.  That means, as you move down in the fluid, the pressure increases, due to the extra weight of all the fluid above it.  Water is a really straightforward example of this, because it's essentially incompressible, so it's easy to calculate pressure as a function of depth; it increases linearly as depth increases: $p=\rho gd$.  The atmosphere, being compressible, can be a little more complicated, especially since we start at the "bottom", so we'll concentrate on buoyancy in water.

Of course, when Adam and Jaimie imploded the ping pong balls in their pressure chamber, the balls didn't start floating (because ping pong balls don't float in "regular" air).  So it's not just increasing the static pressure that makes objects float.  It's the incremental increase of pressure with depth that exerts an upward force.  Basically the surface on the bottom of the object is experiencing higher pressure than the surface on the top, leading to a net upward force.

<a href="/archive-media/2010/08/cylinder_pressure.png"><img style="margin-left: 8px; margin-top: 5px; margin-bottom: 5px;" title="cylinder_pressure" src="/archive-media/2010/08/cylinder_pressure.png" alt="" loading="lazy"></a>Look at the simple example of a submerged cylinder.  The top surface of the cylinder is experiencing a pressure of $\rho g d$, while the bottom surface is experiencing a pressure of $\rho g(d+h)$ (the sides of the cylinder are irrelevant, as the pressure on them acts perpendicular to gravity and ultimately cancel each other out).  Or, doing a force balance in the z-direction, the net force on the cylinder is

$$
\begin{array}{rcl}F_{net} &=& F_{bottom}-F_{top}-F_{weight} \\ &=& A \rho g (d+h)-A \rho g d-mg \\ &=& A\rho gh-mg\\ &=& V\rho g-mg\end{array}
$$

A-ha!  We have a net force that depends on the weight of the cylinder, the weight of an equivalent volume of water, and it is independent of the depth!

If you care to imagine it, this can be generalized to an arbitrarily shaped object simply by building the object out of a very large number of very small diameter cylinders (better yet, square prisms so there are no gaps in between!) that extend from the top of the object to the bottom.  The sum of the forces will come out the same (assuming you use skinny enough cylinders).
