import React from "react";
import { Box, Flex, Text, Link } from "@chakra-ui/react";
import TimeComponent from "./Time";
import { terminal, MONO_FONT } from "../theme/terminal";

const CURRENT_FOCUS = [
  { label: "Apple Card × Chase SMS credential", metric: "250K txn/day" },
  { label: "FIDO tap-a-card", metric: "3.5M+ customers" },
  { label: "AWS Bedrock intent classification", metric: "" },
];

const HERO_LINKS = [
  { label: "github", href: "https://github.com/Alhusseinr", accent: false },
  { label: "linkedin", href: "https://www.linkedin.com/in/rami-alhussein/", accent: false },
  { label: "email", href: "mailto:ramialhussein98@gmail.com", accent: false },
  { label: "resume ↓", href: "./files/Resume.pdf", accent: true },
];

const Header = () => {
  return (
    <Box as="header" pt={{ base: 12, md: 20 }} pb={{ base: 8, md: 12 }}>
      <Flex
        maxW="1000px"
        mx="auto"
        px={{ base: 4, md: 8 }}
        gap={{ base: 8, md: 12 }}
        direction={{ base: "column", md: "row" }}
        align="center"
        opacity={0}
        animation="fadeSlideUp 0.6s ease-out 0.1s forwards"
      >
        <Box flex="1">
          <Text
            fontFamily={MONO_FONT}
            fontSize="xs"
            color={terminal.accent}
            letterSpacing="1px"
          >
            jersey city, nj · 6+ yrs
          </Text>
          <Text
            fontSize={{ base: "3xl", md: "4xl" }}
            fontWeight="bold"
            color={terminal.textPrimary}
            mt={2}
          >
            Rami Alhussein
          </Text>
          <Text fontSize="md" color={terminal.textSecondary} mt={2} maxW="420px">
            Senior Software Engineer — authentication platforms at JPMorgan Chase
          </Text>
          <Flex gap={3} mt={6} wrap="wrap">
            {HERO_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                fontFamily={MONO_FONT}
                fontSize="xs"
                px={4}
                py={2}
                borderRadius="6px"
                border="1px solid"
                borderColor={link.accent ? terminal.accent : terminal.border}
                color={link.accent ? terminal.accent : terminal.textPrimary}
                _hover={{
                  borderColor: terminal.accent,
                  color: terminal.accent,
                  textDecoration: "none",
                }}
                transition="all 0.2s"
              >
                {link.label}
              </Link>
            ))}
          </Flex>
        </Box>

        <Box
          flex="1"
          w="100%"
          border="1px solid"
          borderColor={terminal.border}
          borderRadius="8px"
          bg={terminal.terminalBody}
          overflow="hidden"
        >
          <Flex bg={terminal.surface} px={3} py={2} align="center" gap={2}>
            <Box aria-hidden="true" w="10px" h="10px" borderRadius="full" bg={terminal.trafficRed} />
            <Box aria-hidden="true" w="10px" h="10px" borderRadius="full" bg={terminal.trafficYellow} />
            <Box aria-hidden="true" w="10px" h="10px" borderRadius="full" bg={terminal.accent} />
            <Text
              fontFamily={MONO_FONT}
              fontSize="xs"
              color={terminal.textSecondary}
              ml={2}
            >
              rami@chase ~
            </Text>
            <Box ml="auto">
              <TimeComponent />
            </Box>
          </Flex>
          <Box p={4} fontFamily={MONO_FONT} fontSize="sm" lineHeight="1.9">
            <Text color={terminal.accent}>$ whoami --now</Text>
            {CURRENT_FOCUS.map((item) => (
              <Text key={item.label} color={terminal.textPrimary}>
                {"→ "}
                {item.label}
                {item.metric && (
                  <Text as="span" color={terminal.textSecondary}>
                    {"  "}{item.metric}
                  </Text>
                )}
              </Text>
            ))}
            <Text color={terminal.accent}>
              ${" "}
              <Box
                as="span"
                aria-hidden="true"
                display="inline-block"
                w="8px"
                h="14px"
                bg={terminal.accent}
                verticalAlign="middle"
                animation="blink 1.2s step-end infinite"
              />
            </Text>
          </Box>
        </Box>
      </Flex>
    </Box>
  );
};

export default Header;
