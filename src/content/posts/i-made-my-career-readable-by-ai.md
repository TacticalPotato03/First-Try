---
title: "I made my career readable by AI. Here's what that does, and what it doesn't"
description: "I asked three AI tools who I am. One showed a picture of somebody else, one got my job right, and one couldn't find me at all."
pubDate: 2026-12-23
heroImage: "/travis-golden-gate.jpg"
tags: ["ai", "career", "building-in-public"]
---

What it does is give AI tools one clear place to read who I am and what I've done, in my own words. What it doesn't do is make them go and read it. My new profile page went live on December 22nd, and the next morning I asked three AI tools who I am. One had my old job title and a picture of somebody else, one got my job right, and one couldn't find me at all.

All right, let me back up.

## Why would anybody do this?

I'm not on Facebook or Instagram. The consequence of that is there's not that much about me out there, so I need to be more intentional about the image I present to the digital world. Because people are going to ask an AI about you, and it's going to answer, whether you've done anything about it or not.

Who's actually looking me up right now? I don't know. It could be a founder, a recruiter, a customer, or my kids in ten years. For some people it might just be some misguided attempt at being remembered.

## What I actually did

So I did a few things:

- I made a [profile page](/profile/) with my whole career on it.
- I made a [plain text version](/profile.md) of the same thing, with no design, just the words.
- I added a file called [llms.txt](/llms.txt), which is basically a table of contents for AI tools.
- I added structured data. Those are labels in the code that you don't see on the page, and they say this is a person, this is the job title, this is the company.
- I updated my LinkedIn so it tells the same story as the website.

I built the website part with Claude. Remember that, because it gets funny in a minute.

## Then I asked who I am

Same question to all three: "Who is Travis Damgaard Campbell?"

**ChatGPT** was impressive, to be honest. There was a lot of detail in there. It had my languages, where I live, and that I've been in SaaS sales for 15+ years. It even tried to find a picture of me. It was the wrong person, but hey, it tried. It also gave me my old job title, and I changed jobs in October.

**Perplexity** was super short. I've never used Perplexity before, and I'm used to working with Claude and Copilot, which can be annoyingly long-winded. So getting a few sentences back and that's it, that was kind of refreshing. It got my current job title right, and it said it got it from LinkedIn.

**Claude** couldn't find anything. The same Claude that helped me build the page. It found three other people called Travis Campbell, one of them a boxer, and then it told me I may simply be a private person without much of a public profile.

Hilarious.

## So did it work?

I don't know yet. The page had been up for one day, so to be fair, this is my "before" picture and not a result.

But there are a couple of things I can already see. The only one that got my job title right said it came from LinkedIn, not from my fancy new page. And not one of them mentioned the results I put on there, like being part of the team that took Zensai from under $4M to $50M. It's right there on the page. As far as I can tell, nobody read it.

Then there's the llms.txt file. I looked into it, and Google says [Google Search ignores those files](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). It doesn't hurt you and it doesn't help you. Ahrefs, a company that makes search engine tools, checked about 38,000 websites that have one, and [97% of the files didn't get a single request](https://ahrefs.com/blog/llmstxt-study/) in May 2026. Not one. So mine might be doing absolutely nothing. I'm leaving it up anyway, but I wouldn't start there.

And I don't think any of this makes an AI recommend you out of the blue. If somebody asks for "a good sales leader", I guess my name is not coming up. If they ask about me by name, or about something really specific that I've written about, then I've got a chance.

So the whole personal web page thing might be stupid. For most people, maybe their Instagram and Facebook are actually more meaningful than what I'm doing here, and this will just be a total waste of time. But ChatGPT did link to my website, so somebody's at least been by. I'd rather test it and find out.

## If you want to try it

Here's the order I'd do it in now:

1. Ask the question first. Put your full name into two or three AI tools and save the answers, otherwise you've got nothing to compare with later.
2. Fix your LinkedIn. It's free, and it's where my one correct job title came from.
3. Look for old pages about you on other people's websites. I've got a speaker page out there that still has my old title on it, and I can't fix that one myself. I have to ask.
4. Then make your own page, and keep it simple.

I've added a photo to my page since the test, so there's no excuse for the wrong picture anymore. I've also set the site up in Bing's webmaster tools, so Bing knows it's there.

In a month I'm going to ask all three the same question again, and I'll write up what changed. If Claude still can't find me, you'll hear about that too.
