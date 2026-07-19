import React from "react";
import { Box, Text, Flex } from "@chakra-ui/react";
import { timelineData, educationData } from "../data/ExperienceData";
import { terminal, MONO_FONT } from "../theme/terminal";

const SectionLabel = ({ children }: { children: string }) => (
  <Text
    as="h2"
    fontFamily={MONO_FONT}
    fontSize="sm"
    color={terminal.accent}
    letterSpacing="2px"
    mb={6}
  >
    {children}
  </Text>
);

const Experience = () => {
  return (
    <Box maxW="1000px" mx="auto" px={{ base: 4, md: 8 }} pb={10}>
      <Box opacity={0} animation="fadeSlideUp 0.6s ease-out 0.2s forwards">
        <SectionLabel>## EXPERIENCE</SectionLabel>
        {timelineData.map((item) => (
          <Box
            key={`${item.title}-${item.date}`}
            mb={6}
            p={6}
            borderRadius="8px"
            border="1px solid"
            borderColor={terminal.border}
            bg={terminal.canvas}
            _hover={{ borderColor: terminal.accent }}
            transition="border-color 0.2s"
          >
            <Flex
              justify="space-between"
              direction={{ base: "column", md: "row" }}
              mb={2}
              gap={1}
            >
              <Text as="h3" fontSize="lg" fontWeight="600" color={terminal.textPrimary}>
                {item.title}
              </Text>
              <Text
                fontFamily={MONO_FONT}
                fontSize="xs"
                color={terminal.accent}
                alignSelf={{ base: "flex-start", md: "center" }}
              >
                {item.date}
              </Text>
            </Flex>
            <Text fontSize="sm" color={terminal.textSecondary} mb={4}>
              {item.company} · {item.location}
            </Text>
            {item.bullets.map((bullet) => (
              <Text
                key={bullet}
                fontSize="sm"
                color={terminal.textSecondary}
                mb={2}
                pl={4}
                position="relative"
                _before={{
                  content: '"→"',
                  color: terminal.accent,
                  position: "absolute",
                  left: 0,
                  fontFamily: MONO_FONT,
                }}
              >
                {bullet}
              </Text>
            ))}
          </Box>
        ))}
      </Box>

      <Box mt={10} opacity={0} animation="fadeSlideUp 0.6s ease-out 0.3s forwards">
        <SectionLabel>## EDUCATION</SectionLabel>
        {educationData.map((item) => (
          <Box
            key={`${item.title}-${item.date}`}
            p={6}
            borderRadius="8px"
            border="1px solid"
            borderColor={terminal.border}
            bg={terminal.canvas}
            _hover={{ borderColor: terminal.accent }}
            transition="border-color 0.2s"
          >
            <Flex
              justify="space-between"
              direction={{ base: "column", md: "row" }}
              mb={2}
              gap={1}
            >
              <Text as="h3" fontSize="lg" fontWeight="600" color={terminal.textPrimary}>
                {item.title}
              </Text>
              <Text
                fontFamily={MONO_FONT}
                fontSize="xs"
                color={terminal.accent}
                alignSelf={{ base: "flex-start", md: "center" }}
              >
                {item.date}
              </Text>
            </Flex>
            <Text fontSize="sm" color={terminal.textSecondary} mb={2}>
              {item.company} · {item.location}
            </Text>
            <Text fontSize="sm" color={terminal.textSecondary}>
              {item.description}
            </Text>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Experience;
