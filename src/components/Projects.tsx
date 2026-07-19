import React from "react";
import { Box, Text, Flex, Link } from "@chakra-ui/react";
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from "react-icons/fa";
import { featuredProjects, Project } from "../data/ProjectsData";
import { useRouter } from "next/router";
import { terminal, MONO_FONT } from "../theme/terminal";

export const TechChip = ({ label }: { label: string }) => (
  <Text
    fontFamily={MONO_FONT}
    fontSize="xs"
    color={terminal.textSecondary}
    border="1px solid"
    borderColor={terminal.border}
    borderRadius="4px"
    px={2}
    py={0.5}
  >
    {label.toLowerCase()}
  </Text>
);

interface ProjectCardProps {
  project: Project;
  showFeaturedBadge?: boolean;
}

export const ProjectCard = ({ project, showFeaturedBadge = false }: ProjectCardProps) => (
  <Box
    p={6}
    borderRadius="8px"
    border="1px solid"
    borderColor={terminal.border}
    borderLeft="2px solid"
    borderLeftColor={terminal.accent}
    bg={terminal.canvas}
    _hover={{ borderColor: terminal.accent }}
    transition="border-color 0.2s"
    height="100%"
    display="flex"
    flexDirection="column"
  >
    {showFeaturedBadge && project.featured && (
      <Text
        fontFamily={MONO_FONT}
        fontSize="xs"
        color={terminal.accent}
        border="1px solid"
        borderColor={terminal.accent}
        borderRadius="4px"
        px={2}
        py={0.5}
        alignSelf="flex-start"
        mb={3}
      >
        featured
      </Text>
    )}
    <Flex justify="space-between" align="flex-start" gap={3} mb={2}>
      <Text as="h3" fontSize="lg" fontWeight="600" color={terminal.textPrimary}>
        {project.title}
      </Text>
      {project.metric && (
        <Text
          fontFamily={MONO_FONT}
          fontSize="xs"
          color={terminal.accent}
          whiteSpace="nowrap"
          mt={1}
        >
          {project.metric}
        </Text>
      )}
    </Flex>
    <Text fontSize="sm" color={terminal.textSecondary} mb={4} flex="1">
      {project.description}
    </Text>
    <Flex wrap="wrap" gap={2} mb={4}>
      {project.techStack.map((tech) => (
        <TechChip key={tech} label={tech} />
      ))}
    </Flex>
    <Flex gap={4} align="center">
      {project.liveUrl && (
        <Link
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          color={terminal.textSecondary}
          _hover={{ color: terminal.accent }}
          fontSize="sm"
          display="flex"
          alignItems="center"
          gap={2}
        >
          <FaExternalLinkAlt size="14" /> demo
        </Link>
      )}
      {project.githubUrl && (
        <Link
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          color={terminal.textSecondary}
          _hover={{ color: terminal.accent }}
          fontSize="sm"
          display="flex"
          alignItems="center"
          gap={2}
        >
          <FaGithub size="14" /> code
        </Link>
      )}
    </Flex>
  </Box>
);

const Projects = () => {
  const router = useRouter();

  return (
    <Box
      maxW="1000px"
      mx="auto"
      px={{ base: 4, md: 8 }}
      pb={10}
      opacity={0}
      animation="fadeSlideUp 0.6s ease-out 0.4s forwards"
    >
      <Text
        as="h2"
        fontFamily={MONO_FONT}
        fontSize="sm"
        color={terminal.accent}
        letterSpacing="2px"
        mb={6}
      >
        ## SELECTED WORK
      </Text>
      <Flex direction="column" gap={6}>
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </Flex>
      <Flex justify="center" mt={8}>
        <Box
          as="button"
          onClick={() => router.push("/projects")}
          fontFamily={MONO_FONT}
          fontSize="sm"
          color={terminal.textPrimary}
          border="1px solid"
          borderColor={terminal.border}
          borderRadius="6px"
          px={6}
          py={3}
          bg="transparent"
          _hover={{ borderColor: terminal.accent, color: terminal.accent }}
          transition="all 0.2s"
          cursor="pointer"
        >
          <Flex align="center" gap={2}>
            view all projects <FaArrowRight size="14" />
          </Flex>
        </Box>
      </Flex>
    </Box>
  );
};

export default Projects;
