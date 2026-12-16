import {
  ActionIcon,
  Anchor,
  Badge,
  Box,
  Button,
  Container,
  CopyButton,
  Divider,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Title,
  Tooltip,
  useComputedColorScheme,
  useMantineColorScheme,
} from "@mantine/core";
import {
  IconBrandGithub,
  IconBrandTelegram,
  IconCheck,
  IconCopy,
  IconExternalLink,
  IconMoon,
  IconSun,
} from "@tabler/icons-react";
import { CONTACTS, EXPERIENCE, PROJECTS, SKILLS } from "./data/portfolio";
import classes from "./App.module.css";

function App() {
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme("light", {
    getInitialValueInEffect: true,
  });

  const toggleColorScheme = () => {
    setColorScheme(computedColorScheme === "dark" ? "light" : "dark");
  };

  return (
    <Box className={classes.shell}>
      <Box component="header" className={classes.header}>
        <Container size="lg" py="sm">
          <Group justify="space-between" align="center" wrap="nowrap">
            <Group gap="sm" align="center" wrap="nowrap">
              <Anchor
                href="https://nrty.dev"
                c="inherit"
                underline="never"
                fw={700}
                fz="sm"
                lts="0.06em"
              >
                NRTY
              </Anchor>
              <Divider orientation="vertical" h={14} my="auto" />
              <Text fz="xs" c="dimmed" className={classes.mono}>
                portfolio.nrty.dev
              </Text>
            </Group>

            <Group gap="xs" align="center" wrap="nowrap">
              <Group gap="md" visibleFrom="sm" mr="xs">
                <Anchor href="#projects" fz="sm" c="dimmed" underline="hover">
                  Проекты
                </Anchor>
                <Anchor href="#experience" fz="sm" c="dimmed" underline="hover">
                  Опыт
                </Anchor>
                <Anchor href="#contacts" fz="sm" c="dimmed" underline="hover">
                  Контакты
                </Anchor>
              </Group>

              <ActionIcon
                component="a"
                href="https://github.com/Yeeerniyaz"
                target="_blank"
                rel="noreferrer"
                variant="default"
                size="md"
                aria-label="GitHub"
              >
                <IconBrandGithub size={16} stroke={1.5} />
              </ActionIcon>

              <Tooltip
                label={
                  computedColorScheme === "dark"
                    ? "Светлая тема"
                    : "Тёмная тема"
                }
                withArrow
              >
                <ActionIcon
                  variant="default"
                  size="md"
                  onClick={toggleColorScheme}
                  aria-label="Переключить тему"
                >
                  {computedColorScheme === "dark" ? (
                    <IconSun size={16} stroke={1.5} />
                  ) : (
                    <IconMoon size={16} stroke={1.5} />
                  )}
                </ActionIcon>
              </Tooltip>
            </Group>
          </Group>
        </Container>
      </Box>

      <Box component="main" className={classes.main}>
        <Container size="lg" py={{ base: 40, sm: 64 }}>
          <Stack gap={56}>
            <Stack gap="md" maw={660}>
              <Group gap="sm">
                <Badge variant="dot" color="teal" size="sm">
                  Открыт к предложениям
                </Badge>
                <Text fz="xs" c="dimmed" className={classes.mono}>
                  Алматы, Казахстан
                </Text>
              </Group>

              <Title order={1} fz={{ base: 32, sm: 44 }} lts="-0.03em">
                Ернияз Талғатұлы
              </Title>

              <Text fz={{ base: "sm", sm: "md" }} c="dimmed" lh={1.65}>
                Fullstack-разработчик, Linux / DevOps и инженер слаботочных
                систем. Делаю веб-приложения на React и Node.js, поднимаю
                self-hosted инфраструктуру на Docker и Nginx, а также проектирую
                системы видеонаблюдения и локальные сети.
              </Text>

              <Group gap="sm" mt={4}>
                <Button
                  component="a"
                  href="#projects"
                  variant="filled"
                  size="sm"
                  className={classes.primaryCta}
                >
                  Смотреть проекты
                </Button>
                <Button
                  component="a"
                  href="https://t.me/yeeeerniyaz"
                  target="_blank"
                  rel="noreferrer"
                  variant="default"
                  size="sm"
                  leftSection={<IconBrandTelegram size={16} stroke={1.5} />}
                >
                  Telegram
                </Button>
              </Group>
            </Stack>

            <Stack gap="md" id="projects">
              <Group justify="space-between" align="baseline">
                <Title order={2}>Проекты</Title>
                <Text fz="xs" c="dimmed" className={classes.mono}>
                  {PROJECTS.length} работ
                </Text>
              </Group>

              <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                {PROJECTS.map((project) => (
                  <Paper
                    key={project.title}
                    p="lg"
                    className={`${classes.projectCard} ${
                      project.href ? classes.projectCardInteractive : ""
                    }`}
                  >
                    <Group justify="space-between" align="flex-start" mb="xs">
                      <Group gap="xs" wrap="nowrap">
                        <Text fw={600} fz="md">
                          {project.title}
                        </Text>
                        <Badge variant="light" color="gray" size="xs">
                          {project.category}
                        </Badge>
                      </Group>
                      <Text fz="xs" c="dimmed" className={classes.mono}>
                        {project.year}
                      </Text>
                    </Group>

                    <Text fz="sm" c="dimmed" lh={1.55} mb="md" style={{ flex: 1 }}>
                      {project.description}
                    </Text>

                    <Group justify="space-between" align="center" gap="xs" mt="auto">
                      <Group gap={6}>
                        {project.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            color="gray"
                            size="xs"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </Group>

                      {project.href ? (
                        <Anchor
                          href={project.href}
                          target="_blank"
                          rel="noreferrer"
                          fz="xs"
                          c="dimmed"
                          underline="hover"
                          className={classes.mono}
                        >
                          <Group gap={4} wrap="nowrap">
                            <span>{project.domain}</span>
                            <IconExternalLink size={13} stroke={1.5} />
                          </Group>
                        </Anchor>
                      ) : (
                        <Text fz="xs" c="dimmed" className={classes.mono}>
                          {project.domain}
                        </Text>
                      )}
                    </Group>
                  </Paper>
                ))}
              </SimpleGrid>
            </Stack>

            <Stack gap="md">
              <Title order={2}>Навыки и стек</Title>
              <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="md">
                {SKILLS.map((skill) => (
                  <Paper key={skill.group} p="md">
                    <Text fw={600} fz="sm" mb={6}>
                      {skill.group}
                    </Text>
                    <Text fz="xs" c="dimmed" lh={1.6}>
                      {skill.items}
                    </Text>
                  </Paper>
                ))}
              </SimpleGrid>
            </Stack>

            <SimpleGrid cols={{ base: 1, md: 2 }} spacing={{ base: 40, md: 48 }}>
              <Stack gap="xs" id="experience">
                <Title order={2}>Опыт</Title>
                <Divider />
                <Box>
                  {EXPERIENCE.map((item) => (
                    <Box key={item.period} className={classes.expRow}>
                      <Text fz="xs" c="dimmed" className={classes.mono}>
                        {item.period}
                      </Text>
                      <Stack gap={4}>
                        <Text fz="sm" fw={600}>
                          {item.role}
                        </Text>
                        <Text fz="xs" c="dimmed" lh={1.6}>
                          {item.detail}
                        </Text>
                      </Stack>
                    </Box>
                  ))}
                </Box>
              </Stack>

              <Stack gap="xs" id="contacts">
                <Title order={2}>Контакты</Title>
                <Divider />
                <Box>
                  {CONTACTS.map((contact) => (
                    <Box key={contact.label} className={classes.row}>
                      <Text fz="sm" fw={500}>
                        {contact.label}
                      </Text>
                      <Group gap="xs" wrap="nowrap">
                        <Anchor
                          href={contact.href}
                          target={
                            contact.href.startsWith("http")
                              ? "_blank"
                              : undefined
                          }
                          rel={
                            contact.href.startsWith("http")
                              ? "noreferrer"
                              : undefined
                          }
                          fz="xs"
                          c="dimmed"
                          underline="hover"
                          className={classes.mono}
                        >
                          {contact.value}
                        </Anchor>
                        {contact.copyable && (
                          <CopyButton value={contact.value} timeout={1500}>
                            {({ copied, copy }) => (
                              <Tooltip
                                label={copied ? "Скопировано" : "Копировать"}
                                withArrow
                              >
                                <ActionIcon
                                  variant="subtle"
                                  color={copied ? "teal" : "gray"}
                                  size="sm"
                                  onClick={copy}
                                  aria-label={`Копировать ${contact.label}`}
                                >
                                  {copied ? (
                                    <IconCheck size={14} stroke={1.5} />
                                  ) : (
                                    <IconCopy size={14} stroke={1.5} />
                                  )}
                                </ActionIcon>
                              </Tooltip>
                            )}
                          </CopyButton>
                        )}
                      </Group>
                    </Box>
                  ))}
                </Box>
              </Stack>
            </SimpleGrid>
          </Stack>
        </Container>
      </Box>

      <Box component="footer" className={classes.footer}>
        <Container size="lg" py="md">
          <Group justify="space-between" align="center" gap="xs">
            <Text fz="xs" c="dimmed">
              Ернияз Талғатұлы — Алматы, Казахстан
            </Text>
            <Anchor
              href="https://nrty.dev"
              fz="xs"
              c="dimmed"
              underline="hover"
              className={classes.mono}
            >
              nrty.dev
            </Anchor>
          </Group>
        </Container>
      </Box>
    </Box>
  );
}

export default App;
