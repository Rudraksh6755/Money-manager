import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import MoneyDetails from '../MoneyDetails'
import TransactionItem from '../TransactionItem'
import './index.css'

const transactionTypeOptions = [
  {optionId: 'INCOME', displayText: 'Income'},
  {optionId: 'EXPENSES', displayText: 'Expenses'},
]

class MoneyManager extends Component {
  state = {
    titleInput: '',
    amountInput: '',
    typeInput: transactionTypeOptions[0].optionId,
    transactionsList: [],
  }

  onChangeTitle = event => {
    this.setState({titleInput: event.target.value})
  }

  onChangeAmount = event => {
    this.setState({amountInput: event.target.value})
  }

  onChangeType = event => {
    this.setState({typeInput: event.target.value})
  }

  onAddTransaction = event => {
    event.preventDefault()
    const {titleInput, amountInput, typeInput} = this.state
    if (titleInput === '' || amountInput === '') return

    const newTransaction = {
      id: uuidv4(),
      title: titleInput,
      amount: parseInt(amountInput), // ✅ parse here
      type: typeInput,
    }

    this.setState(prevState => ({
      transactionsList: [...prevState.transactionsList, newTransaction],
      titleInput: '',
      amountInput: '',
      typeInput: transactionTypeOptions[0].optionId,
    }))
  }

  deleteTransaction = id => {
    this.setState(prevState => ({
      transactionsList: prevState.transactionsList.filter(
        each => each.id !== id,
      ),
    }))
  }

  getIncome = () => {
    const {transactionsList} = this.state
    return transactionsList
      .filter(each => each.type === 'INCOME')
      .reduce((acc, each) => acc + each.amount, 0)
  }

  getExpenses = () => {
    const {transactionsList} = this.state
    return transactionsList
      .filter(each => each.type === 'EXPENSES')
      .reduce((acc, each) => acc + each.amount, 0)
  }

  render() {
    const {titleInput, amountInput, typeInput, transactionsList} = this.state
    const income = this.getIncome()
    const expenses = this.getExpenses()
    const balance = income - expenses

    return (
      <div className="app-container">
        <div className="money-manager-container">
          <div className="header-container">
            <h1>Hi, Rudraksh</h1>
            <p>Welcome back to your Money Manager</p>
          </div>

          <MoneyDetails balance={balance} income={income} expenses={expenses} />

          <div className="transaction-container">
            <form className="form-container" onSubmit={this.onAddTransaction}>
              <h1>Add Transaction</h1>

              <label htmlFor="title">TITLE</label>
              <input
                id="title"
                type="text"
                value={titleInput}
                onChange={this.onChangeTitle}
              />

              <label htmlFor="amount">AMOUNT</label>
              <input
                id="amount"
                type="text"
                value={amountInput}
                onChange={this.onChangeAmount}
              />

              <label htmlFor="type">TYPE</label>
              <select id="type" value={typeInput} onChange={this.onChangeType}>
                {transactionTypeOptions.map(each => (
                  <option key={each.optionId} value={each.optionId}>
                    {each.displayText}
                  </option>
                ))}
              </select>

              <button type="submit" className="add-button">
                Add
              </button>
            </form>

            <div className="history-container">
              <h1>History</h1>
              <ul className="transactions-list">
                <li className="history-header">
                  <p>Title</p>
                  <p>Amount</p>
                  <p>Type</p>
                </li>
                {transactionsList.map(each => (
                  <TransactionItem
                    key={each.id}
                    transactionDetails={each}
                    deleteTransaction={this.deleteTransaction}
                  />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default MoneyManager
