import {
  Card,
  Flex,
  Heading,
  Stack,
  Text,
  Box,
} from "@chakra-ui/react";
import { formatDate } from "../blog/date";
import Link from "next/link";

type PostCardProps = {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  topics?: string[];
};

export function PostCard({ slug, title, summary, publishedAt, topics }: PostCardProps) {
  return (
    <Card.Root 
      borderWidth="1px" 
      className="post-card"
    >
      <Card.Body p={5}>
        <Stack gap={4} h="full">
          <Flex justify="space-between" align="flex-start" gap={2}>
            <Text fontSize="xs" fontWeight="medium" style={{ color: 'var(--fg-muted)' }}>
              {formatDate(publishedAt)}
            </Text>
            {topics && topics[0] && (
              <Box 
                fontSize="xs" 
                px={2} 
                py={1} 
                borderRadius="md" 
                borderWidth="1px"
                whiteSpace="nowrap"
                style={{ borderColor: 'var(--border-color)', color: 'var(--fg-muted)' }}
              >
                {topics[0]}
              </Box>
            )}
          </Flex>
          <Stack gap={2} flex={1}>
            <Heading as="h3" size="sm" lineHeight="1.45">
              <Link href={`/blog/${slug}`} className="post-title">{title}</Link>
            </Heading>
            <Text fontSize="sm" lineHeight="1.6" style={{ color: 'var(--fg-muted)' }}>
              {summary}
            </Text>
          </Stack>
          <Link href={`/blog/${slug}`} className="post-read" aria-label={`Read ${title}`}>
            Read article <span aria-hidden="true">→</span>
          </Link>
        </Stack>
      </Card.Body>
    </Card.Root>
  );
}
