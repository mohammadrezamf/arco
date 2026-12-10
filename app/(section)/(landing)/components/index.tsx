import {
  Anchor,
  Badge,
  Box,
  Button,
  Container,
  Divider,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { MaterialIcon } from "@/components/material-icon";
import { getPublishedProducts } from "@/lib/content";

const PHONE_NUMBER_RAW = "09116666120";
const PHONE_NUMBER_DISPLAY = "۰۹۱۱-۶۶۶-۶۱۲۰";

const DEFAULT_ACCOUNT_PLANS = [
  {
    id: "claude-pro",
    category: "پرفروش‌ترین انتخاب برنامه‌نویسان و نویسندگان",
    name: "اشتراک یک‌ماهه کلود حرفه‌ای",
    description:
      "دسترسی کامل به مدل‌های پیشرفته کلود برای کدنویسی دقیق، تحلیل فایل‌های حجیم و تولید محتوای تخصصی بدون محدودیت.",
    price_toman: 2450000,
    popular: true,
    features: [
      "فعال‌سازی اختصاصی روی ایمیل شخصی شما",
      "انجام کامل مراحل احراز هویت و پرداخت ارزی",
      "تحویل سریع در کمتر از ۳۰ دقیقه",
      "پشتیبانی و ضمانت پایداری تا پایان دوره",
    ],
  },
  {
    id: "gemini-advanced",
    category: "مناسب پژوهش، تحلیل داده و ابزارهای گوگل",
    name: "اشتراک یک‌ماهه جمینای پیشرفته",
    description:
      "دسترسی به قدرتمندترین نسل هوش مصنوعی گوگل همراه با فضای ابری و اتصال مستقیم به جیمیل و اسناد گوگل.",
    price_toman: 2150000,
    popular: false,
    features: [
      "فعال‌سازی روی حساب کاربری شخصی یا آماده",
      "دسترسی به مدل‌های پردازش متن، تصویر و کد",
      "تنظیمات امنیتی کامل برای جلوگیری از مسدودی",
      "راهنمای شروع کار و پشتیبانی تلفنی",
    ],
  },
  {
    id: "ai-bundle",
    category: "پکیج ترکیبی ویژه تیم‌ها و کاربران حرفه‌ای",
    name: "بسته ترکیبی کلود + جمینای",
    description:
      "هم‌زمان از قدرت تحلیل و کدنویسی کلود و سرعت و جست‌وجوی هوشمند جمینای با تعرفه اقتصادی‌تر بهره‌مند شوید.",
    price_toman: 4290000,
    popular: false,
    features: [
      "صرفه‌جویی اقتصادی نسبت به خرید جداگانه",
      "مشاوره اختصاصی برای انتخاب بهترین گردش‌کار",
      "اولویت در پشتیبانی فنی و تمدید ماهانه",
      "تحویل یکپارچه با راهنمای استفاده بهینه",
    ],
  },
];

const VERIFICATION_PLANS = [
  {
    id: "verify-sms",
    badge: "پایه",
    title: "احراز هویت پیامکی تک‌مرحله‌ای",
    subtitle: "دریافت کد تأیید با شماره واقعی و غیرایرانی",
    price_toman: 390000,
    highlighted: false,
    points: [
      "ارائه شماره اختصاصی معتبر (غیرمجازی و باکیفیت)",
      "ارسال آنی کد تأیید هنگام ثبت‌نام در کلود یا جمینای",
      "مناسب کاربرانی که خودشان مراحل ساخت اکانت را انجام می‌دهند",
    ],
  },
  {
    id: "verify-full",
    badge: "پیشنهاد آرکو",
    title: "احراز هویت کامل و ایمن‌سازی اکانت",
    subtitle: "تأیید هویت + تنظیمات پایداری دسترسی روی ایمیل شما",
    price_toman: 690000,
    highlighted: true,
    points: [
      "انجام صفر تا صد احراز هویت بدون نیاز به دانش فنی",
      "بررسی امنیت نشست و تنظیمات منطقه جغرافیایی",
      "قابلیت دریافت مجدد کد در صورت نیاز امنیتی",
      "تضمین سلامت اولیه اکانت پیش از تحویل نهایی",
    ],
  },
  {
    id: "verify-team",
    badge: "سازمانی",
    title: "احراز هویت و راه‌اندازی تیمی",
    subtitle: "ویژه شرکت‌ها، استارتاپ‌ها و تیم‌های تولید محتوا",
    price_toman: 1450000,
    highlighted: false,
    points: [
      "احراز هویت هم‌زمان برای حداکثر ۳ حساب کاربری",
      "ارائه فاکتور رسمی و مشاوره مدیریت دسترسی تیمی",
      "پشتیبانی اختصاصی و اولویت‌دار تلفنی",
    ],
  },
];

const LATEST_NEWS = [
  {
    id: "news-1",
    category: "به‌روزرسانی مدل‌ها",
    date: "۱۸ آذر ۱۴۰۵",
    readTime: "۴ دقیقه مطالعه",
    title: "مقایسه جامع کلود و جمینای در پروژه‌های برنامه‌نویسی و تحلیل داده",
    excerpt:
      "بررسی دقیق سرعت پاسخ‌گویی، دقت تولید کد و توانایی تحلیل اسناد طولانی در جدیدترین نسخه‌های کلود و جمینای برای انتخاب هوشمندانه‌تر.",
    href: "/blog",
  },
  {
    id: "news-2",
    category: "امنیت و دسترسی",
    date: "۱۲ آذر ۱۴۰۵",
    readTime: "۳ دقیقه مطالعه",
    title: "نکات طلایی برای جلوگیری از محدود شدن اکانت‌های هوش مصنوعی",
    excerpt:
      "چرا احراز هویت اصولی و رعایت نکات امنیتی هنگام ورود به حساب کاربری نقش کلیدی در حفظ اشتراک و اطلاعات شما دارد؟",
    href: "/blog",
  },
  {
    id: "news-3",
    category: "راهنمای کاربردی",
    date: "۵ آذر ۱۴۰۵",
    readTime: "۵ دقیقه مطالعه",
    title: "چگونه از هوش مصنوعی برای افزایش بهره‌وری روزانه در کسب‌وکار استفاده کنیم؟",
    excerpt:
      "معرفی کاربردی‌ترین روش‌های پرامپت‌نویسی و استفاده هم‌زمان از ابزارهای هوش مصنوعی در تولید محتوا، پژوهش و مدیریت پروژه.",
    href: "/blog",
  },
];

export async function LandingPage() {
  const publishedProducts = await getPublishedProducts();
  const displayProducts =
    publishedProducts.length > 0
      ? publishedProducts.map((item, index) => ({
          id: String(item.id),
          category: item.category || "اشتراک ویژه هوش مصنوعی",
          name: item.name,
          description: item.description,
          price_toman: item.price_toman,
          popular: index === 0,
          features: [
            "بررسی کامل سلامت اکانت پیش از تحویل",
            "فعال‌سازی مطمئن و راهنمایی گام‌به‌گام",
            "پشتیبانی انسانی تا لحظه شروع استفاده",
          ],
        }))
      : DEFAULT_ACCOUNT_PLANS;

  return (
    <Box component="main" dir="rtl" bg="gray.0">
      {/* نوار ناوبری اصلی */}
      <Box
        component="header"
        bg="white"
        style={{
          borderBottom: "1px solid var(--mantine-color-gray-2)",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <Container size="xl" py="md">
          <Group justify="space-between" wrap="nowrap">
            <Anchor href="/" underline="never" aria-label="آرکو، صفحه اصلی">
              <Group gap="xs" wrap="nowrap">
                <ThemeIcon size={36} radius="md" variant="filled" color="indigo">
                  <MaterialIcon name="auto_awesome" />
                </ThemeIcon>
                <Text fz={22} fw={900} c="dark.9">
                  آرکو
                </Text>
              </Group>
            </Anchor>

            <Group component="nav" gap="xl" visibleFrom="md" aria-label="ناوبری اصلی">
              <Anchor href="#services" fz={15} fw={500} c="dark.6" underline="never">
                خدمات
              </Anchor>
              <Anchor href="#pricing" fz={15} fw={500} c="dark.6" underline="never">
                تعرفه اکانت‌ها
              </Anchor>
              <Anchor href="#verification" fz={15} fw={500} c="dark.6" underline="never">
                احراز هویت
              </Anchor>
              <Anchor href="#news" fz={15} fw={500} c="dark.6" underline="never">
                آخرین اخبار
              </Anchor>
              <Anchor href="#about" fz={15} fw={500} c="dark.6" underline="never">
                درباره ما
              </Anchor>
            </Group>

            <Button
              component="a"
              href={`tel:${PHONE_NUMBER_RAW}`}
              color="indigo"
              radius="md"
              size="sm"
              fz={14}
              fw={600}
              leftSection={<MaterialIcon name="phone_in_talk" />}
            >
              تماس با ما
            </Button>
          </Group>
        </Container>
      </Box>

      {/* بخش آغازین (هیرو) */}
      <Box
        component="section"
        bg="white"
        py={{ base: 48, md: 80 }}
        style={{ borderBottom: "1px solid var(--mantine-color-gray-2)" }}
      >
        <Container size="xl">
          <SimpleGrid cols={{ base: 1, md: 2 }} spacing={{ base: 36, md: 48 }} style={{ alignItems: "center" }}>
            <Stack gap="lg">
              <Badge
                size="lg"
                radius="xl"
                variant="light"
                color="indigo"
                w="fit-content"
                fz={13}
                fw={600}
              >
                دسترسی مطمئن و بدون محدودیت به ابزارهای هوش مصنوعی
              </Badge>

              <Title order={1} fz={{ base: 30, sm: 38, md: 46 }} fw={900} lh={1.3} c="dark.9">
                هوش مصنوعی حرفه‌ای،{" "}
                <Text component="span" inherit c="indigo.6">
                  آماده‌ی شروع کار شما.
                </Text>
              </Title>

              <Text fz={{ base: 16, sm: 18 }} lh={1.85} c="dark.6">
                تهیه، بررسی و فعال‌سازی اکانت‌های رسمی{" "}
                <Text component="span" fw={700} c="dark.8">
                  جمینای
                </Text>{" "}
                و{" "}
                <Text component="span" fw={700} c="dark.8">
                  کلود
                </Text>{" "}
                به همراه خدمات تخصصی احراز هویت بین‌المللی؛ با راهنمایی شفاف و پشتیبانی انسانی تا لحظه استفاده.
              </Text>

              <Group gap="md" mt="xs">
                <Button
                  component="a"
                  href={`tel:${PHONE_NUMBER_RAW}`}
                  size="lg"
                  radius="md"
                  color="indigo"
                  fz={16}
                  fw={700}
                  rightSection={<MaterialIcon name="call" />}
                >
                  مشاوره رایگان و سفارش
                </Button>
                <Button
                  component="a"
                  href="#pricing"
                  size="lg"
                  radius="md"
                  variant="light"
                  color="gray"
                  c="dark.8"
                  fz={15}
                  fw={600}
                  rightSection={<MaterialIcon name="keyboard_arrow_down" />}
                >
                  مشاهده تعرفه‌ها
                </Button>
              </Group>

              <Group gap="xs" c="dimmed">
                <MaterialIcon name="verified" />
                <Text fz={14}>
                  هماهنگی مستقیم و شفاف، بدون واسطه و با تضمین سلامت اکانت پیش از تحویل
                </Text>
              </Group>
            </Stack>

            {/* کارت بصری معرفی سرویس‌ها (کاملاً فارسی) */}
            <Paper
              p={{ base: "lg", sm: "xl" }}
              radius="lg"
              withBorder
              shadow="md"
              bg="gray.0"
            >
              <Stack gap="md">
                <Group justify="space-between">
                  <Text fz={14} fw={700} c="dark.7">
                    وضعیت آماده‌سازی سرویس‌ها
                  </Text>
                  <Badge color="teal" variant="light" size="md" fz={12}>
                    تحویل فوری امروز
                  </Badge>
                </Group>

                <Paper p="md" radius="md" withBorder bg="white">
                  <Group justify="space-between" wrap="nowrap">
                    <Group gap="md" wrap="nowrap">
                      <ThemeIcon size={44} radius="md" variant="light" color="indigo">
                        <MaterialIcon name="auto_awesome" />
                      </ThemeIcon>
                      <Box>
                        <Text fz={16} fw={700} c="dark.9">
                          اکانت جمینای پیشرفته
                        </Text>
                        <Text fz={13} c="dimmed" lh={1.6}>
                          مناسب پژوهش، تولید محتوا و یکپارچه‌سازی با ابزارهای گوگل
                        </Text>
                      </Box>
                    </Group>
                    <Badge color="indigo" variant="dot" size="sm">
                      فعال
                    </Badge>
                  </Group>
                </Paper>

                <Paper p="md" radius="md" withBorder bg="white">
                  <Group justify="space-between" wrap="nowrap">
                    <Group gap="md" wrap="nowrap">
                      <ThemeIcon size={44} radius="md" variant="light" color="orange">
                        <MaterialIcon name="psychology" />
                      </ThemeIcon>
                      <Box>
                        <Text fz={16} fw={700} c="dark.9">
                          اکانت کلود حرفه‌ای
                        </Text>
                        <Text fz={13} c="dimmed" lh={1.6}>
                          بهترین انتخاب برای کدنویسی دقیق، تحلیل اسناد و نگارش تخصصی
                        </Text>
                      </Box>
                    </Group>
                    <Badge color="orange" variant="dot" size="sm">
                      فعال
                    </Badge>
                  </Group>
                </Paper>

                <Paper p="md" radius="md" withBorder bg="white">
                  <Group justify="space-between" wrap="nowrap">
                    <Group gap="md" wrap="nowrap">
                      <ThemeIcon size={44} radius="md" variant="light" color="teal">
                        <MaterialIcon name="verified_user" />
                      </ThemeIcon>
                      <Box>
                        <Text fz={16} fw={700} c="dark.9">
                          احراز هویت بین‌المللی
                        </Text>
                        <Text fz={13} c="dimmed" lh={1.6}>
                          تأیید شماره غیرایرانی و ایمن‌سازی کامل حساب شخصی شما
                        </Text>
                      </Box>
                    </Group>
                    <Badge color="teal" variant="dot" size="sm">
                      تضمینی
                    </Badge>
                  </Group>
                </Paper>

                <Group justify="space-between" pt="xs">
                  <Text fz={13} c="dimmed">
                    دسترسی آسان به هوش مصنوعی
                  </Text>
                  <Text fz={13} fw={700} c="indigo.6">
                    ۰۱ / ۰۲
                  </Text>
                </Group>
              </Stack>
            </Paper>
          </SimpleGrid>
        </Container>
      </Box>

      {/* نوار ارزش‌های کلیدی و اعتماد */}
      <Box bg="indigo.9" c="white" py="lg">
        <Container size="xl">
          <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="md">
            <Group gap="sm">
              <MaterialIcon name="verified" />
              <Text fz={15} fw={600}>
                تمرکز بر ابزارهای معتبر و رسمی
              </Text>
            </Group>
            <Group gap="sm">
              <MaterialIcon name="fact_check" />
              <Text fz={15} fw={600}>
                بررسی کامل اکانت پیش از تحویل
              </Text>
            </Group>
            <Group gap="sm">
              <MaterialIcon name="support_agent" />
              <Text fz={15} fw={600}>
                پشتیبانی انسانی تا شروع استفاده
              </Text>
            </Group>
            <Group gap="sm">
              <MaterialIcon name="payments" />
              <Text fz={15} fw={600}>
                قیمت‌گذاری شفاف و بدون هزینه پنهان
              </Text>
            </Group>
          </SimpleGrid>
        </Container>
      </Box>

      {/* بخش خدمات آرکو */}
      <Container component="section" id="services" size="xl" py={{ base: 48, md: 72 }}>
        <Stack gap="xs" mb="xl">
          <Text fz={14} fw={700} c="indigo.6">
            خدمات تخصصی آرکو
          </Text>
          <Title order={2} fz={{ base: 24, sm: 30, md: 34 }} fw={800} lh={1.35} c="dark.9">
            از انتخاب تا شروع کار،{" "}
            <Text component="span" inherit c="indigo.6">
              گام‌به‌گام کنارتان هستیم.
            </Text>
          </Title>
          <Text fz={16} c="dark.6" maw={680} lh={1.8}>
            چه برای استفاده شخصی و پژوهش به هوش مصنوعی نیاز داشته باشید و چه برای پروژه‌های حرفه‌ای و تیمی، مسیر مطمئن را با هم انتخاب می‌کنیم.
          </Text>
        </Stack>

        <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg">
          <Paper p="xl" radius="lg" withBorder bg="white">
            <Stack gap="md">
              <Group justify="space-between">
                <ThemeIcon size={48} radius="md" variant="light" color="indigo">
                  <MaterialIcon name="auto_awesome" />
                </ThemeIcon>
                <Text fz={22} fw={800} c="gray.4">
                  ۰۱
                </Text>
              </Group>
              <Title order={3} fz={20} fw={700} c="dark.9">
                تهیه اکانت جمینای
              </Title>
              <Text fz={15} c="dark.6" lh={1.8}>
                فعال‌سازی اشتراک‌های پیشرفته گوگل روی حساب شخصی یا اختصاصی شما همراه با تنظیمات استاندارد برای دسترسی پایدار و بدون قطعی.
              </Text>
            </Stack>
          </Paper>

          <Paper p="xl" radius="lg" withBorder bg="white">
            <Stack gap="md">
              <Group justify="space-between">
                <ThemeIcon size={48} radius="md" variant="light" color="orange">
                  <MaterialIcon name="psychology" />
                </ThemeIcon>
                <Text fz={22} fw={800} c="gray.4">
                  ۰۲
                </Text>
              </Group>
              <Title order={3} fz={20} fw={700} c="dark.9">
                تهیه اکانت کلود
              </Title>
              <Text fz={15} c="dark.6" lh={1.8}>
                دسترسی کامل به کلود حرفه‌ای برای نوشتن، برنامه‌نویسی، تحلیل فایل‌ها و پروژه‌های حساس با ضمانت سلامت حساب.
              </Text>
            </Stack>
          </Paper>

          <Paper p="xl" radius="lg" withBorder bg="white">
            <Stack gap="md">
              <Group justify="space-between">
                <ThemeIcon size={48} radius="md" variant="light" color="teal">
                  <MaterialIcon name="shield_person" />
                </ThemeIcon>
                <Text fz={22} fw={800} c="gray.4">
                  ۰۳
                </Text>
              </Group>
              <Title order={3} fz={20} fw={700} c="dark.9">
                احراز هویت و راه‌اندازی
              </Title>
              <Text fz={15} c="dark.6" lh={1.8}>
                انجام کامل فرآیند احراز هویت بین‌المللی، بررسی وضعیت امنیتی حساب و همراهی گام‌به‌گام تا نخستین استفاده موفق.
              </Text>
            </Stack>
          </Paper>
        </SimpleGrid>
      </Container>

      {/* بخش تعرفه و قیمت اکانت‌ها */}
      <Box
        component="section"
        id="pricing"
        bg="white"
        py={{ base: 48, md: 72 }}
        style={{
          borderTop: "1px solid var(--mantine-color-gray-2)",
          borderBottom: "1px solid var(--mantine-color-gray-2)",
        }}
      >
        <Container size="xl">
          <Stack gap="xs" mb="xl" ta="center" align="center">
            <Badge size="md" radius="xl" variant="light" color="indigo" fz={13}>
              تعرفه شفاف اکانت‌ها
            </Badge>
            <Title order={2} fz={{ base: 24, sm: 30, md: 34 }} fw={800} lh={1.35} c="dark.9">
              انتخابی متناسب با نیاز و بودجه شما
            </Title>
            <Text fz={16} c="dark.6" maw={640} lh={1.8}>
              تمامی پلن‌ها پیش از تحویل به صورت کامل بررسی می‌شوند و شامل پشتیبانی مستقیم برای شروع استفاده هستند.
            </Text>
          </Stack>

          <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg">
            {displayProducts.map((product) => (
              <Paper
                key={product.id}
                component="article"
                p="xl"
                radius="lg"
                withBorder
                shadow={product.popular ? "md" : "xs"}
                bg={product.popular ? "indigo.0" : "white"}
                style={{
                  borderColor: product.popular
                    ? "var(--mantine-color-indigo-5)"
                    : "var(--mantine-color-gray-3)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <Stack gap="md">
                  <Group justify="space-between" align="flex-start">
                    <Text fz={13} fw={600} c="indigo.7">
                      {product.category}
                    </Text>
                    {product.popular && (
                      <Badge color="indigo" variant="filled" size="sm" fz={12}>
                        محبوب‌ترین
                      </Badge>
                    )}
                  </Group>

                  <Title order={3} fz={21} fw={800} c="dark.9">
                    {product.name}
                  </Title>

                  <Text fz={15} c="dark.6" lh={1.75}>
                    {product.description}
                  </Text>

                  <Divider my="xs" />

                  <Box>
                    <Text fz={13} c="dimmed">
                      هزینه اشتراک:
                    </Text>
                    <Group gap={6} align="baseline">
                      <Text fz={28} fw={900} c="dark.9">
                        {product.price_toman.toLocaleString("fa-IR")}
                      </Text>
                      <Text fz={15} fw={600} c="dark.6">
                        تومان
                      </Text>
                    </Group>
                  </Box>

                  <Stack gap="xs" mt="xs">
                    {product.features.map((feature, idx) => (
                      <Group key={idx} gap="xs" wrap="nowrap" align="flex-start">
                        <ThemeIcon size={20} radius="xl" color="teal" variant="light" mt={2}>
                          <MaterialIcon name="check" />
                        </ThemeIcon>
                        <Text fz={14} c="dark.7" lh={1.6}>
                          {feature}
                        </Text>
                      </Group>
                    ))}
                  </Stack>
                </Stack>

                <Button
                  component="a"
                  href={`tel:${PHONE_NUMBER_RAW}`}
                  mt="xl"
                  size="md"
                  radius="md"
                  color="indigo"
                  variant={product.popular ? "filled" : "light"}
                  fullWidth
                  fz={15}
                  fw={700}
                  rightSection={<MaterialIcon name="north_east" />}
                >
                  استعلام و سفارش تلفنی
                </Button>
              </Paper>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* بخش اختصاصی تعرفه احراز هویت */}
      <Container component="section" id="verification" size="xl" py={{ base: 48, md: 72 }}>
        <Stack gap="xs" mb="xl">
          <Badge size="md" radius="xl" variant="light" color="teal" w="fit-content" fz={13}>
            خدمات تخصصی احراز هویت
          </Badge>
          <Title order={2} fz={{ base: 24, sm: 30, md: 34 }} fw={800} lh={1.35} c="dark.9">
            تعرفه خدمات احراز هویت اکانت‌های هوش مصنوعی
          </Title>
          <Text fz={16} c="dark.6" maw={720} lh={1.8}>
            اگر حساب کاربری خود را ساخته‌اید اما در مرحله تأیید شماره بین‌المللی یا فعال‌سازی نهایی با محدودیت روبه‌رو هستید، خدمات احراز هویت آرکو مشکل شما را به‌صورت تضمینی حل می‌کند.
          </Text>
        </Stack>

        <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg">
          {VERIFICATION_PLANS.map((plan) => (
            <Paper
              key={plan.id}
              p="xl"
              radius="lg"
              withBorder
              shadow={plan.highlighted ? "md" : "xs"}
              bg="white"
              style={{
                borderColor: plan.highlighted
                  ? "var(--mantine-color-teal-6)"
                  : "var(--mantine-color-gray-3)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <Stack gap="md">
                <Group justify="space-between">
                  <Badge
                    color={plan.highlighted ? "teal" : "gray"}
                    variant={plan.highlighted ? "filled" : "light"}
                    size="md"
                    fz={12}
                  >
                    {plan.badge}
                  </Badge>
                  <ThemeIcon size={36} radius="md" variant="light" color="teal">
                    <MaterialIcon name="verified_user" />
                  </ThemeIcon>
                </Group>

                <Box>
                  <Title order={3} fz={20} fw={800} c="dark.9">
                    {plan.title}
                  </Title>
                  <Text fz={14} c="dimmed" mt={4} lh={1.6}>
                    {plan.subtitle}
                  </Text>
                </Box>

                <Paper p="md" radius="md" bg="gray.0">
                  <Text fz={12} c="dimmed">
                    هزینه انجام احراز هویت:
                  </Text>
                  <Group gap={6} align="baseline">
                    <Text fz={26} fw={900} c="teal.8">
                      {plan.price_toman.toLocaleString("fa-IR")}
                    </Text>
                    <Text fz={14} fw={600} c="dark.6">
                      تومان
                    </Text>
                  </Group>
                </Paper>

                <Stack gap="xs">
                  {plan.points.map((point, idx) => (
                    <Group key={idx} gap="xs" wrap="nowrap" align="flex-start">
                      <ThemeIcon size={20} radius="xl" color="teal" variant="light" mt={2}>
                        <MaterialIcon name="check_circle" />
                      </ThemeIcon>
                      <Text fz={14} c="dark.7" lh={1.65}>
                        {point}
                      </Text>
                    </Group>
                  ))}
                </Stack>
              </Stack>

              <Button
                component="a"
                href={`tel:${PHONE_NUMBER_RAW}`}
                mt="xl"
                size="md"
                radius="md"
                color="teal"
                variant={plan.highlighted ? "filled" : "light"}
                fullWidth
                fz={15}
                fw={700}
                leftSection={<MaterialIcon name="phone_in_talk" />}
              >
                درخواست احراز هویت
              </Button>
            </Paper>
          ))}
        </SimpleGrid>
      </Container>

      {/* بخش آخرین اخبار و مقالات هوش مصنوعی */}
      <Box
        component="section"
        id="news"
        bg="white"
        py={{ base: 48, md: 72 }}
        style={{
          borderTop: "1px solid var(--mantine-color-gray-2)",
          borderBottom: "1px solid var(--mantine-color-gray-2)",
        }}
      >
        <Container size="xl">
          <Group justify="space-between" align="flex-end" mb="xl" wrap="wrap" gap="md">
            <Stack gap="xs">
              <Text fz={14} fw={700} c="indigo.6">
                مجله و تازه‌های هوش مصنوعی
              </Text>
              <Title order={2} fz={{ base: 24, sm: 30, md: 34 }} fw={800} lh={1.35} c="dark.9">
                آخرین اخبار و راهنماهای کاربردی
              </Title>
            </Stack>
            <Button
              component="a"
              href="/blog"
              variant="light"
              color="indigo"
              radius="md"
              fz={14}
              fw={600}
              rightSection={<MaterialIcon name="arrow_back" />}
            >
              مشاهده همه مطالب مجله آرکو
            </Button>
          </Group>

          <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg">
            {LATEST_NEWS.map((article) => (
              <Paper
                key={article.id}
                component="article"
                p="xl"
                radius="lg"
                withBorder
                bg="gray.0"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <Stack gap="sm">
                  <Group justify="space-between">
                    <Badge color="indigo" variant="light" size="sm" fz={12}>
                      {article.category}
                    </Badge>
                    <Text fz={12} c="dimmed">
                      {article.date} • {article.readTime}
                    </Text>
                  </Group>

                  <Title order={3} fz={18} fw={700} lh={1.5} c="dark.9" mt="xs">
                    {article.title}
                  </Title>

                  <Text fz={14} c="dark.6" lh={1.8}>
                    {article.excerpt}
                  </Text>
                </Stack>

                <Anchor
                  href={article.href}
                  mt="lg"
                  fz={14}
                  fw={700}
                  c="indigo.6"
                  underline="never"
                >
                  <Group gap={6}>
                    <Text component="span" inherit>
                      ادامه مطالعه
                    </Text>
                    <MaterialIcon name="north_west" />
                  </Group>
                </Anchor>
              </Paper>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* بخش درباره آرکو */}
      <Container component="section" id="about" size="xl" py={{ base: 48, md: 72 }}>
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl" style={{ alignItems: "center" }}>
          <Stack gap="md">
            <Text fz={14} fw={700} c="indigo.6">
              درباره آرکو
            </Text>
            <Title order={2} fz={{ base: 24, sm: 30, md: 34 }} fw={800} lh={1.35} c="dark.9">
              فناوری بهتر،{" "}
              <Text component="span" inherit c="indigo.6">
                با انتخاب آگاهانه و مطمئن.
              </Text>
            </Title>
            <Text fz={16} c="dark.6" lh={1.85}>
              آرکو برای ساده‌تر و امن‌تر کردن دسترسی کاربران فارسی‌زبان به ابزارهای هوش مصنوعی شکل گرفته است. پیش از هر سفارش، نیاز واقعی شما را می‌شنویم، گزینه‌ها را بدون پیچیدگی توضیح می‌دهیم و تا راه‌اندازی کامل همراهتان می‌مانیم.
            </Text>
          </Stack>

          <Stack gap="md">
            <Paper p="lg" radius="md" withBorder bg="white">
              <Group gap="md" wrap="nowrap">
                <ThemeIcon size={44} radius="md" variant="light" color="indigo">
                  <MaterialIcon name="verified_user" />
                </ThemeIcon>
                <Box>
                  <Text fz={16} fw={700} c="dark.9">
                    بررسی و مشاوره صادقانه پیش از خرید
                  </Text>
                  <Text fz={14} c="dimmed" lh={1.6}>
                    پیشنهاد دقیق‌ترین سرویس متناسب با کاربرد شما بدون تحمیل هزینه اضافه
                  </Text>
                </Box>
              </Group>
            </Paper>

            <Paper p="lg" radius="md" withBorder bg="white">
              <Group gap="md" wrap="nowrap">
                <ThemeIcon size={44} radius="md" variant="light" color="teal">
                  <MaterialIcon name="support_agent" />
                </ThemeIcon>
                <Box>
                  <Text fz={16} fw={700} c="dark.9">
                    پشتیبانی مستقیم و پاسخ‌گویی انسانی
                  </Text>
                  <Text fz={14} c="dimmed" lh={1.6}>
                    ارتباط تلفنی سریع با کارشناس فنی به جای ربات‌های پاسخ‌گو
                  </Text>
                </Box>
              </Group>
            </Paper>

            <Paper p="lg" radius="md" withBorder bg="white">
              <Group gap="md" wrap="nowrap">
                <ThemeIcon size={44} radius="md" variant="light" color="orange">
                  <MaterialIcon name="price_check" />
                </ThemeIcon>
                <Box>
                  <Text fz={16} fw={700} c="dark.9">
                    هماهنگی شفاف قیمت و سفارش تلفنی
                  </Text>
                  <Text fz={14} c="dimmed" lh={1.6}>
                    اطلاع دقیق از جزئیات حساب، زمان تحویل و شرایط تمدید پیش از پرداخت
                  </Text>
                </Box>
              </Group>
            </Paper>
          </Stack>
        </SimpleGrid>
      </Container>

      {/* نوار دعوت به تماس نهایی */}
      <Box component="section" id="contact" bg="indigo.7" c="white" py={{ base: 44, md: 64 }}>
        <Container size="xl">
          <Group justify="space-between" align="center" wrap="wrap" gap="xl">
            <Stack gap="xs">
              <Text fz={14} fw={700} c="indigo.1">
                شروع یک گفت‌وگو
              </Text>
              <Title order={2} fz={{ base: 24, sm: 30, md: 34 }} fw={900} lh={1.35}>
                برای انتخاب درست و سفارش سریع، همین حالا تماس بگیرید.
              </Title>
              <Text fz={16} c="indigo.1" lh={1.7}>
                کارشناسان آرکو آماده پاسخ‌گویی به پرسش‌های شما درباره خرید اکانت و احراز هویت هستند.
              </Text>
            </Stack>

            <Button
              component="a"
              href={`tel:${PHONE_NUMBER_RAW}`}
              size="xl"
              radius="md"
              bg="white"
              c="indigo.8"
              fz={20}
              fw={800}
              leftSection={<MaterialIcon name="call" />}
            >
              <Text component="span" inherit dir="ltr">
                {PHONE_NUMBER_DISPLAY}
              </Text>
            </Button>
          </Group>
        </Container>
      </Box>

      {/* پاورقی */}
      <Box
        component="footer"
        bg="white"
        py="xl"
        style={{ borderTop: "1px solid var(--mantine-color-gray-2)" }}
      >
        <Container size="xl">
          <Group justify="space-between" align="center" wrap="wrap" gap="md">
            <Group gap="xs">
              <ThemeIcon size={28} radius="md" variant="filled" color="indigo">
                <MaterialIcon name="auto_awesome" />
              </ThemeIcon>
              <Text fz={18} fw={900} c="dark.9">
                آرکو
              </Text>
            </Group>

            <Text fz={14} c="dimmed">
              دسترسی ساده‌تر و امن‌تر به ابزارهای هوش مصنوعی جمینای و کلود
            </Text>

            <Group component="nav" gap="lg" aria-label="پیوندهای پایانی">
              <Anchor href="#pricing" fz={14} c="dark.6" underline="never">
                تعرفه‌ها
              </Anchor>
              <Anchor href="#verification" fz={14} c="dark.6" underline="never">
                احراز هویت
              </Anchor>
              <Anchor href="/blog" fz={14} c="dark.6" underline="never">
                مجله آرکو
              </Anchor>
              <Anchor href="/admin" fz={14} c="dark.6" underline="never">
                ورود مدیر
              </Anchor>
            </Group>

            <Text fz={13} c="dimmed">
              © ۱۴۰۵ پلتفرم هوش مصنوعی آرکو — تمامی حقوق محفوظ است.
            </Text>
          </Group>
        </Container>
      </Box>
    </Box>
  );
}