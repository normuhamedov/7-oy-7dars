import { Route, Routes } from "react-router-dom"
import { Login, LoginHome } from "../pages"
import { PATH } from "../components"

interface Props {}

function LoginRoutes(props: Props) {
    const {} = props

    return (
        <Routes>
            <Route path={PATH.home} element={<LoginHome/>} />
            <Route path={PATH.login} element={<Login/>} />
        </Routes>
    )
}

export default LoginRoutes
