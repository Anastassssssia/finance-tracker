import React from 'react';
import { LuArrowRight } from 'react-icons/lu';
import TransactionInfoCard from '../Cards/TransactionInfoCard';
import moment from 'moment';

const RecentIncome = ({transactions, onSeeMore}) => {
  return (
    <div className="card">
        <div className="card-header">
            <h5>Дохід</h5>

            <button className="btn btn-card" onClick={onSeeMore}>
                Переглянути всі <LuArrowRight className="btn-icon"/>
            </button>
        </div>

        <div className="card-section">
            {transactions?.slice(0,5)?.map((item) => (
                <TransactionInfoCard
                    key={item._id}
                    title={item.source}
                    icon={item.icon}
                    date={moment(item.date).format("Do MMM YYYY")}
                    amount={item.amount}
                    type="income"
                    hideDeleteBtn
                />
            ))}
        </div>
    </div>
  );
};

export default RecentIncome;