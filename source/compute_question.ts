// ==============================================================
// user config
// ==============================================================
const appName: string = "Daily Math";
const array_round_number: number[] = [5, 10, 20, 25, 30, 35, 40];
const array_operation: string[] = ["+", "-", "×", "÷"];
let user_round_number: number = 20;
const max_number_in_question: number = 11;
// ==============================================================
// varaible
// ==============================================================
let total_score: number = 0;
const max_num_operation: number = array_operation.length;

let question_num_digit_1: number = 0;
let question_num_digit_2: number = 0;
let question_num_digit_3: number = 0;

let question_oper_1: string = "";
let question_oper_2: string = "";
let question_answer: number = 0;
// ==============================================================
// function
// ==============================================================
// random number
function random_num(max_num: number): number {
    return Math.floor(Math.random() * max_num) + 1;
}
// ==============================================================
// transform number
function operate_num(operator: string,num1: number,num2: number): number {
    return (
        operator === "+" ? num1 + num2 :
        operator === "-" ? num1 - num2 :
        operator === "×" ? num1 * num2 :
        operator === "÷" ? num1 / num2 :
        NaN
    );
}
// ==============================================================
// calculate answer
function calculate_answer(num1: number,oper1: string,num2: number,oper2: string,num3: number): number {
    // First operator is × or ÷
    if (oper1 === "×" || oper1 === "÷") {
        let cal_1: number = operate_num(oper1, num1, num2);
        let cal_2: number = operate_num(oper2, cal_1, num3);
        return cal_2;
    }
    // Second operator is × or ÷
    else if (oper2 === "×" || oper2 === "÷") {
        let cal_1: number = operate_num(oper2, num2, num3);
        let cal_2: number = operate_num(oper1, num1, cal_1);
        return cal_2;
    }

    // Both operators are + or -
    else {
        let cal_1: number = operate_num(oper1, num1, num2);
        let cal_2: number = operate_num(oper2, cal_1, num3);
        return cal_2;
    }
}
// ============================================================== 
// generate question
function compute_question(): void {
    while (true) {

        question_num_digit_1 = random_num(max_number_in_question);
        question_num_digit_2 = random_num(max_number_in_question);
        question_num_digit_3 = random_num(max_number_in_question);

        question_oper_1 = array_operation[random_num(max_num_operation) - 1];
        question_oper_2 = array_operation[random_num(max_num_operation) - 1];

        question_answer = calculate_answer(question_num_digit_1,question_oper_1,question_num_digit_2,question_oper_2,question_num_digit_3);

        if (
            question_answer >= 1 &&
            question_answer <= 25 &&
            Number.isInteger(question_answer)
        ) {
            break;
        }
    }
}
// ============================================================== 
// display question
function display_question(num1: number,oper1: string,num2: number,oper2: string,num3: number
): string {

    let result: string;
    // First operator is × or ÷
    if (oper1 === "×" || oper1 === "÷") {
        result = `(${num1} ${oper1} ${num2}) ${oper2} ${num3}`;
    }
    // Second operator is × or ÷
    else if (oper2 === "×" || oper2 === "÷") {
        result = `${num1} ${oper1} (${num2} ${oper2} ${num3})`;
    }
    // Both operators are + or -
    else {
        result = `${num1} ${oper1} ${num2} ${oper2} ${num3}`;
    }
    return result;
}
// ============================================================== 
// execute
// ============================================================== 

function send_question_answer(): {question:string,answer:number}{
    compute_question();
    let quesion_string:string = display_question(question_num_digit_1,question_oper_1,question_num_digit_2,question_oper_2,question_num_digit_3);
    return {
        question:quesion_string,
        answer:question_answer
    };
}// ============================================================== 
// export param
// ============================================================== 
export { appName, user_round_number, total_score, send_question_answer };