import React, { useEffect, useState } from 'react';
import CustomPieChart from '../Charts/CustomPieChart';

const COLORS = ['#875CF5', '#FA2C37', '#FF6900', '#4F39F6'];

const RecentIncomeWithChart = ({data, totalIncome}) => {
  const [chartData, setChartData] = useState([]);

  const prepareChartData = () => {
    const dataArr = data?.map((item) => ({
        name: item?.source,
        amount: item?.amount,
    }));

    setChartData(dataArr);
  };

  useEffect(() => {
    prepareChartData();

    return () => {};
  }, [data]);

  return (
    <div className="card">
      <div className="card-header">
        <h5>Дохід за останні 60 днів</h5>
      </div>

      <CustomPieChart
          data={chartData}
          label="Загальний дохід"
          totalAmount={`${totalIncome.toLocaleString('uk-UA')} грн`}
          showTextAnchor
          colors={COLORS}
      />
    </div>
  )
};

export default RecentIncomeWithChart;