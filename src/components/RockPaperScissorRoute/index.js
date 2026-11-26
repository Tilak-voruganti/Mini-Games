import './index.css'

import {Link} from 'react-router-dom'

import Modal from 'react-modal'

import {BiArrowBack} from 'react-icons/bi'

import {CgClose} from 'react-icons/cg'

import {useState} from 'react'

const gameStateConstants = {
  initial: 'INITIAL',
  activeState: 'ACTIVE',
  wonState: 'WON',
  lossState: 'LOST',
  drawState: 'DRAW',
}

const choicesList = [
  {
    id: 'rock',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rock-image.png',
  },
  {
    id: 'scissor',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/scissor-image.png',
  },
  {
    id: 'paper',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/paper-image.png',
  },
]

const renderRulesItems = itemClassName => (
  <>
    <li className={itemClassName}>
      The game result should be based on user and user opponent choices
    </li>
    <li className={itemClassName}>
      When the user choice is rock and his opponent choice is rock then the
      result will be <span className="span-styling">IT IS DRAW</span>
    </li>
    <li className={itemClassName}>
      When the user choice is paper and his opponent choice is rock then the
      result will be <span className="span-styling">YOU WON</span>
    </li>
    <li className={itemClassName}>
      When the user choice is a scissor and his opponent choice is rock then the
      result will be <span className="span-styling">YOU LOSE</span>
    </li>
    <li className={itemClassName}>
      When the user choice is paper and his opponent choice is paper then the
      result will be <span className="span-styling">IT IS DRAW</span>
    </li>
    <li className={itemClassName}>
      When the user choice is scissors and his opponent choice is paper then the
      result will be <span className="span-styling">YOU WON</span>
    </li>
    <li className={itemClassName}>
      When the user choice is rock and his opponent choice is scissors then the
      result will be <span className="span-styling">YOU WON</span>
    </li>
    <li className={itemClassName}>
      When the user choice is paper and his opponent choice is scissors then the
      result will be <span className="span-styling">YOU LOSE</span>
    </li>
    <li className={itemClassName}>
      When the user choice is scissors and his opponent choice is scissors then
      the result will be <span className="span-styling">IT IS DRAW</span>
    </li>
    <li className={itemClassName}>
      When the result is <span className="span-styling">YOU WON</span>, then the
      count of the score should be incremented by 1
    </li>
    <li className={itemClassName}>
      When the result is <span className="span-styling">IT IS DRAW</span>, then
      the count of the score should be the same
    </li>
    <li className={itemClassName}>
      When the result is <span className="span-styling">YOU LOSE</span>, then
      the count of the score should be decremented by 1.
    </li>
  </>
)

const RockPaperScissorRoute = () => {
  const [gameStatus, setStatus] = useState(gameStateConstants.initial)
  const [score, setScore] = useState(0)
  const [yourOption, setYourOption] = useState({})
  const [computerOption, setComputerOption] = useState({})
  const [modalIsOpen, setModalIsOpen] = useState(false)

  const closeModal = () => {
    setModalIsOpen(false)
  }

  const renderScoreBoard = () => {
    let scoreAltImage = 'Face without mouth'
    if (gameStatus === gameStateConstants.wonState) {
      scoreAltImage = 'Smiling face with star eyes'
    } else if (gameStatus === gameStateConstants.lossState) {
      scoreAltImage = 'Frowning face'
    }

    return (
      <div className="scoreboard-container-styling">
        <h1 className="rps-scoreboard-text-unorderedlist">
          Rock Paper Scissor
        </h1>
        <img
          src="https://res.cloudinary.com/dvptfc0ji/image/upload/v1729669525/Group_7618_wz7w1p.png"
          alt={scoreAltImage}
          className="result-face"
        />
        <div className="score-text-container">
          <p className="score-text">Score</p>
          <p className="score-num">{score}</p>
        </div>
      </div>
    )
  }

  const onPlayAgain = () => {
    setStatus(gameStateConstants.activeState)
    setYourOption({})
    setComputerOption({})
  }

  const renderResultState = (iconUrl, iconAlt, resultText) => (
    <div className="response-container">
      <h1 className="rps-heading-styling">Rock Paper Scissor</h1>
      {renderScoreBoard()}
      <div className="response-status-container-unordered-list">
        <div className="each-response-section">
          <h3 className="player-name">You</h3>
          <img
            src={yourOption.imageUrl}
            alt={yourOption.id}
            className="response-emoji"
          />
        </div>
        <div className="each-response-section">
          <img src={iconUrl} alt={iconAlt} className="response-icon" />
          <p className="response-text">{resultText}</p>
          <button
            type="button"
            className="play-again-button"
            onClick={onPlayAgain}
          >
            Play Again
          </button>
        </div>
        <div className="each-response-section">
          <h3 className="player-name">Opponent</h3>
          <img
            src={computerOption.imageUrl}
            alt={computerOption.id}
            className="response-emoji"
          />
        </div>
      </div>
    </div>
  )

  const renderDrawState = () =>
    renderResultState(
      'https://res.cloudinary.com/dvptfc0ji/image/upload/v1729682268/Emoji_ta4me1.png',
      'draw emoji',
      'IT IS DRAW',
    )

  const renderWonState = () =>
    renderResultState(
      'https://res.cloudinary.com/dvptfc0ji/image/upload/v1729682935/Emoji_1_cplewm.png',
      'won emoji',
      'YOU WON',
    )

  const renderLossState = () =>
    renderResultState(
      'https://res.cloudinary.com/dvptfc0ji/image/upload/v1729683488/Emoji_3_s4c8bv.png',
      'lose emoji',
      'YOU LOSE',
    )

  const onSelectionChoice = eachItem => {
    const yourChoice = eachItem
    setYourOption(yourChoice)
    const generatedChoice =
      choicesList[Math.floor(Math.random() * choicesList.length)]
    setComputerOption(generatedChoice)

    if (yourChoice.id === generatedChoice.id) {
      setStatus(gameStateConstants.drawState)
    } else if (
      (yourChoice.id === 'rock' && generatedChoice.id === 'scissor') ||
      (yourChoice.id === 'scissor' && generatedChoice.id === 'paper') ||
      (yourChoice.id === 'paper' && generatedChoice.id === 'rock')
    ) {
      setStatus(gameStateConstants.wonState)
      setScore(prevScore => prevScore + 1)
    } else {
      setStatus(gameStateConstants.lossState)
      setScore(prevScore => prevScore - 1)
    }
  }

  const onStartGame = () => {
    setStatus(gameStateConstants.activeState)
  }

  const renderInitialState = () => (
    <div className="initial-container">
      <Link to="/" className="rps-link-styling">
        <button type="button" className="rps-back-button-styling">
          <BiArrowBack /> Back
        </button>
      </Link>
      <h1 className="rps-heading-styling">Rock Paper Scissor</h1>
      <img
        src="https://res.cloudinary.com/dvptfc0ji/image/upload/v1729656991/Group_7469_1_rijazz.png"
        alt="rock paper scissor"
        className="rps-image"
      />
      <h1 className="rules-text">Rules</h1>
      <ul className="rps-rules-unordered-styling">
        {renderRulesItems('list-item-styling')}
      </ul>
      <button className="rps-start-button" type="button" onClick={onStartGame}>
        Start playing
      </button>
    </div>
  )

  const renderActiveStateTopSection = () => (
    <div className="rps-back-popup-container">
      <Link to="/" className="rps-active-state-link-styling">
        <button type="button" className="rps-back-button-styling">
          <BiArrowBack /> Back
        </button>
      </Link>
      <button
        type="button"
        className="rps-active-state-rules-button"
        onClick={() => setModalIsOpen(true)}
      >
        Rules
      </button>
      <Modal
        className="rps-popup-rules-container"
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        contentLabel="Rock Paper Scissor Rules"
        overlayClassName="modal-overlay"
      >
        <button
          type="button"
          data-testid="close"
          className="rps-active-rules-close-button"
          onClick={closeModal}
          aria-label="close"
        >
          <CgClose color="#334155" aria-label="close" />
        </button>
        <h1 className="rps-active-state-rules-state">Rules</h1>
        <ul className="rps-rules-unordered-styling">
          {renderRulesItems('rps-active-state-list-item-styling')}
        </ul>
      </Modal>
    </div>
  )

  const renderActiveState = () => (
    <div className="rps-active-state-container">
      {renderActiveStateTopSection()}
      <h1 className="rps-heading-styling">Rock Paper Scissor</h1>
      <h1 className="active-state-lets-pick">Let’s pick</h1>
      {renderScoreBoard()}
      <div className="rps-icons-unordered-list">
        {choicesList.map(eachItem => (
          <button
            data-testid={`${eachItem.id}Button`}
            className="each-icon-button"
            type="button"
            onClick={() => onSelectionChoice(eachItem)}
            key={eachItem.id}
          >
            <img
              src={eachItem.imageUrl}
              alt={eachItem.id}
              className="rps-icons-styling"
            />
          </button>
        ))}
      </div>
    </div>
  )

  const renderRPSgame = () => {
    switch (gameStatus) {
      case gameStateConstants.initial:
        return renderInitialState()
      case gameStateConstants.activeState:
        return renderActiveState()
      case gameStateConstants.drawState:
        return renderDrawState()
      case gameStateConstants.wonState:
        return renderWonState()
      case gameStateConstants.lossState:
        return renderLossState()
      default:
        return null
    }
  }

  return <div className="rps-game-container-bg">{renderRPSgame()}</div>
}

export default RockPaperScissorRoute
