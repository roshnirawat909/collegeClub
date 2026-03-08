import React, { useState } from "react";

function UpdatesSection() {
  const updates = [
    { id: 1, title: 'Meeting Tomorrow', desc: 'Discuss upcoming events', date: '2023-10-01' },
    // Add more updates here
  ];

  if (updates.length === 0) {
    return <p>No updates available.</p>;
  }

  return (
    <div className="section bg-white">
      <h2 className="text-2xl mb-4">Updates/Announcements</h2>
      {updates.map(({ id, title, desc, date }) => (
        <div key={id} className="card">
          <h3 className="text-xl font-semibold">{title}</h3>
          <p>{desc}</p>
          <p><strong>Date:</strong> {new Date(date).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );
}


export default UpdatesSection;