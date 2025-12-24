import { createContext, useEffect, useState } from 'react';
import auth from './firebase.init';
import { signInWithEmailAndPassword, GoogleAuthProvider, GithubAuthProvider, signInWithPopup, createUserWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail, updateProfile, onAuthStateChanged, signOut } from 'firebase/auth';


// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [userLoading, setUserLoading] = useState(true);


    // Sign up/Register with Email and Password
    function signup(email, password) {
        return createUserWithEmailAndPassword(auth, email, password);
    }

    // Login or Signin by email/password
    function signin(email, password) {
        return signInWithEmailAndPassword(auth, email, password);
    }

    // Signin or Signup by Google
    const googleProvider = new GoogleAuthProvider();
    function signinWithGoogle() {
        return signInWithPopup(auth, googleProvider);
    }

    // Signin or Signup by Github
    const githubProvider = new GithubAuthProvider();
    function signinWithGithub() {
        return signInWithPopup(auth, githubProvider);
    }

    // Verify Email
    function verifyEmail() {
        return sendEmailVerification(auth.currentUser);
    }

    // Forgot Password
    function passwordReset(email) {
        return sendPasswordResetEmail(auth, email);
    }

    // update/set the user profile information while signing up
    function setUserInformation(userInfo) {
        return updateProfile(auth.currentUser, userInfo)
    }

    // user information and check is the current user logged in or logged out
    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setUserLoading(false); // set loading as false bcz now we get the user/logged in
        })
        return (
            () => { unSubscribe(); }
        )
    }, [])
    // console.log(user);

    // Sign out 
    function signout() {
        return signOut(auth);
    }


    const authInfo = { signup, signin, signinWithGoogle, signinWithGithub, verifyEmail, passwordReset, setUserInformation, user, userLoading, signout }

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};
export default AuthProvider;