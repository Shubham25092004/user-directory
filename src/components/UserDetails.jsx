import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import users from "../user.js";

const UserDetails = () => {
  const [user, setUser] = useState();
  const { userId } = useParams();

  console.log(userId);

  function fetchUserData() {
    let foundUser = users.find((u) => (userId == u.id));
    setUser(foundUser);
  }

  useEffect(() => {
    fetchUserData();
  }, [userId]);

  return (
    <div>
      <h1>User Details</h1>

      {user ? (
        <>
          <p className="card-text"> <h5>Contact :</h5> {user.phoneNumber}</p>
          <p className="card-text"><h5>Email :</h5> {user.email}</p>

          <p className="card-text" >
           <h5> Address :</h5>{user.address} <address className="text-muted"></address>
          </p>
        </>
      ) : (
        <>No such user</>
      )}
    </div>
  );
};

export default UserDetails;
