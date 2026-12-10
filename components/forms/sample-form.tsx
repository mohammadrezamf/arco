"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import {
  Alert,
  Badge,
  Button,
  Group,
  Paper,
  Stack,
  Text,
  TextInput,
  Textarea,
  Title,
} from "@mantine/core";
import { useForm } from "react-hook-form";
import {
  sampleSchema,
  type SampleFormValues,
} from "@/lib/validation/sample-schema";
import {
  useHealthQuery,
  useSubmitSampleMutation,
} from "@/services/health.service";

export function SampleForm() {
  const { data: health, isLoading: isHealthLoading } = useHealthQuery();
  const submitMutation = useSubmitSampleMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SampleFormValues>({
    resolver: yupResolver(sampleSchema),
    defaultValues: {
      fullName: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (values: SampleFormValues) => {
    submitMutation.mutate(values, {
      onSuccess: () => {
        reset();
      },
    });
  };

  return (
    <Paper
      withBorder
      radius="lg"
      p="xl"
      className="w-full max-w-xl shadow-sm bg-white dark:bg-zinc-900"
    >
      <Stack gap="md">
        <Group justify="space-between" align="center">
          <div>
            <Title order={3}>فرم نمونه ارتباط با API</Title>
            <Text size="sm" c="dimmed">
              اعتبارسنجی با Yup و React Hook Form، ارسال با Axios و React Query
            </Text>
          </div>
          <Badge
            color={isHealthLoading ? "gray" : health?.status === "ok" ? "teal" : "red"}
            variant="light"
          >
            {isHealthLoading
              ? "در حال بررسی API..."
              : health?.status === "ok"
                ? "API متصل است"
                : "خطا در API"}
          </Badge>
        </Group>

        {submitMutation.isSuccess && (
          <Alert color="teal" title="ارسال موفق">
            {submitMutation.data.message}
          </Alert>
        )}

        {submitMutation.isError && (
          <Alert color="red" title="خطا در ارسال">
            {submitMutation.error.message}
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Stack gap="sm">
            <TextInput
              label="نام و نام خانوادگی"
              placeholder="مثال: علی اکبری"
              error={errors.fullName?.message}
              {...register("fullName")}
            />

            <TextInput
              label="ایمیل"
              placeholder="name@example.com"
              dir="ltr"
              error={errors.email?.message}
              {...register("email")}
            />

            <Textarea
              label="پیام"
              placeholder="متن پیام خود را بنویسید..."
              minRows={3}
              error={errors.message?.message}
              {...register("message")}
            />

            <Group justify="flex-end" mt="xs">
              <Button
                type="submit"
                loading={submitMutation.isPending}
                className="px-6"
              >
                ارسال اطلاعات
              </Button>
            </Group>
          </Stack>
        </form>
      </Stack>
    </Paper>
  );
}
