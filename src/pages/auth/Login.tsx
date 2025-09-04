import { LoginForm } from "../../modules"

interface Props {}

function Login(props: Props) {
    const {} = props

    return (
        <div className="flex w-[360px] mx-auto justify-center items-center h-[100vh]">
            <LoginForm/>
        </div>
    )
}

export default Login
