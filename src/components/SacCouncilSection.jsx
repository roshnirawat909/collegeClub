import React from "react";

function SacCouncilSection() {
  const members = [
    { name: 'Dr. John Doe', designation: 'Chairperson', contact: '123-456-7890', email: 'john@univ.edu' },
    // Add more members here
  ];

  if (members.length === 0) {
    return (
      <div className="section bg-white">
        <h2 className="text-2xl mb-4">SAC Council Details</h2>
        <p>No council members available.</p>
      </div>
    );
  }

  return (
    <div className="section bg-white">
      <h2 className="text-2xl mb-4">SAC Council Details</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Designation</th>
            <th>Contact</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {members.map((mem, idx) => (
            <tr key={idx}>
              <td>{mem.name}</td>
              <td>{mem.designation}</td>
              <td>{mem.contact}</td>
              <td>{mem.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SacCouncilSection;
