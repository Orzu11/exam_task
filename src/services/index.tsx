import { QueryClient, useMutation, useQuery } from "@tanstack/react-query"
import { instance } from "../hooks"
import toast from "react-hot-toast"
import type { NavigateFunction } from "react-router-dom"
import axios from "axios"

// Server xatosini aniq o'qib beruvchi helper
function getErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const serverMsg = err.response?.data?.message
    if (Array.isArray(serverMsg)) return serverMsg.join(", ")
    if (typeof serverMsg === "string") return serverMsg
    if (err.response?.status === 400) return "Bad Request: Ma'lumot noto'g'ri yuborildi"
    if (err.response?.status === 401) return "Token muddati tugagan, qayta kiring"
    if (err.response?.status === 403) return "Bu amalni bajarishga ruxsat yo'q"
    if (err.response?.status === 404) return "Ma'lumot topilmadi"
    if (err.response?.status === 409) return "Bu ma'lumot allaqachon mavjud"
    if (err.response?.status === 500) return "Server xatosi, keyinroq urinib ko'ring"
  }
  if (err instanceof Error) return err.message
  return "Noma'lum xatolik yuz berdi"
}

export const GetAll = (
  filterProp: any[],
  URL: string,
  token: string,
  QueryPathname: string,
  params?: any
) => {
  const data = useQuery<any[]>({
    queryKey: [QueryPathname, [...filterProp]],
    queryFn: () =>
      instance(token)
        .get(URL, { params: params ? params : {} })
        .then((res) => res.data.data),
  })
  return data
}

export const GetById = (
  QueryPathname: string,
  id: string | undefined,
  token: string,
  URL: string
) => {
  const data = useQuery({
    queryKey: [QueryPathname, id],
    queryFn: () =>
      instance(token)
        .get(`${URL}/${id}`)   // ✅ TUZATILDI: URL + id qo'shildi
        .then((res) => res.data.data),
  })
  return data
}

export const Delete = (
  URL: string,
  token: string,
  id: string | undefined,
  navigate: NavigateFunction,
  QueryPathname: string,
  queryClient: QueryClient
) => {
  const data = useMutation({
    mutationFn: () => instance(token).delete(`${URL}/${id}`),
    onSuccess: () => {
      toast.success("Muvaffaqiyatli o'chirildi!")
      setTimeout(() => {
        navigate(-1)
        queryClient.invalidateQueries({ queryKey: [QueryPathname] })
      }, 1000)
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  })
  return data
}

export const Create = (
  URL: string,
  token: string,
  navigate: NavigateFunction,
  queryClient: QueryClient,
  QueryPathname: string
) => {
  const data = useMutation({
    mutationFn: (body: any) => instance(token).post(URL, body),
    onSuccess: () => {
      toast.success("Muvaffaqiyatli yaratildi!")
      setTimeout(() => {
        navigate(-1)
        queryClient.invalidateQueries({ queryKey: [QueryPathname] })
      }, 1000)
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  })
  return data
}

export const Update = (
  URL: string,
  token: string,
  id: string | undefined,
  navigate: NavigateFunction,
  queryClient: QueryClient,
  QueryPathname1: string,
  QueryPathname2: string
) => {
  const data = useMutation({
    mutationFn: (body: any) => instance(token).patch(`${URL}/${id}`, body),
    onSuccess: () => {
      toast.success("Muvaffaqiyatli yangilandi!")
      setTimeout(() => {
        navigate(-1)
        queryClient.invalidateQueries({ queryKey: [QueryPathname1] })
        queryClient.invalidateQueries({ queryKey: [QueryPathname2] })
      }, 1000)
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  })
  return data
}