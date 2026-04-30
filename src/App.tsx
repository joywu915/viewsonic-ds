import { Navigation } from './sections/Navigation'
import { HeroSection } from './sections/HeroSection'
import { USPSection } from './sections/ContentSections'
import { TestimonialSection } from './sections/ContentSections'
import { FinalCTA } from './sections/LayoutSections'
import { Footer, viewsonicFooterColumns } from './sections/Footer'

function App() {
  return (
    <>
      <Navigation
        logoSrc="/ViewSonic Corporate Logo.svg" logoText="ViewSonic"
        links={[
          { label: 'Hardware', href: '#' },
          { label: 'Software', href: '#' },
          { label: 'Resources', href: '#' },
        ]}
        ctaButton={{ label: 'Buy Now', href: '#' }}
      />

      <HeroSection
        h5="New Arrival"
        h1="See the world in a new light"
        content="ViewSonic delivers cutting-edge display solutions for every environment."
        primaryButton={{ label: 'Shop Now' }}
        secondaryButton={{ label: 'Learn More' }}
      />

      <USPSection
        sectionTitle="Why ViewSonic"
        cards={[
          { h3: 'Crystal Clear Display', description: 'Industry-leading color accuracy and resolution for professionals.', align: 'left' },
          { h3: 'Built to Last', description: 'Engineered with premium materials for long-term reliability.', align: 'left' },
          { h3: 'Easy Setup', description: 'Plug and play connectivity with all major devices and platforms.', align: 'left' },
        ]}
      />

      <TestimonialSection
        sectionTitle="What our customers say"
        sectionSubtitle="H5 Short Tag"
        testimonials={[
          { name: 'Sarah Chen', position: 'Creative Director', content: 'The color accuracy is absolutely stunning. Best monitor I have ever used for design work.', showImage: true, showLink: true, link: { label: 'Learn More', href: '#' } },
          { name: 'James Wu', position: 'Software Engineer', content: 'Ultra-wide display changed how I work. I can have everything open at once.', showImage: true, showLink: true, link: { label: 'Learn More', href: '#' } },
          { name: 'Amy Lin', position: 'Photographer', content: 'Finally a monitor that shows my photos exactly as they should look. Worth every penny.', showImage: true, showLink: true, link: { label: 'Learn More', href: '#' } },
        ]}
      />

      <FinalCTA
        h2="Ready to upgrade your display?"
        content="Join over 1 million professionals who trust ViewSonic."
        primaryButton={{ label: 'Shop Now' }}
        secondaryButton={{ label: 'Contact Sales' }}
        background="light"
      />

      <Footer columns={viewsonicFooterColumns} />
    </>
  )
}

export default App