import React from "react";
import { Box, Flex, Text, Link } from "@chakra-ui/react";
import { FaLinkedin, FaEnvelope, FaGithub, FaFileAlt } from "react-icons/fa";
import { terminal, MONO_FONT } from "../theme/terminal";

const Footer = () => {
  return (
    <Box
      as="footer"
      bg="transparent"
      mt={8}
    >
      <Box
        maxW="900px"
        mx="auto"
        px={6}
        py={8}
        borderTop="1px solid"
        borderColor={terminal.divider}
      >
        <Box textAlign="center" mb={8}>
          <Text as="h2" fontSize="xl" fontWeight="bold" color={terminal.textPrimary} mb={4}>
            Let's Connect
          </Text>
          <Text fontSize="md" color={terminal.textSecondary} maxW="500px" mx="auto">
            I'm always interested in discussing new opportunities, projects, or just connecting with fellow developers.
          </Text>
        </Box>

        <Flex gap={6} justify="center" wrap="wrap" mb={8}>
          <Link
            href="https://www.linkedin.com/in/rami-alhussein/"
            aria-label="LinkedIn profile"
            target="_blank"
            rel="noopener noreferrer"
            color={terminal.textSecondary}
            _hover={{ color: terminal.accent, transform: "translateY(-2px)" }}
            transition="all 0.2s"
            display="flex"
            alignItems="center"
            gap={2}
          >
            <FaLinkedin size="20" />
            <Text fontSize="sm" display={{ base: "none", sm: "block" }}>
              LinkedIn
            </Text>
          </Link>

          <Link
            href="mailto:ramialhussein98@gmail.com"
            aria-label="Email Rami"
            target="_blank"
            rel="noopener noreferrer"
            color={terminal.textSecondary}
            _hover={{ color: terminal.accent, transform: "translateY(-2px)" }}
            transition="all 0.2s"
            display="flex"
            alignItems="center"
            gap={2}
          >
            <FaEnvelope size="20" />
            <Text fontSize="sm" display={{ base: "none", sm: "block" }}>
              Email
            </Text>
          </Link>

          <Link
            href="https://github.com/Alhusseinr"
            aria-label="GitHub profile"
            target="_blank"
            rel="noopener noreferrer"
            color={terminal.textSecondary}
            _hover={{ color: terminal.accent, transform: "translateY(-2px)" }}
            transition="all 0.2s"
            display="flex"
            alignItems="center"
            gap={2}
          >
            <FaGithub size="20" />
            <Text fontSize="sm" display={{ base: "none", sm: "block" }}>
              GitHub
            </Text>
          </Link>

          <Link
            href="/files/Resume.pdf"
            aria-label="Download resume PDF"
            target="_blank"
            rel="noopener noreferrer"
            color={terminal.textSecondary}
            _hover={{ color: terminal.accent, transform: "translateY(-2px)" }}
            transition="all 0.2s"
            display="flex"
            alignItems="center"
            gap={2}
          >
            <FaFileAlt size="20" />
            <Text fontSize="sm" display={{ base: "none", sm: "block" }}>
              Resume
            </Text>
          </Link>
        </Flex>

        <Flex
          direction={{ base: "column", sm: "row" }}
          justify="space-between"
          align="center"
          gap={4}
        >
          <Text fontFamily={MONO_FONT} fontSize="xs" color={terminal.textTertiary}>
            © 2026 Rami Alhussein. All rights reserved.
          </Text>
          <Text fontFamily={MONO_FONT} fontSize="xs" color={terminal.textTertiary}>
            Built with Next.js & Chakra UI
          </Text>
        </Flex>
      </Box>
    </Box>
  );
};

export default Footer;
