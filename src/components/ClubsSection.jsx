import React, { useState } from "react";
function ClubsSection() {
    const clubs = [
        {
            name: ' Shikhar Club',
            desc: 'Personality development ',
            coordinators: ['pranjal '],
            mentors: ['pranjal ']
        },
        {
            name: 'Tarang Club',
            desc: ' Singing',
            coordinators: ['pranjal '],
            mentors: ['pranjal ']
        },
        {
            name: 'Manchan Club',
            desc: 'dance and drama',
            coordinators: ['pranjal '],
            mentors: ['pranjal ']
        },
        {
            name: 'Arjun Club ',
            desc: 'Sports',
            coordinators: ['pranjal '],
            mentors: ['pranjal ']
        },
        {
            name: 'kalpana Club ',
            desc: 'Art and Crafts',
            coordinators: ['pranjal '],
            mentors: ['pranjal ']
        },
        {
            name: 'Chalchitra Club',
            desc: 'Photography Club',
            coordinators: ['pranjal '],
            mentors: ['pranjal ']
        },
        {
            name: 'Discipline Commitee ',
            desc: 'Discipline',
            coordinators: ['pranjal '],
            mentors: ['pranjal ']
        },

    ];

    return (
        <div className="section bg-white" id="clubs">
            <h2 className="text-2xl mb-4">Clubs Details</h2>
            {clubs.map((club, idx) => (
                <div class="cardContainer">
                    <div key={idx} className="card" >
                        <h3 className="text-xl font-semibold">{club.name}</h3>
                        <p>{club.desc}</p>
                        <p><strong>Coordinators:</strong> {club.coordinators.join(', ')}</p>
                        <p><strong>Mentors:</strong> {club.mentors.join(', ')}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}



export default ClubsSection;
