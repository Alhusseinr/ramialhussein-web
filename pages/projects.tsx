import React, { useState } from 'react';
import { 
  Box, 
  Heading, 
  Text, 
  Flex, 
  Badge, 
  Link, 
  Icon, 
  Button,
  SimpleGrid
} from '@chakra-ui/react';
import { FaGithub, FaExternalLinkAlt, FaArrowLeft } from 'react-icons/fa';
import { allProjects, Project } from '../src/data/ProjectsData';
import { useRouter } from 'next/router';

const ProjectsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const router = useRouter();

  const handleBackToHome = () => {
    router.push('/');
  };
  
  const categories = ['All', 'Frontend', 'Backend', 'Full-stack', 'Mobile'];
  
  const filteredProjects = selectedCategory === 'All' 
    ? allProjects 
    : allProjects.filter(project => project.category === selectedCategory);

  const ProjectCard = ({ project, index }: { project: Project; index: number }) => (
    <Box 
      bg="gray.800" 
      p={6} 
      m={1}
      borderRadius="xl" 
      border="1px solid"
      borderColor="gray.700"
      opacity={0}
      animation={`fadeSlideUp 0.6s ease-out ${0.1 + index * 0.1}s forwards`}
      _hover={{ 
        borderColor: "teal.500", 
        transform: "translateY(-6px)",
        boxShadow: "0 12px 30px rgba(0, 0, 0, 0.4)"
      }}
      transition="all 0.3s ease"
      position="relative"
      overflow="hidden"
      height="100%"
      display="flex"
      flexDirection="column"
    >
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        bgGradient="radial(circle at 85% 15%, teal.500/8, transparent 60%)"
        pointerEvents="none"
      />
      
      <Flex justify="space-between" align="center" mb={4} position="relative">
        <Badge 
          colorScheme="teal" 
          fontSize="xs" 
          px={3} 
          py={1} 
          borderRadius="full"
        >
          {project.category}
        </Badge>
        {project.featured && (
          <Badge 
            colorScheme="yellow" 
            fontSize="xs" 
            px={2} 
            py={1} 
            borderRadius="full"
          >
            Featured
          </Badge>
        )}
      </Flex>
      
      <Heading as="h3" size="md" color="teal.300" mb={3} position="relative">
        {project.title}
      </Heading>
      
      <Text fontSize="sm" color="gray.400" mb={4} lineHeight="1.6" flex="1">
        {project.description}
      </Text>
      
      <Flex wrap="wrap" gap={2} mb={4}>
        {project.techStack.slice(0, 4).map((tech, techIndex) => (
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
        {project.techStack.length > 4 && (
          <Badge 
            variant="outline" 
            colorScheme="teal" 
            fontSize="xs"
            px={2}
            py={1}
          >
            +{project.techStack.length - 4} more
          </Badge>
        )}
      </Flex>
      
      <Box mb={4}>
        <Text fontSize="xs" color="teal.300" fontWeight="semibold" mb={2}>
          Highlights:
        </Text>
        {project.highlights.slice(0, 2).map((highlight, highlightIndex) => (
          <Text 
            key={highlightIndex} 
            fontSize="xs" 
            color="gray.500" 
            mb={1}
            pl={3}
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
      
      <Flex gap={3} align="center" mt="auto">
        {project.liveUrl && (
          <Link
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            _hover={{ color: "teal.300" }}
            transition="color 0.2s"
          >
            <Flex align="center" gap={1}>
              <FaExternalLinkAlt size="12" />
              <Text fontSize="xs">Demo</Text>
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
            <Flex align="center" gap={1}>
              <FaGithub size="12" />
              <Text fontSize="xs">Code</Text>
            </Flex>
          </Link>
        )}
      </Flex>
    </Box>
  );

  return (
    <Box minH="100vh" bg="gray.900">
      {/* Header with Back Button */}
      <Box bg="gray.800" py={6} borderBottom="1px solid" borderColor="gray.700">
        <Flex maxW="1200px" mx="auto" px={6} align="center" justify="space-between">
          <Box
            as="button"
            onClick={handleBackToHome}
            bg="transparent"
            color="teal.300"
            px={4}
            py={2}
            borderRadius="md"
            _hover={{ bg: "teal.500/10" }}
            transition="all 0.2s"
            cursor="pointer"
          >
            <Flex align="center" gap={2}>
              <FaArrowLeft size="16" />
              <Text>Back to Home</Text>
            </Flex>
          </Box>
          
          <Heading size="lg" color="white">
            All Projects
          </Heading>
          
          <Box width="120px" /> {/* Spacer for centering */}
        </Flex>
      </Box>

      <Box maxW="1200px" mx="auto" px={12} py={12}>
        {/* Filter Buttons */}
        <Flex justify="center" mb={12} gap={2} wrap="wrap">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setSelectedCategory(category)}
              size="sm"
              variant="outline"
              colorScheme="teal"
              bg={selectedCategory === category ? "teal.500" : "transparent"}
              color={selectedCategory === category ? "white" : "teal.300"}
              _hover={{
                bg: selectedCategory === category ? "teal.600" : "teal.500/20"
              }}
            >
              {category}
            </Button>
          ))}
        </Flex>

        {/* Projects Grid */}
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={24}>
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </SimpleGrid>

        {filteredProjects.length === 0 && (
          <Box textAlign="center" py={12}>
            <Text color="gray.400" fontSize="lg">
              No projects found in this category.
            </Text>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default ProjectsPage;