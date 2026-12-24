---
order: 3
label: Case study 03 · Security + machine learning
title: 'WeNani: a scam detector'
titleEm: that taught me about privacy.
summary: A tool that flags scam texts, and the uncomfortable trade-off I found between catching more scams and respecting people’s privacy.
sub: SMS scams reach people through the phones they use every day. I built a tool that flags a suspicious message, and found an uncomfortable trade-off along the way.
tags: Python · Django · Naive Bayes
meta:
  - { k: Role, v: 'Solo builder: data, model, web app' }
  - { k: Context, v: Personal project }
  - { k: Stack, v: 'Python · Django · Naive Bayes' }
  - { k: Result, v: 85% accuracy }
diagram:
  - label: How it works
    nodes:
      - { t: SMS text, s: pasted by the user, tone: surface }
      - { t: Clean & tokenise, s: 'words, links, numbers', tone: dark }
      - { t: Naive Bayes, s: trained on scam examples, tone: accent }
      - { t: Verdict, s: scam or legit + confidence, tone: pop }
  - label: The catch
    nodes:
      - { t: Higher accuracy, s: the goal, tone: surface }
      - { t: More personal signals, s: what the model wants, tone: soft }
      - { t: Privacy risk, s: what users pay, tone: accent }
caption: Trained on simulated phishing and scam messages, never on real people’s texts.
steps:
  - {
      t: Build a safe dataset,
      d: 'Used simulated phishing and scam messages instead of collecting real people’s texts.',
    }
  - {
      t: 'Train a simple, explainable model',
      d: 'Chose Naive Bayes because it is fast and its decisions can be explained word by word, which matters when telling someone a message is a scam.',
    }
  - {
      t: Measure the trade-offs,
      d: 'Compared accuracy against what the model needed to see. The most useful signals overlapped with the personal details scammers exploit.',
    }
  - {
      t: Face the privacy question,
      d: 'Submitted messages are kept to retrain the model, which made privacy real, not theoretical: what is kept, for how long, and who can see it.',
    }
results:
  - { v: 85%, l: accuracy on the test set }
  - { v: ↻, l: retrains on newly submitted messages }
  - { v: '1', l: big lesson about privacy by design }
learned: Security tools can create new risks. Catching more scams shouldn’t mean reading more of people’s lives.
---

Scam messages copy the tone of banks, mobile money and delivery services. Many people can’t easily tell a fake from the real thing, especially under pressure.

I wanted a simple tool: paste a message, get an honest answer about how likely it is to be a scam.
