import { useCallback, useState } from "react";
import QUESTIONS from '../questions'
import Question from "./Question";
import Summary from "./Summary";
export default function Quiz() {
    
    const [userAnswers, setUserAnswers] = useState([]);
    const activeQuestionIndex = userAnswers.length 



    const quizIsComplete = activeQuestionIndex === QUESTIONS.length;
    const handleSelectedAnswer = useCallback(function handleSelectedAnswer(selectedAnswer) {
        setUserAnswers((prev) => [...prev, selectedAnswer]);
    }, [])

    const handleSkipAnswer = useCallback(() => handleSelectedAnswer(null), [handleSelectedAnswer]);

    if (quizIsComplete) {
        return (
          <Summary userAnswers={userAnswers}></Summary>
        )
    }
     
    return (
        <div id="quiz">
            <Question
             key={activeQuestionIndex}
             index={activeQuestionIndex}
            onSelectAnswer={handleSelectedAnswer}
            onSkipAnswer={handleSkipAnswer}
            />
            </div>

    )
}