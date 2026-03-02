import { LoginOutlined, MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons"
import { Button, Modal } from "antd"
import { useContext, useState } from "react"
import { Context } from "../context/Context"
import { useCookies } from "react-cookie"
import toast from "react-hot-toast"
import { PATH } from "../components"
import { useNavigate } from "react-router-dom"

const Header = () => {
  const navigate = useNavigate()
  const [, , removeCookies] = useCookies(["token"])
  const { setCollepsed, collepsed } = useContext(Context)
  const [logoutModal, setLogoutModal] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)

  function handleLogOut() {
    setLoading(true)
    setTimeout(() => {
      removeCookies("token")
      toast.success("Successfully logout!")
      setLoading(false)
      setLogoutModal(false)
      navigate(PATH.login)
    }, 800)
  }

  return (
    <div className="bg-[#031529] p-4 flex items-center justify-between sticky top-0 z-10">
      <Button
        onClick={() => setCollepsed(!collepsed)}
        className="bg-transparent! border! border-white!"
        type="primary"
      >
        {collepsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
      </Button>
      <Button
        onClick={() => setLogoutModal(true)}
        className="bg-red-800!"
        type="primary"
        icon={<LoginOutlined />}
      >
        Logout
      </Button>
      <Modal
        onOk={handleLogOut}
        confirmLoading={loading}
        title="Do you want to Logout!"
        open={logoutModal}
        onCancel={() => setLogoutModal(false)}
      />
    </div>
  )
}

export default Header