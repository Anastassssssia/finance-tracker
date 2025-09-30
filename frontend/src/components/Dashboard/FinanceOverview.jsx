import React from 'react';
import CustomPieChart from '../Charts/CustomPieChart';

const COLORS = ['#875CF5', '#FA2C37', '#FF6900'];

const FinanceOverview = ({totalBalance, totalIncome, totalExpense}) => {
    const balanceData = [
        {name: 'Загальний баланс', amount: totalBalance},
        {name: 'Загальні витрати', amount: totalExpense},
        {name: 'Загальний дохід', amount: totalIncome},
    ];
  return (
    <div className="card">
        <div className="card-header">
            <h5>Фінансовий огляд</h5>
        </div>

        <CustomPieChart
            data={balanceData}
            label="Загальний баланс"
            totalAmount={`${totalBalance.toLocaleString('uk-UA')} грн`}

            colors={COLORS}
            showTextAnchor
        />
    </div>
  )
};

export default FinanceOverview;