import { useRef, useEffect } from "react";
import Chart from "chart.js/auto";

function App() {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");

    const chart = new Chart(ctx, {
      type: "line",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
          {
            label: "Marketing Spend",
            data: [12, 15, 14, 18, 20, 22],
            borderColor: "rgba(59, 130, 246, 1)",
            backgroundColor: "rgba(59, 130, 246, 0.15)",
            tension: 0.4,
            fill: true,
          },
          {
            label: "Revenue",
            data: [30, 40, 38, 50, 55, 65],
            borderColor: "rgba(16, 185, 129, 1)",
            backgroundColor: "rgba(16, 185, 129, 0.1)",
            tension: 0.4,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: "index",
          intersect: false,
        },
        plugins: {
          title: {
            display: true,
            text: "Marketing vs Revenue (k$)",
          },
          legend: {
            position: "bottom",
            labels: {
              usePointStyle: true,
              boxWidth: 8,
              color: "#374151",
              font: { size: 12 },
            },
          },
          tooltip: {
            backgroundColor: "#111827",
            borderColor: "#4b5563",
            borderWidth: 1,
            titleFont: { size: 14, weight: "bold" },
            bodyFont: { size: 12 },
            padding: 10,
            callbacks: {
              title: (items) => {
                const label = items[0].label;
                return `Month: ${label}`;
              },
              label: (context) => {
                const value = context.parsed.y;
                return `${context.dataset.label}: $${value}k`;
              },
              footer: (items) => {
                const total = items.reduce(
                  (sum, item) => sum + item.parsed.y,
                  0
                );
                return `Total: $${total}k`;
              },
            },
          },
        },
        scales: {
          x: {
            ticks: { color: "#4b5563" },
            grid: { display: false },
          },
          y: {
            ticks: { color: "#4b5563" },
            grid: { color: "rgba(156, 163, 175, 0.25)" },
            beginAtZero: true,
          },
        },
      },
    });

    chartRef.current = chart;
    return () => chart.destroy();
  }, []);

  return (
    <div style={{ maxWidth: 800, margin: "40px auto" }}>
      <div style={{ height: 420 }}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}

export default App;
