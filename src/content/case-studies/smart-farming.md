---
order: 4
label: Case study 04 · Machine learning · Thesis
title: Which crop, this season?
titleEm: Two models, one answer.
summary: 'My thesis: an LSTM forecasts the season, a Random Forest reads the soil, and a Django platform puts the advice in smallholder farmers’ hands.'
sub: 'My final-year thesis: an advisory and knowledge-exchange platform for smallholder farmers, powered by a crop recommendation engine that reads the soil and forecasts the coming season.'
tags: 78% accuracy · 19 crops · Random Forest · LSTM (TensorFlow) · Django
meta:
  - { k: Role, v: 'Solo builder: data, models and platform' }
  - { k: Context, v: BSc thesis · University of Nairobi }
  - { k: Stack, v: 'Python · scikit-learn · TensorFlow · Django' }
  - { k: Year, v: '2025' }
diagram:
  - label: 1 · Forecast the season
    nodes:
      - { t: Weather history, s: years of time-series data, tone: surface }
      - { t: LSTM network, s: learns seasonal patterns, tone: dark }
      - { t: Season forecast, s: rainfall + temperature ahead, tone: soft }
  - label: 2 · Recommend the crop
    nodes:
      - { t: Soil data, s: nutrients + pH from an API, tone: surface }
      - { t: Validation, s: cleans + range-checks inputs, tone: dark }
      - { t: Random Forest, s: soil + forecast → crop scores, tone: accent }
      - { t: Best crops, s: 'for this farm, this season', tone: pop }
  - label: 3 · Put it in farmers’ hands
    nodes:
      - { t: Farmer, s: Django web app over HTTPS, tone: surface }
      - { t: Advice, s: recommendations + expert tips, tone: dark }
      - { t: Knowledge exchange, s: farmers share what works, tone: soft }
caption: The LSTM’s forecast becomes an input to the Random Forest, so a recommendation reflects the season ahead, not just last year.
steps:
  - {
      t: Get clean inputs,
      d: 'Pulled soil composition and historical weather from external APIs, with automated validation (missing values, impossible readings, unit checks) before anything reached a model.',
    }
  - {
      t: Forecast the season with an LSTM,
      d: 'Trained a Long Short-Term Memory network in TensorFlow on historical weather time series to forecast seasonal rainfall and temperature trends.',
    }
  - {
      t: Recommend with a Random Forest,
      d: 'Trained a Random Forest classifier on soil nutrients, pH and the forecast conditions to rank suitable crops. It handles mixed features well and shows which inputs drive each decision.',
    }
  - {
      t: Wrap it in a platform farmers can use,
      d: 'Built a Django platform with recommendations, expert advice and a knowledge-exchange space, secured with HTTPS/TLS, safe sessions and role-based access.',
    }
results:
  - { v: 78%, l: Random Forest accuracy }
  - { v: '19', l: crops it can recommend }
  - { v: '2', l: 'models working together: LSTM + Random Forest' }
learned: A model is only as good as its inputs. Validating the soil and weather data mattered as much as tuning the models.
---

Most smallholder farmers choose what to plant from habit or a neighbour’s advice. With seasons getting harder to predict, the wrong crop can mean a lost season and a lost income.

Good advice exists, but it is scattered and rarely tailored to one farm’s soil and the weather that is actually coming.
