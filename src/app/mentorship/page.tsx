import {
  Badge,
  Box,
  Button,
  Card,
  Flex,
  Grid,
  Heading,
  Stack,
  Text,
} from "@chakra-ui/react";
import { mentorshipProfile } from "./data";

export default function MentorshipPage() {
  return (
    <section>
      <Stack gap={{ base: 5, md: 8 }}>
        <Box>
          <Text className="section-eyebrow" mb={2}>Learn together</Text>
          <Heading as="h1" size={{ base: "2xl", md: "3xl" }}>Mentorship</Heading>
          <Text mt={2} style={{ color: "var(--accent)" }}>
            {mentorshipProfile.status}
          </Text>
          <Text mt={1} fontSize="sm" style={{ color: "var(--fg-muted)" }}>
            {mentorshipProfile.profile.overview}
          </Text>
          <Flex mt={3} gap={2} wrap="wrap" align="center">
            <Text fontSize="sm" color="fg.muted">Top 1% mentor recognition</Text>
            <Badge variant="outline" size="md" style={{ borderColor: "var(--border-color)", color: "var(--fg-muted)" }}>Advanced</Badge>
          </Flex>
          <Flex wrap="wrap" gap={2} mt={4}>
            {mentorshipProfile.profile.focus.map((focus) => (
              <Badge key={focus} variant="outline" size="lg">
                {focus}
              </Badge>
            ))}
          </Flex>
          <Flex mt={4} gap={3} wrap="wrap" align="center">
            <Button asChild size="sm">
              <a href={mentorshipProfile.source} target="_blank" rel="noreferrer">
                Book mentorship on ADPList
              </a>
            </Button>
            <Button asChild size="sm">
              <a href={mentorshipProfile.topmate} target="_blank" rel="noreferrer">
                Book mentorship on Topmate
              </a>
            </Button>
          </Flex>
        </Box>

        <Box>
          <Heading size="md" mb={4}>Mentorship insights</Heading>
          <Grid templateColumns={{ base: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }} gap={3}>
            {mentorshipProfile.stats.map((stat) => (
              <Card.Root key={stat.label} className="surface-card" borderWidth="1px" style={{ borderColor: 'var(--border-color)' }}>
                <Card.Body>
                  <Text fontSize="sm" color="fg.muted">{stat.label}</Text>
                  <Text fontSize="2xl" fontWeight="semibold">{stat.value}</Text>
                </Card.Body>
              </Card.Root>
            ))}
          </Grid>
        </Box>

        <Box>
          <Heading size="md" mb={4}>Available sessions</Heading>
          <Stack gap={3}>
            {mentorshipProfile.availableSessions.map((session) => (
              <Card.Root key={session.title} className="surface-card" borderWidth="1px" style={{ borderColor: 'var(--border-color)' }}>
                <Card.Body>
                  <Text fontWeight="semibold">{session.title}</Text>
                </Card.Body>
              </Card.Root>
            ))}
          </Stack>
        </Box>

      </Stack>
    </section>
  );
}
