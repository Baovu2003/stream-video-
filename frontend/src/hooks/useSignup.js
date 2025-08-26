import { useMutation, useQueryClient } from "@tanstack/react-query";
import { signup } from "../lib/api";
import toast from "react-hot-toast";

const useSignup = () => {
  const queryClient = useQueryClient();
  const { mutate, isPending, error } = useMutation({
    mutationFn: signup,
    onSuccess: () => {
      toast.success("Đăng kí thành công");
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },
    onError: (err) => {
      console.log("err.response?.data?.message", err.response?.data?.message);
      toast.error(err.response?.data?.message || "Đăng ký thất bại ❌");
    },
  });
  return { isPending, error, signupMutation: mutate };
};
export default useSignup;
