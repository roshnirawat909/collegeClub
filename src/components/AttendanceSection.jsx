  import React, { useState } from "react";
  function AttendanceSection() {
      const [studentId, setStudentId] = useState('');

      const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Attendance marked for:', studentId);
        alert('Attendance marked!');
        setStudentId('');
      };

      return (
        <div className="section bg-white">
          <h2 className="text-2xl mb-4">Mark Attendance</h2>
          <form className="form" onSubmit={handleSubmit}>
            <input type="text" placeholder="Student ID" value={studentId} onChange={(e) => setStudentId(e.target.value)} className="border p-2 rounded" required />
            <button type="submit" className="bg-blue-500 text-white p-2 rounded">Mark Attendance</button>
          </form>
          <p className="mt-4">For QR code scanning, integrate a QR reader library in production.</p>
        </div>
      );
    }

    export default AttendanceSection;
