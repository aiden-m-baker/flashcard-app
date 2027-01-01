import * as DeckUtils from "../helpers/DeckUtils";
import { useState } from "react";


//takes the current mapped deck's index as the card question and takes the whole deck 
//as a prop to get another 3 random answers
export default function Question(props: { index: number, card: DeckUtils.Card, deck : DeckUtils.Deck }) {
    //randomize the question to either be the front or back of the card
    const [questionIsFront , setIsFront] = useState<boolean>(Math.floor(Math.random() * 2) === 0);
    let question : string;
    questionIsFront ? question = props.card.frontText : question = props.card.backText;
    const answers = [];

    //puts the correct answer in the answers array (0 = front, 1 = back)
    questionIsFront ? answers.push(props.card.backText) 
    : answers.push(props.card.frontText); 
      setIsFront(false);

      //get the 3 random wrong answer indices
    let wrongAnswers = getRandomAnswers(props.deck, props.index);

    //pushes the wrong answers into the array
    if(questionIsFront){
        for(let i = 0; i < wrongAnswers.length; i++){
            answers.push(props.deck.cards[wrongAnswers[i]].backText);
        }
    }else{
        for(let i = 0; i < wrongAnswers.length; i++){
            answers.push(props.deck.cards[wrongAnswers[i]].frontText);
        }
    }

    //actually maps out the question and make the html for the question and answers
    return(
        <div className="question">
            <h2>{question}</h2>
            <div className="answers">
                {answers.map((answer, index) => (
                    <button key={index} className="button-default">{answer}</button>
                ))}
            </div>
        </div>
    )

}

function getRandomAnswers(deck: DeckUtils.Deck, correctAnswer: number){
    let randomAnswers : number[] = [];
    while(randomAnswers.length < 3){
        let randomIndex = Math.floor(Math.random() * deck.cards.length);
        if(randomIndex !== correctAnswer && !randomAnswers.includes(randomIndex)){
            randomAnswers.push(randomIndex);
        }
    }
    return randomAnswers;
}