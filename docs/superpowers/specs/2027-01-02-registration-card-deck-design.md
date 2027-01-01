# Registration card deck: design

**Status:** approved 2027-01-02

**Why:** make signing up feel like a game, not a form, especially on phones.

**Goal:** one question per card, cards visibly stacked, answering slides the top card away.

**Cards (12):** name, email, phone, date of birth, I am, interests, ideal weekend,
three personality scales, match with, review.

**Behaviour**
- Single-answer cards (I am, weekend, personality) highlight the tap briefly, then advance.
- Typed and multi-select cards use Continue; Enter also submits typed answers.
- Invalid answers keep the card in place, shake it and show the error.
- Back returns the previous card to the stack with its answer kept.
- Personality scales start unanswered.
- Edit on review opens that one card, then returns to review. Review lists every answer.
- Agreement checkboxes and the confirmation screen are unchanged.
- Reduced motion gets a fade with no slide or shake.

**Non-goals:** saving data, payment, real matching, swipe gestures.

**Approaches**
- Custom deck using the existing `motion` library and site colours (chosen).
- Restyle the four existing pages: still groups questions.
- Swipe-card library: new dependency for a gesture nobody asked for.

**Builder's call:** "I am" offers Woman, Man, Non-binary, matching the "Match me with" options.
