import {
  Box,
  Button,
  Card,
  Grid,
  Heading,
  Stack,
  Text,
} from "@chakra-ui/react";

const stats = [
  { label: "Repositories", value: "124" },
  { label: "Followers", value: "144" },
  { label: "Repositories starred", value: "156" },
  { label: "Contributions in the last year", value: "2,186" },
];

const expertise = [
  { name: "Languages & backend", detail: "Java, Go, Node.js, TypeScript, and microservices" },
  { name: "Cloud & infrastructure", detail: "Kubernetes, Crossplane, AWS, Azure, and infrastructure as code" },
  { name: "Data & messaging", detail: "PostgreSQL, MongoDB, Redis, and Apache Kafka" },
  { name: "DevOps & observability", detail: "CI/CD, GitOps, Prometheus, Grafana, and ELK" },
];

export default function OpenSourcePage() {
  return (
    <section>
      <Stack gap={{ base: 5, md: 6 }}>
        <Box>
          <Text className="section-eyebrow" mb={2}>Building in the open</Text>
          <Heading as="h1" size={{ base: "2xl", md: "3xl" }}>Open source</Heading>
          <Text mt={2} color="fg.muted">
            Open source work by Moeid Heidari.
          </Text>
          <Button asChild mt={3} size="sm">
            <a href="https://github.com/MoeidHeidari" target="_blank" rel="noreferrer">
              Explore my GitHub
            </a>
          </Button>
        </Box>

        <Grid templateColumns={{ base: "1fr", lg: "repeat(2, 1fr)" }} gap={3}>
          <Card.Root className="surface-card" borderWidth="1px" style={{ borderColor: "var(--border-color)" }}>
            <Card.Body>
              <Heading size="sm" mb={3}>Open source overview</Heading>
              <Grid templateColumns="repeat(2, 1fr)" gap={3}>
                {stats.map((stat) => (
                  <Box key={stat.label}>
                    <Text fontSize="sm" color="fg.muted">{stat.label}</Text>
                    <Text fontSize="2xl" fontWeight="semibold">{stat.value}</Text>
                  </Box>
                ))}
              </Grid>
            </Card.Body>
          </Card.Root>

          <Card.Root className="surface-card" borderWidth="1px" style={{ borderColor: "var(--border-color)" }}>
            <Card.Body>
              <Heading size="sm" mb={3}>Areas of expertise</Heading>
              <Stack gap={3}>
                {expertise.map((area) => (
                  <Box key={area.name}>
                    <Text fontSize="sm" fontWeight="semibold">{area.name}</Text>
                    <Text fontSize="sm" color="fg.muted">{area.detail}</Text>
                  </Box>
                ))}
              </Stack>
            </Card.Body>
          </Card.Root>
        </Grid>

        <Text fontSize="sm" color="fg.muted">
          GitHub profile snapshot from December 19, 2026. Starred repositories are
          repositories I have starred; contributions include the preceding year.
        </Text>
      </Stack>
    </section>
  );
}
