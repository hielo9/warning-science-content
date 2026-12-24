---
title: "Optimum College Field Goal Distance"
description: "Dr. Allain wrote up a great post on this subject, so I'll reduce the scope of what I was going to say, and let you read his analysis for the rest of the..."
pubDate: 2011-01-15
categories: ["Everyday Science"]
tags: ["football", "field goal", "trigonometry"]
comments: []
---

Dr. Allain wrote up a great post on this subject, so I'll reduce the scope of what I was going to say, and let you <a href="http://www.wired.com/wiredscience/2011/01/kicking-a-field-goal-should-you-move-to-the-center/" target="_blank">read his analysis</a> for the rest of the story.  He used dot products for a much more elegant analysis than my trig-based approach.

I'll focus on a more specific question pertaining to college football.  With the has marks so much wider than the actual field goal posts, the angle that the kicker must aim for can be quite severe, especially close to the posts.  My question is, is there a distance where it would behoove the kicker to kick from <em>farther away </em>(I don't mean in order to move it more to the center of the field, I mean straight back)? Instead of snapping the ball 7 yards back from the line of scrimmage, maybe snap it back 10 or 12 yards.  At the extreme hash, what is the optimum distance from which to kick to give yourself the best opportunity to make the field goal?

<a href="/archive-media/2011/01/football-field2.png"><img title="football field" src="/archive-media/2011/01/football-field2.png" alt="" loading="lazy"></a>

For our purposes, we will consider this a 2-D problem, where the height of the goal posts don't matter.  The kicker's ability to make a field goal only depends on his aim.  The wider the acceptable angle envelope ($\alpha$), the better the chances of making the kick.

In our diagram, let's define $\theta=\alpha+\beta$.  It is easiest to calculate $\alpha$ as $\theta-\beta$ since $\theta$ and $\beta$ are easy to calculate as arctan's:

$$
\alpha=\theta-\beta=tan^{-1}\frac{w_h + w_p}{2d}-tan^{-1}\frac{w_h - w_p}{2d}
$$

To calculate the maximum value of alpha, we just take the derivative with respect to the field goal distance, $d$.  It's a little hairy; I had to look up the derivative of arctan, do some variable substituting, but it beats integration.  I ended up with,

$$
\frac{d\alpha}{dd}=\frac{d\theta}{dd}-\frac{d\beta}{dd}
$$

$$
\frac{d\alpha}{dd}=\frac{-w_h-w_p}{4d^2+w_h^2+2w_pw_h+w_p^2}-\frac{-w_h+w_p}{4d^2+w_h^2-2w_pw_h+w_p^2}
$$

which can be solved for $l$ after setting $\frac{d\alpha}{dd}$ to zero:

$$
l=\sqrt{\frac{2w_h^2-w_p^2}{8}}=\sqrt{\frac{2(40 ft)^2-(18.5 ft)^2}{8}}=18.9 ft
$$

So the angle $\alpha$ is maximized at $l=18.9 ft$.  Good, but unexciting result.  That It means that it only makes sense to move straight back when kicking inside of 18.9 ft (~6.3 yards).  That's inside the end-zone.  So forget I said anything... At least I don't have to wonder anymore.
