import React from 'react';
import { Box, Heading, Text } from '@chakra-ui/react';

const About = () => {
  return (
    <Box 
        id="about"
        maxW="900px" 
        mx="auto"
        py={10} 
    >
        <Box 
            id="about-content"
            ml={{ base: 4, xl: 0 }}
            mr={{ base: 4, xl: 0 }}
        >
            <Heading 
                mb={8} 
                size="xl" 
                color="white" 
                textAlign="center"
                opacity={0}
                animation="fadeSlideUp 0.8s ease-out 1.2s forwards"
            >
                Who am I?
            </Heading>
            <Box
                bg="rgba(31, 41, 55, 0.8)"
                backdropFilter="blur(10px)"
                p={8}
                borderRadius="xl"
                border="1px solid"
                borderColor="gray.700"
                position="relative"
                overflow="hidden"
                opacity={0}
                animation="fadeSlideUp 0.8s ease-out 1.4s forwards"
                _hover={{ 
                    borderColor: "purple.500", 
                    transform: "translateY(-2px)",
                    boxShadow: "0 8px 25px rgba(0, 0, 0, 0.3)"
                }}
                transition="all 0.3s ease"
            >
                <Box
                    position="absolute"
                    top="0"
                    left="0"
                    right="0"
                    bottom="0"
                    bgGradient="radial(circle at 20% 80%, purple.500/8, transparent 60%)"
                    pointerEvents="none"
                />
                <Text 
                    fontSize="md" 
                    lineHeight="1.6" 
                    color="gray.300"
                    position="relative"
                    textAlign="center"
                >
                    Experienced <Text as="span" color="purple.300" fontWeight="semibold">Software Engineer</Text> with a proven track record of leading end-to-end project delivery. I excel at optimizing software performance and collaborating with cross-functional teams to develop innovative solutions. I particularly enjoy <Text as="span" color="purple.300" fontWeight="semibold">backend development</Text>, creating scalable systems that drive impactful results.
                </Text>
            </Box>
        </Box>
    </Box>
  );
};

export default About;