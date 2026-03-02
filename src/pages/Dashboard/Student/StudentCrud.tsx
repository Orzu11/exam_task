import { ArrowLeftOutlined, SaveFilled } from "@ant-design/icons"
import { Button, Input } from "antd"
import { CustomSelect, QueryPATH } from "../../../components"
import { useEffect, useState, type SubmitEvent } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { Create, GetById, Update } from "../../../services"
import { useCookies } from "react-cookie"
import { useNavigate, useParams } from "react-router-dom"

const StudentCrud = () => {
  const { studentId } = useParams()
  const [cookies] = useCookies(["token"])
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const [firstName, setFirstName] = useState<string>("")
  const [lastName, setLastName] = useState<string>("")
  const [phone, setPhone] = useState<string>("")
  const [groupId, setGroupId] = useState<number | null>(null)

  const { mutate: CreateStudent, isPending } = Create(
    "/students",
    cookies.token,
    navigate,
    queryClient,
    QueryPATH.students
  )

  const { mutate: UpdateStudent } = Update(
    "/students",
    cookies.token,
    studentId,
    navigate,
    queryClient,
    QueryPATH.students,
    QueryPATH.studentMore
  )

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    const data: Record<string, any> = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phone: phone.trim(),
    }

    // groupId faqat to'g'ri son bo'lsa qo'shiladi — 400 xatolikni oldini oladi
    if (groupId !== null && !isNaN(Number(groupId))) {
      data.groupId = Number(groupId)
    }

    // studentId ? UpdateStudent(data) : CreateStudent(data)
  }

  // Update rejimi uchun mavjud ma'lumotni olish
  const { data: singleInfo = {} } = studentId
    ? GetById(QueryPATH.studentMore, studentId, cookies.token, "/students")
    : {}

  useEffect(() => {
    if (singleInfo && studentId) {
      setFirstName(singleInfo.firstName ?? "")
      setLastName(singleInfo.lastName ?? "")
      setPhone(singleInfo.phone ?? "")
      setGroupId(singleInfo?.group?.id ? Number(singleInfo.group.id) : null)
    }
  }, [singleInfo, studentId])

  return (
    <form onSubmit={handleSubmit} autoComplete="off" className="p-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2 items-center">
          <button type="button" onClick={() => navigate(-1)}>
            <ArrowLeftOutlined className="cursor-pointer hover:scale-[1.2] duration-300 text-[25px]" />
          </button>
          <h2 className="font-bold text-[25px]">
            Student {studentId ? "update" : "create"}
          </h2>
        </div>
        <Button
          loading={isPending}
          htmlType="submit"
          icon={<SaveFilled />}
          size="large"
          type="primary"
        >
          Save
        </Button>
      </div>

      {/* Form */}
      <div className="flex justify-center gap-5 m-5">
        <div className="w-[50%] flex flex-col gap-5">
          <Input
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            size="large"
            allowClear
            placeholder="Enter first name"
            required
          />
          <Input
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            size="large"
            allowClear
            placeholder="Enter last name"
            required
          />
          <Input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            size="large"
            allowClear
            placeholder="Enter phone number"
            required
          />
          <CustomSelect
            value={groupId}
            setValue={setGroupId}
            extraClass="w-full!"
            queryKey={QueryPATH.groups}
            requestTitle="/groups"
          />
        </div>
      </div>
    </form>
  )
}

export default StudentCrud