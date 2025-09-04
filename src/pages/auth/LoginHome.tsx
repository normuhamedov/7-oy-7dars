import { useEffect } from "react"
import { PATH } from "../../components"

const LoginHome = () => {

    useEffect(() => {
        location.pathname = PATH.login
    },[])

    return (
        <h2>Hello</h2>
    )
}

export default LoginHome
