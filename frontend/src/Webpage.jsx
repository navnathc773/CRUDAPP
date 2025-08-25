import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { Register } from "./Register"
import { Login } from "./Login"
import { App } from "./App"
import { Logout } from "./Logout"
import { Contact } from "./Contact.jsx"
import { AllData } from "./AllData.jsx"
import { Update } from "./Update.jsx"

export const Webpage=()=>{
    const router=createBrowserRouter([
        {
        path:"/",
        element:<App />,

        children:[

            {
                path:"/register",
                element:<Register />
            },
            {
                path:"/contact",
                element:<Contact />
            },
            {
                path:"/login",
                element:<Login />
            },
            {
                path:'/logout',
                element:<Logout />
            },
            {
                path:'/allData',
                element:<AllData />
            },
            {
                path:'/user/edit/:id',
                element:<Update />
            }
        ]
    }
    ])

    return <RouterProvider router={router} />
}