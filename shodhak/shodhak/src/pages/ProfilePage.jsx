import React from "react";
import Card from "../components/ui/Card.jsx";

const ProfilePage = () => (
  <div className="grid gap-3">
    <h2 className="text-xl font-semibold">Your Profile</h2>
    <Card>
      <p>
        <strong>Name:</strong> Student User
      </p>
      <p>
        <strong>Class:</strong> 12th
      </p>
      <p>
        <strong>Interests:</strong> Mathematics, Technology, Problem Solving
      </p>
      <p>
        <strong>Location:</strong> India
      </p>
    </Card>
  </div>
);

export default ProfilePage;
