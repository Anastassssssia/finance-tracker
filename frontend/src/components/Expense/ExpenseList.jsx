import React from 'react';
import moment from "moment";
import { LuDownload } from 'react-icons/lu';
import TransactionInfoCard from '../Cards/TransactionInfoCard';

const ExpenseList = ({transactions, onDelete, onDownload}) => {
  return (
    <div className="card">
        <div className="card-header">
            <h5>Усі витрати</h5>

            <button className="btn btn-card" onClick={onDownload}>
                <LuDownload className="btn-icon"/> Завантажити
            </button>
        </div>

        <div className="card-section expense">
            {transactions?.map((expense) => (
                <TransactionInfoCard
                    key={expense._id}
                    title={expense.category}
                    icon={expense.icon}
                    date={moment(expense.date).format("Do MMM YYYY")}
                    amount={expense.amount}
                    type="expense"
                    onDelete={() => onDelete(expense._id)}
                />
            ))}
        </div>
    </div>
  )
};

export default ExpenseList;