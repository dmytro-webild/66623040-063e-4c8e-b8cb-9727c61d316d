"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="largeSizeMediumTitles"
        background="blurBottom"
        cardStyle="gradient-bordered"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Shop",
          id: "products",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Valén Noir"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "plain",
      }}
      logoText="Valén Noir"
      description="NEED MONEY FOR M3. Premium streetwear for the bold and relentless."
      buttons={[
        {
          text: "Shop Now",
          href: "#products",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DlRjwHsLcinWbSR2fl5YEDn6bF/uploaded-1778854834199-serdrgsc.jpg"
      imageAlt="User provided image"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Built for the Chase"
      description="Valén Noir is more than apparel; it is a lifestyle. Crafted with precision for those who never stop moving."
      metrics={[
        {
          value: "100%",
          title: "Premium Quality",
        },
        {
          value: "24/7",
          title: "Driven Mindset",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/abstract-background-with-little-foam_23-2148292493.jpg"
      mediaAnimation="blur-reveal"
      metricsAnimation="slide-up"
      imageAlt="luxury streetwear aesthetic background"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Signature Hoodie",
          price: "$120",
          imageSrc: "http://img.b2bpic.net/free-photo/fashion-portrait-young-elegant-woman_1328-2704.jpg",
          imageAlt: "luxury streetwear black hoodie product",
        },
        {
          id: "p2",
          name: "Dark Wash Denim",
          price: "$150",
          imageSrc: "http://img.b2bpic.net/free-photo/young-men-looking-woman-standing-center_23-2148134029.jpg",
          imageAlt: "luxury streetwear black hoodie product",
        },
        {
          id: "p3",
          name: "Minimal Logo Tee",
          price: "$45",
          imageSrc: "http://img.b2bpic.net/free-photo/young-lady-oversized-hoodie-pants-holding-hand-head-while-listening-music-with-handphones-looking-peaceful-front-view_176474-58607.jpg",
          imageAlt: "luxury streetwear black hoodie product",
        },
        {
          id: "p4",
          name: "Track Joggers",
          price: "$90",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-portrait-with-flowers_23-2148830425.jpg",
          imageAlt: "luxury streetwear black hoodie product",
        },
        {
          id: "p5",
          name: "Performance Beanie",
          price: "$30",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-walking-white-blouse-terracotta-pants-minimalist-setting_24972-2967.jpg",
          imageAlt: "luxury streetwear black hoodie product",
        },
        {
          id: "p6",
          name: "Statement Jacket",
          price: "$250",
          imageSrc: "http://img.b2bpic.net/free-photo/crop-man-showing-holding-gesture_23-2147795518.jpg",
          imageAlt: "luxury streetwear black hoodie product",
        },
      ]}
      title="Our Collection"
      description="Exclusive pieces for the modern driver."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "VOGUE",
        "HYPEBEAST",
        "GQ",
        "COMPLEX",
        "STREETWEAR NOW",
        "HIGH SNOBIETY",
        "URBAN TRENDS",
      ]}
      title="Seen In"
      description="Featured across global platforms for our unique take on modern fashion."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Alex R.",
          role: "Collector",
          testimonial: "The quality is unmatched.",
          imageSrc: "http://img.b2bpic.net/free-photo/photo-fashionable-woman-with-beautiful-brown-hair-smiling_291650-514.jpg",
          imageAlt: "portrait urban fashion enthusiast",
        },
        {
          id: "2",
          name: "Sarah K.",
          role: "Trendsetter",
          testimonial: "Perfect aesthetic.",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-african-american-man-posing-inside-night-club-black-hat_627829-5513.jpg",
          imageAlt: "portrait urban fashion enthusiast",
        },
        {
          id: "3",
          name: "Mike B.",
          role: "Driver",
          testimonial: "Style meets substance.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-transgenders-posing-together_23-2149154655.jpg",
          imageAlt: "portrait urban fashion enthusiast",
        },
        {
          id: "4",
          name: "Jamie L.",
          role: "Creative",
          testimonial: "Love the minimalist dark look.",
          imageSrc: "http://img.b2bpic.net/free-photo/gen-z-person-exploring-absurdist-fashion-beauty_23-2151104063.jpg",
          imageAlt: "portrait urban fashion enthusiast",
        },
        {
          id: "5",
          name: "Taylor P.",
          role: "Influencer",
          testimonial: "My new go-to brand.",
          imageSrc: "http://img.b2bpic.net/free-photo/curly-hair-girl-leather-jacket-studio-against-black-brick-wall_627829-9873.jpg",
          imageAlt: "portrait urban fashion enthusiast",
        },
      ]}
      title="What They Say"
      description="Voices from our community of drivers and visionaries."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Shipping times?",
          content: "3-5 business days.",
        },
        {
          id: "f2",
          title: "Returns policy?",
          content: "Within 30 days.",
        },
        {
          id: "f3",
          title: "Material quality?",
          content: "Premium cotton/denim.",
        },
      ]}
      title="Questions?"
      faqsAnimation="slide-up"
      description="Find everything you need to know about your order."
      imageSrc="http://img.b2bpic.net/free-photo/top-view-microperforated-sheet-still-life_23-2150260331.jpg"
      imageAlt="Top view microperforated sheet still life"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      text="Join the inner circle of Valén Noir."
      buttons={[
        {
          text: "Contact Us",
          href: "mailto:hello@valennoir.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Shop",
              href: "#products",
            },
          ],
        },
        {
          items: [
            {
              label: "Support",
              href: "#faq",
            },
            {
              label: "Privacy",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Valén Noir"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
