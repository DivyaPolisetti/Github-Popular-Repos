// Write your code here
import './index.css'

const LanguageFilterItem = props => {
  const {languageData, isActive, setActiveLanguage} = props
  const {id, language} = languageData

  const buttonClassName = isActive ? 'active-button' : ''

  return (
    <li className="language-filter-item">
      <button
        type="button"
        className={`language-button ${buttonClassName}`}
        onClick={() => setActiveLanguage(id)}
      >
        {language}
      </button>
    </li>
  )
}

export default LanguageFilterItem
