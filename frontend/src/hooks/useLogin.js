import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { login } from "../lib/api";

const useLogin = () => {
  const queryClient = useQueryClient();
  const { mutate, isPending, error } = useMutation({
    mutationFn: login,
    onSuccess: () => {
      toast.success("Đăng Nhập thành công");
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },
    onError: (err) => {
      console.log("err.response?.data?.message", err.response?.data?.message);
      toast.error(err.response?.data?.message || "Đăng Nhập thất bại ❌");
    },
  });
  return { isPending, error, loginMutation: mutate };
};
export default useLogin;
