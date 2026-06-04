import {
  PieChart,
  Pie,
  Cell,
  Tooltip
} from "recharts";

function AttendanceChart({ subjects }) {

  const data = subjects.map((sub) => ({
    name: sub.name,
    value: sub.present
  }));

  return (

    <PieChart width={400} height={300}>

      <Pie
        data={data}
        dataKey="value"
        outerRadius={100}
      >

        {data.map((entry, index) => (
          <Cell key={index}/>
        ))}

      </Pie>

      <Tooltip />

    </PieChart>

  );
}

export default AttendanceChart;