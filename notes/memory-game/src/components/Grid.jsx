import {useState, useEffect} from 'react'
import cx from 'classnames'
/* Ask the question you have been asked every week: whose business is it whether this card is face up?
 Not the card's. The Grid needs to know, 
 because two cards have to be compared with each other.

So the CSS stops using :hover and gets a plain .flipped class, 
and Card takes two props: flipped, which it displays, and handleChoice, which it calls. 
Value down, event up — the same shape as the Dropdown and the SearchBar.*/

import Card from './Card'
//import Bilbo from '../assets/bilbo-baggins.png'
//import Cameron from '../assets/cameron-poe.png'
//import Nikki from '../assets/nikki-cage.png'
//import Pollux from '../assets/pollux-troy.png'

import card1 from '../assets/1.JPG'
import card2 from '../assets/2.JPG'
import card3 from '../assets/3.JPG'
import card4 from '../assets/4.JPG'

// Four images. A real game needs eight cards -- two of each -- in a random
// order, which is the first thing we do in class.
const cardImages = [{src: card1}, {src: card2}, {src: card3}, {src: card4}]

const Grid = () => {

  const [cards, setCards] = useState([])
  const [choice1, setChoice1] = useState(null)
  const [choice2, setChoice2] = useState(null)
  const [turns, setTurns] = useState(0)
  const [disabled, setDisabled] = useState(false)
 
  const [bestScore, setBestScore] = useState(null)

  const [won, setWon] = useState(false)

  const shuffleCards = () => {
    // Create a new array with two copies of each card
    const shuffled = [...cardImages, ...cardImages]
     // sort calls this for pairs of an itme, negative leaves them alone
    // positive swaps them.
    .sort(() => Math.random() - 0.5 )// Shuffle the array randomly
    // half the time positive, half the time negative, so the sort order is random
    // every card needs its own card component with a unique ID
    // 2 of each image -> src can no longer be used as a unique key
    .map((card) => ({...card, id: crypto.randomUUID()})) // Add a unique ID to each card

    setCards(shuffled)
    setTurns(0)
    setWon(false)
  
  }
  

   

  const handleChoice = (card) => {
    if (disabled || card == choice1 || card.matched) {
      return
    }
    // if there is no choice1, set it to the card, otherwise set choice2 to the card
  
    // THIS DOES NOT WORK. Read the console before you believe me.
    // setChoiceTwo above does not change choiceTwo on this line -- state
    // updates are queued, and this function keeps the values it started with.
    if (choice1 && choice2) {
      console.log('comparing', choice1.src, choice2.src)
    }
    
  }
  const resetTurn = () => {
    setChoice1(null)
    setChoice2(null)
    setTurns(prevTurns => prevTurns + 1)

    setDisabled(false)
  }


  //second useEffect: check for win condition
  //checks whenever a pair is matched
  // cards.length > 0 is a guard against running this on the first render, when cards is empty
  useEffect(() => {
    if (cards.length > 0 && cards.every(card => card.matched)) {
      setWon(true)
    }
  }, [cards])

  useEffect(() => {
    if(won){
      if (bestScore === null || turns < bestScore){
        setBestScore(turns)
      }
    }
  }, [won])

  // [choiceOne, choiceTwo] = run this AFTER a render in which either of them
  // changed. By then the new values really are in state, so we can compare.
  useEffect(() => {
    if (choice1 && choice2) {
      // deep equals to compare the two objects, not just the references
      if (choice1.src === choice2.src) {
        console.log('match!')

        setCards((prevCards) => {
          return prevCards.map((card) => {
            if (card.src === choiceOne.src) {
              return {...card, matched: true}
            }
            return card
          })
        })
        resetTurn() // if they match, reset choices to null 


      } else {
        console.log('no match')
        // resetTurn() if they don't match, reset choices to null so the user can see the second card
        // without the wait, the pair is compared and reset before the 0.6s
        // flip has finished -- nobody ever sees the second card
        setTimeout(() => resetTurn(), 1200) // wraps the reset turn
      }
    }
  }, [choice1, choice2])
  // after any render where choice 1 or choice 2 changes which will make the comparison 
  // based on current correct values in state


  useEffect(() => {
    //after any render where choiceOne or choiceTwo changed, run this. 
    // By then the new values really are in state, so the comparison is correct.
    if (choice1 && choice2) {
      setDisabled(true)
      if (choice1.src === choice2.src) {
      // Do something when both choices are made
      //console.log('comparing', choice1.src, choice2.src)

    
        setCards(prevCards => {
          // never edit cards directly, make a copy and use the setter to reassign
         return prevCards.map(card => {
            if (card.src == choice1.src){
              return {...card, matched: true}
            }
            return card
          })
        })
        resetTurn()
      }
      else{
        // without wait, the pair is compared and rerendered before viewer can see
        //no one sees the flip 
        setTimeout(() => resetTurn(), 1200)
      }
    }
  }, [choice1, choice2] )// runs after any render where choiceOne or choiceTwo changed)
  return (
    <>
    <button onClick={shuffleCards} className="bg-blue-900 hover:bg-blue-700 text-white uppercase py-4 px-8 rounded-lg mb-6">
      New Game
    </button>


    <p className="text-lg font-bold mb-4">Turns: {turns}</p>
    <p className="text-lg font-bold mb-4">Best Score: {bestScore}</p>

    <div className="grid grid-cols-4 gap-4 max-w-3xl">
      {cards.map((card) => (
        <Card key={card.id} card={card} handleChoice={handleChoice} 
        flipped= {card === choice1 || card === choice2 || card.matched} />
      ))}
    </div>
    {won && (
      <p className="text-2xl font-bold text-green-500 mb-4">
        You won in {turns} turns!
      </p>
    )}
    </>
  )
}

export default Grid
