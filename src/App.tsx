import { useCookies } from "react-cookie"
import { DashboardRoutes, LoginRoutes } from "./routes"

interface Props {}

function App(props: Props) {
  const {} = props
  const [cookies] = useCookies(['accessToken'])
  return cookies.accessToken ? <DashboardRoutes/> : <LoginRoutes/>
}

export default App
