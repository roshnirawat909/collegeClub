import React from "react";

function Profile({ user }) {
  return (
    <div className="section bg-white">
      <h2 className="text-2xl mb-4">Profile</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Role:</strong> {user.role}</p>
      <p><strong>Clubs Joined:</strong> Tech Club, Sports Club</p>
      <p><strong>Events Attended:</strong> 3</p>
      <p><strong>Certificates Earned:</strong> 2</p>
      <img
        src="https://placehold.co/200x200"
        alt="Professional headshot of the student, with a background of a university setting showing books and awards"
        className="mt-4 rounded"
      />
    </div>
  );
}

export default Profile;
