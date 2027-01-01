---
title: "Did your GEO work, or did ChatGPT change?"
date: 2026-07-12
author: Alexis Perrier
tags: [GEO, AI search, Measurement, Statistics, Hotels]
image: /images/blog/geo_hotels.jpg
description: "How to measure the impact of your work on AI visibility, with a control group and a method borrowed from economists."
---

![A street of small hotels at night under drifting probability curves](/images/blog/geo_hotels.jpg)

Your AI visibility jumped 10 points last week. So did everyone else's.

More and more hotels, gyms and restaurants pay to be recommended by ChatGPT, Gemini or Perplexity. It's called GEO, for Generative Engine Optimization. The usual way to follow it is a dashboard: run 50 prompts, count the share of answers that mention the business, repeat every week.

I recently ran a workshop with [Almoa](https://almoa.ai), a French startup that helps hotels get recommended by AI assistants. The subject was how to measure the impact of their work on AI visibility. This post sums up the method.

On its own, a weekly score can't tell you whether your work paid off, for three reasons:

1. **It has no margin of error.** With 50 prompts, going from 22% to 30% can be pure noise.
2. **The answers are random.** Ask the same question twice and you can get two different lists.
3. **The system changes.** A model or index update can move your score while you did nothing.

The third one is the real problem. If your score rises after you publish a new page, did the page work, or did the model change last Tuesday? More data about your own business won't tell you.

## Compare yourself with others

Medical trials solved this long ago with a control group. Pick 5 to 10 similar businesses that show up about as often as you do and that are not changing anything. They go through the same updates as you. So:

**Effect of your action = your change minus their change**

Economists call this difference-in-differences. SEO teams use the same idea to test changes to their pages.

## Three situations

| You | The others | What happened |
|---|---|---|
| 30% → 60% | 25% → 30% | Your action brought about 25 points |
| 30% → 40% | 25% → 35% | Nothing. Everyone went up |
| 30% → 30% | 30% → 18% | It worked. You held while the others fell |

In the second case, the dashboard declares victory and it's wrong. In the third, it shows a flat line and you might drop something that works.

## How to run the test

1. **Pick one prompt** that a real customer would type, and that never names your business.
2. **Run it about 100 times**, in separate sessions. Note who gets mentioned, you and the others.
3. **Change one thing**, and only one.
4. **Wait a few weeks**, so that the change gets picked up.
5. **Run the same prompt 100 times again.** Check that the other businesses didn't change their websites, and drop those that did.
6. **Subtract**, and compute the margin of error.

Why 100 runs? With 20, even a jump from 30% to 60% is too uncertain to prove anything. It's still only about a hundred calls each time.

The method has limits. It assumes that updates affect you and the others in the same way, which is why they need to be close to you to begin with. And it gives you an answer for one prompt on one assistant, not for your visibility in general.

But it answers the question you are paying for. The dashboard tells you what happened. The comparison tells you what you caused.

## To go further

- Card and Krueger (1993), [Minimum Wages and Employment](https://www.nber.org/papers/w4509). The classic difference-in-differences study.
- Scott Cunningham, [Causal Inference](https://mixtape.scunning.com/). A full textbook, free online.
- Aggarwal et al. (2024), [GEO: Generative Engine Optimization](https://arxiv.org/abs/2311.09735). The paper that gave GEO its name.
