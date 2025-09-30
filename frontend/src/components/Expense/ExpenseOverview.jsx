import React, { useEffect, useState } from 'react';
import { LuPlus } from 'react-icons/lu';
import { prepareExpenseLineChartData } from '../../utils/helper';
import CustomLineChart from '../Charts/CustomLineChart';

const ExpenseOverview = ({transactions, onExpenseIncome}) => {
  const [chartData, setChartData] = useState([]);
  useEffect(() => {
    const result = prepareExpenseLineChartData(transactions);
    setChartData(result);

    return () => {};
  }, [transactions]);

  return (
    <div className="card">
        <div className="card-header">
            <div>
                <h5>Огляд витрат</h5>
                <p>
                  Відстежуйте динаміку ваших витрат та зрозумійте, на що витрачаються кошти.
                </p>
            </div>

            <button className="btn btn-add" onClick={onExpenseIncome}>
                <LuPlus className="btn-icon"/>
                Додати витрату
            </button>
        </div>

        <div className="card-section">
            <CustomLineChart data={chartData}/>
        </div>
    </div>
  )
};

export default ExpenseOverview;