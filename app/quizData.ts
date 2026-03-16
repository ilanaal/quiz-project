export type PersonalityType =
  | "Bold Adventurer"
  | "Sweet Enthusiast"
  | "Social Butterfly"
  | "Indulgent Treat";

export interface Answer {
  text: string;
  personality: PersonalityType;
}

export interface Question {
  question: string;
  answers: Answer[];
}

export interface CoffeeResult {
  personality: PersonalityType;
  coffee: string;
  tagline: string;
}

export const questions: Question[] = [
  {
    question: "Pick a fictional character to hang out with:",
    answers: [
      { text: "Lara Croft - life's an adventure", personality: "Bold Adventurer" },
      { text: "Elle Woods - fabulous and sweet", personality: "Sweet Enthusiast" },
      { text: "Ted Lasso - the more the merrier", personality: "Social Butterfly" },
      { text: "The Bear's Carmy - obsessed with perfection", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Your ideal Netflix binge?",
    answers: [
      { text: "Action thriller that keeps you on edge", personality: "Bold Adventurer" },
      { text: "Feel-good rom-com marathon", personality: "Sweet Enthusiast" },
      { text: "Reality show you can watch with friends", personality: "Social Butterfly" },
      { text: "A beautifully shot food documentary", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "You're at a Harry Potter feast. You grab:",
    answers: [
      { text: "Dragon pepper steak - bring the heat", personality: "Bold Adventurer" },
      { text: "Treacle tart - sweet and classic", personality: "Sweet Enthusiast" },
      { text: "A bit of everything so you can share", personality: "Social Butterfly" },
      { text: "Triple chocolate gateau - go big or go home", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Pick a superpower:",
    answers: [
      { text: "Super strength - unstoppable force", personality: "Bold Adventurer" },
      { text: "Healing touch - make everything better", personality: "Sweet Enthusiast" },
      { text: "Telepathy - know what everyone's thinking", personality: "Social Butterfly" },
      { text: "Time travel - relive the best moments", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Your go-to karaoke song?",
    answers: [
      { text: '"Eye of the Tiger" - pure intensity', personality: "Bold Adventurer" },
      { text: '"Sugar" by Maroon 5 - sweet vibes', personality: "Sweet Enthusiast" },
      { text: '"Don\'t Stop Believin\'" - the whole room sings along', personality: "Social Butterfly" },
      { text: '"Bohemian Rhapsody" - the full dramatic experience', personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Pick a vacation destination:",
    answers: [
      { text: "Skydiving in New Zealand", personality: "Bold Adventurer" },
      { text: "A charming cafe tour in Paris", personality: "Sweet Enthusiast" },
      { text: "Beach house with 10 friends", personality: "Social Butterfly" },
      { text: "5-star resort with room service all day", personality: "Indulgent Treat" },
    ],
  },
];

export const coffeeResults: CoffeeResult[] = [
  {
    personality: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
  },
  {
    personality: "Sweet Enthusiast",
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
  },
  {
    personality: "Social Butterfly",
    coffee: "Cappuccino",
    tagline: "Coffee is better with company",
  },
  {
    personality: "Indulgent Treat",
    coffee: "Mocha with Whip",
    tagline: "Coffee is dessert",
  },
];
