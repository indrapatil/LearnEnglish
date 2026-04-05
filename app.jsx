const { useState, useEffect } = React;

// Utility: Shuffle Array
function shuffle(array) {
  let currentIndex = array.length,  randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
}

function App() {
  const [activeTab, setActiveTab] = useState("feed");
  const [streak, setStreak] = useState(0);
  const [examScores, setExamScores] = useState({});

  useEffect(() => {
    // Basic persistent streak logic
    const saved = localStorage.getItem("ragini_streak");
    if(saved) setStreak(parseInt(saved));
    const savedScores = localStorage.getItem("ragini_scores");
    if(savedScores) setExamScores(JSON.parse(savedScores));
  }, []);

  return (
    <div className="app-container">
      <div className="header">
        <div>
          <h2 style={{ color: "var(--primary)" }}>Hi, Ragini! 🌸</h2>
          <span style={{ fontSize: "0.85rem", color: "var(--text-light)" }}>Keep learning, keep growing.</span>
        </div>
        <div style={{ background: "#FEF3C7", padding: "8px 12px", borderRadius: "12px", fontWeight: "bold", color: "#D97706" }}>
          🔥 {streak}
        </div>
      </div>

      <div style={{ minHeight: "80vh" }}>
        {activeTab === "feed" && <DailyFeed setStreak={setStreak} streak={streak} />}
        {activeTab === "exam" && <ExamCenter examScores={examScores} setExamScores={setExamScores} />}
      </div>

      <div className="bottom-nav">
        <div className={`nav-item ${activeTab === "feed" ? "active" : ""}`} onClick={() => setActiveTab("feed")}>
          <i className="las la-layer-group"></i>
          <span>Today</span>
        </div>
        <div className={`nav-item ${activeTab === "exam" ? "active" : ""}`} onClick={() => setActiveTab("exam")}>
          <i className="las la-pen-nib"></i>
          <span>Quiz Base</span>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------
// The Feed Module (Randomized Every Session)
// --------------------------------------------------------
function DailyFeed({ setStreak, streak }) {
  const [feedData, setFeedData] = useState([]);

  useEffect(() => {
    // Shuffle the lessons every time the app loads/mounts!
    const shuffledSource = shuffle([...lessonData]);
    setFeedData(shuffledSource);
  }, []);

  return (
    <div style={{ paddingTop: "10px" }}>
      {feedData.map((item, index) => (
        <FeedItem key={`${item.id}-${index}`} item={item} setStreak={setStreak} streak={streak} />
      ))}
      <div style={{ textAlign: "center", padding: "40px", color: "var(--text-light)" }}>
        <i className="las la-check-circle" style={{ fontSize: "3rem", color: "var(--success)", opacity: 0.5 }}></i>
        <p style={{ marginTop: "10px" }}>You read all of today's feed!</p>
      </div>
    </div>
  );
}

function FeedItem({ item, setStreak, streak }) {
  const [showMarathi, setShowMarathi] = useState(false);

  const toggleTranslation = () => setShowMarathi(!showMarathi);

  const TranslationBadge = () => (
    <div 
        onClick={toggleTranslation}
        style={{ position: 'absolute', top: 20, right: 20, background: '#F1F5F9', padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
      <i className="las la-language"></i> {showMarathi ? 'Hide Marathi' : 'मराठी'}
    </div>
  );

  if (item.type === "vocabulary") {
    return (
      <div className="feed-card">
        <div className="card-badge" style={{ background: "var(--primary)" }}>Word of the Day</div>
        <TranslationBadge />
        <h1 style={{ fontSize: "2.5rem", marginBottom: "8px", marginTop: "16px", color: "var(--text-main)" }}>{item.word}</h1>
        <p style={{ fontSize: "1.1rem", color: "var(--text-light)", marginBottom: "20px" }}>
           {showMarathi ? item.meaning : "Very tired"} 
        </p>
        
        <div style={{ background: "#F3F4F6", padding: "16px", borderRadius: "12px", borderLeft: "4px solid var(--primary)" }}>
            <p style={{ fontStyle: "italic", fontSize: "1.05rem" }}>"{item.example}"</p>
            {showMarathi && (
                <div className="marathi-box" style={{ marginTop: "12px", borderLeft: "none", background: "none", padding: 0 }}>
                    "{item.marathiExample}"
                </div>
            )}
        </div>
      </div>
    );
  }

  if (item.type === "grammar") {
    return (
      <div className="feed-card">
        <div className="card-badge" style={{ background: "var(--secondary)" }}>Grammar Byte</div>
        <TranslationBadge />
        <h2 style={{ fontSize: "1.8rem", marginBottom: "16px", marginTop: "16px" }}>{item.title}</h2>
        <p style={{ fontSize: "1.05rem", lineHeight: "1.6", marginBottom: "20px" }}>
            {item.content}
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {item.examples.map((ex, i) => (
                <div key={i} style={{ background: "#EFF6FF", padding: "12px", borderRadius: "8px" }}>
                    <strong>{ex.eng}</strong>
                    {showMarathi && <div style={{ color: "#1E3A8A", fontSize: "0.9rem", marginTop: "4px" }}>{ex.mar}</div>}
                </div>
            ))}
        </div>
      </div>
    );
  }

  if (item.type === "scenario") {
      return (
          <div className="feed-card">
              <div className="card-badge" style={{ background: "--success", backgroundColor: "#10B981" }}>Dialogue</div>
              <TranslationBadge />
              <h2 style={{ fontSize: "1.8rem", marginBottom: "16px", marginTop: "16px" }}>{item.title}</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {item.dialogues.map((d, i) => (
                      <div key={i} style={{ padding: "12px", borderRadius: "12px", background: d.speaker === "Ragini" ? "#FEF2F2" : "#F3F4F6" }}>
                          <p style={{ fontSize: "0.8rem", color: "var(--text-light)", fontWeight: "bold", textTransform: "uppercase", marginBottom: "4px" }}>
                              {d.speaker}
                          </p>
                          <p style={{ fontSize: "1.05rem", fontWeight: d.speaker === "Ragini" ? "bold" : "normal" }}>{d.eng}</p>
                          {showMarathi && <p style={{ fontSize: "0.9rem", color: "var(--primary)", marginTop: "4px" }}>{d.mar}</p>}
                      </div>
                  ))}
              </div>
          </div>
      )
  }

  if (item.type === "quiz") {
    const [selected, setSelected] = useState(null);
    const [answered, setAnswered] = useState(false);

    const handleAnswer = (index) => {
        if(answered) return;
        setSelected(index);
        setAnswered(true);
        if(index === item.answerIndex) {
            confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
            const newStreak = streak + 1;
            setStreak(newStreak);
            localStorage.setItem("ragini_streak", newStreak);
        }
    };

    return (
      <div className="feed-card" style={{ border: answered && selected === item.answerIndex ? "2px solid var(--success)" : "none" }}>
        <div className="card-badge" style={{ background: "var(--warning)" }}>Mini Challenge</div>
        <TranslationBadge />
        <h3 style={{ fontSize: "1.4rem", marginBottom: "20px", marginTop: "16px" }}>{item.question}</h3>
        
        {item.options.map((opt, i) => {
            let className = "option-btn";
            if (answered) {
                if (i === item.answerIndex) className += " correct";
                else if (i === selected) className += " incorrect";
            } else if (selected === i) {
                className += " selected";
            }

            return (
                <button key={i} className={className} onClick={() => handleAnswer(i)}>
                    {opt}
                </button>
            )
        })}

        {answered && (
            <div className={`marathi-box ${selected === item.answerIndex ? "" : "bounce-on-click"}`} style={{ 
                background: selected === item.answerIndex ? "#ECFDF5" : "#FEF2F2",
                borderLeftColor: selected === item.answerIndex ? "var(--success)" : "var(--danger)",
                color: selected === item.answerIndex ? "#047857" : "#B91C1C"
             }}>
                <strong>{selected === item.answerIndex ? "Correct! 🎉" : "Oops! "}</strong>
                <p style={{ marginTop: "4px", color: "var(--text-main)" }}>{item.explanation}</p>
                {showMarathi && <p style={{ marginTop: "4px", fontSize: "0.85rem", color: "var(--text-light)" }}>Translation help: {item.explanation}</p>}
            </div>
        )}
      </div>
    );
  }

  return null;
}

// --------------------------------------------------------
// The Exam Module
// --------------------------------------------------------
function ExamCenter({ examScores, setExamScores }) {
  const [activeExam, setActiveExam] = useState(null);

  if (activeExam) {
      return <ActiveExam exam={activeExam} goBack={() => setActiveExam(null)} setExamScores={setExamScores} />
  }

  return (
      <div style={{ padding: "24px" }}>
          <h1 style={{ fontSize: "2.2rem", marginBottom: "8px" }}>Quiz Base</h1>
          <p style={{ color: "var(--text-light)", marginBottom: "32px", fontSize: "1.1rem" }}>
              Test your knowledge. Score well to boost your confidence!
          </p>

          {testPapers.map(exam => {
              const prevScore = examScores[exam.id];
              return (
                  <div key={exam.id} className="feed-card" style={{ margin: "0 0 20px 0", cursor: "pointer", transition: "transform 0.2s" }} onClick={() => setActiveExam(exam)}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div>
                              <h3 style={{ fontSize: "1.3rem" }}>{exam.title}</h3>
                              <p style={{ color: "var(--text-light)", fontSize: "0.9rem", marginTop: "4px" }}>{exam.questions.length} Questions</p>
                          </div>
                          {prevScore !== undefined ? (
                              <div style={{ background: "var(--success)", color: "white", padding: "10px", borderRadius: "50%", width: "45px", height: "45px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold" }}>
                                  {prevScore}%
                              </div>
                          ) : (
                              <i className="las la-angle-right" style={{ fontSize: "1.5rem", color: "var(--primary)" }}></i>
                          )}
                      </div>
                  </div>
              )
          })}
      </div>
  )
}

function ActiveExam({ exam, goBack, setExamScores }) {
    const [currentQ, setCurrentQ] = useState(0);
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const [userAnswers, setUserAnswers] = useState([]);

    const handleAnswer = (index) => {
        const newAnswers = [...userAnswers, index];
        setUserAnswers(newAnswers);
        
        if (index === exam.questions[currentQ].answerIndex) {
            setScore(score + 1);
        }
        if (currentQ + 1 < exam.questions.length) {
            setCurrentQ(currentQ + 1);
        } else {
            setIsFinished(true);
            const finalScore = Math.round(((score + (index === exam.questions[currentQ].answerIndex ? 1 : 0)) / exam.questions.length) * 100);
            
            if (finalScore >= 80) confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 } });
            
            // Save Score
            const ms = localStorage.getItem("ragini_scores");
            let parsed = ms ? JSON.parse(ms) : {};
            parsed[exam.id] = finalScore;
            localStorage.setItem("ragini_scores", JSON.stringify(parsed));
            setExamScores(parsed);
        }
    }

    if (isFinished) {
        const finalScore = Math.round((score / exam.questions.length) * 100);
        return (
            <div style={{ padding: "24px", minHeight: "100vh", background: "white", position: "absolute", top: 0, left: 0, right: 0, zIndex: 100, overflowY: "auto", paddingBottom: "100px" }}>
                <div style={{ textAlign: "center", padding: "20px 0" }}>
                    <i className="las la-trophy" style={{ fontSize: "5rem", color: finalScore > 50 ? "var(--warning)" : "var(--text-light)"}}></i>
                    <h1 style={{ fontSize: "2.5rem", margin: "20px 0" }}>{finalScore}% Score</h1>
                    <p style={{ fontSize: "1.2rem", color: "var(--text-main)", marginBottom: "40px" }}>
                        {finalScore === 100 ? "Perfect! Ragini, you are amazing!" : finalScore >= 70 ? "Great job! Keep practicing." : "Good try! Review the daily feed and try again."}
                    </p>
                </div>

                <div style={{ marginBottom: "40px", textAlign: "left" }}>
                    <h2 style={{ fontSize: "1.5rem", marginBottom: "20px", borderBottom: "2px solid #F3F4F6", paddingBottom: "10px" }}>Summary</h2>
                    {exam.questions.map((q, i) => {
                        const isCorrect = userAnswers[i] === q.answerIndex;
                        return (
                            <div key={i} style={{ marginBottom: "16px", padding: "16px", borderRadius: "12px", background: isCorrect ? "#ECFDF5" : "#FEF2F2", border: `1px solid ${isCorrect ? "#A7F3D0" : "#FECACA"}` }}>
                                <p style={{ fontWeight: "bold", marginBottom: "12px", fontSize: "1.1rem" }}>{i + 1}. {q.q}</p>
                                <p style={{ margin: "4px 0", color: isCorrect ? "#047857" : "#B91C1C" }}>
                                    <strong>Your Answer:</strong> {q.options[userAnswers[i]]}
                                </p>
                                {!isCorrect && (
                                    <p style={{ margin: "4px 0", color: "#047857" }}>
                                        <strong>Correct Answer:</strong> {q.options[q.answerIndex]}
                                    </p>
                                )}
                            </div>
                        )
                    })}
                </div>

                <button className="btn-primary" onClick={goBack} style={{ width: "100%" }}>Back to Quizzes</button>
            </div>
        )
    }

    const q = exam.questions[currentQ];
    const progress = ((currentQ) / exam.questions.length) * 100;

    return (
        <div style={{ padding: "24px", minHeight: "80vh", background: "white", position: "absolute", top: 0, left: 0, right: 0, zIndex: 100 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
                <i className="las la-times" style={{ fontSize: "1.8rem", cursor: "pointer" }} onClick={goBack}></i>
                <span style={{ fontWeight: "bold", color: "var(--text-light)" }}>Question {currentQ + 1} of {exam.questions.length}</span>
            </div>
            
            {/* Progress Bar */}
            <div style={{ width: "100%", height: "6px", background: "#F3F4F6", borderRadius: "4px", marginBottom: "32px", overflow: "hidden" }}>
                <div style={{ width: `${progress}%`, height: "100%", background: "var(--primary)", transition: "width 0.3s" }}></div>
            </div>

            <h2 style={{ fontSize: "1.6rem", marginBottom: "32px" }}>{q.q}</h2>

            <div>
                {q.options.map((opt, i) => (
                    <button key={i} className="option-btn" style={{ padding: "18px", marginBottom: "16px" }} onClick={() => handleAnswer(i)}>
                        {opt}
                    </button>
                ))}
            </div>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
