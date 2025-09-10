import React from "react";
import { Box, Heading, Text, Flex, Badge, Link } from "@chakra-ui/react";
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from "react-icons/fa";
import { featuredProjects } from "../data/ProjectsData";
import { useRouter } from 'next/router';

const Projects = () => {
  const router = useRouter();

  const handleViewAllProjects = () => {
    router.push('/projects');
  };

  return (
    <Flex direction="column" position="relative" maxWidth="900px" mx="auto">
      <Box ml={{ base: 4, xl: 0 }} mr={{ base: 4, xl: 0 }} pb={10}>
        <Heading 
          mb={8} 
          size="xl" 
          color="white" 
          textAlign="center"
          opacity={0}
          animation="fadeSlideUp 0.8s ease-out 2.8s forwards"
        >
          Featured Projects
        </Heading>
        
        {featuredProjects.map((project, index) => (
          <Box key={project.id} mb={8}>
            <Box 
              bg="gray.800" 
              p={6} 
              borderRadius="xl" 
              width="100%"
              border="1px solid"
              borderColor="gray.700"
              opacity={0}
              animation={`fadeSlideUp 0.8s ease-out ${3.0 + index * 0.3}s forwards`}
              _hover={{ 
                borderColor: "teal.500", 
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
                bgGradient="radial(circle at 95% 5%, teal.500/5, transparent 50%)"
                pointerEvents="none"
              />
              
              <Flex
                justify="space-between"
                flexDirection={{ base: "column", md: "row" }}
                position="relative"
                mb={4}
                align={{ base: "flex-start", md: "center" }}
              >
                <Heading as="h3" size="lg" color="teal.300" mb={{ base: 2, md: 0 }}>
                  {project.title}
                </Heading>
                
                <Badge 
                  colorScheme="teal" 
                  fontSize="xs" 
                  px={3} 
                  py={1} 
                  borderRadius="full"
                  alignSelf={{ base: "flex-start", md: "center" }}
                >
                  {project.category}
                </Badge>
              </Flex>
              
              <Text fontSize="md" color="gray.300" mb={4} lineHeight="1.6">
                {project.description}
              </Text>
              
              <Flex wrap="wrap" gap={2} mb={4}>
                {project.techStack.map((tech, techIndex) => (
                  <Badge 
                    key={techIndex} 
                    variant="outline" 
                    colorScheme="gray" 
                    fontSize="xs"
                    px={2}
                    py={1}
                  >
                    {tech}
                  </Badge>
                ))}
              </Flex>
              
              <Box mb={4}>
                <Text fontSize="sm" color="teal.300" fontWeight="semibold" mb={2}>
                  Key Achievements:
                </Text>
                {project.highlights.map((highlight, highlightIndex) => (
                  <Text 
                    key={highlightIndex} 
                    fontSize="sm" 
                    color="gray.400" 
                    mb={1}
                    pl={4}
                    position="relative"
                    _before={{
                      content: '"•"',
                      color: "teal.400",
                      position: "absolute",
                      left: 0
                    }}
                  >
                    {highlight}
                  </Text>
                ))}
              </Box>
              
              <Flex gap={3} align="center">
                {project.liveUrl && (
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    _hover={{ color: "teal.300" }}
                    transition="color 0.2s"
                  >
                    <Flex align="center" gap={2}>
                      <FaExternalLinkAlt size="16" />
                      <Text fontSize="sm">Live Demo</Text>
                    </Flex>
                  </Link>
                )}
                {project.githubUrl && (
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    _hover={{ color: "teal.300" }}
                    transition="color 0.2s"
                  >
                    <Flex align="center" gap={2}>
                      <FaGithub size="16" />
                      <Text fontSize="sm">GitHub</Text>
                    </Flex>
                  </Link>
                )}
              </Flex>
            </Box>
          </Box>
        ))}
        
        <Flex justify="center" mt={8}>
          <Box
            as="button"
            onClick={handleViewAllProjects}
            bg="transparent"
            border="2px solid"
            borderColor="teal.500"
            color="teal.300"
            px={6}
            py={3}
            borderRadius="md"
            fontSize="lg"
            fontWeight="medium"
            opacity={0}
            animation="fadeSlideUp 0.8s ease-out 4.2s forwards"
            _hover={{
              bg: "teal.500",
              color: "white",
              transform: "translateY(-2px)"
            }}
            transition="all 0.3s ease"
            cursor="pointer"
          >
            <Flex align="center" gap={2}>
              <Text>View All Projects</Text>
              <FaArrowRight size="16" />
            </Flex>
          </Box>
        </Flex>
      </Box>
    </Flex>
  );
};

export default Projects;