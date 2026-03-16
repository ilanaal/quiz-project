# Coffee Personality Quiz - Requirements

## Overview

A fun, interactive personality quiz that recommends a coffee drink based on the user's answers. Visitors answer 6 pop-culture-themed questions, and the quiz matches them to one of 4 coffee personality types with a drink recommendation. The goal is to create a shareable, engaging experience that's visually warm and inviting - like walking into your favorite coffee shop. Built as a single-page web app using Next.js.

---

## Personality → Coffee Pairings (4 results)

1. **Bold Adventurer** → Double Espresso - "You live for intensity"
2. **Sweet Enthusiast** → Caramel Latte - "Life's too short for bitter"
3. **Social Butterfly** → Cappuccino - "Coffee is better with company"
4. **Indulgent Treat** → Mocha with Whip - "Coffee is dessert"

## Result Display

- **Single recommendation** - Show only the top personality match
- Example: "You're a Bold Adventurer! Your coffee: Double Espresso."

## Visual Style

- **Warm & Cozy** base: earth tones, soft creams and golds, coffeehouse vibe
- **Space Grotesk font** (from Bold & Dramatic style) for modern typography
- Cream/warm background (#F5E6D3 → #FDF2E9)
- Gold accents (#DAA520, #B8860B)
- Warm browns for text (#4A3728, #5D4E37)
- Soft borders (#E8D5C0)
- Rounded corners, warm shadows

## Images & Icons

- No images for now (can add later)
- No icons for now (can add later)
- Text-only clean look

## Quiz Questions (6 questions, 4 answers each)

### Q1: Pick a fictional character to hang out with:
- Lara Croft - life's an adventure → **Bold Adventurer**
- Elle Woods - fabulous and sweet → **Sweet Enthusiast**
- Ted Lasso - the more the merrier → **Social Butterfly**
- The Bear's Carmy - obsessed with perfection → **Indulgent Treat**

### Q2: Your ideal Netflix binge?
- Action thriller that keeps you on edge → **Bold Adventurer**
- Feel-good rom-com marathon → **Sweet Enthusiast**
- Reality show you can watch with friends → **Social Butterfly**
- A beautifully shot food documentary → **Indulgent Treat**

### Q3: You're at a Harry Potter feast. You grab:
- Dragon pepper steak - bring the heat → **Bold Adventurer**
- Treacle tart - sweet and classic → **Sweet Enthusiast**
- A bit of everything so you can share → **Social Butterfly**
- Triple chocolate gateau - go big or go home → **Indulgent Treat**

### Q4: Pick a superpower:
- Super strength - unstoppable force → **Bold Adventurer**
- Healing touch - make everything better → **Sweet Enthusiast**
- Telepathy - know what everyone's thinking → **Social Butterfly**
- Time travel - relive the best moments → **Indulgent Treat**

### Q5: Your go-to karaoke song?
- "Eye of the Tiger" - pure intensity → **Bold Adventurer**
- "Sugar" by Maroon 5 - sweet vibes → **Sweet Enthusiast**
- "Don't Stop Believin'" - the whole room sings along → **Social Butterfly**
- "Bohemian Rhapsody" - the full dramatic experience → **Indulgent Treat**

### Q6: Pick a vacation destination:
- Skydiving in New Zealand → **Bold Adventurer**
- A charming cafe tour in Paris → **Sweet Enthusiast**
- Beach house with 10 friends → **Social Butterfly**
- 5-star resort with room service all day → **Indulgent Treat**

## Quiz Logic

- Each answer maps to one personality type
- Tally up which personality was selected most across all 6 questions
- Display the winning personality and its coffee recommendation
- In case of a tie, pick the first one that reached the highest count
