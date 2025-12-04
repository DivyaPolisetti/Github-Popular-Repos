// Write your code here
import './index.css'

const RepositoryItem = props => {
  const {repoDetails} = props
  const {name, starsCount, forksCount, issuesCount, avatarUrl} = repoDetails

  return (
    <li className="repository-container">
      <img src={avatarUrl} className="avatar" alt={name} />
      <h1 className="heading">{name}</h1>
      <div>
        <div className="count-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/stars-count-img.png"
            className="icon"
            alt="stars"
          />
          <p className="count-data">{starsCount} stars</p>
        </div>
        <div className="count-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/forks-count-img.png"
            className="icon"
            alt="forks"
          />
          <p className="count-data">{forksCount} forks</p>
        </div>
        <div className="count-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/issues-count-img.png"
            className="icon"
            alt="open issues"
          />
          <p className="count-data">{issuesCount} open issues</p>
        </div>
      </div>
    </li>
  )
}

export default RepositoryItem
