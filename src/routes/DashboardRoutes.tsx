import { Route, Routes } from "react-router-dom"
import { PATH } from "../components"
import { DashboardHome, Groups } from "../pages"

interface Props {}

function DashboardRoutes(props: Props) {
    const {} = props

    return (
        <Routes>
            <Route path={PATH.home} element={<DashboardHome/>} />
            <Route path={PATH.groups} element={<Groups/>} />
        </Routes>
    )
}

export default DashboardRoutes
