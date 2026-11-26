import {Component} from 'react'
import {Link} from 'react-router-dom'
import {BiArrowBack} from 'react-icons/bi'
import './index.css'
import Cell from '../MemoryMatrixCell'
import MemoryMatrixRulesPopup from '../MemoryMatrixRulesModal'
import MemoryMatrixProgressBar from '../MemoryMatrixResultsPage'

class MemoryMatrixGame extends Component {
  constructor(props) {
    super(props)
    this.state = {
      level: 0,
      gridSize: 3,
      array: [],
      clickedCellsCount: 0,
      showResults: false,
      roundKey: 0,
    }
    this.timerId = null
  }

  componentDidMount() {
    this.startLevel(0)
  }

  componentWillUnmount() {
    clearTimeout(this.timerId)
  }

  startLevel = levelIndex => {
    clearTimeout(this.timerId)
    const gridSize = levelIndex + 3
    const totalCells = gridSize * gridSize

    const randomIndices = new Set()
    while (randomIndices.size < gridSize) {
      randomIndices.add(Math.floor(Math.random() * totalCells))
    }

    const currentLevelGridCells = Array.from(
      {length: totalCells},
      (_, idx) => ({
        id: `${levelIndex}-${idx}-${Math.random()}`,
        isHidden: randomIndices.has(idx),
        isClicked: false,
      }),
    )

    this.setState(prevState => ({
      level: levelIndex,
      gridSize,
      array: currentLevelGridCells,
      clickedCellsCount: 0,
      showResults: false,
      roundKey: prevState.roundKey + 1,
    }))

    // N seconds to memorize + N seconds to click
    this.timerId = setTimeout(() => {
      this.setState({showResults: true})
    }, gridSize * 2000)
  }

  onClickPlayAgain = () => {
    this.startLevel(0)
  }

  handleCellClick = index => {
    const {array, gridSize, clickedCellsCount, level} = this.state
    const targetCell = array[index]

    if (!targetCell || targetCell.isClicked) {
      return
    }

    const updatedArray = array.map((cell, idx) =>
      idx === index ? {...cell, isClicked: true} : cell,
    )

    if (targetCell.isHidden) {
      const nextClickedCount = clickedCellsCount + 1
      if (nextClickedCount === gridSize) {
        const nextLevel = level + 1
        if (nextLevel >= 15) {
          clearTimeout(this.timerId)
          this.setState({
            level: 15,
            array: updatedArray,
            clickedCellsCount: nextClickedCount,
            showResults: true,
          })
        } else {
          this.startLevel(nextLevel)
        }
      } else {
        this.setState({
          array: updatedArray,
          clickedCellsCount: nextClickedCount,
        })
      }
    } else {
      clearTimeout(this.timerId)
      this.setState({
        array: updatedArray,
        showResults: true,
      })
    }
  }

  render() {
    const {array, level, showResults, gridSize, roundKey} = this.state

    return showResults ? (
      <MemoryMatrixProgressBar
        level={level}
        onClickPlayAgain={this.onClickPlayAgain}
      />
    ) : (
      <div className="memory-matrix-bg">
        <div className="buttons-container">
          <Link to="/">
            <button className="back-btn" type="button">
              <BiArrowBack color="#ffffff" />
              <p>Back</p>
            </button>
          </Link>
          <MemoryMatrixRulesPopup />
        </div>
        <h1 className="memory-matrix-heading">Memory Matrix</h1>
        <p className="level-heading">Level - {level + 1}</p>
        <ul
          className="grid"
          style={{gridTemplateColumns: `repeat(${gridSize}, 1fr)`}}
        >
          {array.map((cell, index) => (
            <Cell
              key={`${roundKey}-${cell.id}`}
              isHidden={cell.isHidden}
              isClicked={cell.isClicked}
              onClick={() => this.handleCellClick(index)}
              hiddenCellsDisplayTime={gridSize * 1000}
            />
          ))}
        </ul>
      </div>
    )
  }
}

export default MemoryMatrixGame
