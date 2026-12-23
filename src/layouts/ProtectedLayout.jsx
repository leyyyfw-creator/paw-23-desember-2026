import { useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router'

function ProtectedLayout() {
    const navigate = useNavigate()

    useEffect(() => { 
        const isLogin = localStorage.getItem("paw2-auth")

        if(!isLogin) {
            navigate('/')
        }
    }, [])

    return (
        <main>
            <Outlet />
        </main>
    )
}

export default ProtectedLayout