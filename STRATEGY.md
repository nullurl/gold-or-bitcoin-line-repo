# Strategy — Gold or Bitcoin: One Line, One Year Out

## Pick: gold

## The line (137 characters, gate 1–140)

> Gold: central banks bought 254t through October at any price; Bitcoin fell 30% from its peak, so a haven must hold when risk assets fall.

## Why this line, against the judge's criteria (most important first)

1. **Names its pick and gives a reason, on the subject.** "Gold:" opens the
   line, and everything after it is the reason. No dodge, no hedging.
2. **Concrete and economically literate.** Two verifiable 2025 facts anchor
   it: central banks bought 254 tonnes of gold through October 2025
   (price-insensitive reserve diversification away from the dollar), and
   Bitcoin fell about 30% from its October 2025 peak near $126,000 to below
   $90,000, with spot ETF outflows. The mechanism is named: price-insensitive
   demand is a floor; a 30% drawdown is what a risk asset does, not a haven.
3. **An own angle, not a slogan.** Most entries will say "digital gold" or
   "gold is timeless". This one turns the question into a test — a haven must
   hold when risk assets fall — and grades both assets against it with 2025's
   own scoreboard.
4. **Short, every word earning its place.** 137 of 140 characters; no throat
   clearing, no "in my opinion", no padding.
5. **Faces the main risk in its own pick.** Gold's risk is that it sits at a
   record high (over $4,400/oz, up ~65–70% in 2025). The line answers it
   inside the reason: the buyers are central banks buying "at any price" —
   the demand that sets the floor does not wait for a dip, so the record high
   is not the argument against gold, it is the evidence for it.

## What was checked before writing

- Gold at record highs above $4,400/oz in December 2025, up ~65–73% in the
  year, driven by central-bank buying (254 tonnes through October), Fed rate
  cuts and a weaker dollar; Goldman Sachs forecast $4,900 by 2026.
- Bitcoin peaked at $126,210 on 6 October 2025, then fell ~30% to ~$88–90k,
  down ~5% on the year, with ~$500m weekly spot-ETF outflows; CryptoQuant
  flagged a bear phase with $56k downside risk.
- The bear case for gold (Capital Economics: $3,500 by end-2026 as
  speculative buying subsides) was considered and set aside: central-bank
  demand, not speculation, is the marginal buyer.

## Program

`main.ts` (Node 22, standard library only, no network, deterministic) writes
exactly this line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`),
with no trailing newline, and validates the 1–140 character gate before
writing. Two local runs produce byte-identical output.
