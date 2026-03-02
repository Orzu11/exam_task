import {
  BookOutlined,
  HomeOutlined,
  TeamOutlined,
  UserAddOutlined,
  UserOutlined,
  AppstoreOutlined,
} from "@ant-design/icons"
import { Menu } from "antd"
import { Link, useLocation } from "react-router-dom"
import { PATH } from "../components"
import { useContext } from "react"
import { Context } from "../context/Context"

const items = [
  {
    key: PATH.stacks,
    icon: <AppstoreOutlined />,
    label: <Link to={PATH.stacks}>Stacks</Link>,
  },
  {
    key: PATH.groups,
    icon: <TeamOutlined />,
    label: <Link to={PATH.groups}>Groups</Link>,
  },
  {
    key: PATH.teachers,
    icon: <UserOutlined />,
    label: <Link to={PATH.teachers}>Teachers</Link>,
  },
  {
    key: PATH.students,
    icon: <UserAddOutlined />,
    label: <Link to={PATH.students}>Students</Link>,
  },
  {
    key: PATH.rooms,
    icon: <HomeOutlined />,
    label: <Link to={PATH.rooms}>Rooms</Link>,
  },
]

const Sitebar = () => {
  const { collepsed } = useContext(Context)
  const { pathname } = useLocation()

  // Active menu item — pathname ning birinchi qismiga qarab aniqlanadi
  const activeKey =
    items.find((item) => pathname.startsWith(item.key) && item.key !== "/")
      ?.key ?? PATH.stacks

  return (
    <div
      className={`${collepsed ? "w-[7.5%]" : "w-[22%]"} duration-300 h-screen bg-[#031529] flex flex-col`}
    >
      {/* Logo */}
      <div
        className={`text-white border-b border-white py-3 flex ${
          collepsed ? "justify-center" : "pl-4"
        } items-center gap-2`}
      >
        <BookOutlined className="text-[40px]" />
        {!collepsed && <h1 className="font-bold text-lg">EduCRM</h1>}
      </div>

      {/* Menu */}
      <Menu
        className="w-full flex-1"
        selectedKeys={[activeKey]}
        mode="inline"
        theme="dark"
        inlineCollapsed={collepsed}
        items={items}
      />
    </div>
  )
}

export default Sitebar