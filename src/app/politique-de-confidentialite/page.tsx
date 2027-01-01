import { Box, Heading, Text, VStack } from '@chakra-ui/react'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'
import { SiteContainer } from '@/components/layout/SiteContainer'

export const metadata = {
  title: 'Politique de confidentialite',
  description: 'Politique de confidentialite de alexisperrier.com',
}

export default function PolitiqueDeConfidentialitePage() {
  return (
    <Box>
      <Navigation />
      <Box pt="72px" minH="100vh" bg="white">
        <SiteContainer maxW="full" py={16}>
          <Box maxW="3xl" mx="auto" w="100%">
            <VStack align="flex-start" gap={4} mb={8}>
              <Heading as="h1" size="2xl" color="gray.800" lineHeight="1.2">
                Politique de confidentialite
              </Heading>
              <Text color="gray.600">
                Cette page decrit la politique de confidentialite de AlexisPerrier.com.
              </Text>
              <Text color="gray.600">
                Editeur : L&apos;application a été réalisée par Alexis Perrier.
              </Text>
              <Heading as="h2" size="lg" color="gray.800" pt={4}>
                Mesure d&apos;audience
              </Heading>
              <Text color="gray.600">
                Avec votre accord, ce site utilise Google Analytics, un service de Google, pour
                mesurer sa fréquentation : pages consultées, provenance des visites, type
                d&apos;appareil et localisation approximative. Ces données peuvent être traitées
                hors de l&apos;Union européenne. Elles ne sont pas utilisées pour la publicité
                personnalisée.
              </Text>
              <Text color="gray.600">
                Sans votre accord, Google Analytics n&apos;est pas chargé et aucun cookie de mesure
                d&apos;audience n&apos;est déposé. Si vous acceptez, les cookies (_ga) sont
                conservés 13 mois au maximum. Votre choix est enregistré dans votre navigateur
                pendant 6 mois. Vous pouvez le modifier à tout moment avec le lien « Cookies » en
                bas de page.
              </Text>
            </VStack>
          </Box>
        </SiteContainer>
      </Box>
      <Footer />
    </Box>
  )
}
