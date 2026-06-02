import { useState } from "react";
import "./index.css";

import UploadStage from "./components/UploadStage.jsx";
import QuizStage from "./components/QuizStage.jsx";
import ResultStage from "./components/ResultStage.jsx";
import { parseQuestions, readFileBase64, readFilePlainText } from "./utils.js";

const STAGES = { UPLOAD: "upload", QUIZ: "quiz", RESULT: "result" };

export default function App() {
  const [stage, setStage] = useState(STAGES.UPLOAD);
  const [file, setFile] = useState(null);
  const [numQ, setNumQ] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [current, setCurrent] = useState(0);
  const [feedback, setFeedback] = useState([]);

  const generate = async () => {
    if (!file) return;
    setLoading(true);
    setError("");
    try {
      const isPDF = file.type === "application/pdf";
      const isDoc =
        file.type === "application/msword" ||
        file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
        file.name.match(/\.docx?$/i);

      const systemPrompt = `You are a strict exam question generator. Generate questions EXCLUSIVELY from the provided study material. NEVER use outside knowledge. The material may be in Bengali (Bangla), English, or mixed — detect the language and respond in that SAME language. Return ONLY a valid JSON array, no markdown, no preamble, no explanation outside the JSON.`;
      const jsonFormat = `[{"question":"...","options":["A","B","C","D"],"correct":0,"explanation":"..."}]`;
      const userInstruction = `Generate exactly ${numQ} multiple choice questions ONLY from the content in this file. Rules:
- Questions, options, and explanations must come ONLY from this file's content
- Match the language of the file (Bangla or English)
- Each question has exactly 4 options
- "correct" is the 0-based index of the correct answer
- Vary difficulty (recall + inference)
- Return ONLY a raw JSON array like: ${jsonFormat}
- Do NOT include any text before [ or after ]`;

      let messages;
      if (isPDF) {
        const b64 = await readFileBase64(file);
        messages = [{ role: "user", content: [
          { type: "document", source: { type: "base64", media_type: "application/pdf", data: b64 } },
          { type: "text", text: userInstruction },
        ]}];
      } else if (isDoc) {
        let text = "";
        try { text = await readFilePlainText(file); } catch { text = ""; }
        text = text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 8000);
        if (!text || text.length < 20)
          throw new Error("Could not read .doc/.docx content. Please save as .txt or .pdf and try again.");
        messages = [{ role: "user", content: `${userInstruction}\n\nSTUDY MATERIAL:\n${text}` }];
      } else {
        let text = "";
        try { text = await readFilePlainText(file); } catch {
          throw new Error("Could not read the file. Please make sure it is a valid text file.");
        }
        text = text.trim().slice(0, 8000);
        if (!text || text.length < 10)
          throw new Error("The file appears to be empty or unreadable.");
        messages = [{ role: "user", content: `${userInstruction}\n\nSTUDY MATERIAL:\n${text}` }];
      }

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-allow-browser": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 4096,
          system: systemPrompt,
          messages,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || "API error.");

      const raw = data.content.filter((b) => b.type === "text").map((b) => b.text).join("");
      if (!raw.trim()) throw new Error("Empty response from AI. Please try again.");

      const qs = parseQuestions(raw);
      if (!qs.length) throw new Error("No questions could be generated. Please check the file content.");

      setQuestions(qs);
      setAnswers({});
      setCurrent(0);
      setFeedback([]);
      setStage(STAGES.QUIZ);
    } catch (e) {
      setError(e.message || "Failed to generate questions. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const selectAnswer = (qi, oi) => setAnswers((a) => ({ ...a, [qi]: oi }));

  const submitQuiz = () => {
    const results = questions.map((q, i) => ({
      question: q.question,
      yourAnswer: q.options[answers[i]] ?? "Not answered",
      correctAnswer: q.options[q.correct],
      isCorrect: answers[i] === q.correct,
      explanation: q.explanation,
    }));
    setFeedback(results);
    setStage(STAGES.RESULT);
  };

  const restart = () => { setFile(null); setStage(STAGES.UPLOAD); };

  return (
    <div className="app">
      <div className="bg-orb orb1" />
      <div className="bg-orb orb2" />
      <div className="bg-orb orb3" />

      <div className="container">
        <div className="header">
          <div className="header-badge">⚡ AI-Powered · বাংলা &amp; English</div>
          <h1>ExamForge</h1>
          <p>Upload your study material in English or বাংলা · Generate questions · Get instant feedback</p>
        </div>

        {stage === STAGES.UPLOAD && (
          <UploadStage
            file={file} setFile={setFile}
            numQ={numQ} setNumQ={setNumQ}
            error={error} loading={loading}
            onGenerate={generate}
          />
        )}

        {stage === STAGES.QUIZ && questions[current] && (
          <QuizStage
            questions={questions} current={current} setCurrent={setCurrent}
            answers={answers} onSelectAnswer={selectAnswer} onSubmit={submitQuiz}
          />
        )}

        {stage === STAGES.RESULT && (
          <ResultStage feedback={feedback} onRestart={restart} />
        )}
      </div>
    </div>
  );
}
