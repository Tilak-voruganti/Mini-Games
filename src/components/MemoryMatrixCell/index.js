import {Component} from 'react'
import './index.css'

class Cell extends Component {
  constructor(props) {
    super(props)
    this.state = {
      shouldShowHiddenCells: true,
    }
    this.timerId = null
  }

  componentDidMount() {
    const {hiddenCellsDisplayTime} = this.props
    this.timerId = setTimeout(() => {
      this.setState({shouldShowHiddenCells: false})
    }, hiddenCellsDisplayTime)
  }

  componentWillUnmount() {
    clearTimeout(this.timerId)
  }

  render() {
    const {isHidden, isClicked, onClick} = this.props
    const {shouldShowHiddenCells} = this.state
    const cellStyle = {}
    let dataTestid = 'notHighlighted'

    if (isClicked) {
      cellStyle.backgroundColor = isHidden ? '#467aff' : '#ef4444'
    }

    if (isHidden) {
      dataTestid = 'highlighted'
    }

    return (
      <li>
        <button
          className={`cell ${
            isHidden && shouldShowHiddenCells ? 'highlighted' : ''
          }`}
          data-testid={dataTestid}
          style={cellStyle}
          disabled={shouldShowHiddenCells}
          onClick={onClick}
          tabIndex={0}
          type="button"
        >
          {null}
        </button>
      </li>
    )
  }
}

export default Cell
