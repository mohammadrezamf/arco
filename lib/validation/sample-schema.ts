import * as yup from "yup";

export const sampleSchema = yup.object({
  fullName: yup
    .string()
    .trim()
    .min(2, "نام باید حداقل ۲ کاراکتر باشد")
    .required("وارد کردن نام الزامی است"),
  email: yup
    .string()
    .trim()
    .email("فرمت ایمیل معتبر نیست")
    .required("وارد کردن ایمیل الزامی است"),
  message: yup
    .string()
    .trim()
    .min(10, "پیام باید حداقل ۱۰ کاراکتر باشد")
    .required("وارد کردن پیام الزامی است"),
});

export type SampleFormValues = yup.InferType<typeof sampleSchema>;
