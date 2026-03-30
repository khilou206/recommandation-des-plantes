import React, { useEffect, useState } from 'react';

const ShowData = () => {
  const [csvData, setCsvData] = useState([]);

  useEffect(() => {
    fetch('http://localhost:2800/api/show-csv')
      .then(res => res.json())
      .then(data => setCsvData(data.data));
  }, []);

  return (
    <div className="container mt-5">
      <h3 className="text-center mb-4" style={{color: '#74B49B'}}>CSV Data Example</h3>
      <div className="table-responsive shadow rounded">
        <table className="table table-striped table-hover bg-white">
          <thead className="thead-dark">
            <tr>
              {csvData[0]?.map((header, i) => <th key={i}>{header}</th>)}
            </tr>
          </thead>
          <tbody>
            {csvData.slice(1, 15).map((row, i) => ( // N-biyen ghir 15 star l-lowlin
              <tr key={i}>
                {row.map((cell, j) => <td key={j}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ShowData;