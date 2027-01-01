'use client'

import { useState, useSyncExternalStore } from 'react'
import Script from 'next/script'
import NextLink from 'next/link'
import { Box, Button, HStack, Link, Text } from '@chakra-ui/react'
import { getConsent, setConsent, subscribeConsent } from '@/lib/consent'

const MEASUREMENT_ID = 'G-F3FLYMZCPQ'
const PRODUCTION_HOST = 'alexisperrier.com'

/** Loads Google Analytics only after the visitor accepts, and only on the live site. */
export function Analytics() {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, () => undefined)
  const [dismissed, setDismissed] = useState(false)

  if (consent === undefined) return null

  if (consent === 'granted') {
    if (location.hostname !== PRODUCTION_HOST) return null
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`} />
        <Script id="google-analytics">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${MEASUREMENT_ID}', {
  cookie_expires: ${395 * 24 * 60 * 60},
  allow_google_signals: false,
  allow_ad_personalization_signals: false
});`}
        </Script>
      </>
    )
  }

  if (consent === 'denied' || dismissed) return null

  const choose = (value: 'granted' | 'denied') => {
    setDismissed(true)
    setConsent(value)
  }

  return (
    <Box
      role="region"
      aria-label="Cookie consent"
      position="fixed"
      bottom={4}
      left={4}
      right={4}
      maxW="lg"
      mx="auto"
      p={4}
      bg="white"
      color="gray.800"
      borderWidth="1px"
      borderColor="gray.300"
      borderRadius="md"
      boxShadow="lg"
      zIndex={2000}
    >
      <Text fontSize="sm" mb={3}>
        This site would like to use Google Analytics cookies to measure its audience.{' '}
        <Link asChild color="gray.800" textDecoration="underline">
          <NextLink href="/politique-de-confidentialite">Privacy policy</NextLink>
        </Link>
      </Text>
      <HStack gap={3}>
        {(['denied', 'granted'] as const).map((value) => (
          <Button
            key={value}
            size="sm"
            flex={1}
            bg="gray.800"
            color="white"
            _hover={{ bg: 'gray.700' }}
            onClick={() => choose(value)}
          >
            {value === 'granted' ? 'Accept' : 'Decline'}
          </Button>
        ))}
      </HStack>
    </Box>
  )
}
