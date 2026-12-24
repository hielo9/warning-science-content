---
title: "Magnus Force"
description: "Happy belated -day! A friend of mine recently posted a question online about how a ping pong ball might be affected by altitude. Of course, once I got..."
pubDate: 2011-03-16
categories: ["Everyday Science"]
tags: ["golf ball", "baseball", "tennis ball", "soccer ball", "cricket", "Magnus force", "Magnus effect", "ping pong", "table tennis", "altitude"]
comments: []
---

Happy belated $\pi$-day!

A friend of mine recently posted a question online about how a ping pong ball might be affected by altitude.  Of course, once I got thinking about it, I decided the physics involved deserved its own post.

Of course, the drag, being a linear function of air density, is going to be affected by altitude.  Using the <a href="http://en.wikipedia.org/wiki/Barometric_formula">barometric formula</a>, we can calculate density as a function of altitude (I'm going to ignore the lapse rate, because I don't need that sort of complexity in my life):

$$
\rho = \rho_0 exp \left[ \frac{-g_0 M z}{R^* T_0}\right]
$$

where $z$ is altitude; I'll assume normal atmosphere, with $\rho_0=1.225 \tfrac{kg}{m^3}$ and $T_0 = 288.15 K$.

All right, drag is the low-hanging fruit, simply affecting how quickly the ping pong ball will slow down.  At higher altitudes, a ping pong ball should travel further than it would at sea level, all else being equal.  This is nothing new, right?  When the Rockies first showed up in Denver, it was running joke for years how "easy" it is to hit home runs in Denver because of the "thin" air.  At 5,000 feet, the air is about 83% as dense, so the balls should fly almost 20% further!  Certainly nothing to sneeze at!

<figure>
<a href="http://www.ecs.syr.edu/centers/simfluid/red/golfballpics.html"><img title="golfball_d5" src="/archive-media/2011/03/golfball_d5.jpg" alt="http://www.ecs.syr.edu/centers/simfluid/red/golfballpics.html" loading="lazy"></a>
</figure>

But ping pong is a game of spin, no?  The really interesting forces to consider are the aerodynamics forces as a result of spin.  Of course, there are not limited to ping pong -- pitchers in baseball rely on spin to affect ball movement; tennis players, like ping pong players, use spin to make sure a well-struck ball lands in-bounds; some of us slice golf balls into the woods; "Bend it like Beckham", anyone?

Okay, so spin is obviously an important factor in influencing the trajectory of a ball in flight.  But how?  Why?

Enter Herr Heinrich Magnus.

His work researching the deflections of projectiles earned him the privilege of having his name attached to the effect on a circular body rotating as it moves through a fluid.  As I snooped around trying to find the best way to explain this force, I was struck that its misunderstood in a way not unlike how airfoils are sometimes mis-described.

Many people make assumptions about the speeds at which air travels around airfoils, and use Bernoulli to explain lift and drag; the simpler, and more accurate answer to the question of lift of airfoils or rotating cylinders often lies with momentum conservation.  Airfoils deflect air downwards, therefore they must be pushed upwards; rotating bodies will feel a force opposite the direction in which the push the air moving past them.

<figure>
<a href="http://en.wikipedia.org/wiki/File:Flow_separation.jpg"><img title="Flow_separation" src="/archive-media/2011/03/Flow_separation1.jpg" alt="" loading="lazy"></a>
</figure>

A good way to think about how the momentum is changed is boundary layer separation.  Notice in the image, that once the boundary layer separates from the front, top side of the airfoil (made visible with streaklines), it continues more or less straight back, and the flow coming off the bottom of the underside of the airfoil actually tends upward once it leaves.  In normal operation (not stall, like this airfoil appears to be experiencing), that flow would stay attached to the top part of the wing and travel backwards and downwards.  The downward momentum imparted causes lift in the airfoil.  Once detached, the airfoil cannot impart any momentum nor receive any lift.

All right, we're to the home stretch of the nitty-gritty stuff.  There are 4 ways this can go down depending on the speeds, fluids, etc. involved.
<ul>
	<li>No separation<a href="/archive-media/2011/03/magnus.png"><img style="margin-left: 10px; margin-right: 10px;" title="magnus" src="/archive-media/2011/03/magnus.png" alt="" loading="lazy"></a></li>
	<li>Laminar-laminar separation</li>
	<li>Turbulent-turbulent separation</li>
	<li>Turbulent-laminar separation</li>
</ul>
If everybody plays nice, and the ball moves very slowly through the air, the boundary layer can stay attached for the whole ride to the back of the ball.  This actually lends itself well to potential flow analysis, using a doublet and vortex, but without opening that can of worms, suffice it to say that the air will have an upward velocity component as it moves away from the ball, and the ball will experience a downward force.

If the ball is moving through the air at a slightly brisker pace, the flow will separate on both sides. but because the relative motion of the ball and air is greater on the top, it will separate further upstream than on the bottom.  The air on the bottom will be more strongly redirected upwards than the flow on top will be deflected downwards, resulting in an overall downward force applied to the ball.

If the ball is moving at a brisk pace through the air (or has a rough surface), turbulent boundary layers will develop on both sides of the ball.  These will stay attached longer than their laminar counterparts, all else being equal (remember why golf balls have dimples?), but ultimately, they will succumb to the same fate, with the upper layer detaching first, resulting in a downward force.  This is what happens to most sports balls, as they have seams or fuzz or whatever to cause turbulence (and therefore less overall drag).

BUT, if all the elements conspire: a smooth ball with just the right rotation moving through the air at just the right speed, what can happen is that the faster relative motion of the top of the ball causes the top boundary layer to become turbulent, while the bottom layer stays laminar.  The upper boundary layer then has a chance to stay attached longer than the bottom since it's turbulent, giving it more downward momentum, and causing lift!  This is opposite what is traditionally thought of as the direction of the Magnus force, but does happen; just maybe not in ping pong (I've never observed topspin causing lift during a game...).

Oh yeah, ping pong.  I guess I got myself a little side-tracked there.  Via <a href="http://en.wikipedia.org/wiki/Magnus_effect" target="_blank">Wikipedia</a>, there is a tidy little formula for estimating the effect of the Magnus force:

$$
\vec{F} = S\left(\vec{\omega}\times\vec{v}\right)
$$

This indicates not only that the force is perpendicular to both angular velocity of the ball and the velocity of the free stream air, but also that it is not dependent on air density.  Well, I'll bet that $S$ factor is not unlike the coefficient $C_d$ used to calculate drag, which is dependent on the Reynolds number which is itself dependent on the density.

So I hope you enjoyed that wild ride of a detour about the Magnus effect.  Since I don’t know much about my coefficient $S$,  I’m afraid I can’t say much about the effect altitude will have on the  Magnus effect, but I’ve got to believe that it will play a  non-negligible role, considering the density differences.

If you want to get in touch with your academic side, I consulted these two papers for additional insights:
<ul>
	<li><a href="http://home.rzg.mpg.de/~rfs/comas/lectures/SportundPhysik/materialien/Aerodynamics/Schulprojekt/Magnus/annurev.fl.17.010185.001055.pdf" target="_blank">http://home.rzg.mpg.de/~rfs/comas/lectures/SportundPhysik/materialien/Aerodynamics/Schulprojekt/Magnus/annurev.fl.17.010185.001055.pdf</a></li>
	<li><a href="http://webusers.npl.illinois.edu/~a-nathan/pob/Briggs.pdf" target="_blank">http://webusers.npl.illinois.edu/~a-nathan/pob/Briggs.pdf</a></li>
</ul>
