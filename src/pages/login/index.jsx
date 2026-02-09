import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './Login'
const LoginRoutes = () => {
    return (
        <Routes >
            <Route index element={<Login />} />
        </Routes>
    )
}

export default LoginRoutes