import {
  GithubAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../../firebase/firebase.init";

const googleProvider = new GoogleAuthProvider();
const gitHubProvider = new GithubAuthProvider();
const Login = () => {
  const [user, setUser] = useState(null);
  const handleGoogleSignIn = () => {
    signInWithPopup(auth, googleProvider)
      .then((result) => {
        console.log(result.user);
        setUser(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleGithubSignIn = () => {
    signInWithPopup(auth, gitHubProvider)
      .then((result) => {
        console.log(result.user);
        setUser(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        console.log("signout from the site");
        setUser(null);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div>
      <h1>Please Login</h1>

      {user ? (
        <button onClick={handleSignOut} className="btn btn-primary">
          Sign Out
        </button>
      ) : (
        <div>
          <button onClick={handleGoogleSignIn} className="btn btn-primary">
            Sign in With Google
          </button>
          <button onClick={handleGithubSignIn} className="btn btn-primary">
            Sign In With Github
          </button>
        </div>
      )}

      <h1>{user?.displayName}</h1>
      <h1></h1>
      <img src={user?.photoURL} alt="slajfdlksdaj" />
      <h1>{user?.email}</h1>
    </div>
  );
};

export default Login;
