import React from "react";
import { Card } from "react-bootstrap";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { useContext } from "react";
import { StatsContext } from "../contexts/Stats.context";
import { useEffect } from "react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

export default function ComparisionChart() {
  
  const { twoMonthCompStat, twoMonthCompStats } = useContext(StatsContext)
  
  useEffect(() => {
    twoMonthCompStat()
  },[])
  
  // console.log(twoMonthCompStats)
  // DUMMY DATA
  const data = {
    labels: ["Courses", "Orders", "Revenue ($)"],
    datasets: [
      {
        label: "Previous Month",
        data: [twoMonthCompStats?.last_month_courses, twoMonthCompStats?.last_month_orders, twoMonthCompStats?.last_month_revenue],
        backgroundColor: "rgba(38, 83, 103, 0.6)",
        borderRadius: 8,
      },
      {
        label: "Current Month",
        data: [twoMonthCompStats?.current_month_courses, twoMonthCompStats?.current_month_orders, twoMonthCompStats?.current_month_revenue],
        backgroundColor: "rgba(143, 101, 59, 0.7)",
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <Card className="adminChart_card shadow-sm">
      <Card.Header className="adminChart_header">
        Monthly Comparison Overview
      </Card.Header>
      <Card.Body>
        <Bar data={data} options={options} />
      </Card.Body>
    </Card>
  );
}
