import React from "react";
import { Box, Flex, Text, Link } from "@chakra-ui/react";
import { FaLinkedin, FaEnvelope, FaGithub, FaFileAlt, FaHeart } from "react-icons/fa";

const Footer = () => {
  return (
    <Box 
      as="footer" 
      bg="gray.900" 
      borderTop="1px solid" 
      borderColor="gray.700"
      mt={16}
    >
      <Box maxW="900px" mx="auto" px={6} py={12}>
        <Box textAlign="center" mb={8}>
          <Text fontSize="xl" fontWeight="bold" color="white" mb={4}>
            Let's Connect
          </Text>
          <Text fontSize="md" color="gray.400" maxW="500px" mx="auto">
            I'm always interested in discussing new opportunities, projects, or just connecting with fellow developers.
          </Text>
        </Box>

        <Flex gap={6} justify="center" wrap="wrap" mb={8}>
          <Link
            href="https://www.linkedin.com/in/rami-alhussein/"
            target="_blank"
            rel="noopener noreferrer"
            _hover={{ color: "blue.300", transform: "translateY(-2px)" }}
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
            target="_blank"
            rel="noopener noreferrer"
            _hover={{ color: "blue.300", transform: "translateY(-2px)" }}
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
            target="_blank"
            rel="noopener noreferrer"
            _hover={{ color: "blue.300", transform: "translateY(-2px)" }}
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
            href="./files/Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            _hover={{ color: "blue.300", transform: "translateY(-2px)" }}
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

        <Box height="1px" bg="gray.700" mb={8}></Box>

        <Flex 
          direction={{ base: "column", sm: "row" }} 
          justify="space-between" 
          align="center" 
          gap={4}
        >
          <Text fontSize="sm" color="gray.500">
            © 2025 Rami Alhussein. All rights reserved.
          </Text>
          <Flex align="center" gap={1}>
            <Text fontSize="sm" color="gray.500">
              Built with
            </Text>
            <FaHeart color="#e53e3e" size="12" />
            <Text fontSize="sm" color="gray.500">
              using Next.js & Chakra UI
            </Text>
          </Flex>
        </Flex>
      </Box>
    </Box>
  );
};

export default Footer;