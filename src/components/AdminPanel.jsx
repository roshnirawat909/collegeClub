    import React, { useState } from "react";
    function AdminPanel() {
      const [notice, setNotice] = useState('');

      const postNotice = () => {
        console.log('Notice posted:', notice);
        alert('Notice posted!');
        setNotice('');
      };

      return (
        <div className="section bg-white">
          <h2 className="text-2xl mb-4">Admin Panel</h2>
          <div className="form">
            <textarea placeholder="Post an update/notice" value={notice} onChange={(e) => setNotice(e.target.value)} className="border p-2 rounded"></textarea>
            <button onClick={postNotice} className="bg-blue-500 text-white px-4 py-2 rounded">Post</button>
          </div>
          <p className="mt-4">Here you can approve applications, manage events, etc. (Mock functionality).</p>
        </div>
      );
    }

    export default AdminPanel;
