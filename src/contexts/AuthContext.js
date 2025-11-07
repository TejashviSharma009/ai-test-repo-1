import React, { useContext, useState, useEffect } from "react"
import { auth } from "../firebase"
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    updateEmail as firebaseUpdateEmail,
    updatePassword as firebaseUpdatePassword,
    onAuthStateChanged
} from "firebase/auth"

const AuthContext = React.createContext()

export function AuthProvider({ children }) {

    const [currentUser, setCurrentUser] = useState()
    const [loading, setLoading] = useState(true)

    // function signup(email, password) {
    //     return auth.createUserWithEmailAndPassword(email, password)
    // }

    async function signup (email, password) {
        try {
            const res = await createUserWithEmailAndPassword(auth, email, password);
            const user = res.user
            setCurrentUser(user)
        } catch (err) {
            alert(err.message)
        }
    }

    async function login (email, password) {
        try {
            await signInWithEmailAndPassword(auth, email, password)
        } catch (err) {
            alert(err.message)
        }
    }

    async function logout () {
        return signOut(auth)
    }

    function updateEmail(email) {
        if (!auth.currentUser) {
            return Promise.reject(new Error("No authenticated user"))
        }
        return firebaseUpdateEmail(auth.currentUser, email)
    }

    function updatePassword(password) {
        if (!auth.currentUser) {
            return Promise.reject(new Error("No authenticated user"))
        }
        return firebaseUpdatePassword(auth.currentUser, password)
    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, user => {
            setCurrentUser(user)
            setLoading(false)
        })
        return unsubscribe
    }, [])

    const value = {
        currentUser,
        signup,
        login,
        logout,
        updateEmail,
        updatePassword
    }

    return (
        <AuthContext.Provider value={value}>
            { !loading && children }
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}