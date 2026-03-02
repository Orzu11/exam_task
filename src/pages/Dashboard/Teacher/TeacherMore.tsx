import { ArrowLeftOutlined, DeleteFilled, EditFilled } from "@ant-design/icons"
import { Button, Modal, Tabs } from "antd"
import { useNavigate, useParams } from "react-router-dom"
import { useCookies } from "react-cookie"
import { FormatDate, QueryPATH } from "../../../components"
import { useState } from "react"
import { Delete, GetById } from "../../../services"
import { useQueryClient } from "@tanstack/react-query"
import Groups from "../Groups/Groups"

const TeacherMore = () => {
  const { teacherId } = useParams()
  const navigate      = useNavigate()
  const [cookies]     = useCookies(["token"])
  const queryClient   = useQueryClient()

  const [deleteModal, setDeleteModal] = useState<boolean>(false)

  const { data = {}, isLoading } = GetById(
    QueryPATH.teacherMore,
    teacherId,
    cookies.token,
    "/teachers"
  )

  const { mutate: TeacherDelete, isPending } = Delete(
    "/teachers",
    cookies.token,
    teacherId,
    navigate,
    QueryPATH.teachers,
    queryClient
  )

  const fullName = isLoading
    ? "Yuklanmoqda..."
    : `${data?.firstName ?? ""} ${data?.lastName ?? ""}`

  return (
    <div className="p-5">

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="text-[25px] duration-300 hover:scale-[1.2] cursor-pointer"
          >
            <ArrowLeftOutlined />
          </button>
          <h1 className="font-bold text-[25px]">{fullName}</h1>
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={() => setDeleteModal(true)}
            size="large"
            className="bg-red-500!"
            type="primary"
            icon={<DeleteFilled />}
          />
          <Button
            onClick={() => navigate("update")}
            icon={<EditFilled />}
            size="large"
            type="primary"
          >
            Update
          </Button>
        </div>
      </div>

      <div className="p-5 mb-6 flex justify-between border mt-5 border-slate-300 rounded-xl w-[50%]">
        <ul className="flex flex-col gap-4">
          <InfoItem label="#ID"         value={data?.id} />
          <InfoItem label="First Name"  value={data?.firstName} />
          <InfoItem label="Last Name"   value={data?.lastName} />
          <InfoItem label="Stack"       value={data?.stack?.name ?? "Belgilanmagan"} />
        </ul>
        <ul className="flex flex-col gap-4">
          <InfoItem label="Created At"  value={FormatDate(data?.createdAt)} />
          <InfoItem label="Updated At"  value={FormatDate(data?.updatedAt)} />
        </ul>
      </div>

      {/* Tablar: Logikasi, Stacks, Groups */}
      <Tabs
        defaultActiveKey="groups"
        items={[
          {
            key:      "groups",
            label:    "Groups",
            children: (
              <div className="bg-slate-50 rounded-md p-2">
                {/* 
                  Groups komponenti: ushbu o'qituvchiga tegishli guruhlar chiqariladi.
                  Guruh nomiga bosganda /groups/:groupId sahifasiga o'tiladi.
                */}
                <Groups
                  title={`/ ${fullName}`}
                  teacherId={teacherId}
                />
              </div>
            ),
          },
          {
            key:      "stacks",
            label:    "Stack Info",
            children: (
              <div className="p-4 border rounded-xl border-slate-200 w-fit">
                <p className="text-slate-400 text-[12px]">Stack nomi</p>
                <strong className="text-[16px]">
                  {data?.stack?.name ?? "Stack belgilanmagan"}
                </strong>
              </div>
            ),
          },
        ]}
      />

      <Modal
        confirmLoading={isPending}
        onOk={() => TeacherDelete()}
        open={deleteModal}
        onCancel={() => setDeleteModal(false)}
        title="O'qituvchini o'chirmoqchimisiz?"
        okText="Ha, o'chir"
        cancelText="Bekor qilish"
        okButtonProps={{ danger: true }}
      />
    </div>
  )
}

const InfoItem = ({ label, value }: { label: string; value: any }) => (
  <li className="flex flex-col">
    <span className="text-[11px] text-slate-400">{label}</span>
    <strong>{value ?? "—"}</strong>
  </li>
)

export default TeacherMore