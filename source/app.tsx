import {
    appName,
    user_round_number,
    total_score,
    send_question_answer
} from "./compute_question";

function App() {

    const question_data = send_question_answer();

    return (
        <div>
            <h1>{appName}</h1>
            <p>Total round: {user_round_number}</p>
            <p>Total score: {total_score}</p>

            <h2>{question_data.question}</h2>
            <p>Answer: {question_data.answer}</p>
        </div>
    );
}

export default App;