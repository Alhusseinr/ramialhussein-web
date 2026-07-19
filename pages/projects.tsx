import React, { useState } from 'react';
import { Box, Text, Flex, SimpleGrid } from '@chakra-ui/react';
import { FaArrowLeft } from 'react-icons/fa';
import { allProjects } from '../src/data/ProjectsData';
import { ProjectCard } from '../src/components/Projects';
import { useRouter } from 'next/router';
import { terminal, MONO_FONT } from '../src/theme/terminal';
import { Seo } from '../src/components/Seo';

const CATEGORIES = ['All', 'Frontend', 'Backend', 'Full-stack'];

const ProjectsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const router = useRouter();

  const filteredProjects =
    selectedCategory === 'All'
      ? allProjects
      : allProjects.filter((project) => project.category === selectedCategory);

  return (
    <Box as="main" minH="100vh">
      <Seo
        title="Projects"
        path="/projects/"
        description="Selected engineering work by Rami Alhussein — authentication credentials, AI platform capabilities, and event-driven systems at JPMorgan Chase scale."
      />
      <Box maxW="1000px" mx="auto" px={{ base: 4, md: 8 }} py={10}>
        <Box
          as="button"
          onClick={() => router.push('/')}
          fontFamily={MONO_FONT}
          fontSize="sm"
          color={terminal.accent}
          bg="transparent"
          border="none"
          cursor="pointer"
          _hover={{ textDecoration: 'underline' }}
          mb={8}
          display="flex"
          alignItems="center"
          gap={2}
        >
          <FaArrowLeft size="12" /> back
        </Box>

        <Text
          as="h1"
          fontFamily={MONO_FONT}
          fontSize="sm"
          color={terminal.accent}
          letterSpacing="2px"
          mb={6}
        >
          ## ALL PROJECTS
        </Text>

        <Flex mb={8} gap={2} wrap="wrap">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <Box
                as="button"
                key={category}
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                fontFamily={MONO_FONT}
                fontSize="xs"
                px={3}
                py={1.5}
                borderRadius="6px"
                border="1px solid"
                borderColor={active ? terminal.accent : terminal.border}
                color={active ? terminal.accent : terminal.textSecondary}
                bg="transparent"
                cursor="pointer"
                _hover={{ borderColor: terminal.accent }}
                transition="all 0.2s"
              >
                {category.toLowerCase()}
              </Box>
            );
          })}
        </Flex>

        <SimpleGrid columns={{ base: 1, md: 2 }} gap={6}>
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} showFeaturedBadge />
          ))}
        </SimpleGrid>

        {filteredProjects.length === 0 && (
          <Box textAlign="center" py={12}>
            <Text color={terminal.textSecondary} fontSize="md">
              No projects found in this category.
            </Text>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default ProjectsPage;
