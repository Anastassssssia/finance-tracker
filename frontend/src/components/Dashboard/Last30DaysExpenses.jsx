import React, { useEffect, useState } from 'react';
import { prepareExpendeBarChartData } from '../../utils/helper';
import CustomBarChart from '../Charts/CustomBarChart';

const Last30DaysExpenses = ({data}) => {
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
      const result = prepareExpendeBarChartData(data);
      setChartData(result);

      return () => {};
    }, [data]);

  return (
    <div className="card">
      <div className="card-header">
        <h5>Витрати за останні 30 днів</h5>
      </div>

      <CustomBarChart data={chartData}/>
    </div>
  )
};

export default Last30DaysExpenses;