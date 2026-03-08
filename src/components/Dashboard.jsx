import React, { useState } from "react";
function Dashboard({ user }) {
      return (
        <div className="section bg-white">
          <h2 className="text-2xl mb-4">Dashboard</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="card">Total Clubs: 5</div>
            <div className="card">Total Members: 120</div>
            <div className="card">Total Events: 15</div>
          </div>
          <img src="https://placehold.co/800x400" alt="Modern college campus with students engaged in activities like coding and sports, featuring vibrant colors and a sense of community" className="mt-4 rounded" />
        </div>
      );
    }

    export default Dashboard;

