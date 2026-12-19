import styles from './Card.module.css'
import cx from 'classnames'
import CardPattern from '../assets/19.JPG'

// The card knows how one card LOOKS. It does not know the rules of the game,
// and by the end of class it still will not.
const Card = (props) => {
  const {card, handleChoice, flipped} = props

  const handleClick = () => {
    // the card itself does not decide whether the card is flipped
    // it reports the click to the parent, which will decide whether to flip it or not
    handleChoice(card)
  }

  return (
    <div className={styles.card}>
      <div 
      className={cx(styles.inner, {[styles.flipped] : flipped})} onClick={handleClick}>
        <div className={styles.front}>
          <img src={CardPattern} alt="" />
        </div>
        <div className={styles.back}>
          <img src={card.src} alt="" />
        </div>
      </div>
    </div>
  )
}

export default Card
