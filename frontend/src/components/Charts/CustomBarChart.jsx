import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Cell,
} from 'recharts';

const CustomBarChart = ({data}) => {
    //Function to alternate colors
  const getBarColor = (index) => {
    return index % 2 === 0 ? "#875cf5" : "#cfbefb";
  };

  const CustomTooltip = ({active, payload}) => {
    if(active && payload && payload.length) {
        return (
            <div className="custom-tooltip">
                <p className="tooltip-title">{payload[0].payload.category}</p>
                <p className="tooltip-content">
                    Сума: <span className="amount">{payload[0].payload.amount.toLocaleString('uk-UA')} грн</span>
                </p>
            </div>
        );
    }
    return null;
  };

  return (
    <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
                <CartesianGrid stroke="none"/>
                <XAxis dataKey="month" tick={{fontSize:12, fill: "#555"}} stroke="none"/>
                <YAxis tick={{fontSize:12, fill: "#555"}} stroke="none"/>

                <Tooltip content={CustomTooltip} />

                <Bar
                    dataKey="amount"
                    fill="#FF8042"
                    radius={[10, 10, 0, 0]}
                    activeDot={{r: 8, fill: "yellow"}}
                    activeStyle={{fill: "green"}}
                >
                    {data.map((entry, index) => (
                        <Cell key={index} fill={getBarColor(index)}/>
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    </div>
  )
};

export default CustomBarChart;