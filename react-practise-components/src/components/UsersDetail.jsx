import React from "react";
import { useParams } from "react-router-dom";

export default function UsersDetail() {
  const users = [
    { id: 1, name: "Aman" },
    { id: 2, name: "Riya" },
    { id: 3, name: "Neha" },
  ];
  const { id } = useParams();
  console.log(id);
  const userdet = users.find((user) => {
    return user.id == id;
  });
  console.log(userdet);
  if (!userdet) {
    return <h2>User not found!</h2>;
  }
  return (
    <>
      <div className="bg-black text-white border p-4">
        <h1>{userdet.id}</h1>
        <h2>{userdet.name}</h2>
      </div>
    </>
  );
}
