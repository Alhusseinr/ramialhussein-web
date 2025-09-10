import React from "react";
import { Box, Flex, Text, Link } from "@chakra-ui/react";
import { FaLinkedin, FaEnvelope, FaGithub, FaFileAlt } from "react-icons/fa";
import TimeComponent from "./Time";


const Header = () => {
  return (
    <Box 
      as="header" 
      color="white" 
      pt={16}
      bgGradient="linear(to-br, gray.900, gray.800, gray.900)"
      position="relative"
      overflow="hidden"
    >
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        bgGradient="radial(circle at 30% 20%, blue.500/10, transparent 50%)"
      />
      <Flex px={12} justify="center" flexDirection="column" alignItems="center" position="relative">
        {/* Name and Title */}
        <Text 
          fontWeight="bold" 
          fontSize={{ base: "3xl", md: "5xl" }} 
          mb={2}
          opacity={0}
          animation="fadeSlideUp 0.8s ease-out 0.2s forwards"
        >
          Rami Alhussein
        </Text>
        <Text 
          fontWeight="medium" 
          fontSize={{ base: "xl", md: "2xl" }}
          color="blue.300"
          mb={1}
          opacity={0}
          animation="fadeSlideUp 0.8s ease-out 0.4s forwards"
        >
          Software Engineer
        </Text>
        <Text 
          fontSize="sm" 
          color="gray.400" 
          textAlign="center"
          maxW="600px"
          mb={6}
          opacity={0}
          animation="fadeSlideUp 0.8s ease-out 0.6s forwards"
        >
          Specializing in authentication systems and microservices architecture at JP Morgan Chase
        </Text>

        {/* Links Row */}
        <Flex 
          gap={4} 
          opacity={0}
          animation="fadeSlideUp 0.8s ease-out 0.8s forwards"
        >
          <Link
            href="https://www.linkedin.com/in/rami-alhussein/"
            target="_blank"
            rel="noopener noreferrer"
            _hover={{ color: "blue.300", transform: "translateY(-2px)" }}
            transition="all 0.2s"
          >
            <FaLinkedin size="28" />
          </Link>
          <Link
            href="mailto:alhusseinfba98@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            _hover={{ color: "blue.300", transform: "translateY(-2px)" }}
            transition="all 0.2s"
          >
            <FaEnvelope size="28" />
          </Link>
          <Link
            href="https://github.com/Alhusseinr"
            target="_blank"
            rel="noopener noreferrer"
            _hover={{ color: "blue.300", transform: "translateY(-2px)" }}
            transition="all 0.2s"
          >
            <FaGithub size="28" />
          </Link>
          <Link
            as="a"
            href="./files/Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            _hover={{ color: "blue.300", transform: "translateY(-2px)" }}
            transition="all 0.2s"
          >
            <FaFileAlt size="28" />
          </Link>
        </Flex>

        <TimeComponent />
      </Flex>
    </Box>
  );
};

export default Header;
