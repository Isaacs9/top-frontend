import React, { Suspense } from 'react'
import {AuthProvider} from "./auth/AuthContext";
import {RouterProvider} from "react-router-dom";
import AppRouter from "./routes/Router";

export default function App() {
  return (
      <AuthProvider>
          <AppRouter />
      </AuthProvider>
    // <div>
    //   <h1>Frontend Shell</h1>
    //   <Suspense fallback={<div>Loading Users...</div>}>
    //     <UsersApp />
    //   </Suspense>
    //   <Suspense fallback={<div>Loading Finance...</div>}>
    //     <FinanceApp />
    //   </Suspense>
    // </div>
  )
}
