import React from "react";
import { Box, Heading, Text, Flex } from "@chakra-ui/react";
import { timelineData, educationData } from "../data/ExperienceData";

const Experience = () => {
  return (
    <Flex direction="column" position="relative" maxWidth="900px" mx="auto">
      <Box ml={{ base: 4, xl: 0 }} mr={{ base: 4, xl: 0 }} pb={10}>
        <Heading 
          mb={8} 
          size="xl" 
          color="white" 
          textAlign="center"
          opacity={0}
          animation="fadeSlideUp 0.8s ease-out 1.6s forwards"
        >
          Experience
        </Heading>
        {timelineData.map((item, index) => (
          <Box key={index} mb={8}>
            <Box 
              bg="rgba(31, 41, 55, 0.8)"
              backdropFilter="blur(10px)" 
              p={6} 
              borderRadius="xl" 
              width="100%"
              border="1px solid"
              borderColor="gray.700"
              opacity={0}
              animation={`fadeSlideUp 0.8s ease-out ${1.8 + index * 0.2}s forwards`}
              _hover={{ 
                borderColor: "blue.500", 
                transform: "translateY(-4px)",
                boxShadow: "0 8px 25px rgba(0, 0, 0, 0.3)"
              }}
              transition="all 0.3s ease"
              position="relative"
              overflow="hidden"
            >
              <Box
                position="absolute"
                top="0"
                left="0"
                right="0"
                bottom="0"
                bgGradient="radial(circle at 95% 5%, blue.500/5, transparent 50%)"
                pointerEvents="none"
              />
              <Flex
                justify="space-between"
                flexDirection={{ base: "column", md: "row" }}
                position="relative"
                mb={3}
              >
                <Heading as="h3" size="lg" color="blue.300" mb={{ base: 2, md: 0 }}>
                  {item.title}
                </Heading>
                <Text 
                  fontSize="sm" 
                  color="blue.200" 
                  fontWeight="medium"
                  bg="blue.500/10"
                  px={3}
                  py={1}
                  borderRadius="full"
                  alignSelf={{ base: "flex-start", md: "center" }}
                >
                  {item.date}
                </Text>
              </Flex>
              <Text fontSize="md" color="gray.300" mb={4} fontWeight="medium">
                {item.company} {item.location ? `• ${item.location}` : ""}
              </Text>
              <Text fontSize="sm" color="gray.400" lineHeight="1.7">
                {Array.isArray(item.description) ? item.description.join(" ") : item.description}
              </Text>
            </Box>
          </Box>
        ))}
      </Box>
      <Box ml={{ base: 4, xl: 0 }} mr={{ base: 4, xl: 0 }}>
        <Heading 
          mb={8} 
          size="xl" 
          color="white" 
          textAlign="center"
          opacity={0}
          animation="fadeSlideUp 0.8s ease-out 2.4s forwards"
        >
          Education
        </Heading>
        {educationData.map((item, index) => (
          <Box key={index} mb={6}>
            <Box 
              bg="rgba(31, 41, 55, 0.8)"
              backdropFilter="blur(10px)" 
              p={6} 
              borderRadius="xl" 
              width="100%"
              border="1px solid"
              borderColor="gray.700"
              opacity={0}
              animation={`fadeSlideUp 0.8s ease-out ${2.6 + index * 0.2}s forwards`}
              _hover={{ 
                borderColor: "blue.500", 
                transform: "translateY(-2px)",
                boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)"
              }}
              transition="all 0.3s ease"
              position="relative"
              overflow="hidden"
            >
              <Box
                position="absolute"
                top="0"
                left="0"
                right="0"
                bottom="0"
                bgGradient="radial(circle at 95% 5%, green.500/5, transparent 50%)"
                pointerEvents="none"
              />
              <Flex
                justify="space-between"
                flexDirection={{ base: "column", md: "row" }}
                position="relative"
                mb={3}
              >
                <Heading as="h3" size="lg" color="green.300" mb={{ base: 2, md: 0 }}>
                  {item.title}
                </Heading>
                <Text 
                  fontSize="sm" 
                  color="green.200" 
                  fontWeight="medium"
                  bg="green.500/10"
                  px={3}
                  py={1}
                  borderRadius="full"
                  alignSelf={{ base: "flex-start", md: "center" }}
                >
                  {item.date}
                </Text>
              </Flex>
              <Text fontSize="md" color="gray.300" mb={3} fontWeight="medium">
                {item.company} {item.location ? `• ${item.location}` : ""}
              </Text>
              <Text fontSize="sm" color="gray.400" lineHeight="1.6">
                {item.description}
              </Text>
            </Box>
          </Box>
        ))}
      </Box>
    </Flex>
  );
};

export default Experience;
