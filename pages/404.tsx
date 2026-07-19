import React from 'react';
import { Box, Text, Flex } from '@chakra-ui/react';
import { useRouter } from 'next/router';
import { Seo } from '../src/components/Seo';
import { terminal, MONO_FONT } from '../src/theme/terminal';

const NotFoundPage = () => {
  const router = useRouter();

  return (
    <Box minH="100vh" display="flex" alignItems="center" justifyContent="center">
      <Seo title="404" path="/404/" description="Page not found." />
      <Box
        w="100%"
        maxW="560px"
        mx={4}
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
          <Text fontFamily={MONO_FONT} fontSize="xs" color={terminal.textSecondary} ml={2}>
            rami@chase ~
          </Text>
        </Flex>
        <Box p={5} fontFamily={MONO_FONT} fontSize="sm" lineHeight="2">
          <Text color={terminal.accent}>$ cat requested-page</Text>
          <Text color={terminal.textPrimary}>
            cat: <Text as="span" color={terminal.trafficRed}>404</Text> — No such file or directory
          </Text>
          <Text
            as="button"
            onClick={() => router.push('/')}
            color={terminal.accent}
            cursor="pointer"
            bg="transparent"
            border="none"
            fontFamily={MONO_FONT}
            fontSize="sm"
            _hover={{ textDecoration: 'underline' }}
            display="block"
            mt={2}
          >
            $ cd ~ →
          </Text>
        </Box>
      </Box>
    </Box>
  );
};

export default NotFoundPage;
