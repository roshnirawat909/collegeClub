   import React, { useState } from "react";
   function FeedbackForm() {
      const [message, setMessage] = useState('');

      const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Feedback submitted:', message);
        alert('Feedback submitted!');
        setMessage('');
      };

      return (
        <div className="section bg-white">
          <h2 className="text-2xl mb-4">Submit Feedback</h2>
          <form className="form" onSubmit={handleSubmit}>
            <textarea placeholder="Your feedback..." value={message} onChange={(e) => setMessage(e.target.value)} className="border p-2 rounded" required></textarea>
            <button type="submit" className="bg-blue-500 text-white p-2 rounded">Submit</button>
          </form>
        </div>
      );
    }

export default FeedbackForm;