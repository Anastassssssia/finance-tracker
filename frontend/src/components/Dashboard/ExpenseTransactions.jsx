import React from 'react';
import moment from "moment";
import { LuArrowRight } from 'react-icons/lu';
import TransactionInfoCard from '../Cards/TransactionInfoCard';

const ExpenseTransactions = ({transactions, onSeeMore}) => {
  return (
    <div className="card">
        <div className="card-header">
            <h5>Витрати</h5>

            <button className="btn btn-card" onClick={onSeeMore}>
                Переглянути всі <LuArrowRight className="btn-icon"/>
            </button>
        </div>

        <div className="card-section">
            {transactions?.slice(0,4)?.map((expense) => (
                <TransactionInfoCard
                    key={expense._id}
                    title={expense.category}
                    icon={expense.icon}
                    date={moment(expense.date).format("Do MMM YYYY")}
                    amount={expense.amount}
                    type="expense"
                    hideDeleteBtn
                />
            ))}
        </div>
    </div>
  )
};

export default ExpenseTransactions;