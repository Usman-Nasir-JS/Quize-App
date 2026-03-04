import "./App.css";
import axios from "axios";
import { useEffect, useState } from "react";

function App() {

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState("");
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);

  const [showResult, setShowResult] = useState(false);


  useEffect(() => {
    
    axios("https://the-trivia-api.com/v2/questions?limit=10")
    
    .then((res) => {
      setQuestions(res.data);
    })
    
    .catch((err) => console.log(err));
  
  }, []);


  // /* Shuffle only when question changes */
  
  useEffect(() => {
    
    if (questions.length > 0) {
    
      const shuffled = [

        ...questions[current].incorrectAnswers,
        questions[current].correctAnswer,
    
      ].sort(() => Math.random() - 0.5);

      setAnswers(shuffled);
      setSelected("");
    }

  }, [current, questions]);

  function handleNext() {
    
    if (!selected) return;

    if (selected === questions[current].correctAnswer) {
      setScore(score + 1);
    }

    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } 
    else {
      setShowResult(true);
    }
  
  }

  if (questions.length === 0) {
  
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-3xl font-bold">
        Loading Questions...!
      </div>
    );
 
  }

  if (showResult) {
  
    const wrong = questions.length - score;

    return (
  
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-indigo-700 p-4">
        
        <div className="bg-white/20 backdrop-blur-xl p-10 rounded-3xl shadow-2xl text-center text-white w-full max-w-lg">
          
          <h1 className="text-4xl font-bold mb-6">Quiz Completed 🎉</h1>

          <p className="text-xl mb-2 text-green-500 font-mono">Correct: {score}</p>
          <p className="text-xl mb-6 text-red-500 font-mono">Wrong: {wrong}</p>

          {score >= wrong ? (
          
            <p className="text-green-200 font-semibold text-lg">
              🌍 Congratulations! You did amazing!
            </p>
          
          ) : (
            
            <p className="text-yellow-200 font-semibold text-lg">
              💪 Keep Practicing Champion!
            </p>
          
          )}

          <button
            onClick={() => window.location.reload()}
            
            className="mt-8 bg-white text-indigo-700 font-bold px-8 py-3 rounded-xl hover:scale-105 transition"
          >
            Restart Quiz
          </button>
        
        </div>
      
      </div>
    
    );
  
  }

  return (
    
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700 p-4">
      
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl p-8 transition-all duration-500">

        <div className="flex justify-between items-center mb-6">

          <h1 className="text-2xl font-bold text-gray-800">
            Question {current + 1}
          </h1>
          
          <span className="bg-indigo-600 text-white px-4 py-1 rounded-full text-sm">
            {current + 1} / {questions.length}
          </span>
        
        </div>

        <h2 className="text-xl font-semibold mb-6 text-gray-700">
          {questions[current].question.text}
        </h2>

        <div className="space-y-4">
        
          {answers.map((item, index) => {

            const optionLabels = ["A", "B", "C", "D"];

            return (
              <label
                key={index}
                className={`block p-4 border-2 rounded-xl cursor-pointer transition-all duration-300
                ${
                  selected === item
                    ? "bg-indigo-600 text-white border-indigo-600 scale-105 shadow-lg"
                    : "hover:bg-indigo-50 border-gray-200"
                }`}
              >
                <input
                  type="radio"
                  name="choice"
                  value={item}
                  checked={selected === item}
                  onChange={(e) => setSelected(e.target.value)}
                  className="hidden"
                />

                <span className="font-bold mr-2">
                  {optionLabels[index]}.
                </span>
              
                {item}
              </label>
            );
          })}

        </div>

        <button
          onClick={handleNext}

          disabled={!selected}
          
          className={`mt-8 w-full py-3 rounded-xl text-white font-bold transition-all duration-300 cursor-pointer
          ${
            selected
              ? "bg-indigo-600 hover:bg-indigo-700 hover:scale-105"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          {current === questions.length - 1
            ? "Finish Quiz"
            : "Next Question"
          }
        
        </button>

      </div>
    
    </div>
  
  );

}

export default App;
