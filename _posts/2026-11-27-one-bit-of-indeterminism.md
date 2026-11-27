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

When I took my first introduction to physics class in high school, I came away with the impression that all physical systems that can be described in classical dynamics were fully determined, and it was only when we zoomed into the microscopic world that "quantum weirdness" introduced indeterminacy. Well that happens not to be true! I recently discovered a very simple example of a non-determinisic system, I'll present it in this blog post, but for full details you should read my upcoming paper, which I will post when it's completed. 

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

Applying Newton's laws of motion, we see that there are actually two possible equations of motion:

$$x(t) = \pm \frac{g^2 t^4 }{4}$$

This translates as follows: the instant after the ball is released from rest, it must either slide down the _left_ or _right_ ramp, and it cannot stay at the apex. The set up is totally symmetric, and there is no way to apriori determine which side the ball will decide to roll down.  In other words, we have distilled a single "bit" of indeterminacy!  Newton's laws of motion are insufficient to totally constrain the system, and, what's more, there are no "natural" extensions we could make to the list of 3 laws. Even if we could accept the introduction of some laws of sinistrality, they could never be applied because the observer on one side of the system would make a different prediction to an observer on the other side of the system.

If you don't want just a binary decision, you can take the union of any number of such ramps of the form $y = C - \sqrt{x}$ and contatinate them at their apex in 3D space. If $d$ is the number of decisions your particle can make, contatinate them at an angle of $\frac{180}{d}$. The example of $d=3$ is given below.




<div class="tikz-themed">
<script type="text/tikz">
\begin{tikzpicture}[scale=.8, x={(0.707cm,-0.354cm)}, y={(0.707cm,0.354cm)}, z={(0cm,0.866cm)}]
\def\planeR{5.3}
\def\zAxisScale{4.3}
\def\ballR{0.15}
% Placeholder colors, swapped for theme colors by _sass/_tikz.scss
\definecolor{themeColor}{HTML}{0076DF}
\definecolor{fgColor}{HTML}{FFFFFE}
% Grid on the ground plane (z = 0); 5.3 isn't a multiple of 1.2, so the edges stay ragged
\foreach \g in {-4.8,-3.6,...,4.8} {
\draw[themeColor, thin] (\g,-\planeR,0) -- (\g,\planeR,0);
\draw[themeColor, thin] (-\planeR,\g,0) -- (\planeR,\g,0);
}
\draw[<->, fgColor] (-\planeR,0,0) -- (\planeR,0,0);
\draw[<->, fgColor] (0,-\planeR,0) -- (0,\planeR,0);
\draw[->, fgColor] (0,0,0) -- (0,0,\zAxisScale);
% Three branches z = C - sqrt(r), 120 degrees apart, meeting at the apex (0,0,C)
\foreach \a in {-15,105,225} {
\draw[fgColor, dashed, very thin] (0,0,0) -- ({4*cos(\a)},{4*sin(\a)},0);
\draw[fgColor, domain=0:2, samples=100, variable=\u] plot ({\u*\u*cos(\a)}, {\u*\u*sin(\a)}, {3.2 - 1.6*\u});
}
\filldraw[fgColor] ([yshift=\ballR cm]0,0,3.2) circle (\ballR cm);
\end{tikzpicture}
</script>
</div>





Can you get 3 bits by putting them in series? Not quite. With one bit, you have one of two options, left or right, $L$ or $R$, say.If you set a ball off from atop the apex, it could end up going left, then right, then left again, then right again, and so on, so that in theory you will have infinitely many bits, the string you get has the potential to be infinite:

$$LRLRLRLRLRLR...$$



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
</div>

There is indeed a way to get a system with the desired arbitrary number of bits, however. But because this blog post is so long, and because I would like you to read my paper, I'll have to end it here.
