"use client";

import { useState } from "react";
import { questions, coffeeResults, PersonalityType } from "./quizData";

type Screen = "welcome" | "quiz" | "result";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<PersonalityType, number>>({
    "Bold Adventurer": 0,
    "Sweet Enthusiast": 0,
    "Social Butterfly": 0,
    "Indulgent Treat": 0,
  });

  function handleStart() {
    setScreen("quiz");
    setCurrentQuestion(0);
    setScores({
      "Bold Adventurer": 0,
      "Sweet Enthusiast": 0,
      "Social Butterfly": 0,
      "Indulgent Treat": 0,
    });
  }

  function handleAnswer(personality: PersonalityType) {
    const newScores = { ...scores, [personality]: scores[personality] + 1 };
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScreen("result");
    }
  }

  function getResult() {
    // Find highest score; tie-breaker: first personality to reach it
    const personalityOrder: PersonalityType[] = [
      "Bold Adventurer",
      "Sweet Enthusiast",
      "Social Butterfly",
      "Indulgent Treat",
    ];
    let maxScore = 0;
    let winner: PersonalityType = "Bold Adventurer";

    for (const p of personalityOrder) {
      if (scores[p] > maxScore) {
        maxScore = scores[p];
        winner = p;
      }
    }

    return coffeeResults.find((r) => r.personality === winner)!;
  }

  // Welcome Screen
  if (screen === "welcome") {
    return (
      <div className="quiz-container">
        <div className="quiz-card fade-in" style={{ textAlign: "center" }}>
          <p style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>&#9749;</p>
          <h1
            style={{
              fontSize: "2rem",
              fontWeight: 700,
              marginBottom: "0.75rem",
              color: "#4A3728",
            }}
          >
            What&apos;s Your Coffee Personality?
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              color: "#5D4E37",
              marginBottom: "2rem",
              lineHeight: 1.6,
            }}
          >
            Answer 6 fun questions and we&apos;ll match you with your perfect
            coffee drink.
          </p>
          <button className="primary-btn" onClick={handleStart}>
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  // Quiz Screen
  if (screen === "quiz") {
    const q = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
      <div className="quiz-container">
        <div className="quiz-card fade-in" key={currentQuestion}>
          {/* Progress */}
          <div style={{ marginBottom: "0.5rem", display: "flex", justifyContent: "space-between", fontSize: "0.875rem", color: "#5D4E37" }}>
            <span>Question {currentQuestion + 1} of {questions.length}</span>
          </div>
          <div className="progress-bar-track">
            <div
              className="progress-bar-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Question */}
          <h2
            style={{
              fontSize: "1.35rem",
              fontWeight: 600,
              marginBottom: "1.5rem",
              color: "#4A3728",
              lineHeight: 1.4,
            }}
          >
            {q.question}
          </h2>

          {/* Answers */}
          <div>
            {q.answers.map((answer, i) => (
              <button
                key={i}
                className="answer-btn"
                onClick={() => handleAnswer(answer.personality)}
              >
                {answer.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Result Screen
  const result = getResult();
  return (
    <div className="quiz-container">
      <div className="quiz-card fade-in" style={{ textAlign: "center" }}>
        <p style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>&#9749;</p>
        <p
          style={{
            fontSize: "0.9rem",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "#B8860B",
            fontWeight: 600,
            marginBottom: "0.5rem",
          }}
        >
          Your Result
        </p>
        <h2
          style={{
            fontSize: "1.75rem",
            fontWeight: 700,
            color: "#4A3728",
            marginBottom: "0.5rem",
          }}
        >
          You&apos;re {result.personality === "Indulgent Treat" ? "an" : "a"} {result.personality}!
        </h2>
        <p
          style={{
            fontSize: "1.1rem",
            color: "#5D4E37",
            marginBottom: "1.5rem",
            fontStyle: "italic",
          }}
        >
          &ldquo;{result.tagline}&rdquo;
        </p>

        <div
          style={{
            background: "linear-gradient(135deg, #F5E6D3, #FDF2E9)",
            border: "1px solid #E8D5C0",
            borderRadius: "0.75rem",
            padding: "1.5rem",
            marginBottom: "2rem",
          }}
        >
          <p
            style={{
              fontSize: "0.85rem",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#B8860B",
              fontWeight: 600,
              marginBottom: "0.25rem",
            }}
          >
            Your Coffee
          </p>
          <p
            style={{
              fontSize: "1.5rem",
              fontWeight: 700,
              color: "#4A3728",
            }}
          >
            {result.coffee}
          </p>
        </div>

        <button className="primary-btn" onClick={handleStart}>
          Retake Quiz
        </button>
      </div>
    </div>
  );
}
