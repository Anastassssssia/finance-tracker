import React, { useEffect, useState } from 'react';
import { LuPlus } from 'react-icons/lu';
import CustomBarChart from '../Charts/CustomBarChart';
import { prepareIncomeBarChartData } from '../../utils/helper';

const IncomeOverview = ({transactions, onAddIncome}) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const result = prepareIncomeBarChartData(transactions);
    setChartData(result);

    return () => {};
  }, [transactions]);

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h5>Огляд доходів</h5>
          <p>
            Відстежуйте свої заробітки з часом та аналізуйте тенденції доходів.
          </p>
        </div>

        <button className="btn btn-add" onClick={onAddIncome}>
          <LuPlus className="btn-icon"/>
          Додати дохід
        </button>
      </div>

      <div className="card-section">
        <CustomBarChart data={chartData} />
      </div>
    </div>
  )
};

export default IncomeOverview;