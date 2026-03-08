import React, { useState } from "react";
function CertificatesSection() {
      const certificates = [
        { event: 'Coding Challenge', type: 'Winner', url: '#' },
        { event: 'Sports Day', type: 'Participant', url: '#' },
      ];

      return (
        <div className="section bg-white">
          <h2 className="text-2xl mb-4">Your Certificates</h2>
          {certificates.map((cert, idx) => (
            <div key={idx} className="card">
              <p><strong>Event:</strong> {cert.event}</p>
              <p><strong>Type:</strong> {cert.type}</p>
              <button onClick={() => console.log('Download PDF')} className="bg-blue-500 text-white px-4 py-2 rounded">Download PDF</button>
            </div>
          ))}
          <p className="mt-4">Certificates are generated automatically for winners/participants.</p>
        </div>
      );
    }

    export default CertificatesSection;
