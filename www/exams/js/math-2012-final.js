(window.AFG_EXAMS=window.AFG_EXAMS||[]).push({
 "subject": "Math",
 "type": "final",
 "year": "2012",
 "q": [
  {
   "t": "mc",
   "s": "True or False",
   "q": "A polynomial of degree n has at most n − 1 turning points.",
   "o": [
    "True",
    "False"
   ],
   "a": 0,
   "why": "Turning points come from the zeros of the derivative.",
   "exp": "A turning point is where the graph changes between rising and falling, so the derivative must be zero there and change sign. The derivative of a degree $n$ polynomial has degree $n-1$, so it has at most $n-1$ real zeros. It may have fewer: $y=x^3$ has no turning point at all.",
   "trick": "Turns = degree − 1.",
   "trap": "Mixing up turning points (at most $n-1$) with zeros (at most $n$)."
  },
  {
   "t": "mc",
   "s": "True or False",
   "q": "Every declarative sentence is proposition.",
   "o": [
    "True",
    "False"
   ],
   "a": 1,
   "why": "A proposition needs a definite truth value.",
   "exp": "A proposition is a declarative sentence that is either true or false, but not both. Some declarative sentences fail this test, such as the paradox 'This sentence is false'. An open sentence like $x+1=3$ also has no truth value until $x$ is given.",
   "trick": "Proposition = declarative + one truth value.",
   "trap": "Assuming every statement-shaped sentence is a proposition."
  },
  {
   "t": "mc",
   "s": "True or False",
   "q": "The lines $l_1: 2x - 3y + 3 = 0$ and $l_2: 3x + 2y + 2 = 0$ are perpendicular.",
   "o": [
    "True",
    "False"
   ],
   "a": 0,
   "why": "The product of the slopes is −1.",
   "exp": "Solving for $y$, the first line has slope $\\frac{2}{3}$ and the second has slope $-\\frac{3}{2}$. Their product is $-1$, which is the condition for perpendicular lines. Parallel lines would instead have equal slopes.",
   "trick": "Perpendicular: $m_1 m_2=-1$.",
   "trap": "Checking only that the slopes have opposite signs.",
   "steps": [
    "Slope of $l_1$: $y=\\frac{2}{3}x+1$, so $m_1=\\frac{2}{3}$",
    "Slope of $l_2$: $y=-\\frac{3}{2}x-1$, so $m_2=-\\frac{3}{2}$",
    "Product: $m_1m_2=\\frac{2}{3}\\cdot(-\\frac{3}{2})=-1$"
   ]
  },
  {
   "t": "mc",
   "s": "True or False",
   "q": "The imaginary part of the complex number $(x + iy).(a + bi)$ is $(x + y)b$.",
   "o": [
    "True",
    "False"
   ],
   "a": 1,
   "why": "The imaginary part is $xb+ya$.",
   "exp": "Expanding the product and using $i^2=-1$ gives $(xa-yb)+(xb+ya)i$. The imaginary part is therefore $xb+ya$, not $xb+yb$. The two agree only in special cases such as $a=b$ or $y=0$, so the statement is not true in general.",
   "trick": "Imaginary = the two cross terms.",
   "trap": "Factoring out $b$ although the second term contains $a$.",
   "steps": [
    "Expand: $xa+xbi+yai+ybi^2$",
    "Use $i^2=-1$: $(xa-yb)+(xb+ya)i$",
    "Imaginary part: $xb+ya$"
   ]
  },
  {
   "t": "fill",
   "s": "Short answer",
   "q": "The remainder when the polynomial $x^3 - 2x^2 + 3x - 2$ is divided by $x + 2$ is ____.",
   "o": [
    "$4$",
    "$-24$",
    "$-12$",
    "$24$"
   ],
   "a": 1,
   "why": "$P(-2)=-24$",
   "exp": "The remainder theorem says that dividing $P(x)$ by $x-c$ leaves remainder $P(c)$. Here $x+2=x-(-2)$, so $c=-2$. Substituting $2$ instead gives $4$, which is the remainder for division by $x-2$.",
   "trick": "$x+2$ → put in $-2$.",
   "trap": "Substituting $+2$.",
   "steps": [
    "Given: $P(x)=x^3-2x^2+3x-2$, divisor $x+2$",
    "Remainder theorem: remainder $=P(-2)$",
    "Substitute: $(-2)^3-2(-2)^2+3(-2)-2$",
    "Simplify: $-8-8-6-2=-24$"
   ]
  },
  {
   "t": "fill",
   "s": "Short answer",
   "q": "The inverse of the function $f(x) = e^{\\sqrt[3]{x+1}}$ is ____.",
   "o": [
    "$(\\ln x)^3+1$",
    "$\\sqrt[3]{\\ln x}-1$",
    "$(\\ln x)^3-1,\\ x>0$",
    "$\\ln(x^3)-1$"
   ],
   "a": 2,
   "why": "$f^{-1}(x)=(\\ln x)^3-1,\\ x>0$",
   "exp": "To invert, undo the operations from the outside in: first the exponential with $\\ln$, then the cube root by cubing, then the $+1$ by subtracting. The domain of the inverse is the range of $f$, which is $(0,\\infty)$. Note that $(\\ln x)^3$ is not the same as $\\ln(x^3)$.",
   "trick": "Undo in reverse order.",
   "trap": "Writing $(\\ln x)^3$ as $3\\ln x$.",
   "steps": [
    "Let $y=e^{\\sqrt[3]{x+1}}$",
    "Take $\\ln$: $\\ln y=\\sqrt[3]{x+1}$",
    "Cube: $(\\ln y)^3=x+1$",
    "Subtract 1: $x=(\\ln y)^3-1$",
    "Swap names: $f^{-1}(x)=(\\ln x)^3-1$, $x>0$"
   ]
  },
  {
   "t": "fill",
   "s": "Short answer",
   "q": "Let $f(x) = x^3 - 2$, and $g(x) = \\sqrt{2x-1}$, then $(g \\circ f)(2)$ is ____.",
   "o": [
    "$\\sqrt{11}$",
    "$3\\sqrt{3}-2$",
    "$\\sqrt{3}$",
    "$\\sqrt{13}$"
   ],
   "a": 0,
   "why": "$(g\\circ f)(2)=\\sqrt{11}$",
   "exp": "$(g\\circ f)(2)$ means $g(f(2))$, so $f$ acts first. Since $f(2)=6$, we need $g(6)=\\sqrt{11}$. Doing it in the other order gives $f(g(2))=3\\sqrt{3}-2$, which shows that composition is not commutative.",
   "trick": "Inside function first.",
   "trap": "Computing $f(g(2))$.",
   "steps": [
    "$(g\\circ f)(2)=g(f(2))$",
    "$f(2)=2^3-2=6$",
    "$g(6)=\\sqrt{2(6)-1}=\\sqrt{11}$"
   ]
  },
  {
   "t": "fill",
   "s": "Short answer",
   "q": "The period, amplitude and frequency of the function $\\cos(\\frac{5x}{2})$ are ____, ____, and ____ respectively.",
   "o": [
    "$\\frac{5\\pi}{4},\\ 1,\\ \\frac{4}{5\\pi}$",
    "$\\frac{4\\pi}{5},\\ 1,\\ \\frac{5}{4\\pi}$",
    "$\\frac{4\\pi}{5},\\ \\frac{5}{2},\\ \\frac{5}{4\\pi}$",
    "$\\frac{2\\pi}{5},\\ 1,\\ \\frac{5}{2\\pi}$"
   ],
   "a": 1,
   "why": "Period $\\frac{4\\pi}{5}$, amplitude $1$, frequency $\\frac{5}{4\\pi}$",
   "exp": "For $A\\cos(Bx)$ the amplitude is $|A|$ and the period is $\\frac{2\\pi}{|B|}$. Here $A=1$ and $B=\\frac{5}{2}$. Frequency is the reciprocal of the period, and the number $\\frac{5}{2}$ inside the cosine does not change the height of the wave.",
   "trick": "$T=2\\pi/B$, $f=1/T$.",
   "trap": "Calling $\\frac{5}{2}$ the amplitude or the period.",
   "steps": [
    "Compare with $A\\cos(Bx)$: $A=1$, $B=\\frac{5}{2}$",
    "Period: $T=\\frac{2\\pi}{5/2}=\\frac{4\\pi}{5}$",
    "Amplitude: $|A|=1$",
    "Frequency: $\\frac{1}{T}=\\frac{5}{4\\pi}$"
   ]
  },
  {
   "t": "fill",
   "s": "Short answer",
   "q": "Given points $P = (-3, 5)$ and $Q = (2, 3)$, then the coordinates of the point R on the line segment $\\overline{PQ}$ in the ratio $2 : 1$ is ____.",
   "o": [
    "$(-\\frac{4}{3},\\ \\frac{13}{3})$",
    "$(-\\frac{1}{2},\\ 4)$",
    "$(\\frac{1}{3},\\ \\frac{11}{3})$",
    "$(7,\\ 1)$"
   ],
   "a": 2,
   "why": "$R=(\\frac{1}{3},\\frac{11}{3})$",
   "exp": "The ratio $2:1$ means $PR:RQ=2:1$, so $R$ is two thirds of the way from $P$ to $Q$. The section formula weights $Q$ by $2$ and $P$ by $1$. Reversing the weights gives the point one third of the way, $(-\\frac{4}{3},\\frac{13}{3})$.",
   "trick": "Cross the weights: 2 goes with Q.",
   "trap": "Giving the weight 2 to $P$.",
   "steps": [
    "Section formula: $R=\\frac{1\\cdot P+2\\cdot Q}{3}$",
    "$x=\\frac{-3+2(2)}{3}=\\frac{1}{3}$",
    "$y=\\frac{5+2(3)}{3}=\\frac{11}{3}$"
   ]
  },
  {
   "t": "mc",
   "s": "Multiple choice",
   "q": "Which of the following point is on the circle with center at the origin and radius $\\sqrt{5}$?",
   "o": [
    "$(\\frac{3}{2},\\ \\frac{3}{2})$",
    "$(\\sqrt{5},\\ \\sqrt{5})$",
    "$(5,\\ 0)$",
    "$(-1,\\ -2)$"
   ],
   "a": 3,
   "why": "$(-1)^2+(-2)^2=5$",
   "exp": "A point lies on this circle exactly when $x^2+y^2=5$. Only $(-1,-2)$ gives $5$. The tempting $(\\sqrt5,\\sqrt5)$ gives $10$, so it is outside the circle.",
   "trick": "Plug in: $x^2+y^2=r^2$.",
   "trap": "Choosing $(\\sqrt5,\\sqrt5)$ because it shows the radius.",
   "steps": [
    "A: $\\frac94+\\frac94=4.5$",
    "B: $5+5=10$",
    "C: $25$",
    "D: $1+4=5$, on the circle"
   ]
  },
  {
   "t": "mc",
   "s": "Multiple choice",
   "q": "Which of the following expression is true about relation?",
   "o": [
    "Domain$((R^{-1})^{-1})$ = Domain$(R^{-1})$",
    "Domain$(R)$ = Range$(R^{-1})$",
    "Range$(R)$ = Range$(R^{-1})$",
    "Domain$(R)$ = Domain$(R^{-1})$"
   ],
   "a": 1,
   "why": "Inverting swaps domain and range.",
   "exp": "The inverse $R^{-1}$ contains $(b,a)$ whenever $R$ contains $(a,b)$. So the first coordinates of $R$ become the second coordinates of $R^{-1}$. The other choices are not true in general; for example $(R^{-1})^{-1}=R$, whose domain need not equal that of $R^{-1}$.",
   "trick": "Inverse = swap.",
   "trap": "Assuming every relation is symmetric."
  },
  {
   "t": "mc",
   "s": "Multiple choice",
   "q": "Which of the following is true about the parabola $(y-1)^2 = 12(x+2)$?",
   "o": [
    "The focus is $(4,-2)$.",
    "It is vertical parabola.",
    "The focal length is 12.",
    "The directix line is $x = 4$."
   ],
   "a": 2,
   "why": "No option is strictly correct; C is the closest (12 is the focal width, the focal length is 3).",
   "exp": "Comparing with $(y-k)^2=4p(x-h)$ gives $h=-2$, $k=1$ and $p=3$. The parabola is horizontal, its focus is $(1,1)$ and its directrix is $x=-5$, so A, B and D are false. The number $12$ is the length of the latus rectum, which the examiner most likely meant in C.",
   "trick": "$12=4p$, so $p=3$.",
   "trap": "Calling $4p$ the focal length.",
   "steps": [
    "Vertex: $(-2,1)$",
    "$4p=12$, so $p=3$",
    "Focus: $(h+p,k)=(1,1)$",
    "Directrix: $x=h-p=-5$",
    "Latus rectum: $|4p|=12$"
   ]
  },
  {
   "t": "mc",
   "s": "Multiple choice",
   "q": "Which of the following is false about the power set of a set A.",
   "o": [
    "$\\emptyset \\in P(A)$",
    "$\\{A\\} \\subseteq P(A)$",
    "$A \\subseteq P(A)$",
    "$A \\in P(A)$"
   ],
   "a": 2,
   "why": "Elements of A are not, in general, subsets of A.",
   "exp": "$P(A)$ is the set of all subsets of $A$. Both $\\emptyset$ and $A$ are subsets, so they are members of $P(A)$, and $\\{A\\}$ is a subset of $P(A)$. $A\\subseteq P(A)$ would require every element of $A$ to be a subset of $A$, which is not true in general.",
   "trick": "Members of $P(A)$ are sets.",
   "trap": "Confusing $\\in$ with $\\subseteq$."
  },
  {
   "t": "mc",
   "s": "Multiple choice",
   "q": "Which of the following is incorrect about the function $f(x) = \\tanh(x)$?",
   "o": [
    "Horizontal asymptote $y = \\pm 1$",
    "Domain$(f) = \\mathbb{R}$",
    "Range$(f) = (-1, 1)$",
    "Vertical asymptote $x = \\pm 1$"
   ],
   "a": 3,
   "why": "$\\tanh x$ is defined for every real x.",
   "exp": "$\\tanh x=\\frac{\\sinh x}{\\cosh x}$ and $\\cosh x\\ge 1$, so the denominator is never zero. Therefore there is no vertical asymptote. The graph stays between $-1$ and $1$ and approaches the horizontal lines $y=\\pm1$.",
   "trick": "cosh is never zero.",
   "trap": "Mixing $y=\\pm1$ with $x=\\pm1$."
  },
  {
   "t": "mc",
   "s": "Multiple choice",
   "q": "Given $f(x) = 3^x$, then for what value of x, $\\frac{f(x+2)-f(2)}{2} = 4(3^x)$?",
   "o": [
    "$2$",
    "$3$",
    "$-3$",
    "$-2$"
   ],
   "a": 0,
   "why": "$3^x=9$, so $x=2$",
   "exp": "Since $f(x+2)=3^{x+2}=9\\cdot3^x$, the equation is linear in $u=3^x$. Solving gives $u=9$, so $x=2$. A negative value such as $-2$ makes the left side negative while the right side is always positive.",
   "trick": "Let $u=3^x$.",
   "trap": "Writing $3^{x+2}$ as $3^x+9$.",
   "steps": [
    "$\\frac{3^{x+2}-3^2}{2}=4(3^x)$",
    "Let $u=3^x$: $\\frac{9u-9}{2}=4u$",
    "$9u-9=8u$",
    "$u=9$, so $3^x=3^2$ and $x=2$",
    "Check: $\\frac{81-9}{2}=36=4(9)$"
   ]
  },
  {
   "t": "open",
   "s": "Workout",
   "q": "Determine center, foci, vertices, eccentricity, asymptotes, axises, and sketch the graph of the hyperbola $2x^2 - 3y^2 - 4x + 12y + 8 = 0$.",
   "why": "Center $(1,2)$; vertices $(1,2\\pm\\sqrt6)$; foci $(1,2\\pm\\sqrt{15})$; $e=\\frac{\\sqrt{10}}{2}$; asymptotes $y-2=\\pm\\frac{\\sqrt6}{3}(x-1)$; transverse axis $x=1$; conjugate axis $y=2$",
   "exp": "Completing the square turns the equation into standard form. The positive term contains $y$, so the hyperbola opens up and down with $a^2=6$ and $b^2=9$. For a hyperbola $c^2=a^2+b^2$, unlike an ellipse.",
   "trick": "The positive term shows the opening direction.",
   "trap": "Forgetting that $-3(y^2-4y+4)$ adds $-12$, or taking it to open sideways.",
   "steps": [
    "Group: $2(x^2-2x)-3(y^2-4y)=-8$",
    "Complete squares: $2(x-1)^2-3(y-2)^2=-8+2-12=-18$",
    "Divide by $-18$: $\\frac{(y-2)^2}{6}-\\frac{(x-1)^2}{9}=1$",
    "$a=\\sqrt6$, $b=3$, center $(1,2)$",
    "$c^2=6+9=15$, so $c=\\sqrt{15}$",
    "Vertices: $(1,2\\pm\\sqrt6)$",
    "Foci: $(1,2\\pm\\sqrt{15})$",
    "Eccentricity: $e=\\frac{c}{a}=\\sqrt{\\frac{15}{6}}=\\frac{\\sqrt{10}}{2}$",
    "Asymptotes: $y-2=\\pm\\frac{\\sqrt6}{3}(x-1)$",
    "Transverse axis $x=1$, length $2\\sqrt6$; conjugate axis $y=2$, length $6$",
    "y-intercepts ($x=0$): $y=2\\pm\\frac{2\\sqrt{15}}{3}$; no x-intercepts",
    "Sketch: mark the center, draw the box $x=1\\pm3$, $y=2\\pm\\sqrt6$, draw its diagonals as asymptotes, then one branch up and one down from the vertices"
   ]
  },
  {
   "t": "open",
   "s": "Workout",
   "q": "Find the remaining zeros of the polynomial $P(x) = 4x^3 - x^2 - 36x + 9$ if $P(\\frac{1}{4}) = 0$.",
   "why": "The remaining zeros are $3$ and $-3$",
   "exp": "Since $P(\\frac14)=0$, the factor theorem says $4x-1$ is a factor. Grouping the terms shows the other factor is $x^2-9$. This is a difference of squares, so it gives two zeros, one positive and one negative.",
   "trick": "Try grouping first.",
   "trap": "Giving only $x=3$.",
   "steps": [
    "$P(\\frac14)=0$, so $(4x-1)$ is a factor",
    "Group: $x^2(4x-1)-9(4x-1)$",
    "Factor: $(4x-1)(x^2-9)$",
    "$=(4x-1)(x-3)(x+3)$",
    "Remaining zeros: $x=3$, $x=-3$",
    "Check: $P(3)=108-9-108+9=0$"
   ]
  },
  {
   "t": "open",
   "s": "Workout",
   "q": "Determine the equation of the circle containing points $(-2, 0)$, $(2, 0)$, and $(0, 4)$.",
   "why": "$x^2+(y-\\frac32)^2=\\frac{25}{4}$, that is $x^2+y^2-3y-4=0$",
   "exp": "The points $(-2,0)$ and $(2,0)$ are symmetric about the y-axis, so the center is $(0,k)$. All points of a circle are the same distance from the center, which gives one equation for $k$. The center is not the origin, because $(0,4)$ is farther from the origin than the other points.",
   "trick": "Equal chord ends → center on the perpendicular bisector.",
   "trap": "Assuming the center is $(0,0)$.",
   "steps": [
    "Center $(0,k)$ by symmetry",
    "Equal distances: $(2-0)^2+k^2=(4-k)^2$",
    "$4+k^2=16-8k+k^2$",
    "$8k=12$, so $k=\\frac32$",
    "$r=4-\\frac32=\\frac52$",
    "Equation: $x^2+(y-\\frac32)^2=\\frac{25}{4}$",
    "Check $(2,0)$: $4+\\frac94=\\frac{25}{4}$"
   ]
  },
  {
   "t": "open",
   "s": "Workout",
   "q": "Find the domain, range, intercepts, asymptotes, and sketch the graph of the function $f(x) = \\frac{x^2}{x^2-4}$.",
   "why": "Domain $\\mathbb{R}\\setminus\\{\\pm2\\}$; range $(-\\infty,0]\\cup(1,\\infty)$; intercept $(0,0)$; asymptotes $x=\\pm2$, $y=1$",
   "exp": "The function is undefined where $x^2-4=0$. Rewriting it as $1+\\frac{4}{x^2-4}$ shows the horizontal asymptote and the range. Because $f(-x)=f(x)$, the graph is symmetric about the y-axis, and the values in $(0,1]$ are never reached.",
   "trick": "Divide first: $1+\\frac{4}{x^2-4}$.",
   "trap": "Saying the range is all real numbers except 1.",
   "steps": [
    "Domain: $x^2-4\\ne0$, so $x\\ne\\pm2$",
    "Intercepts: $f(0)=0$ and $f(x)=0$ only at $x=0$, so $(0,0)$",
    "Vertical asymptotes: $x=2$, $x=-2$",
    "Horizontal asymptote: equal degrees, $y=1$",
    "Solve $y=f(x)$: $x^2=\\frac{4y}{y-1}\\ge0$",
    "So range: $y\\le0$ or $y>1$",
    "Derivative: $f'(x)=\\frac{-8x}{(x^2-4)^2}$, local maximum $(0,0)$",
    "Sketch: outer branches above $y=1$ going to $+\\infty$ near $x=\\pm2$; middle branch peaks at $(0,0)$ and falls to $-\\infty$"
   ]
  }
 ]
});
