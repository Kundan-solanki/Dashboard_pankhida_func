// import React, { useEffect, useState } from "react";
// import { Doughnut, Line, Bar } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   ArcElement,
//   Tooltip,
//   Legend,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   BarElement,
// } from "chart.js";
// import axios from "axios";
// import "./LiveFeed.css";


// ChartJS.register(
//   ArcElement,
//   Tooltip,
//   Legend,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   BarElement
// );

// // Replace with your actual API URL
// const API_URL = "https://api.example.com/live-dashboard-data";

// // Optional live data fetcher
// const fetchLiveData = async () => {
//   try {
//     const response = await axios.get(API_URL);
//     return response.data;
//   } catch (error) {
//     console.error("Error fetching data:", error);
//     return null;
//   }
// };

// const App = () => {
//   const [liveData, setLiveData] = useState({
//     genderData: { male: 700, female: 500 },
//     entryTrends: [300, 600, 900, 1200],
//     ageDistribution: {
//       under18: 150,
//       "18-25": 500,
//       "26-40": 350,
//       "40+": 200,
//     },
//   });

//   useEffect(() => {
//     const interval = setInterval(async () => {
//       const data = await fetchLiveData();
//       if (data) setLiveData(data);
//     }, 5000);

//     return () => clearInterval(interval);
//   }, []);

//   // Chart Data
//   const genderData = {
//     labels: ["Female", "Male"],
//     datasets: [
//       {
//         data: [liveData.genderData.female, liveData.genderData.male],
//         backgroundColor: ["#FF6384", "#4C6EF5"],
//       },
//     ],
//   };

//   const entryTrendData = {
//     labels: ["7 PM", "8 PM", "9 PM", "10 PM"],
//     datasets: [
//       {
//         label: "Count",
//         data: liveData.entryTrends,
//         borderColor: "#4C6EF5",
//         backgroundColor: "#4C6EF5",
//         tension: 0.3,
//       },
//     ],
//   };

//   const ageDistributionData = {
//     labels: ["<18", "18-25", "26-40", "40+"],
//     datasets: [
//       {
//         label: "Count",
//         data: [
//           liveData.ageDistribution.under18,
//           liveData.ageDistribution["18-25"],
//           liveData.ageDistribution["26-40"],
//           liveData.ageDistribution["40+"],
//         ],
//         backgroundColor: "#FF5C8D",
//       },
//     ],
//   };

//   const totalEntries =
//     liveData.entryTrends[liveData.entryTrends.length - 1] || 0;

//   // Chart Options
//   const doughnutOptions = { responsive: true, maintainAspectRatio: false };
//   const lineOptions = { responsive: true, maintainAspectRatio: false };
//   const barOptions = { responsive: true, maintainAspectRatio: false };
//  const [dateTime, setDateTime] = useState(new Date());

//   // Update date/time every second
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setDateTime(new Date());
//     }, 1000);

//     return () => clearInterval(timer); // cleanup
//   }, []);
//   return (
//     <div className="container">
//       <header className="header" style={{ padding: "10px 20px" }}>
//   <div
//     style={{
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//     }}
//   >
//     {/* Logo + Text */}
//     <div style={{ display: "flex", alignItems: "center", gap: "27px", }}>
//       <img
//         src="uploads/logo.JPG"
//         alt="CAMSEC.AI"
//         className="header-logo"
//         style={{ width: "60px", height: "auto" }}
//       />
//       <h2 className="logo" style={{ margin: 0 }}>
//         <span style={{ color: "#000" }}>Camsec</span>
//         <span style={{ color: "#000" }}> - Powered by </span>
//         <strong style={{ color: "#000" }}>Camsec AI</strong>
//       </h2>
//     </div>

//     {/* Date + Time */}
//     <div
//       style={{
//         fontFamily: "Arial, sans-serif",
//         fontSize: "18px",
//        marginLeft: "40px" 
//       }}
//     >
//       <span style={{ marginTop:'-60px',marginRight:'20px'}}>
//         Date: {dateTime.toLocaleDateString()}
//       </span>
//       <span>Time: {dateTime.toLocaleTimeString()}</span>
//     </div>
//   </div>
// </header>
//       <div className="charts">
//         {/* Gender Breakdown */}
//         <div className="card">
//           <h3>Gender Breakdown</h3>
//           <div style={{ height: 250, width: 250, margin: "0 auto" }}>
//             <Doughnut data={genderData} options={doughnutOptions} />
//           </div>
//           <div className="legend">
//             <span><span className="dot red" /> Female</span>
//             <span><span className="dot blue" /> Male</span>
//           </div>
//         </div>

//         {/* Entry Trends */}
//         <div className="card">
//           <h3>Entry Trends</h3>
//           <div style={{ height: 250, width: "100%" }}>
//             <Line data={entryTrendData} options={lineOptions} />
//           </div>
//         </div>


//       </div>

//       <div className="live-banner" style={{marginTop:'60px'}}>
//         <span className="dot red big"  /> Live Event Insights of <strong>Pankhida Garba</strong>
//       </div>

//       <footer className="footers">
//         <p><strong style={{fontWeight:'bold'}}>Thank you for using Camsec AI!</strong></p>
//         <p>Monitor your Garba events efficiently with real-time insights and trends.</p>
//         <div className="social-linksi">
//           <a href="#">📘 TDBPL / CamsecAi</a>
//           <a href="#">📸 TDBPL / CamsecAi</a>
//           <a href="#">🐦 TDBPL / CamsecAi</a>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default App;
import React, { useEffect, useState } from "react";
import { Doughnut, Line } from "react-chartjs-2";
import "./LiveFeed.css";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
} from "chart.js";
import axios from "axios";
import "./LiveFeed.css";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement
);

const App = () => {
  // Day-wise dataset
  const dayWiseData = {
    day1: {
      // genderData: { male: 1325, female: 1131 },
      // peakHours: "7:38 - 8:52",
      // total: 2456,
       genderData: { male: 5789, female: 6500 },

      peakHours: "8:50 - 9:30",
      total: 12289,





// Total : 7051
// Peak hours : 8:50-10:15

    },
    // day2: {
    //   genderData: { male: 1457, female: 1321 },

    //   peakHours: "8:15 - 9:20",
    //   total: 2778,
    // },
    // day3: {
    //   genderData: { male: 1763, female: 1659 },

    //   peakHours: "8:50 - 9:30",
    //   total: 3422,
    // },
  };

  const [selectedDay, setSelectedDay] = useState("day1");
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Chart Data
  const genderData = {
    labels: ["Female", "Male"],
    datasets: [
      {
        data: [
          dayWiseData[selectedDay].genderData.female,
          dayWiseData[selectedDay].genderData.male,
        ],
        backgroundColor: ["#FF6384", "#4C6EF5"],
      },
    ],
  };

  const entryTrendData = {
    labels: ["7 PM", "8 PM", "9 PM", "10 PM"],
    datasets: [
      {
        label: "Entries",
        data: dayWiseData[selectedDay].entryTrends,
        borderColor: "#4C6EF5",
        backgroundColor: "#4C6EF5",
        tension: 0.3,
      },
    ],
  };

  // Options
  const doughnutOptions = { responsive: true, maintainAspectRatio: false };
  const lineOptions = { responsive: true, maintainAspectRatio: false };

  return (
    <div className="container">
      {/* Header */}
      <header className="header" style={{ padding: "10px 20px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "27px" }}>
            <img
              src="uploads/logo.JPG"
              alt="CAMSEC.AI"
              className="header-logo"
              style={{ width: "60px", height: "auto" }}
            />
            <h2 className="logo" style={{ margin: 0 }}>
              <span style={{ color: "#000" }}>Camsec</span>
              <span style={{ color: "#000" }}> - Powered by </span>
              <strong style={{ color: "#000" }}>Camsec AI</strong>
            </h2>
          </div>

          {/* Date + Time */}
          <div
            style={{
              fontFamily: "Arial, sans-serif",
              fontSize: "18px",
              marginLeft: "40px",
            }}
          >
            <span style={{ marginRight: "20px" }}>
              Date: {dateTime.toLocaleDateString()}
            </span>
            <span>Time: {dateTime.toLocaleTimeString()}</span>
          </div>
          {/* Day Selector */}
          <div style={{ textAlign: "center", margin: "10px 0" }}>
            <button
              onClick={() => setSelectedDay("day1")}
              style={{

                padding: "8px 16px",
                background: selectedDay === "day1" ? "#4C6EF5" : "#ddd",
                color: selectedDay === "day1" ? "#fff" : "#000",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                marginLeft: '395px'
              }}
            >
              Day 9
            </button>
            {/* <button
          onClick={() => setSelectedDay("day2")}
          style={{
            margin: "0 10px",
            padding: "8px 16px",
            background: selectedDay === "day2" ? "#4C6EF5" : "#ddd",
            color: selectedDay === "day2" ? "#fff" : "#000",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Day 2
        </button> */}
        {/* <button
          onClick={() => setSelectedDay("day3")}
          style={{
            margin: "0 10px",
            padding: "8px 16px",
            background: selectedDay === "day3" ? "#4C6EF5" : "#ddd",
            color: selectedDay === "day3" ? "#fff" : "#000",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Day 3
        </button> */}


            <span>
              <span className="" style={{ padding: "10px" }}  /> <strong>Male :</strong> <strong>&nbsp;{dayWiseData[selectedDay].genderData.male}</strong>
              <span>
              </span>
              <span className="" /> <strong> Female : </strong><strong>&nbsp;{dayWiseData[selectedDay].genderData.female}</strong>
            </span>
          </div>

        </div>
        <div className="day-stats" >
          <p className="total-count">
            <p>
              Day Total: <strong>&nbsp;{dayWiseData[selectedDay].total}</strong>
            </p>

          </p>
        </div>

      </header>



      {/* Charts */}
      <div className="charts">
        {/* Gender Breakdown */}
        <div className="card">
          <h3>Gender Breakdown</h3>
          <div style={{ height: 250, width: 250, margin: "0 auto" }}>
            <Doughnut data={genderData} options={doughnutOptions} />
          </div>
          <div className="legend">
            <span>
              <span className="dot red" /> Female
            </span>
            <span>
              <span className="dot blue" /> Male
            </span>
          </div>
        </div>

        {/* Entry Trends */}
        <div className="card">
          <h3>Gender Trend</h3>
          <div style={{ height: 250, width: "100%" }}>
            <Line
              data={{
                labels: ["7 PM", "8 PM", "9 PM", "10 PM"], // X-axis
                datasets: [
                  {
                    label: "Female",
                    data: [200, 400, 700, 1131], // example female trend
                    borderColor: "#FF6384",
                    backgroundColor: "rgba(255,99,132,0.3)",
                    tension: 0.3,
                  },
                  {
                    label: "Male",
                    data: [250, 600, 900, 1325], // example male trend
                    borderColor: "#4C6EF5",
                    backgroundColor: "rgba(76,110,245,0.3)",
                    tension: 0.3,
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
              }}
            />
          </div>
          <div className="legend">
            <span>
              <span className="dot red" /> Female
            </span>
            <span>
              <span className="dot blue" /> Male
            </span>
          </div>
        </div>

      </div>

      {/* Day Stats */}
      <div className="live-banner" style={{ marginTop: '110px', fontSize: "33px" }}>
        <span className="dot red big" /> Live Event Insights of <strong>Pankhida Garba</strong>
      </div>


      {/* Footer */}
      <footer className="footers" style={{ marginTop: "-33px" }}>
        <p>
          <strong style={{ fontWeight: "bold" }}>
            Thank you for using Camsec AI!
          </strong>
        </p>
        <p>
          Monitor your Garba events efficiently with real-time insights and
          trends.
        </p>
        <div className="social-linksi">
          <a href="#">📘 TDBPL / CamsecAi</a>
          <a href="#">📸 TDBPL / CamsecAi</a>
          <a href="#">🐦 TDBPL / CamsecAi</a>
        </div>
      </footer>
    </div>
  );
};

export default App;
