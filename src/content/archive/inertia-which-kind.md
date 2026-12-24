---
title: "Inertia (Which Kind?)"
description: "The energy from the bullet's impact has to overcome the merry-go-round's inertia Grant Imahara The Mythbusters are back and so am I! Even if I am 6 days..."
pubDate: 2011-04-13
categories: ["Mythbusters"]
tags: []
comments: []
---

<blockquote>

The energy from the bullet's impact has to overcome the merry-go-round's inertia
<em><strong>Grant Imahara</strong></em>

</blockquote>
The Mythbusters are back and so am I!  Even if I am 6 days late... but still before the next episode!  And it appears they have not hired a science consultant yet; so if they're busting Hollywood for playing fast and loose with physics (experimentally), then I'm going to set them straight on theory.

Grant (and the narrator) assume it is the merry-go-round's inertia (which is related to its mass) that resists being spun by the bullet's impact.  Rhett Allain actually did a <a href="http://http://scienceblogs.com/dotphysics/2009/05/moment-of-inertia-demo.php" target="_blank">pretty good demonstration</a> of this (actually, his daughters are the ones who did the demonstration).  The mass/weight of the merry-go-round is nearly irrelevant.  Since it is rotating instead of translating, it's the <a href="http://en.wikipedia.org/wiki/Moment_of_inertia" target="_blank">moment of inertia</a> that is important.  For a given mass, depending on how it's distributed throughout the merry-go-round, the moment of inertia will vary.

For instance, compare the moment of inertia for a merry-go-round with evenly distributed mass versus all the mass on the outer circumference.  A factor of 2 difference!

<a href="/archive-media/2011/04/momentinertia2.png"><img title="momentinertia" src="/archive-media/2011/04/momentinertia2.png" alt="" loading="lazy"></a>

So according to the Mythbusters, these two merry-go-rounds have the same inertia, since they have the same mass and will respond the same to a bullet.  I beg to differ.  Depending on how that 500 lbs is distributed it will be easy (if the mass is near the center) or hard (if the mass is near the circumference) to spin.

How will they behave?  We can go about figuring this out in a number of ways.  One simplifying assumption would be to say the bullet gets lodged in the merry-go-round so that we know its behavior before and after impact.

<a href="/archive-media/2011/04/bulletgoround.png"><img title="bulletgoround" src="/archive-media/2011/04/bulletgoround.png" alt="" loading="lazy"></a>

If we knew how long the impact lasted, we could back out the force maybe, and then use the rotational version of $F=ma$ to determine the angular acceleration (and subsequently, the angular velocity) as it relates to torque, $\bold{\tau}=\bold{r} \times \bold{F}$:

$$
\bold{\tau}=I\bold{\alpha}
$$

That's too messy; we only care about the beginning and end states; conservation laws are great analysis tools for that.  I always prefer to solve such things with conservation of momentum when possible.  I'm not sure why; it just seems tidier to me.  Let's say we conveniently measure the angular momentum around the center of the merry-go-round.  Before impact, the only contribution will be the bullet, which, solving for <a href="http://en.wikipedia.org/wiki/Angular_momentum" target="_blank">angular momentum</a>, equals:

$$
\bold{L}=\bold{r} \times \bold{p}=\bold{r} \times m \bold{v}=Rmv
$$

where $R$ is the radius of the merry-go-round, $m$ is the mass of the bullet, $\bold{v}$ is the velocity (1300 ft/sec) and the direction is perpendicular to the plane of the merry-go-round (down towards the ground).  The merry go round will have the same angular momentum after being hit (before friction slows it down).  It's angular momentum, $I\omega$ will be the same as the angular momentum before the impact, so

$$
\omega = \frac{Rmv}{I}
$$

See?  Very clean!  C'mon Mythbusters.  You can <em>DO</em> this!

Finally, as an aside, I'll bet if Jaime and Adam were more committed, and they shaved off their facial hair, those masks would have fit a lot better...
