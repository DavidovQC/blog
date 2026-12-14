---
layout: post
title: One Bit of Indeterminism
date: 2026-11-27 12:00:00
description:
tags: math
categories: math
# featured: true
giscus_comments: true
tikzjax: true
---

When I took my first introduction to physics class in high school, I came away with the impression that all physical systems that can be described in classical dynamics were fully determined, and it was only when we zoomed into the microscopic world that "quantum weirdness" introduced indeterminacy. Well that happens not to be true! I recently discovered a very simple example of a non-determinisic system, I'll present it in this blog post, but for full details you should read my upcoming paper.

Consider the following curve:

$$y = C - \sqrt{|x|}$$

And place a ball of unit mass at the top. It will look something like this: 


<div class="tikz-themed">
<script type="text/tikz">
\begin{tikzpicture}[scale=.8]
\def\xAxisScale{5.3}
\def\yAxisScale{4.3}
\def\gridStep{1.2}
\def\ballR{0.15}
% Placeholder colors, swapped for theme colors by _sass/_tikz.scss
\definecolor{themeColor}{HTML}{0076DF}
\definecolor{fgColor}{HTML}{FFFFFE}
\clip (-\xAxisScale - .1,0 - .1) rectangle (\xAxisScale+.1, \yAxisScale + .1);
\draw[themeColor, thin, step=\gridStep] (-\xAxisScale,0) grid (\xAxisScale,\yAxisScale);
\draw[<->, fgColor] (-\xAxisScale, 0) -- (\xAxisScale,0);
\draw[->, fgColor] (0,0) -- (0,\yAxisScale);
\draw[fgColor, domain=0:2, samples=100, variable=\u] plot ({\u*\u}, {3.2 - 1.6*\u});
\draw[fgColor, domain=0:2, samples=100, variable=\u] plot ({-\u*\u}, {3.2 - 1.6*\u});
\filldraw[fgColor] (0,{3.2+\ballR}) circle (\ballR);
\end{tikzpicture}
</script>
</div>

Here, $C$ is the apex of the curve and is just an arbitrary positive constant. Applying Newton's laws, we can derive that there are actually two possible equations of motion at $x \approx 0$

$$x(t) = \pm \frac{g^2 t^4 }{4}$$

Where $g$ is the force of gravity and $t$ is the time. I will spare you the technical details of this derivation. All that's important is that the result translates as follows: the instant after the ball is released from rest, it must either slide down the _left_ or _right_ ramp, and it cannot stay at the apex. The set up is totally symmetric, and there is no way to apriori determine which side the ball will decide to roll down.  In other words, we have distilled a single "bit" of indeterminacy!  Newton's laws of motion are insufficient to totally constrain the system, and, what's more, there are no "natural" extensions we could make to the list of 3 laws. Even if we could accept the introduction of some laws of sinistrality, they could never be applied because the observer on one side of the system would make a different prediction to an observer on the other side of the system.

We can take this one step further by extruding this curve $360^\circ$ along the z-axis. The result is a needle like curve, and there are as many choices for the ball to roll down as there are points on a circle. This represents $\aleph_1$ many distinct choices.



<div class="tikz-themed">
<script type="text/tikz">
\begin{tikzpicture}[scale=.8, x={(0.707cm,-0.354cm)}, y={(0.707cm,0.354cm)}, z={(0cm,0.866cm)}]
\def\planeR{5.3}
\def\zAxisScale{4.3}
\def\ballR{0.15}
% Placeholder colors, swapped for theme colors by _sass/_tikz.scss
\definecolor{themeColor}{HTML}{0076DF}
\definecolor{fgColor}{HTML}{FFFFFE}
\definecolor{surfColor}{HTML}{010203}
% Grid on the ground plane (z = 0); 5.3 isn't a multiple of 1.2, so the edges stay ragged
\foreach \g in {-4.8,-3.6,...,4.8} {
\draw[themeColor, thin] (\g,-\planeR,0) -- (\g,\planeR,0);
\draw[themeColor, thin] (-\planeR,\g,0) -- (\planeR,\g,0);
}
\draw[<->, fgColor] (-\planeR,0,0) -- (\planeR,0,0);
\draw[<->, fgColor] (0,-\planeR,0) -- (0,\planeR,0);
% Solid of revolution: the curve z = 3.2 - 1.6 sqrt(r) spun about the z-axis.
% Mesh: 24 wedges of 15 degrees, 10 rings evenly spaced in height (u = sqrt r).
% Opaque patches are painted back to front so the near side hides the far side:
% wedges go from the back (135 deg) towards the viewer (-45 deg); in the back half
% each wedge is painted outer ring first, in the front half inner ring first.
\foreach \i in {0,...,11} {
\foreach \s in {1,-1} {
\pgfmathsetmacro{\ta}{135+\s*\i*15}
\pgfmathsetmacro{\tb}{135+\s*(\i+1)*15}
\foreach \j in {0,...,9} {
\pgfmathtruncatemacro{\k}{\i<6 ? 9-\j : \j}
\pgfmathsetmacro{\ua}{\k*0.2}
\pgfmathsetmacro{\ub}{(\k+1)*0.2}
\filldraw[fgColor, fill=surfColor, very thin, line join=round]
({\ua*\ua*cos(\ta)},{\ua*\ua*sin(\ta)},{3.2-1.6*\ua}) --
({\ub*\ub*cos(\ta)},{\ub*\ub*sin(\ta)},{3.2-1.6*\ub}) --
({\ub*\ub*cos(\tb)},{\ub*\ub*sin(\tb)},{3.2-1.6*\ub}) --
({\ua*\ua*cos(\tb)},{\ua*\ua*sin(\tb)},{3.2-1.6*\ua}) -- cycle;
}
}
}
\draw[->, fgColor] (0,0,3.2) -- (0,0,\zAxisScale);
\filldraw[fgColor] ([yshift=\ballR cm]0,0,3.2) circle (\ballR cm);
\end{tikzpicture}
</script>
</div>



Can you offer $3$ distinct choices, or $4$ or any finite number $n$? I have yet to figure that one out.

What happens when you put them in series like in the picture below? Does that count as a finite number of choices? Not quite. With one bit, you have one of two options, left or right, $L$ or $R$, say. If you set a ball off from atop the apex, it _could_ end up going left, then right, then left again, then right again, and so on, so that in theory you will have infinitely many bits, the string you get has the potential to be infinite:

$$LRLRLRLRLRLR...$$

We can't say that this is $\aleph_0$ many bits of indeterminism though, because it is also possible that the ball decides to roll to the left, and the resulting string woud just be an anti-climactic $LL$.

<!-- 

<div class="tikz-themed">
<script type="text/tikz">
\begin{tikzpicture}[scale=.8]
\def\xAxisScale{13.7}
\def\yAxisScale{4.3}
\def\gridStep{1.2}
\def\ballR{0.15}
% Placeholder colors, swapped for theme colors by _sass/_tikz.scss
\definecolor{themeColor}{HTML}{0076DF}
\definecolor{fgColor}{HTML}{FFFFFE}
% \useasboundingbox rather than \clip: a second \clip would reuse the first figure's clip-path ID and get cropped to it
\useasboundingbox (-\xAxisScale - .1,0 - .1) rectangle (\xAxisScale+.1, \yAxisScale + .1);
\draw[themeColor, thin, step=\gridStep] (-\xAxisScale,0) grid (\xAxisScale,\yAxisScale);
\draw[<->, fgColor] (-\xAxisScale, 0) -- (\xAxisScale,0);
\draw[->, fgColor] (0,0) -- (0,\yAxisScale);
% Three copies of the hill, centered at -8, 0, 8, joined at their ends (y = 0)
\foreach \c in {-8,0,8} {
\draw[fgColor, domain=0:2, samples=100, variable=\u] plot ({\c+\u*\u}, {3.2 - 1.6*\u});
\draw[fgColor, domain=0:2, samples=100, variable=\u] plot ({\c-\u*\u}, {3.2 - 1.6*\u});
}
\filldraw[fgColor] (0,{3.2+\ballR}) circle (\ballR);
\end{tikzpicture}
</script>
</div> -->



There is indeed a way to get a system with the desired arbitrary number of bits, however. To get a finite number of bits of indeterminism is actually rather simple, but getting $\aleph_0$ many requires a bit of thought. Because this blog post is so long, and because I would like you to read my paper, I'll have to end it here, but feel free to try to come up with a solution!
