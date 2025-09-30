import React from 'react';
import moment from "moment";
import { LuDownload } from 'react-icons/lu';
import TransactionInfoCard from '../Cards/TransactionInfoCard';

const IncomeList = ({transactions, onDelete, onDownload}) => {
  return (
    <div className="card">
        <div className="card-header">
            <h5>Джерела доходу</h5>

            <button className="btn btn-card" onClick={onDownload}>
                <LuDownload className="btn-icon"/> Завантажити
            </button>
        </div>

        <div className="card-section">
            {transactions?.map((income) => (
                <TransactionInfoCard
                    key={income._id}
                    title={income.source}
                    icon={income.icon}
                    date={moment(income.date).format("Do MMM YYYY")}
                    amount={income.amount}
                    type="income"
                    onDelete={() => onDelete(income._id)}
                />
            ))}
        </div>
    </div>
  )
};

export default IncomeList;